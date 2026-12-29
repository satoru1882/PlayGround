(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Qa="180",Qu=0,Ul=1,th=2,Jc=1,Qc=2,Yn=3,ci=0,tn=1,De=2,Kn=0,is=1,wn=2,Nl=3,Ol=4,eh=5,bi=100,nh=101,ih=102,sh=103,rh=104,oh=200,ah=201,lh=202,ch=203,ia=204,sa=205,uh=206,hh=207,dh=208,fh=209,ph=210,mh=211,gh=212,_h=213,vh=214,ra=0,oa=1,aa=2,as=3,la=4,ca=5,ua=6,ha=7,tu=0,xh=1,yh=2,oi=0,eu=1,nu=2,iu=3,tl=4,su=5,ru=6,ou=7,au=300,ls=301,cs=302,Xr=303,da=304,eo=306,qr=1e3,wi=1001,fa=1002,un=1003,Mh=1004,$s=1005,Ln=1006,co=1007,Ai=1008,Bn=1009,lu=1010,cu=1011,Os=1012,el=1013,Ci=1014,Dn=1015,On=1016,nl=1017,il=1018,Fs=1020,uu=35902,hu=35899,du=1021,fu=1022,Tn=1023,Bs=1026,zs=1027,sl=1028,rl=1029,pu=1030,ol=1031,al=1033,Fr=33776,Br=33777,zr=33778,kr=33779,pa=35840,ma=35841,ga=35842,_a=35843,va=36196,xa=37492,ya=37496,Ma=37808,Sa=37809,ba=37810,Ea=37811,Ta=37812,wa=37813,Aa=37814,Ra=37815,Ca=37816,Pa=37817,Ia=37818,La=37819,Da=37820,Ua=37821,Na=36492,Oa=36494,Fa=36495,Ba=36283,za=36284,ka=36285,Ha=36286,Sh=3200,bh=3201,mu=0,Eh=1,jn="",ze="srgb",us="srgb-linear",$r="linear",le="srgb",Ni=7680,Fl=519,Th=512,wh=513,Ah=514,gu=515,Rh=516,Ch=517,Ph=518,Ih=519,Ga=35044,Bl="300 es",Un=2e3,Yr=2001;class fs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uo=Math.PI/180,Va=180/Math.PI;function ai(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function Lh(i,t){return(i%t+t)%t}function ho(i,t,e){return(1-e)*i+e*t}function In(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class gt{constructor(t=0,e=0){gt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Gs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(h!==_||c!==d||l!==f||u!==g){let m=1-a;const p=c*d+l*f+u*g+h*_,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const T=Math.sqrt(y),w=Math.atan2(T,p*v);m=Math.sin(m*w)/T,a=Math.sin(a*w)/T}const x=a*v;if(c=c*m+d*x,l=l*m+f*x,u=u*m+g*x,h=h*m+_*x,m===1-a){const T=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=T,l*=T,u*=T,h*=T}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+u*h+c*f-l*d,t[e+1]=c*g+u*d+l*h-a*f,t[e+2]=l*g+u*f+a*d-c*h,t[e+3]=u*g-a*h-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,d=Math.sin(e*u)/l;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fo.copy(this).projectOnVector(t),this.sub(fo)}reflect(t){return this.sub(fo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fo=new I,zl=new Gs;class Yt{constructor(t,e,n,s,r,o,a,c,l){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],v=s[1],y=s[4],x=s[7],T=s[2],w=s[5],R=s[8];return r[0]=o*_+a*v+c*T,r[3]=o*m+a*y+c*w,r[6]=o*p+a*x+c*R,r[1]=l*_+u*v+h*T,r[4]=l*m+u*y+h*w,r[7]=l*p+u*x+h*R,r[2]=d*_+f*v+g*T,r[5]=d*m+f*y+g*w,r[8]=d*p+f*x+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,d=a*c-u*r,f=l*r-o*c,g=e*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(s*l-u*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(u*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(po.makeScale(t,e)),this}rotate(t){return this.premultiply(po.makeRotation(-t)),this}translate(t,e){return this.premultiply(po.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const po=new Yt;function _u(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Dh(){const i=jr("canvas");return i.style.display="block",i}const kl={};function ks(i){i in kl||(kl[i]=!0,console.warn(i))}function Uh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Hl=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gl=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nh(){const i={enabled:!0,workingColorSpace:us,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===le&&(s.r=Zn(s.r),s.g=Zn(s.g),s.b=Zn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===le&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===jn?$r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ks("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ks("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[us]:{primaries:t,whitePoint:n,transfer:$r,toXYZ:Hl,fromXYZ:Gl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:le,toXYZ:Hl,fromXYZ:Gl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),i}const ee=Nh();function Zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Oi;class Oh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Oi===void 0&&(Oi=jr("canvas")),Oi.width=t.width,Oi.height=t.height;const s=Oi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Oi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=jr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Zn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zn(e[n]/255)*255):e[n]=Zn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Fh=0;class ll{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=ai(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(mo(s[o].image)):r.push(mo(s[o]))}else r=mo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function mo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Bh=0;const go=new I;class qe extends fs{constructor(t=qe.DEFAULT_IMAGE,e=qe.DEFAULT_MAPPING,n=wi,s=wi,r=Ln,o=Ai,a=Tn,c=Bn,l=qe.DEFAULT_ANISOTROPY,u=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bh++}),this.uuid=ai(),this.name="",this.source=new ll(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(go).x}get height(){return this.source.getSize(go).y}get depth(){return this.source.getSize(go).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==au)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qr:t.x=t.x-Math.floor(t.x);break;case wi:t.x=t.x<0?0:1;break;case fa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qr:t.y=t.y-Math.floor(t.y);break;case wi:t.y=t.y<0?0:1;break;case fa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=au;qe.DEFAULT_ANISOTROPY=1;class we{constructor(t=0,e=0,n=0,s=1){we.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,x=(f+1)/2,T=(p+1)/2,w=(u+d)/4,R=(h+_)/4,P=(g+m)/4;return y>x&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=R/n):x>T?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=P/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=R/r,s=P/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-_)/v,this.z=(d-u)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class zh extends fs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new qe(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new ll(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yn extends zh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class vu extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class kh extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ii{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Sn):Sn.fromBufferAttribute(r,o),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ys.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ys.copy(n.boundingBox)),Ys.applyMatrix4(t.matrixWorld),this.union(Ys)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ss),js.subVectors(this.max,Ss),Fi.subVectors(t.a,Ss),Bi.subVectors(t.b,Ss),zi.subVectors(t.c,Ss),ti.subVectors(Bi,Fi),ei.subVectors(zi,Bi),fi.subVectors(Fi,zi);let e=[0,-ti.z,ti.y,0,-ei.z,ei.y,0,-fi.z,fi.y,ti.z,0,-ti.x,ei.z,0,-ei.x,fi.z,0,-fi.x,-ti.y,ti.x,0,-ei.y,ei.x,0,-fi.y,fi.x,0];return!_o(e,Fi,Bi,zi,js)||(e=[1,0,0,0,1,0,0,0,1],!_o(e,Fi,Bi,zi,js))?!1:(Ks.crossVectors(ti,ei),e=[Ks.x,Ks.y,Ks.z],_o(e,Fi,Bi,zi,js))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Vn=[new I,new I,new I,new I,new I,new I,new I,new I],Sn=new I,Ys=new Ii,Fi=new I,Bi=new I,zi=new I,ti=new I,ei=new I,fi=new I,Ss=new I,js=new I,Ks=new I,pi=new I;function _o(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){pi.fromArray(i,r);const a=s.x*Math.abs(pi.x)+s.y*Math.abs(pi.y)+s.z*Math.abs(pi.z),c=t.dot(pi),l=e.dot(pi),u=n.dot(pi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Hh=new Ii,bs=new I,vo=new I;class Li{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Hh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bs.subVectors(t,this.center);const e=bs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(bs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bs.copy(t.center).add(vo)),this.expandByPoint(bs.copy(t.center).sub(vo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Wn=new I,xo=new I,Zs=new I,ni=new I,yo=new I,Js=new I,Mo=new I;class no{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wn.copy(this.origin).addScaledVector(this.direction,e),Wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){xo.copy(t).add(e).multiplyScalar(.5),Zs.copy(e).sub(t).normalize(),ni.copy(this.origin).sub(xo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Zs),a=ni.dot(this.direction),c=-ni.dot(Zs),l=ni.lengthSq(),u=Math.abs(1-o*o);let h,d,f,g;if(u>0)if(h=o*c-a,d=o*a-c,g=r*u,h>=0)if(d>=-g)if(d<=g){const _=1/u;h*=_,d*=_,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(xo).addScaledVector(Zs,d),f}intersectSphere(t,e){Wn.subVectors(t.center,this.origin);const n=Wn.dot(this.direction),s=Wn.dot(Wn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,c=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,c=(t.min.z-d.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Wn)!==null}intersectTriangle(t,e,n,s,r){yo.subVectors(e,t),Js.subVectors(n,t),Mo.crossVectors(yo,Js);let o=this.direction.dot(Mo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ni.subVectors(this.origin,t);const c=a*this.direction.dot(Js.crossVectors(ni,Js));if(c<0)return null;const l=a*this.direction.dot(yo.cross(ni));if(l<0||c+l>o)return null;const u=-a*ni.dot(Mo);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class he{constructor(t,e,n,s,r,o,a,c,l,u,h,d,f,g,_,m){he.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,h,d,f,g,_,m)}set(t,e,n,s,r,o,a,c,l,u,h,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new he().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ki.setFromMatrixColumn(t,0).length(),r=1/ki.setFromMatrixColumn(t,1).length(),o=1/ki.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const d=o*u,f=o*h,g=a*u,_=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=f+g*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*u,f=c*h,g=l*u,_=l*h;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*u,f=c*h,g=l*u,_=l*h;e[0]=d-_*a,e[4]=-o*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*u,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*u,f=o*h,g=a*u,_=a*h;e[0]=c*u,e[4]=g*l-f,e[8]=d*l+_,e[1]=c*h,e[5]=_*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*u,e[4]=_-d*h,e[8]=g*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=f*h+g,e[10]=d-_*h}else if(t.order==="XZY"){const d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=d*h+_,e[5]=o*u,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*u,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gh,t,Vh)}lookAt(t,e,n){const s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),ii.crossVectors(n,ln),ii.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),ii.crossVectors(n,ln)),ii.normalize(),Qs.crossVectors(ln,ii),s[0]=ii.x,s[4]=Qs.x,s[8]=ln.x,s[1]=ii.y,s[5]=Qs.y,s[9]=ln.y,s[2]=ii.z,s[6]=Qs.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],v=n[3],y=n[7],x=n[11],T=n[15],w=s[0],R=s[4],P=s[8],S=s[12],b=s[1],L=s[5],O=s[9],H=s[13],$=s[2],q=s[6],k=s[10],B=s[14],U=s[3],J=s[7],tt=s[11],Z=s[15];return r[0]=o*w+a*b+c*$+l*U,r[4]=o*R+a*L+c*q+l*J,r[8]=o*P+a*O+c*k+l*tt,r[12]=o*S+a*H+c*B+l*Z,r[1]=u*w+h*b+d*$+f*U,r[5]=u*R+h*L+d*q+f*J,r[9]=u*P+h*O+d*k+f*tt,r[13]=u*S+h*H+d*B+f*Z,r[2]=g*w+_*b+m*$+p*U,r[6]=g*R+_*L+m*q+p*J,r[10]=g*P+_*O+m*k+p*tt,r[14]=g*S+_*H+m*B+p*Z,r[3]=v*w+y*b+x*$+T*U,r[7]=v*R+y*L+x*q+T*J,r[11]=v*P+y*O+x*k+T*tt,r[15]=v*S+y*H+x*B+T*Z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*c*h-s*l*h-r*a*d+n*l*d+s*a*f-n*c*f)+_*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*u-r*c*u)+m*(+e*l*h-e*a*f-r*o*h+n*o*f+r*a*u-n*l*u)+p*(-s*a*u-e*c*h+e*a*d+s*o*h-n*o*d+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],v=h*m*l-_*d*l+_*c*f-a*m*f-h*c*p+a*d*p,y=g*d*l-u*m*l-g*c*f+o*m*f+u*c*p-o*d*p,x=u*_*l-g*h*l+g*a*f-o*_*f-u*a*p+o*h*p,T=g*h*c-u*_*c-g*a*d+o*_*d+u*a*m-o*h*m,w=e*v+n*y+s*x+r*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/w;return t[0]=v*R,t[1]=(_*d*r-h*m*r-_*s*f+n*m*f+h*s*p-n*d*p)*R,t[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*p+n*c*p)*R,t[3]=(h*c*r-a*d*r-h*s*l+n*d*l+a*s*f-n*c*f)*R,t[4]=y*R,t[5]=(u*m*r-g*d*r+g*s*f-e*m*f-u*s*p+e*d*p)*R,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*R,t[7]=(o*d*r-u*c*r+u*s*l-e*d*l-o*s*f+e*c*f)*R,t[8]=x*R,t[9]=(g*h*r-u*_*r-g*n*f+e*_*f+u*n*p-e*h*p)*R,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*p+e*a*p)*R,t[11]=(u*a*r-o*h*r-u*n*l+e*h*l+o*n*f-e*a*f)*R,t[12]=T*R,t[13]=(u*_*s-g*h*s+g*n*d-e*_*d-u*n*m+e*h*m)*R,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*m-e*a*m)*R,t[15]=(o*h*s-u*a*s+u*n*c-e*h*c-o*n*d+e*a*d)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,d=r*l,f=r*u,g=r*h,_=o*u,m=o*h,p=a*h,v=c*l,y=c*u,x=c*h,T=n.x,w=n.y,R=n.z;return s[0]=(1-(_+p))*T,s[1]=(f+x)*T,s[2]=(g-y)*T,s[3]=0,s[4]=(f-x)*w,s[5]=(1-(d+p))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(g+y)*R,s[9]=(m-v)*R,s[10]=(1-(d+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ki.set(s[0],s[1],s[2]).length();const o=ki.set(s[4],s[5],s[6]).length(),a=ki.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],bn.copy(this);const l=1/r,u=1/o,h=1/a;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=u,bn.elements[5]*=u,bn.elements[6]*=u,bn.elements[8]*=h,bn.elements[9]*=h,bn.elements[10]*=h,e.setFromRotationMatrix(bn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Un,c=!1){const l=this.elements,u=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===Un)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Yr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Un,c=!1){const l=this.elements,u=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s);let g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===Un)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Yr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ki=new I,bn=new he,Gh=new I(0,0,0),Vh=new I(1,1,1),ii=new I,Qs=new I,ln=new I,Vl=new he,Wl=new Gs;class zn{constructor(t=0,e=0,n=0,s=zn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wl.setFromEuler(this),this.setFromQuaternion(Wl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zn.DEFAULT_ORDER="XYZ";class cl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Wh=0;const Xl=new I,Hi=new Gs,Xn=new he,tr=new I,Es=new I,Xh=new I,qh=new Gs,ql=new I(1,0,0),$l=new I(0,1,0),Yl=new I(0,0,1),jl={type:"added"},$h={type:"removed"},Gi={type:"childadded",child:null},So={type:"childremoved",child:null};class xe extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xe.DEFAULT_UP.clone();const t=new I,e=new zn,n=new Gs,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new Yt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hi.setFromAxisAngle(t,e),this.quaternion.multiply(Hi),this}rotateOnWorldAxis(t,e){return Hi.setFromAxisAngle(t,e),this.quaternion.premultiply(Hi),this}rotateX(t){return this.rotateOnAxis(ql,t)}rotateY(t){return this.rotateOnAxis($l,t)}rotateZ(t){return this.rotateOnAxis(Yl,t)}translateOnAxis(t,e){return Xl.copy(t).applyQuaternion(this.quaternion),this.position.add(Xl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ql,t)}translateY(t){return this.translateOnAxis($l,t)}translateZ(t){return this.translateOnAxis(Yl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?tr.copy(t):tr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Es,tr,this.up):Xn.lookAt(tr,Es,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),Hi.setFromRotationMatrix(Xn),this.quaternion.premultiply(Hi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jl),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($h),So.child=t,this.dispatchEvent(So),So.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jl),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,t,Xh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,qh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}xe.DEFAULT_UP=new I(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const En=new I,qn=new I,bo=new I,$n=new I,Vi=new I,Wi=new I,Kl=new I,Eo=new I,To=new I,wo=new I,Ao=new we,Ro=new we,Co=new we;class xn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),En.subVectors(t,e),s.cross(En);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){En.subVectors(s,e),qn.subVectors(n,e),bo.subVectors(t,e);const o=En.dot(En),a=En.dot(qn),c=En.dot(bo),l=qn.dot(qn),u=qn.dot(bo),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,$n)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,$n.x),c.addScaledVector(o,$n.y),c.addScaledVector(a,$n.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ao.setScalar(0),Ro.setScalar(0),Co.setScalar(0),Ao.fromBufferAttribute(t,e),Ro.fromBufferAttribute(t,n),Co.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ao,r.x),o.addScaledVector(Ro,r.y),o.addScaledVector(Co,r.z),o}static isFrontFacing(t,e,n,s){return En.subVectors(n,e),qn.subVectors(t,e),En.cross(qn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return En.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),En.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return xn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return xn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return xn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return xn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return xn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Vi.subVectors(s,n),Wi.subVectors(r,n),Eo.subVectors(t,n);const c=Vi.dot(Eo),l=Wi.dot(Eo);if(c<=0&&l<=0)return e.copy(n);To.subVectors(t,s);const u=Vi.dot(To),h=Wi.dot(To);if(u>=0&&h<=u)return e.copy(s);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Vi,o);wo.subVectors(t,r);const f=Vi.dot(wo),g=Wi.dot(wo);if(g>=0&&f<=g)return e.copy(r);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Wi,a);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Kl.subVectors(r,s),a=(h-u)/(h-u+(f-g)),e.copy(s).addScaledVector(Kl,a);const p=1/(m+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(Vi,o).addScaledVector(Wi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},er={h:0,s:0,l:0};function Po(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class pt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=Lh(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Po(o,r,t+1/3),this.g=Po(o,r,t),this.b=Po(o,r,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){const n=xu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}copyLinearToSRGB(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return ee.workingToColorSpace(Ve.copy(this),t),Math.round(Kt(Ve.r*255,0,255))*65536+Math.round(Kt(Ve.g*255,0,255))*256+Math.round(Kt(Ve.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Ve.copy(this),e);const n=Ve.r,s=Ve.g,r=Ve.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=ze){ee.workingToColorSpace(Ve.copy(this),t);const e=Ve.r,n=Ve.g,s=Ve.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(er);const n=ho(si.h,er.h,e),s=ho(si.s,er.s,e),r=ho(si.l,er.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ve=new pt;pt.NAMES=xu;let Yh=0;class ui extends fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yh++}),this.uuid=ai(),this.name="",this.type="Material",this.blending=is,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ia,this.blendDst=sa,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ni,this.stencilZFail=Ni,this.stencilZPass=Ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(n.blending=this.blending),this.side!==ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ia&&(n.blendSrc=this.blendSrc),this.blendDst!==sa&&(n.blendDst=this.blendDst),this.blendEquation!==bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==as&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ni&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ni&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ni&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class dn extends ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=tu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ie=new I,nr=new gt;let jh=0;class en{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ga,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)nr.fromBufferAttribute(this,e),nr.applyMatrix3(t),this.setXY(e,nr.x,nr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=In(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=In(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=In(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=In(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=In(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ga&&(t.usage=this.usage),t}}class yu extends en{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Mu extends en{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Jt extends en{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Kh=0;const mn=new he,Io=new xe,Xi=new I,cn=new Ii,Ts=new Ii,Fe=new I;class Ee extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kh++}),this.uuid=ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_u(t)?Mu:yu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mn.makeRotationFromQuaternion(t),this.applyMatrix4(mn),this}rotateX(t){return mn.makeRotationX(t),this.applyMatrix4(mn),this}rotateY(t){return mn.makeRotationY(t),this.applyMatrix4(mn),this}rotateZ(t){return mn.makeRotationZ(t),this.applyMatrix4(mn),this}translate(t,e,n){return mn.makeTranslation(t,e,n),this.applyMatrix4(mn),this}scale(t,e,n){return mn.makeScale(t,e,n),this.applyMatrix4(mn),this}lookAt(t){return Io.lookAt(t),Io.updateMatrix(),this.applyMatrix4(Io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ts.setFromBufferAttribute(a),this.morphTargetsRelative?(Fe.addVectors(cn.min,Ts.min),cn.expandByPoint(Fe),Fe.addVectors(cn.max,Ts.max),cn.expandByPoint(Fe)):(cn.expandByPoint(Ts.min),cn.expandByPoint(Ts.max))}cn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Fe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Fe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Fe.fromBufferAttribute(a,l),c&&(Xi.fromBufferAttribute(t,l),Fe.add(Xi)),s=Math.max(s,n.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new I,c[P]=new I;const l=new I,u=new I,h=new I,d=new gt,f=new gt,g=new gt,_=new I,m=new I;function p(P,S,b){l.fromBufferAttribute(n,P),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,b),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,b),u.sub(l),h.sub(l),f.sub(d),g.sub(d);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(L),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(L),a[P].add(_),a[S].add(_),a[b].add(_),c[P].add(m),c[S].add(m),c[b].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let P=0,S=v.length;P<S;++P){const b=v[P],L=b.start,O=b.count;for(let H=L,$=L+O;H<$;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}const y=new I,x=new I,T=new I,w=new I;function R(P){T.fromBufferAttribute(s,P),w.copy(T);const S=a[P];y.copy(S),y.sub(T.multiplyScalar(T.dot(S))).normalize(),x.crossVectors(w,S);const L=x.dot(c[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,L)}for(let P=0,S=v.length;P<S;++P){const b=v[P],L=b.start,O=b.count;for(let H=L,$=L+O;H<$;H+=3)R(t.getX(H+0)),R(t.getX(H+1)),R(t.getX(H+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new I,r=new I,o=new I,a=new I,c=new I,l=new I,u=new I,h=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u);let f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*u;for(let p=0;p<u;p++)d[g++]=l[f++]}return new en(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ee,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){const d=l[u],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const f=l[h];u.push(f.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const r=t.morphAttributes;for(const l in r){const u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zl=new he,mi=new no,ir=new Li,Jl=new I,sr=new I,rr=new I,or=new I,Lo=new I,ar=new I,Ql=new I,lr=new I;class Ft extends xe{constructor(t=new Ee,e=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){ar.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],h=r[c];u!==0&&(Lo.fromBufferAttribute(h,t),o?ar.addScaledVector(Lo,u):ar.addScaledVector(Lo.sub(e),u))}e.add(ar)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ir.copy(n.boundingSphere),ir.applyMatrix4(r),mi.copy(t.ray).recast(t.near),!(ir.containsPoint(mi.origin)===!1&&(mi.intersectSphere(ir,Jl)===null||mi.origin.distanceToSquared(Jl)>(t.far-t.near)**2))&&(Zl.copy(r).invert(),mi.copy(t.ray).applyMatrix4(Zl),!(n.boundingBox!==null&&mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,mi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=v,T=y;x<T;x+=3){const w=a.getX(x),R=a.getX(x+1),P=a.getX(x+2);s=cr(this,p,t,n,l,u,h,w,R,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const v=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);s=cr(this,o,t,n,l,u,h,v,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let x=v,T=y;x<T;x+=3){const w=x,R=x+1,P=x+2;s=cr(this,p,t,n,l,u,h,w,R,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const v=m,y=m+1,x=m+2;s=cr(this,o,t,n,l,u,h,v,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Zh(i,t,e,n,s,r,o,a){let c;if(t.side===tn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ci,a),c===null)return null;lr.copy(a),lr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(lr);return l<e.near||l>e.far?null:{distance:l,point:lr.clone(),object:i}}function cr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,sr),i.getVertexPosition(c,rr),i.getVertexPosition(l,or);const u=Zh(i,t,e,n,sr,rr,or,Ql);if(u){const h=new I;xn.getBarycoord(Ql,sr,rr,or,h),s&&(u.uv=xn.getInterpolatedAttribute(s,a,c,l,h,new gt)),r&&(u.uv1=xn.getInterpolatedAttribute(r,a,c,l,h,new gt)),o&&(u.normal=xn.getInterpolatedAttribute(o,a,c,l,h,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new I,materialIndex:0};xn.getNormal(sr,rr,or,d.normal),u.face=d,u.barycoord=h}return u}class Jn extends Ee{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(h,2));function g(_,m,p,v,y,x,T,w,R,P,S){const b=x/R,L=T/P,O=x/2,H=T/2,$=w/2,q=R+1,k=P+1;let B=0,U=0;const J=new I;for(let tt=0;tt<k;tt++){const Z=tt*L-H;for(let et=0;et<q;et++){const Ct=et*b-O;J[_]=Ct*v,J[m]=Z*y,J[p]=$,l.push(J.x,J.y,J.z),J[_]=0,J[m]=0,J[p]=w>0?1:-1,u.push(J.x,J.y,J.z),h.push(et/R),h.push(1-tt/P),B+=1}}for(let tt=0;tt<P;tt++)for(let Z=0;Z<R;Z++){const et=d+Z+q*tt,Ct=d+Z+q*(tt+1),Ut=d+(Z+1)+q*(tt+1),kt=d+(Z+1)+q*tt;c.push(et,Ct,kt),c.push(Ct,Ut,kt),U+=6}a.addGroup(f,U,S),f+=U,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function hs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ke(i){const t={};for(let e=0;e<i.length;e++){const n=hs(i[e]);for(const s in n)t[s]=n[s]}return t}function Jh(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Su(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}const Hs={clone:hs,merge:Ke};var Qh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,td=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ue extends ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qh,this.fragmentShader=td,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hs(t.uniforms),this.uniformsGroups=Jh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class bu extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ri=new I,tc=new gt,ec=new gt;class vn extends bu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Va*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Va*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ri.x,ri.y).multiplyScalar(-t/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-t/ri.z)}getViewSize(t,e){return this.getViewBounds(t,tc,ec),e.subVectors(ec,tc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(uo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const qi=-90,$i=1;class ed extends xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new vn(qi,$i,t,e);s.layers=this.layers,this.add(s);const r=new vn(qi,$i,t,e);r.layers=this.layers,this.add(r);const o=new vn(qi,$i,t,e);o.layers=this.layers,this.add(o);const a=new vn(qi,$i,t,e);a.layers=this.layers,this.add(a);const c=new vn(qi,$i,t,e);c.layers=this.layers,this.add(c);const l=new vn(qi,$i,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Eu extends qe{constructor(t=[],e=ls,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class nd extends yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Eu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Jn(5,5,5),r=new Ue({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Kn});r.uniforms.tEquirect.value=e;const o=new Ft(s,r),a=e.minFilter;return e.minFilter===Ai&&(e.minFilter=Ln),new ed(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class ce extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const id={type:"move"};class Do{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(id)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class ul{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new pt(t),this.density=e}clone(){return new ul(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class sd extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class rd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ga,this.updateRanges=[],this.version=0,this.uuid=ai()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const je=new I;class Kr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=In(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=In(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=In(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=In(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=In(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new en(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Kr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class hl extends ui{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Yi;const ws=new I,ji=new I,Ki=new I,Zi=new gt,As=new gt,Tu=new he,ur=new I,Rs=new I,hr=new I,nc=new gt,Uo=new gt,ic=new gt;class wu extends xe{constructor(t=new hl){if(super(),this.isSprite=!0,this.type="Sprite",Yi===void 0){Yi=new Ee;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new rd(e,5);Yi.setIndex([0,1,2,0,2,3]),Yi.setAttribute("position",new Kr(n,3,0,!1)),Yi.setAttribute("uv",new Kr(n,2,3,!1))}this.geometry=Yi,this.material=t,this.center=new gt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ji.setFromMatrixScale(this.matrixWorld),Tu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ki.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ji.multiplyScalar(-Ki.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;dr(ur.set(-.5,-.5,0),Ki,o,ji,s,r),dr(Rs.set(.5,-.5,0),Ki,o,ji,s,r),dr(hr.set(.5,.5,0),Ki,o,ji,s,r),nc.set(0,0),Uo.set(1,0),ic.set(1,1);let a=t.ray.intersectTriangle(ur,Rs,hr,!1,ws);if(a===null&&(dr(Rs.set(-.5,.5,0),Ki,o,ji,s,r),Uo.set(0,1),a=t.ray.intersectTriangle(ur,hr,Rs,!1,ws),a===null))return;const c=t.ray.origin.distanceTo(ws);c<t.near||c>t.far||e.push({distance:c,point:ws.clone(),uv:xn.getInterpolation(ws,ur,Rs,hr,nc,Uo,ic,new gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function dr(i,t,e,n,s,r){Zi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(As.x=r*Zi.x-s*Zi.y,As.y=s*Zi.x+r*Zi.y):As.copy(Zi),i.copy(t),i.x+=As.x,i.y+=As.y,i.applyMatrix4(Tu)}class od extends qe{constructor(t=null,e=1,n=1,s,r,o,a,c,l=un,u=un,h,d){super(null,o,a,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class sc extends en{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ji=new he,rc=new he,fr=[],oc=new Ii,ad=new he,Cs=new Ft,Ps=new Li;class gi extends Ft{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new sc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ad)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ji),oc.copy(t.boundingBox).applyMatrix4(Ji),this.boundingBox.union(oc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ji),Ps.copy(t.boundingSphere).applyMatrix4(Ji),this.boundingSphere.union(Ps)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Cs.geometry=this.geometry,Cs.material=this.material,Cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ps.copy(this.boundingSphere),Ps.applyMatrix4(n),t.ray.intersectsSphere(Ps)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ji),rc.multiplyMatrices(n,Ji),Cs.matrixWorld=rc,Cs.raycast(t,fr);for(let o=0,a=fr.length;o<a;o++){const c=fr[o];c.instanceId=r,c.object=this,e.push(c)}fr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new sc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new od(new Float32Array(s*this.count),s,this.count,sl,Dn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const No=new I,ld=new I,cd=new Yt;class Mi{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=No.subVectors(n,e).cross(ld.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(No),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||cd.getNormalMatrix(t),s=this.coplanarPoint(No).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const _i=new Li,ud=new gt(.5,.5),pr=new I;class dl{constructor(t=new Mi,e=new Mi,n=new Mi,s=new Mi,r=new Mi,o=new Mi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],v=r[12],y=r[13],x=r[14],T=r[15];if(s[0].setComponents(l-o,f-u,p-g,T-v).normalize(),s[1].setComponents(l+o,f+u,p+g,T+v).normalize(),s[2].setComponents(l+a,f+h,p+_,T+y).normalize(),s[3].setComponents(l-a,f-h,p-_,T-y).normalize(),n)s[4].setComponents(c,d,m,x).normalize(),s[5].setComponents(l-c,f-d,p-m,T-x).normalize();else if(s[4].setComponents(l-c,f-d,p-m,T-x).normalize(),e===Un)s[5].setComponents(l+c,f+d,p+m,T+x).normalize();else if(e===Yr)s[5].setComponents(c,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(t){_i.center.set(0,0,0);const e=ud.distanceTo(t.center);return _i.radius=.7071067811865476+e,_i.applyMatrix4(t.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(pr.x=s.normal.x>0?t.max.x:t.min.x,pr.y=s.normal.y>0?t.max.y:t.min.y,pr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Wa extends ui{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Zr=new I,Jr=new I,ac=new he,Is=new no,mr=new Li,Oo=new I,lc=new I;class hd extends xe{constructor(t=new Ee,e=new Wa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Zr.fromBufferAttribute(e,s-1),Jr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Zr.distanceTo(Jr);t.setAttribute("lineDistance",new Jt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mr.copy(n.boundingSphere),mr.applyMatrix4(s),mr.radius+=r,t.ray.intersectsSphere(mr)===!1)return;ac.copy(s).invert(),Is.copy(t.ray).applyMatrix4(ac);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){const p=u.getX(_),v=u.getX(_+1),y=gr(this,t,Is,c,p,v,_);y&&e.push(y)}if(this.isLineLoop){const _=u.getX(g-1),m=u.getX(f),p=gr(this,t,Is,c,_,m,g-1);p&&e.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){const p=gr(this,t,Is,c,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=gr(this,t,Is,c,g-1,f,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function gr(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(Zr.fromBufferAttribute(a,s),Jr.fromBufferAttribute(a,r),e.distanceSqToSegment(Zr,Jr,Oo,lc)>n)return;Oo.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Oo);if(!(l<t.near||l>t.far))return{distance:l,point:lc.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}class Xa extends ui{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const cc=new he,qa=new no,_r=new Li,vr=new I;class uc extends xe{constructor(t=new Ee,e=new Xa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(s),_r.radius+=r,t.ray.intersectsSphere(_r)===!1)return;cc.copy(s).invert(),qa.copy(t.ray).applyMatrix4(cc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,_=f;g<_;g++){const m=l.getX(g);vr.fromBufferAttribute(h,m),hc(vr,m,c,s,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,_=f;g<_;g++)vr.fromBufferAttribute(h,g),hc(vr,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function hc(i,t,e,n,s,r,o){const a=qa.distanceSqToPoint(i);if(a<e){const c=new I;qa.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class ps extends qe{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Au extends qe{constructor(t,e,n=Ci,s,r,o,a=un,c=un,l,u=Bs,h=1){if(u!==Bs&&u!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:h};super(d,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ll(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ru extends qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class fl extends Ee{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new I,u=new gt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const f=n+h/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(a,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class hn extends Ee{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Jt(h,3)),this.setAttribute("normal",new Jt(d,3)),this.setAttribute("uv",new Jt(f,2));function v(){const x=new I,T=new I;let w=0;const R=(e-t)/n;for(let P=0;P<=r;P++){const S=[],b=P/r,L=b*(e-t)+t;for(let O=0;O<=s;O++){const H=O/s,$=H*c+a,q=Math.sin($),k=Math.cos($);T.x=L*q,T.y=-b*n+m,T.z=L*k,h.push(T.x,T.y,T.z),x.set(q,R,k).normalize(),d.push(x.x,x.y,x.z),f.push(H,1-b),S.push(g++)}_.push(S)}for(let P=0;P<s;P++)for(let S=0;S<r;S++){const b=_[S][P],L=_[S+1][P],O=_[S+1][P+1],H=_[S][P+1];(t>0||S!==0)&&(u.push(b,L,H),w+=3),(e>0||S!==r-1)&&(u.push(L,O,H),w+=3)}l.addGroup(p,w,0),p+=w}function y(x){const T=g,w=new gt,R=new I;let P=0;const S=x===!0?t:e,b=x===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),g++;const L=g;for(let O=0;O<=s;O++){const $=O/s*c+a,q=Math.cos($),k=Math.sin($);R.x=S*k,R.y=m*b,R.z=S*q,h.push(R.x,R.y,R.z),d.push(0,b,0),w.x=q*.5+.5,w.y=k*.5*b+.5,f.push(w.x,w.y),g++}for(let O=0;O<s;O++){const H=T+O,$=L+O;x===!0?u.push($,$+1,H):u.push($+1,$,H),P+=3}l.addGroup(p,P,x===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ms extends hn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new ms(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Vs extends Ee{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const y=new I,x=new I,T=new I;for(let w=0;w<e.length;w+=3)f(e[w+0],y),f(e[w+1],x),f(e[w+2],T),c(y,x,T,v)}function c(v,y,x,T){const w=T+1,R=[];for(let P=0;P<=w;P++){R[P]=[];const S=v.clone().lerp(x,P/w),b=y.clone().lerp(x,P/w),L=w-P;for(let O=0;O<=L;O++)O===0&&P===w?R[P][O]=S:R[P][O]=S.clone().lerp(b,O/L)}for(let P=0;P<w;P++)for(let S=0;S<2*(w-P)-1;S++){const b=Math.floor(S/2);S%2===0?(d(R[P][b+1]),d(R[P+1][b]),d(R[P][b])):(d(R[P][b+1]),d(R[P+1][b+1]),d(R[P+1][b]))}}function l(v){const y=new I;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(v),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function u(){const v=new I;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];const x=m(v)/2/Math.PI+.5,T=p(v)/Math.PI+.5;o.push(x,1-T)}g(),h()}function h(){for(let v=0;v<o.length;v+=6){const y=o[v+0],x=o[v+2],T=o[v+4],w=Math.max(y,x,T),R=Math.min(y,x,T);w>.9&&R<.1&&(y<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,y){const x=v*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function g(){const v=new I,y=new I,x=new I,T=new I,w=new gt,R=new gt,P=new gt;for(let S=0,b=0;S<r.length;S+=9,b+=6){v.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),w.set(o[b+0],o[b+1]),R.set(o[b+2],o[b+3]),P.set(o[b+4],o[b+5]),T.copy(v).add(y).add(x).divideScalar(3);const L=m(T);_(w,b+0,v,L),_(R,b+2,y,L),_(P,b+4,x,L)}}function _(v,y,x,T){T<0&&v.x===1&&(o[y]=v.x-1),x.x===0&&x.z===0&&(o[y]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vs(t.vertices,t.indices,t.radius,t.details)}}class pl extends Vs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new pl(t.radius,t.detail)}}class dd{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new gt:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new I,s=[],r=[],o=[],a=new I,c=new he;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Kt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Kt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function ml(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const xr=new I,Fo=new ml,Bo=new ml,zo=new ml;class fd extends dd{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(xr.subVectors(s[0],s[1]).add(s[0]),l=xr);const h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(xr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=xr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Fo.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,_,m),Bo.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,_,m),zo.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(Fo.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),Bo.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),zo.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(Fo.calc(c),Bo.calc(c),zo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class gl extends Vs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new gl(t.radius,t.detail)}}class _l extends Ee{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Kt(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],u=1/e,h=new I,d=new gt,f=new I,g=new I,_=new I;let m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let v=0;v<=e;v++){const y=n+v*u*s,x=Math.sin(y),T=Math.cos(y);for(let w=0;w<=t.length-1;w++){h.x=t[w].x*x,h.y=t[w].y,h.z=t[w].x*T,o.push(h.x,h.y,h.z),d.x=v/e,d.y=w/(t.length-1),a.push(d.x,d.y);const R=c[3*w+0]*x,P=c[3*w+1],S=c[3*w+0]*T;l.push(R,P,S)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){const x=y+v*t.length,T=x,w=x+t.length,R=x+t.length+1,P=x+1;r.push(T,w,P),r.push(R,P,w)}this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("uv",new Jt(a,2)),this.setAttribute("normal",new Jt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _l(t.points,t.segments,t.phiStart,t.phiLength)}}class Qr extends Vs{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Qr(t.radius,t.detail)}}class Di extends Ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,d=e/c,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){const v=p*d-o;for(let y=0;y<l;y++){const x=y*h-r;g.push(x,-v,0),_.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){const y=v+l*p,x=v+l*(p+1),T=v+1+l*(p+1),w=v+1+l*p;f.push(y,x,w),f.push(x,T,w)}this.setIndex(f),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(_,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Di(t.width,t.height,t.widthSegments,t.heightSegments)}}class Pi extends Ee{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],u=[];let h=t;const d=(e-t)/s,f=new I,g=new gt;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const p=r+m/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,u.push(g.x,g.y)}h+=d}for(let _=0;_<s;_++){const m=_*(n+1);for(let p=0;p<n;p++){const v=p+m,y=v,x=v+n+1,T=v+n+2,w=v+1;a.push(y,x,w),a.push(x,T,w)}}this.setIndex(a),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(l,3)),this.setAttribute("uv",new Jt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pi(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Qn extends Ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new I,d=new I,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const v=[],y=p/n;let x=0;p===0&&o===0?x=.5/e:p===n&&c===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const w=T/e;h.x=-t*Math.cos(s+w*r)*Math.sin(o+y*a),h.y=t*Math.cos(o+y*a),h.z=t*Math.sin(s+w*r)*Math.sin(o+y*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),m.push(w+x,1-y),v.push(l++)}u.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){const y=u[p][v+1],x=u[p][v],T=u[p+1][v],w=u[p+1][v+1];(p!==0||o>0)&&f.push(y,x,w),(p!==n-1||c<Math.PI)&&f.push(x,T,w)}this.setIndex(f),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(_,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class li extends Ee{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],u=new I,h=new I,d=new I;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const _=g/s*r,m=f/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(_),h.y=(t+e*Math.cos(m))*Math.sin(_),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,v=(s+1)*f+g;o.push(_,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new li(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class pd extends Ue{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class He extends ui{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mu,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class md extends ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class gd extends ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class vl extends xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class _d extends vl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ko=new he,dc=new I,fc=new I;class vd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dl,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;dc.setFromMatrixPosition(t.matrixWorld),e.position.copy(dc),fc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fc),e.updateMatrixWorld(),ko.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ko,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ko)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class xl extends bu{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class xd extends vd{constructor(){super(new xl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class pc extends vl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new xd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class yd extends vl{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Md extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Sd{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const mc=new he;class bd{constructor(t,e,n=0,s=1/0){this.ray=new no(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new cl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return mc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mc),this}intersectObject(t,e=!0,n=[]){return $a(t,this,n,e),n.sort(gc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)$a(t[s],this,n,e);return n.sort(gc),n}}function gc(i,t){return i.distance-t.distance}function $a(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)$a(r[o],t,e,!0)}}function _c(i,t,e,n){const s=Ed(n);switch(e){case du:return i*t;case sl:return i*t/s.components*s.byteLength;case rl:return i*t/s.components*s.byteLength;case pu:return i*t*2/s.components*s.byteLength;case ol:return i*t*2/s.components*s.byteLength;case fu:return i*t*3/s.components*s.byteLength;case Tn:return i*t*4/s.components*s.byteLength;case al:return i*t*4/s.components*s.byteLength;case Fr:case Br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zr:case kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ma:case _a:return Math.max(i,16)*Math.max(t,8)/4;case pa:case ga:return Math.max(i,8)*Math.max(t,8)/2;case va:case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ba:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ea:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case wa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Aa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ra:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ca:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case La:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Da:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ua:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Na:case Oa:case Fa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ba:case za:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ka:case Ha:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ed(i){switch(i){case Bn:case lu:return{byteLength:1,components:1};case Os:case cu:case On:return{byteLength:2,components:1};case nl:case il:return{byteLength:2,components:4};case Ci:case el:case Dn:return{byteLength:4,components:1};case uu:case hu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qa);function Cu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Td(i){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const _=h[f];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var wd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ad=`#ifdef USE_ALPHAHASH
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
#endif`,Rd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Id=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ld=`#ifdef USE_AOMAP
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
#endif`,Dd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ud=`#ifdef USE_BATCHING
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
#endif`,Nd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Od=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zd=`#ifdef USE_IRIDESCENCE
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
#endif`,kd=`#ifdef USE_BUMPMAP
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
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$d=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jd=`#define PI 3.141592653589793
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
} // validated`,Kd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zd=`vec3 transformedNormal = objectNormal;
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
#endif`,Jd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ef=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nf="gl_FragColor = linearToOutputTexel( gl_FragColor );",sf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rf=`#ifdef USE_ENVMAP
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
#endif`,of=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,af=`#ifdef USE_ENVMAP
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
#endif`,lf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cf=`#ifdef USE_ENVMAP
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
#endif`,uf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,df=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ff=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pf=`#ifdef USE_GRADIENTMAP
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
}`,mf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vf=`uniform bool receiveShadow;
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
#endif`,xf=`#ifdef USE_ENVMAP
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
#endif`,yf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ef=`PhysicalMaterial material;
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
#endif`,Tf=`struct PhysicalMaterial {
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
}`,wf=`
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
#endif`,Af=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,If=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Df=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Uf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Of=`#if defined( USE_POINTS_UV )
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
#endif`,Ff=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gf=`#ifdef USE_MORPHTARGETS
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
#endif`,Vf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$f=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jf=`#ifdef USE_NORMALMAP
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
#endif`,Kf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ep=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,np=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ip=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,op=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ap=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,up=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hp=`float getShadowMask() {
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
}`,dp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fp=`#ifdef USE_SKINNING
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
#endif`,pp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mp=`#ifdef USE_SKINNING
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
#endif`,gp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_p=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yp=`#ifdef USE_TRANSMISSION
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
#endif`,Mp=`#ifdef USE_TRANSMISSION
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
#endif`,Sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const wp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ap=`uniform sampler2D t2D;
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
}`,Rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ip=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lp=`#include <common>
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
}`,Dp=`#if DEPTH_PACKING == 3200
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
}`,Up=`#define DISTANCE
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
}`,Np=`#define DISTANCE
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
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bp=`uniform float scale;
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
}`,zp=`uniform vec3 diffuse;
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
}`,kp=`#include <common>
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
}`,Hp=`uniform vec3 diffuse;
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
}`,Gp=`#define LAMBERT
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
}`,Vp=`#define LAMBERT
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
}`,Wp=`#define MATCAP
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
}`,Xp=`#define MATCAP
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
}`,qp=`#define NORMAL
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
}`,$p=`#define NORMAL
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
}`,Yp=`#define PHONG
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
}`,jp=`#define PHONG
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
}`,Kp=`#define STANDARD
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
}`,Zp=`#define STANDARD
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
}`,Jp=`#define TOON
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
}`,Qp=`#define TOON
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
}`,tm=`uniform float size;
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
}`,em=`uniform vec3 diffuse;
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
}`,nm=`#include <common>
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
}`,im=`uniform vec3 color;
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
}`,sm=`uniform float rotation;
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
}`,rm=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:wd,alphahash_pars_fragment:Ad,alphamap_fragment:Rd,alphamap_pars_fragment:Cd,alphatest_fragment:Pd,alphatest_pars_fragment:Id,aomap_fragment:Ld,aomap_pars_fragment:Dd,batching_pars_vertex:Ud,batching_vertex:Nd,begin_vertex:Od,beginnormal_vertex:Fd,bsdfs:Bd,iridescence_fragment:zd,bumpmap_pars_fragment:kd,clipping_planes_fragment:Hd,clipping_planes_pars_fragment:Gd,clipping_planes_pars_vertex:Vd,clipping_planes_vertex:Wd,color_fragment:Xd,color_pars_fragment:qd,color_pars_vertex:$d,color_vertex:Yd,common:jd,cube_uv_reflection_fragment:Kd,defaultnormal_vertex:Zd,displacementmap_pars_vertex:Jd,displacementmap_vertex:Qd,emissivemap_fragment:tf,emissivemap_pars_fragment:ef,colorspace_fragment:nf,colorspace_pars_fragment:sf,envmap_fragment:rf,envmap_common_pars_fragment:of,envmap_pars_fragment:af,envmap_pars_vertex:lf,envmap_physical_pars_fragment:xf,envmap_vertex:cf,fog_vertex:uf,fog_pars_vertex:hf,fog_fragment:df,fog_pars_fragment:ff,gradientmap_pars_fragment:pf,lightmap_pars_fragment:mf,lights_lambert_fragment:gf,lights_lambert_pars_fragment:_f,lights_pars_begin:vf,lights_toon_fragment:yf,lights_toon_pars_fragment:Mf,lights_phong_fragment:Sf,lights_phong_pars_fragment:bf,lights_physical_fragment:Ef,lights_physical_pars_fragment:Tf,lights_fragment_begin:wf,lights_fragment_maps:Af,lights_fragment_end:Rf,logdepthbuf_fragment:Cf,logdepthbuf_pars_fragment:Pf,logdepthbuf_pars_vertex:If,logdepthbuf_vertex:Lf,map_fragment:Df,map_pars_fragment:Uf,map_particle_fragment:Nf,map_particle_pars_fragment:Of,metalnessmap_fragment:Ff,metalnessmap_pars_fragment:Bf,morphinstance_vertex:zf,morphcolor_vertex:kf,morphnormal_vertex:Hf,morphtarget_pars_vertex:Gf,morphtarget_vertex:Vf,normal_fragment_begin:Wf,normal_fragment_maps:Xf,normal_pars_fragment:qf,normal_pars_vertex:$f,normal_vertex:Yf,normalmap_pars_fragment:jf,clearcoat_normal_fragment_begin:Kf,clearcoat_normal_fragment_maps:Zf,clearcoat_pars_fragment:Jf,iridescence_pars_fragment:Qf,opaque_fragment:tp,packing:ep,premultiplied_alpha_fragment:np,project_vertex:ip,dithering_fragment:sp,dithering_pars_fragment:rp,roughnessmap_fragment:op,roughnessmap_pars_fragment:ap,shadowmap_pars_fragment:lp,shadowmap_pars_vertex:cp,shadowmap_vertex:up,shadowmask_pars_fragment:hp,skinbase_vertex:dp,skinning_pars_vertex:fp,skinning_vertex:pp,skinnormal_vertex:mp,specularmap_fragment:gp,specularmap_pars_fragment:_p,tonemapping_fragment:vp,tonemapping_pars_fragment:xp,transmission_fragment:yp,transmission_pars_fragment:Mp,uv_pars_fragment:Sp,uv_pars_vertex:bp,uv_vertex:Ep,worldpos_vertex:Tp,background_vert:wp,background_frag:Ap,backgroundCube_vert:Rp,backgroundCube_frag:Cp,cube_vert:Pp,cube_frag:Ip,depth_vert:Lp,depth_frag:Dp,distanceRGBA_vert:Up,distanceRGBA_frag:Np,equirect_vert:Op,equirect_frag:Fp,linedashed_vert:Bp,linedashed_frag:zp,meshbasic_vert:kp,meshbasic_frag:Hp,meshlambert_vert:Gp,meshlambert_frag:Vp,meshmatcap_vert:Wp,meshmatcap_frag:Xp,meshnormal_vert:qp,meshnormal_frag:$p,meshphong_vert:Yp,meshphong_frag:jp,meshphysical_vert:Kp,meshphysical_frag:Zp,meshtoon_vert:Jp,meshtoon_frag:Qp,points_vert:tm,points_frag:em,shadow_vert:nm,shadow_frag:im,sprite_vert:sm,sprite_frag:rm},dt={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Cn={basic:{uniforms:Ke([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Ke([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new pt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Ke([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Ke([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Ke([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new pt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Ke([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Ke([dt.points,dt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Ke([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Ke([dt.common,dt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Ke([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Ke([dt.sprite,dt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:Ke([dt.common,dt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:Ke([dt.lights,dt.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Cn.physical={uniforms:Ke([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const yr={r:0,b:0,g:0},vi=new zn,om=new he;function am(i,t,e,n,s,r,o){const a=new pt(0);let c=r===!0?0:1,l,u,h=null,d=0,f=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function _(y){let x=!1;const T=g(y);T===null?p(a,c):T&&T.isColor&&(p(T,1),x=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,x){const T=g(x);T&&(T.isCubeTexture||T.mapping===eo)?(u===void 0&&(u=new Ft(new Jn(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:hs(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),vi.copy(x.backgroundRotation),vi.x*=-1,vi.y*=-1,vi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(om.makeRotationFromEuler(vi)),u.material.toneMapped=ee.getTransfer(T.colorSpace)!==le,(h!==T||d!==T.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=T,d=T.version,f=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Ft(new Di(2,2),new Ue({name:"BackgroundMaterial",uniforms:hs(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ee.getTransfer(T.colorSpace)!==le,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||d!==T.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=T,d=T.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,x){y.getRGB(yr,Su(i)),n.buffers.color.setClear(yr.r,yr.g,yr.b,x,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:_,addToRenderList:m,dispose:v}}function lm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(b,L,O,H,$){let q=!1;const k=h(H,O,L);r!==k&&(r=k,l(r.object)),q=f(b,H,O,$),q&&g(b,H,O,$),$!==null&&t.update($,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,x(b,L,O,H),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function h(b,L,O){const H=O.wireframe===!0;let $=n[b.id];$===void 0&&($={},n[b.id]=$);let q=$[L.id];q===void 0&&(q={},$[L.id]=q);let k=q[H];return k===void 0&&(k=d(c()),q[H]=k),k}function d(b){const L=[],O=[],H=[];for(let $=0;$<e;$++)L[$]=0,O[$]=0,H[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:H,object:b,attributes:{},index:null}}function f(b,L,O,H){const $=r.attributes,q=L.attributes;let k=0;const B=O.getAttributes();for(const U in B)if(B[U].location>=0){const tt=$[U];let Z=q[U];if(Z===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor)),tt===void 0||tt.attribute!==Z||Z&&tt.data!==Z.data)return!0;k++}return r.attributesNum!==k||r.index!==H}function g(b,L,O,H){const $={},q=L.attributes;let k=0;const B=O.getAttributes();for(const U in B)if(B[U].location>=0){let tt=q[U];tt===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(tt=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(tt=b.instanceColor));const Z={};Z.attribute=tt,tt&&tt.data&&(Z.data=tt.data),$[U]=Z,k++}r.attributes=$,r.attributesNum=k,r.index=H}function _(){const b=r.newAttributes;for(let L=0,O=b.length;L<O;L++)b[L]=0}function m(b){p(b,0)}function p(b,L){const O=r.newAttributes,H=r.enabledAttributes,$=r.attributeDivisors;O[b]=1,H[b]===0&&(i.enableVertexAttribArray(b),H[b]=1),$[b]!==L&&(i.vertexAttribDivisor(b,L),$[b]=L)}function v(){const b=r.newAttributes,L=r.enabledAttributes;for(let O=0,H=L.length;O<H;O++)L[O]!==b[O]&&(i.disableVertexAttribArray(O),L[O]=0)}function y(b,L,O,H,$,q,k){k===!0?i.vertexAttribIPointer(b,L,O,$,q):i.vertexAttribPointer(b,L,O,H,$,q)}function x(b,L,O,H){_();const $=H.attributes,q=O.getAttributes(),k=L.defaultAttributeValues;for(const B in q){const U=q[B];if(U.location>=0){let J=$[B];if(J===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(J=b.instanceColor)),J!==void 0){const tt=J.normalized,Z=J.itemSize,et=t.get(J);if(et===void 0)continue;const Ct=et.buffer,Ut=et.type,kt=et.bytesPerElement,G=Ut===i.INT||Ut===i.UNSIGNED_INT||J.gpuType===el;if(J.isInterleavedBufferAttribute){const K=J.data,st=K.stride,Mt=J.offset;if(K.isInstancedInterleavedBuffer){for(let _t=0;_t<U.locationSize;_t++)p(U.location+_t,K.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let _t=0;_t<U.locationSize;_t++)m(U.location+_t);i.bindBuffer(i.ARRAY_BUFFER,Ct);for(let _t=0;_t<U.locationSize;_t++)y(U.location+_t,Z/U.locationSize,Ut,tt,st*kt,(Mt+Z/U.locationSize*_t)*kt,G)}else{if(J.isInstancedBufferAttribute){for(let K=0;K<U.locationSize;K++)p(U.location+K,J.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let K=0;K<U.locationSize;K++)m(U.location+K);i.bindBuffer(i.ARRAY_BUFFER,Ct);for(let K=0;K<U.locationSize;K++)y(U.location+K,Z/U.locationSize,Ut,tt,Z*kt,Z/U.locationSize*K*kt,G)}}else if(k!==void 0){const tt=k[B];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(U.location,tt);break;case 3:i.vertexAttrib3fv(U.location,tt);break;case 4:i.vertexAttrib4fv(U.location,tt);break;default:i.vertexAttrib1fv(U.location,tt)}}}}v()}function T(){P();for(const b in n){const L=n[b];for(const O in L){const H=L[O];for(const $ in H)u(H[$].object),delete H[$];delete L[O]}delete n[b]}}function w(b){if(n[b.id]===void 0)return;const L=n[b.id];for(const O in L){const H=L[O];for(const $ in H)u(H[$].object),delete H[$];delete L[O]}delete n[b.id]}function R(b){for(const L in n){const O=n[L];if(O[b.id]===void 0)continue;const H=O[b.id];for(const $ in H)u(H[$].object),delete H[$];delete O[b.id]}}function P(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function cm(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];e.update(f,n,1)}function c(l,u,h,d){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*d[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function um(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Tn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const P=R===On&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Bn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Dn&&!P)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:T,maxSamples:w}}function hm(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Mi,a=new Yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{const v=r?0:n,y=v*4;let x=p.clippingState||null;c.value=x,x=u(g,d,y,f);for(let T=0;T!==y;++T)x[T]=e[T];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=f+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=f;y!==_;++y,x+=4)o.copy(h[y]).applyMatrix4(v,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function dm(i){let t=new WeakMap;function e(o,a){return a===Xr?o.mapping=ls:a===da&&(o.mapping=cs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Xr||a===da)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new nd(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const ns=4,vc=[.125,.215,.35,.446,.526,.582],Ei=20,Ho=new xl,xc=new pt;let Go=null,Vo=0,Wo=0,Xo=!1;const Si=(1+Math.sqrt(5))/2,Qi=1/Si,yc=[new I(-Si,Qi,0),new I(Si,Qi,0),new I(-Qi,0,Si),new I(Qi,0,Si),new I(0,Si,-Qi),new I(0,Si,Qi),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],fm=new I;class Ya{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=fm}=r;Go=this._renderer.getRenderTarget(),Vo=this._renderer.getActiveCubeFace(),Wo=this._renderer.getActiveMipmapLevel(),Xo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Go,Vo,Wo),this._renderer.xr.enabled=Xo,t.scissorTest=!1,Mr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ls||t.mapping===cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Go=this._renderer.getRenderTarget(),Vo=this._renderer.getActiveCubeFace(),Wo=this._renderer.getActiveMipmapLevel(),Xo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:On,format:Tn,colorSpace:us,depthBuffer:!1},s=Mc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=pm(r)),this._blurMaterial=mm(r,t,e)}return s}_compileMaterial(t){const e=new Ft(this._lodPlanes[0],t);this._renderer.compile(e,Ho)}_sceneToCubeUV(t,e,n,s,r){const c=new vn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(xc),h.toneMapping=oi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const _=new dn({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),m=new Ft(new Jn,_);let p=!1;const v=t.background;v?v.isColor&&(_.color.copy(v),t.background=null,p=!0):(_.color.copy(xc),p=!0);for(let y=0;y<6;y++){const x=y%3;x===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):x===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));const T=this._cubeSize;Mr(s,x*T,y>2?T:0,T,T),h.setRenderTarget(s),p&&h.render(m,c),h.render(t,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ls||t.mapping===cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ft(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Mr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Ho)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=yc[(s-r-1)%yc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Ft(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ei-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):Ei;m>Ei&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ei}`);const p=[];let v=0;for(let R=0;R<Ei;++R){const P=R/_,S=Math.exp(-P*P/2);p.push(S),R===0?v+=S:R<m&&(v+=2*S)}for(let R=0;R<p.length;R++)p[R]=p[R]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;const x=this._sizeLods[s],T=3*x*(s>y-ns?s-y+ns:0),w=4*(this._cubeSize-x);Mr(e,T,w,3*x,2*x),c.setRenderTarget(e),c.render(h,Ho)}}function pm(i){const t=[],e=[],n=[];let s=i;const r=i-ns+1+vc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-ns?c=vc[o-i+ns-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,_=3,m=2,p=1,v=new Float32Array(_*g*f),y=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let w=0;w<f;w++){const R=w%3*2/3-1,P=w>2?0:-1,S=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];v.set(S,_*g*w),y.set(d,m*g*w);const b=[w,w,w,w,w,w];x.set(b,p*g*w)}const T=new Ee;T.setAttribute("position",new en(v,_)),T.setAttribute("uv",new en(y,m)),T.setAttribute("faceIndex",new en(x,p)),t.push(T),s>ns&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Mc(i,t,e){const n=new yn(i,t,e);return n.texture.mapping=eo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Mr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function mm(i,t,e){const n=new Float32Array(Ei),s=new I(0,1,0);return new Ue({name:"SphericalGaussianBlur",defines:{n:Ei,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yl(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Sc(){return new Ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yl(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function bc(){return new Ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function yl(){return`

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
	`}function gm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Xr||c===da,u=c===ls||c===cs;if(l||u){let h=t.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Ya(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new Ya(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function _m(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ks("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function vm(i,t,e,n){const s={},r=new WeakMap;function o(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(h){const d=h.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(h){const d=[],f=h.index,g=h.attributes.position;let _=0;if(f!==null){const v=f.array;_=f.version;for(let y=0,x=v.length;y<x;y+=3){const T=v[y+0],w=v[y+1],R=v[y+2];d.push(T,w,w,R,R,T)}}else if(g!==void 0){const v=g.array;_=g.version;for(let y=0,x=v.length/3-1;y<x;y+=3){const T=y+0,w=y+1,R=y+2;d.push(T,w,w,R,R,T)}}else return;const m=new(_u(d)?Mu:yu)(d,1);m.version=_;const p=r.get(h);p&&t.remove(p),r.set(h,m)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function xm(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function u(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function h(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*_[v];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function ym(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Mm(i,t,e){const n=new WeakMap,s=new we;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let b=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var f=b;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),m===!0&&(x=3);let T=a.attributes.position.count*x,w=1;T>t.maxTextureSize&&(w=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const R=new Float32Array(T*w*4*h),P=new vu(R,T,w,h);P.type=Dn,P.needsUpdate=!0;const S=x*4;for(let L=0;L<h;L++){const O=p[L],H=v[L],$=y[L],q=T*w*4*L;for(let k=0;k<O.count;k++){const B=k*S;g===!0&&(s.fromBufferAttribute(O,k),R[q+B+0]=s.x,R[q+B+1]=s.y,R[q+B+2]=s.z,R[q+B+3]=0),_===!0&&(s.fromBufferAttribute(H,k),R[q+B+4]=s.x,R[q+B+5]=s.y,R[q+B+6]=s.z,R[q+B+7]=0),m===!0&&(s.fromBufferAttribute($,k),R[q+B+8]=s.x,R[q+B+9]=s.y,R[q+B+10]=s.z,R[q+B+11]=$.itemSize===4?s.w:1)}}d={count:h,texture:P,size:new gt(T,w)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Sm(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const Pu=new qe,Ec=new Au(1,1),Iu=new vu,Lu=new kh,Du=new Eu,Tc=[],wc=[],Ac=new Float32Array(16),Rc=new Float32Array(9),Cc=new Float32Array(4);function gs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Tc[s];if(r===void 0&&(r=new Float32Array(s),Tc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Oe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function io(i,t){let e=wc[t];e===void 0&&(e=new Int32Array(t),wc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function bm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Em(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Oe(e,t)}}function Tm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Oe(e,t)}}function wm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Oe(e,t)}}function Am(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Ne(e,n))return;Cc.set(n),i.uniformMatrix2fv(this.addr,!1,Cc),Oe(e,n)}}function Rm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Ne(e,n))return;Rc.set(n),i.uniformMatrix3fv(this.addr,!1,Rc),Oe(e,n)}}function Cm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Ne(e,n))return;Ac.set(n),i.uniformMatrix4fv(this.addr,!1,Ac),Oe(e,n)}}function Pm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Im(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Oe(e,t)}}function Lm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Oe(e,t)}}function Dm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Oe(e,t)}}function Um(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Nm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Oe(e,t)}}function Om(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Oe(e,t)}}function Fm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Oe(e,t)}}function Bm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ec.compareFunction=gu,r=Ec):r=Pu,e.setTexture2D(t||r,s)}function zm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Lu,s)}function km(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Du,s)}function Hm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Iu,s)}function Gm(i){switch(i){case 5126:return bm;case 35664:return Em;case 35665:return Tm;case 35666:return wm;case 35674:return Am;case 35675:return Rm;case 35676:return Cm;case 5124:case 35670:return Pm;case 35667:case 35671:return Im;case 35668:case 35672:return Lm;case 35669:case 35673:return Dm;case 5125:return Um;case 36294:return Nm;case 36295:return Om;case 36296:return Fm;case 35678:case 36198:case 36298:case 36306:case 35682:return Bm;case 35679:case 36299:case 36307:return zm;case 35680:case 36300:case 36308:case 36293:return km;case 36289:case 36303:case 36311:case 36292:return Hm}}function Vm(i,t){i.uniform1fv(this.addr,t)}function Wm(i,t){const e=gs(t,this.size,2);i.uniform2fv(this.addr,e)}function Xm(i,t){const e=gs(t,this.size,3);i.uniform3fv(this.addr,e)}function qm(i,t){const e=gs(t,this.size,4);i.uniform4fv(this.addr,e)}function $m(i,t){const e=gs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ym(i,t){const e=gs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function jm(i,t){const e=gs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Km(i,t){i.uniform1iv(this.addr,t)}function Zm(i,t){i.uniform2iv(this.addr,t)}function Jm(i,t){i.uniform3iv(this.addr,t)}function Qm(i,t){i.uniform4iv(this.addr,t)}function t0(i,t){i.uniform1uiv(this.addr,t)}function e0(i,t){i.uniform2uiv(this.addr,t)}function n0(i,t){i.uniform3uiv(this.addr,t)}function i0(i,t){i.uniform4uiv(this.addr,t)}function s0(i,t,e){const n=this.cache,s=t.length,r=io(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Pu,r[o])}function r0(i,t,e){const n=this.cache,s=t.length,r=io(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Lu,r[o])}function o0(i,t,e){const n=this.cache,s=t.length,r=io(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Du,r[o])}function a0(i,t,e){const n=this.cache,s=t.length,r=io(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Iu,r[o])}function l0(i){switch(i){case 5126:return Vm;case 35664:return Wm;case 35665:return Xm;case 35666:return qm;case 35674:return $m;case 35675:return Ym;case 35676:return jm;case 5124:case 35670:return Km;case 35667:case 35671:return Zm;case 35668:case 35672:return Jm;case 35669:case 35673:return Qm;case 5125:return t0;case 36294:return e0;case 36295:return n0;case 36296:return i0;case 35678:case 36198:case 36298:case 36306:case 35682:return s0;case 35679:case 36299:case 36307:return r0;case 35680:case 36300:case 36308:case 36293:return o0;case 36289:case 36303:case 36311:case 36292:return a0}}class c0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Gm(e.type)}}class u0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=l0(e.type)}}class h0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const qo=/(\w+)(\])?(\[|\.)?/g;function Pc(i,t){i.seq.push(t),i.map[t.id]=t}function d0(i,t,e){const n=i.name,s=n.length;for(qo.lastIndex=0;;){const r=qo.exec(n),o=qo.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Pc(e,l===void 0?new c0(a,i,t):new u0(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new h0(a),Pc(e,h)),e=h}}}class Hr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);d0(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Ic(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const f0=37297;let p0=0;function m0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Lc=new Yt;function g0(i){ee._getMatrix(Lc,ee.workingColorSpace,i);const t=`mat3( ${Lc.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case $r:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Dc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+m0(i.getShaderSource(t),a)}else return r}function _0(i,t){const e=g0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function v0(i,t){let e;switch(t){case eu:e="Linear";break;case nu:e="Reinhard";break;case iu:e="Cineon";break;case tl:e="ACESFilmic";break;case ru:e="AgX";break;case ou:e="Neutral";break;case su:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Sr=new I;function x0(){ee.getLuminanceCoefficients(Sr);const i=Sr.x.toFixed(4),t=Sr.y.toFixed(4),e=Sr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Us).join(`
`)}function M0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function S0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Us(i){return i!==""}function Uc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const b0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ja(i){return i.replace(b0,T0)}const E0=new Map;function T0(i,t){let e=jt[t];if(e===void 0){const n=E0.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ja(e)}const w0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Oc(i){return i.replace(w0,A0)}function A0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function R0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Jc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Qc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Yn&&(t="SHADOWMAP_TYPE_VSM"),t}function C0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ls:case cs:t="ENVMAP_TYPE_CUBE";break;case eo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function P0(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===cs&&(t="ENVMAP_MODE_REFRACTION"),t}function I0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case tu:t="ENVMAP_BLENDING_MULTIPLY";break;case xh:t="ENVMAP_BLENDING_MIX";break;case yh:t="ENVMAP_BLENDING_ADD";break}return t}function L0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function D0(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=R0(e),l=C0(e),u=P0(e),h=I0(e),d=L0(e),f=y0(e),g=M0(r),_=s.createProgram();let m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Us).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Us).join(`
`),p.length>0&&(p+=`
`)):(m=[Fc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Us).join(`
`),p=[Fc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==oi?"#define TONE_MAPPING":"",e.toneMapping!==oi?jt.tonemapping_pars_fragment:"",e.toneMapping!==oi?v0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,_0("linearToOutputTexel",e.outputColorSpace),x0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Us).join(`
`)),o=ja(o),o=Uc(o,e),o=Nc(o,e),a=ja(a),a=Uc(a,e),a=Nc(a,e),o=Oc(o),a=Oc(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=v+m+o,x=v+p+a,T=Ic(s,s.VERTEX_SHADER,y),w=Ic(s,s.FRAGMENT_SHADER,x);s.attachShader(_,T),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(L){if(i.debug.checkShaderErrors){const O=s.getProgramInfoLog(_)||"",H=s.getShaderInfoLog(T)||"",$=s.getShaderInfoLog(w)||"",q=O.trim(),k=H.trim(),B=$.trim();let U=!0,J=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,T,w);else{const tt=Dc(s,T,"vertex"),Z=Dc(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+q+`
`+tt+`
`+Z)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(k===""||B==="")&&(J=!1);J&&(L.diagnostics={runnable:U,programLog:q,vertexShader:{log:k,prefix:m},fragmentShader:{log:B,prefix:p}})}s.deleteShader(T),s.deleteShader(w),P=new Hr(s,_),S=S0(s,_)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,f0)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=p0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=w,this}let U0=0;class N0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new O0(t),e.set(t,n)),n}}class O0{constructor(t){this.id=U0++,this.code=t,this.usedTimes=0}}function F0(i,t,e,n,s,r,o){const a=new cl,c=new N0,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,b,L,O,H){const $=O.fog,q=H.geometry,k=S.isMeshStandardMaterial?O.environment:null,B=(S.isMeshStandardMaterial?e:t).get(S.envMap||k),U=B&&B.mapping===eo?B.image.height:null,J=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const tt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Z=tt!==void 0?tt.length:0;let et=0;q.morphAttributes.position!==void 0&&(et=1),q.morphAttributes.normal!==void 0&&(et=2),q.morphAttributes.color!==void 0&&(et=3);let Ct,Ut,kt,G;if(J){const re=Cn[J];Ct=re.vertexShader,Ut=re.fragmentShader}else Ct=S.vertexShader,Ut=S.fragmentShader,c.update(S),kt=c.getVertexShaderID(S),G=c.getFragmentShaderID(S);const K=i.getRenderTarget(),st=i.state.buffers.depth.getReversed(),Mt=H.isInstancedMesh===!0,_t=H.isBatchedMesh===!0,Nt=!!S.map,de=!!S.matcap,C=!!B,ie=!!S.aoMap,Vt=!!S.lightMap,it=!!S.bumpMap,yt=!!S.normalMap,te=!!S.displacementMap,ft=!!S.emissiveMap,zt=!!S.metalnessMap,Ae=!!S.roughnessMap,ye=S.anisotropy>0,A=S.clearcoat>0,M=S.dispersion>0,z=S.iridescence>0,j=S.sheen>0,nt=S.transmission>0,Y=ye&&!!S.anisotropyMap,Pt=A&&!!S.clearcoatMap,ut=A&&!!S.clearcoatNormalMap,Tt=A&&!!S.clearcoatRoughnessMap,Rt=z&&!!S.iridescenceMap,lt=z&&!!S.iridescenceThicknessMap,xt=j&&!!S.sheenColorMap,Gt=j&&!!S.sheenRoughnessMap,It=!!S.specularMap,mt=!!S.specularColorMap,$t=!!S.specularIntensityMap,D=nt&&!!S.transmissionMap,ct=nt&&!!S.thicknessMap,ht=!!S.gradientMap,bt=!!S.alphaMap,rt=S.alphaTest>0,Q=!!S.alphaHash,At=!!S.extensions;let Xt=oi;S.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Xt=i.toneMapping);const ge={shaderID:J,shaderType:S.type,shaderName:S.name,vertexShader:Ct,fragmentShader:Ut,defines:S.defines,customVertexShaderID:kt,customFragmentShaderID:G,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:_t,batchingColor:_t&&H._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&H.instanceColor!==null,instancingMorph:Mt&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:us,alphaToCoverage:!!S.alphaToCoverage,map:Nt,matcap:de,envMap:C,envMapMode:C&&B.mapping,envMapCubeUVHeight:U,aoMap:ie,lightMap:Vt,bumpMap:it,normalMap:yt,displacementMap:d&&te,emissiveMap:ft,normalMapObjectSpace:yt&&S.normalMapType===Eh,normalMapTangentSpace:yt&&S.normalMapType===mu,metalnessMap:zt,roughnessMap:Ae,anisotropy:ye,anisotropyMap:Y,clearcoat:A,clearcoatMap:Pt,clearcoatNormalMap:ut,clearcoatRoughnessMap:Tt,dispersion:M,iridescence:z,iridescenceMap:Rt,iridescenceThicknessMap:lt,sheen:j,sheenColorMap:xt,sheenRoughnessMap:Gt,specularMap:It,specularColorMap:mt,specularIntensityMap:$t,transmission:nt,transmissionMap:D,thicknessMap:ct,gradientMap:ht,opaque:S.transparent===!1&&S.blending===is&&S.alphaToCoverage===!1,alphaMap:bt,alphaTest:rt,alphaHash:Q,combine:S.combine,mapUv:Nt&&_(S.map.channel),aoMapUv:ie&&_(S.aoMap.channel),lightMapUv:Vt&&_(S.lightMap.channel),bumpMapUv:it&&_(S.bumpMap.channel),normalMapUv:yt&&_(S.normalMap.channel),displacementMapUv:te&&_(S.displacementMap.channel),emissiveMapUv:ft&&_(S.emissiveMap.channel),metalnessMapUv:zt&&_(S.metalnessMap.channel),roughnessMapUv:Ae&&_(S.roughnessMap.channel),anisotropyMapUv:Y&&_(S.anisotropyMap.channel),clearcoatMapUv:Pt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:ut&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&_(S.sheenRoughnessMap.channel),specularMapUv:It&&_(S.specularMap.channel),specularColorMapUv:mt&&_(S.specularColorMap.channel),specularIntensityMapUv:$t&&_(S.specularIntensityMap.channel),transmissionMapUv:D&&_(S.transmissionMap.channel),thicknessMapUv:ct&&_(S.thicknessMap.channel),alphaMapUv:bt&&_(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(yt||ye),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!q.attributes.uv&&(Nt||bt),fog:!!$,useFog:S.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:st,skinning:H.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:et,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xt,decodeVideoTexture:Nt&&S.map.isVideoTexture===!0&&ee.getTransfer(S.map.colorSpace)===le,decodeVideoTextureEmissive:ft&&S.emissiveMap.isVideoTexture===!0&&ee.getTransfer(S.emissiveMap.colorSpace)===le,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===De,flipSided:S.side===tn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:At&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&S.extensions.multiDraw===!0||_t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ge.vertexUv1s=l.has(1),ge.vertexUv2s=l.has(2),ge.vertexUv3s=l.has(3),l.clear(),ge}function p(S){const b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(const L in S.defines)b.push(L),b.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(v(b,S),y(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function v(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function y(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){const b=g[S.type];let L;if(b){const O=Cn[b];L=Hs.clone(O.uniforms)}else L=S.uniforms;return L}function T(S,b){let L;for(let O=0,H=u.length;O<H;O++){const $=u[O];if($.cacheKey===b){L=$,++L.usedTimes;break}}return L===void 0&&(L=new D0(i,b,S,r),u.push(L)),L}function w(S){if(--S.usedTimes===0){const b=u.indexOf(S);u[b]=u[u.length-1],u.pop(),S.destroy()}}function R(S){c.remove(S)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:w,releaseShaderCache:R,programs:u,dispose:P}}function B0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function z0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Bc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function zc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,d,f,g,_,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=m),t++,p}function a(h,d,f,g,_,m){const p=o(h,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(h,d,f,g,_,m){const p=o(h,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(h,d){e.length>1&&e.sort(h||z0),n.length>1&&n.sort(d||Bc),s.length>1&&s.sort(d||Bc)}function u(){for(let h=t,d=i.length;h<d;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function k0(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new zc,i.set(n,[o])):s>=r.length?(o=new zc,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function H0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new pt};break;case"SpotLight":e={position:new I,direction:new I,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":e={color:new pt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function G0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let V0=0;function W0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function X0(i){const t=new H0,e=G0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const s=new I,r=new he,o=new he;function a(l){let u=0,h=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,v=0,y=0,x=0,T=0,w=0,R=0;l.sort(W0);for(let S=0,b=l.length;S<b;S++){const L=l[S],O=L.color,H=L.intensity,$=L.distance,q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=O.r*H,h+=O.g*H,d+=O.b*H;else if(L.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(L.sh.coefficients[k],H);R++}else if(L.isDirectionalLight){const k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const B=L.shadow,U=e.get(L);U.shadowIntensity=B.intensity,U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize=B.mapSize,n.directionalShadow[f]=U,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=L.shadow.matrix,v++}n.directional[f]=k,f++}else if(L.isSpotLight){const k=t.get(L);k.position.setFromMatrixPosition(L.matrixWorld),k.color.copy(O).multiplyScalar(H),k.distance=$,k.coneCos=Math.cos(L.angle),k.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),k.decay=L.decay,n.spot[_]=k;const B=L.shadow;if(L.map&&(n.spotLightMap[T]=L.map,T++,B.updateMatrices(L),L.castShadow&&w++),n.spotLightMatrix[_]=B.matrix,L.castShadow){const U=e.get(L);U.shadowIntensity=B.intensity,U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize=B.mapSize,n.spotShadow[_]=U,n.spotShadowMap[_]=q,x++}_++}else if(L.isRectAreaLight){const k=t.get(L);k.color.copy(O).multiplyScalar(H),k.halfWidth.set(L.width*.5,0,0),k.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=k,m++}else if(L.isPointLight){const k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),k.distance=L.distance,k.decay=L.decay,L.castShadow){const B=L.shadow,U=e.get(L);U.shadowIntensity=B.intensity,U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize=B.mapSize,U.shadowCameraNear=B.camera.near,U.shadowCameraFar=B.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=L.shadow.matrix,y++}n.point[g]=k,g++}else if(L.isHemisphereLight){const k=t.get(L);k.skyColor.copy(L.color).multiplyScalar(H),k.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[p]=k,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==v||P.numPointShadows!==y||P.numSpotShadows!==x||P.numSpotMaps!==T||P.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=R,P.directionalLength=f,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=v,P.numPointShadows=y,P.numSpotShadows=x,P.numSpotMaps=T,P.numLightProbes=R,n.version=V0++)}function c(l,u){let h=0,d=0,f=0,g=0,_=0;const m=u.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){const y=l[p];if(y.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(y.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function kc(i){const t=new X0(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function q0(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new kc(i),t.set(s,[a])):r>=o.length?(a=new kc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const $0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y0=`uniform sampler2D shadow_pass;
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
}`;function j0(i,t,e){let n=new dl;const s=new gt,r=new gt,o=new we,a=new md({depthPacking:bh}),c=new gd,l={},u=e.maxTextureSize,h={[ci]:tn,[tn]:ci,[De]:De},d=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:$0,fragmentShader:Y0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ee;g.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ft(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jc;let p=this.type;this.render=function(w,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const S=i.getRenderTarget(),b=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Kn),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const H=p!==Yn&&this.type===Yn,$=p===Yn&&this.type!==Yn;for(let q=0,k=w.length;q<k;q++){const B=w[q],U=B.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const J=U.getFrameExtents();if(s.multiply(J),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/J.x),s.x=r.x*J.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/J.y),s.y=r.y*J.y,U.mapSize.y=r.y)),U.map===null||H===!0||$===!0){const Z=this.type!==Yn?{minFilter:un,magFilter:un}:{};U.map!==null&&U.map.dispose(),U.map=new yn(s.x,s.y,Z),U.map.texture.name=B.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();const tt=U.getViewportCount();for(let Z=0;Z<tt;Z++){const et=U.getViewport(Z);o.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),O.viewport(o),U.updateMatrices(B,Z),n=U.getFrustum(),x(R,P,U.camera,B,this.type)}U.isPointLightShadow!==!0&&this.type===Yn&&v(U,P),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,b,L)};function v(w,R){const P=t.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new yn(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(R,null,P,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(R,null,P,f,_,null)}function y(w,R,P,S){let b=null;const L=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)b=L;else if(b=P.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const O=b.uuid,H=R.uuid;let $=l[O];$===void 0&&($={},l[O]=$);let q=$[H];q===void 0&&(q=b.clone(),$[H]=q,R.addEventListener("dispose",T)),b=q}if(b.visible=R.visible,b.wireframe=R.wireframe,S===Yn?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:h[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const O=i.properties.get(b);O.light=P}return b}function x(w,R,P,S,b){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===Yn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);const H=t.update(w),$=w.material;if(Array.isArray($)){const q=H.groups;for(let k=0,B=q.length;k<B;k++){const U=q[k],J=$[U.materialIndex];if(J&&J.visible){const tt=y(w,J,S,b);w.onBeforeShadow(i,w,R,P,H,tt,U),i.renderBufferDirect(P,null,H,tt,w,U),w.onAfterShadow(i,w,R,P,H,tt,U)}}}else if($.visible){const q=y(w,$,S,b);w.onBeforeShadow(i,w,R,P,H,q,null),i.renderBufferDirect(P,null,H,q,w,null),w.onAfterShadow(i,w,R,P,H,q,null)}}const O=w.children;for(let H=0,$=O.length;H<$;H++)x(O[H],R,P,S,b)}function T(w){w.target.removeEventListener("dispose",T);for(const P in l){const S=l[P],b=w.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}const K0={[ra]:oa,[aa]:ua,[la]:ha,[as]:ca,[oa]:ra,[ua]:aa,[ha]:la,[ca]:as};function Z0(i,t){function e(){let D=!1;const ct=new we;let ht=null;const bt=new we(0,0,0,0);return{setMask:function(rt){ht!==rt&&!D&&(i.colorMask(rt,rt,rt,rt),ht=rt)},setLocked:function(rt){D=rt},setClear:function(rt,Q,At,Xt,ge){ge===!0&&(rt*=Xt,Q*=Xt,At*=Xt),ct.set(rt,Q,At,Xt),bt.equals(ct)===!1&&(i.clearColor(rt,Q,At,Xt),bt.copy(ct))},reset:function(){D=!1,ht=null,bt.set(-1,0,0,0)}}}function n(){let D=!1,ct=!1,ht=null,bt=null,rt=null;return{setReversed:function(Q){if(ct!==Q){const At=t.get("EXT_clip_control");Q?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),ct=Q;const Xt=rt;rt=null,this.setClear(Xt)}},getReversed:function(){return ct},setTest:function(Q){Q?K(i.DEPTH_TEST):st(i.DEPTH_TEST)},setMask:function(Q){ht!==Q&&!D&&(i.depthMask(Q),ht=Q)},setFunc:function(Q){if(ct&&(Q=K0[Q]),bt!==Q){switch(Q){case ra:i.depthFunc(i.NEVER);break;case oa:i.depthFunc(i.ALWAYS);break;case aa:i.depthFunc(i.LESS);break;case as:i.depthFunc(i.LEQUAL);break;case la:i.depthFunc(i.EQUAL);break;case ca:i.depthFunc(i.GEQUAL);break;case ua:i.depthFunc(i.GREATER);break;case ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=Q}},setLocked:function(Q){D=Q},setClear:function(Q){rt!==Q&&(ct&&(Q=1-Q),i.clearDepth(Q),rt=Q)},reset:function(){D=!1,ht=null,bt=null,rt=null,ct=!1}}}function s(){let D=!1,ct=null,ht=null,bt=null,rt=null,Q=null,At=null,Xt=null,ge=null;return{setTest:function(re){D||(re?K(i.STENCIL_TEST):st(i.STENCIL_TEST))},setMask:function(re){ct!==re&&!D&&(i.stencilMask(re),ct=re)},setFunc:function(re,Gn,Rn){(ht!==re||bt!==Gn||rt!==Rn)&&(i.stencilFunc(re,Gn,Rn),ht=re,bt=Gn,rt=Rn)},setOp:function(re,Gn,Rn){(Q!==re||At!==Gn||Xt!==Rn)&&(i.stencilOp(re,Gn,Rn),Q=re,At=Gn,Xt=Rn)},setLocked:function(re){D=re},setClear:function(re){ge!==re&&(i.clearStencil(re),ge=re)},reset:function(){D=!1,ct=null,ht=null,bt=null,rt=null,Q=null,At=null,Xt=null,ge=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let u={},h={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,v=null,y=null,x=null,T=null,w=null,R=new pt(0,0,0),P=0,S=!1,b=null,L=null,O=null,H=null,$=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,B=0;const U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(U)[1]),k=B>=1):U.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),k=B>=2);let J=null,tt={};const Z=i.getParameter(i.SCISSOR_BOX),et=i.getParameter(i.VIEWPORT),Ct=new we().fromArray(Z),Ut=new we().fromArray(et);function kt(D,ct,ht,bt){const rt=new Uint8Array(4),Q=i.createTexture();i.bindTexture(D,Q),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let At=0;At<ht;At++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,rt):i.texImage2D(ct+At,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,rt);return Q}const G={};G[i.TEXTURE_2D]=kt(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=kt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=kt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=kt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(as),it(!1),yt(Ul),K(i.CULL_FACE),ie(Kn);function K(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function st(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function Mt(D,ct){return h[D]!==ct?(i.bindFramebuffer(D,ct),h[D]=ct,D===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ct),D===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function _t(D,ct){let ht=f,bt=!1;if(D){ht=d.get(ct),ht===void 0&&(ht=[],d.set(ct,ht));const rt=D.textures;if(ht.length!==rt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,At=rt.length;Q<At;Q++)ht[Q]=i.COLOR_ATTACHMENT0+Q;ht.length=rt.length,bt=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,bt=!0);bt&&i.drawBuffers(ht)}function Nt(D){return g!==D?(i.useProgram(D),g=D,!0):!1}const de={[bi]:i.FUNC_ADD,[nh]:i.FUNC_SUBTRACT,[ih]:i.FUNC_REVERSE_SUBTRACT};de[sh]=i.MIN,de[rh]=i.MAX;const C={[oh]:i.ZERO,[ah]:i.ONE,[lh]:i.SRC_COLOR,[ia]:i.SRC_ALPHA,[ph]:i.SRC_ALPHA_SATURATE,[dh]:i.DST_COLOR,[uh]:i.DST_ALPHA,[ch]:i.ONE_MINUS_SRC_COLOR,[sa]:i.ONE_MINUS_SRC_ALPHA,[fh]:i.ONE_MINUS_DST_COLOR,[hh]:i.ONE_MINUS_DST_ALPHA,[mh]:i.CONSTANT_COLOR,[gh]:i.ONE_MINUS_CONSTANT_COLOR,[_h]:i.CONSTANT_ALPHA,[vh]:i.ONE_MINUS_CONSTANT_ALPHA};function ie(D,ct,ht,bt,rt,Q,At,Xt,ge,re){if(D===Kn){_===!0&&(st(i.BLEND),_=!1);return}if(_===!1&&(K(i.BLEND),_=!0),D!==eh){if(D!==m||re!==S){if((p!==bi||x!==bi)&&(i.blendEquation(i.FUNC_ADD),p=bi,x=bi),re)switch(D){case is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wn:i.blendFunc(i.ONE,i.ONE);break;case Nl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ol:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Nl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ol:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}v=null,y=null,T=null,w=null,R.set(0,0,0),P=0,m=D,S=re}return}rt=rt||ct,Q=Q||ht,At=At||bt,(ct!==p||rt!==x)&&(i.blendEquationSeparate(de[ct],de[rt]),p=ct,x=rt),(ht!==v||bt!==y||Q!==T||At!==w)&&(i.blendFuncSeparate(C[ht],C[bt],C[Q],C[At]),v=ht,y=bt,T=Q,w=At),(Xt.equals(R)===!1||ge!==P)&&(i.blendColor(Xt.r,Xt.g,Xt.b,ge),R.copy(Xt),P=ge),m=D,S=!1}function Vt(D,ct){D.side===De?st(i.CULL_FACE):K(i.CULL_FACE);let ht=D.side===tn;ct&&(ht=!ht),it(ht),D.blending===is&&D.transparent===!1?ie(Kn):ie(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);const bt=D.stencilWrite;a.setTest(bt),bt&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ft(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):st(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(D){b!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),b=D)}function yt(D){D!==Qu?(K(i.CULL_FACE),D!==L&&(D===Ul?i.cullFace(i.BACK):D===th?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):st(i.CULL_FACE),L=D}function te(D){D!==O&&(k&&i.lineWidth(D),O=D)}function ft(D,ct,ht){D?(K(i.POLYGON_OFFSET_FILL),(H!==ct||$!==ht)&&(i.polygonOffset(ct,ht),H=ct,$=ht)):st(i.POLYGON_OFFSET_FILL)}function zt(D){D?K(i.SCISSOR_TEST):st(i.SCISSOR_TEST)}function Ae(D){D===void 0&&(D=i.TEXTURE0+q-1),J!==D&&(i.activeTexture(D),J=D)}function ye(D,ct,ht){ht===void 0&&(J===null?ht=i.TEXTURE0+q-1:ht=J);let bt=tt[ht];bt===void 0&&(bt={type:void 0,texture:void 0},tt[ht]=bt),(bt.type!==D||bt.texture!==ct)&&(J!==ht&&(i.activeTexture(ht),J=ht),i.bindTexture(D,ct||G[D]),bt.type=D,bt.texture=ct)}function A(){const D=tt[J];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function nt(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ut(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Tt(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Rt(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function lt(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xt(D){Ct.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Ct.copy(D))}function Gt(D){Ut.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Ut.copy(D))}function It(D,ct){let ht=l.get(ct);ht===void 0&&(ht=new WeakMap,l.set(ct,ht));let bt=ht.get(D);bt===void 0&&(bt=i.getUniformBlockIndex(ct,D.name),ht.set(D,bt))}function mt(D,ct){const bt=l.get(ct).get(D);c.get(ct)!==bt&&(i.uniformBlockBinding(ct,bt,D.__bindingPointIndex),c.set(ct,bt))}function $t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},J=null,tt={},h={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,v=null,y=null,x=null,T=null,w=null,R=new pt(0,0,0),P=0,S=!1,b=null,L=null,O=null,H=null,$=null,Ct.set(0,0,i.canvas.width,i.canvas.height),Ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:st,bindFramebuffer:Mt,drawBuffers:_t,useProgram:Nt,setBlending:ie,setMaterial:Vt,setFlipSided:it,setCullFace:yt,setLineWidth:te,setPolygonOffset:ft,setScissorTest:zt,activeTexture:Ae,bindTexture:ye,unbindTexture:A,compressedTexImage2D:M,compressedTexImage3D:z,texImage2D:Rt,texImage3D:lt,updateUBOMapping:It,uniformBlockBinding:mt,texStorage2D:ut,texStorage3D:Tt,texSubImage2D:j,texSubImage3D:nt,compressedTexSubImage2D:Y,compressedTexSubImage3D:Pt,scissor:xt,viewport:Gt,reset:$t}}function J0(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new gt,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return f?new OffscreenCanvas(A,M):jr("canvas")}function _(A,M,z){let j=1;const nt=ye(A);if((nt.width>z||nt.height>z)&&(j=z/Math.max(nt.width,nt.height)),j<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const Y=Math.floor(j*nt.width),Pt=Math.floor(j*nt.height);h===void 0&&(h=g(Y,Pt));const ut=M?g(Y,Pt):h;return ut.width=Y,ut.height=Pt,ut.getContext("2d").drawImage(A,0,0,Y,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+Y+"x"+Pt+")."),ut}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function v(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(A,M,z,j,nt=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Y=M;if(M===i.RED&&(z===i.FLOAT&&(Y=i.R32F),z===i.HALF_FLOAT&&(Y=i.R16F),z===i.UNSIGNED_BYTE&&(Y=i.R8)),M===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.R8UI),z===i.UNSIGNED_SHORT&&(Y=i.R16UI),z===i.UNSIGNED_INT&&(Y=i.R32UI),z===i.BYTE&&(Y=i.R8I),z===i.SHORT&&(Y=i.R16I),z===i.INT&&(Y=i.R32I)),M===i.RG&&(z===i.FLOAT&&(Y=i.RG32F),z===i.HALF_FLOAT&&(Y=i.RG16F),z===i.UNSIGNED_BYTE&&(Y=i.RG8)),M===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RG8UI),z===i.UNSIGNED_SHORT&&(Y=i.RG16UI),z===i.UNSIGNED_INT&&(Y=i.RG32UI),z===i.BYTE&&(Y=i.RG8I),z===i.SHORT&&(Y=i.RG16I),z===i.INT&&(Y=i.RG32I)),M===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),z===i.UNSIGNED_INT&&(Y=i.RGB32UI),z===i.BYTE&&(Y=i.RGB8I),z===i.SHORT&&(Y=i.RGB16I),z===i.INT&&(Y=i.RGB32I)),M===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),z===i.UNSIGNED_INT&&(Y=i.RGBA32UI),z===i.BYTE&&(Y=i.RGBA8I),z===i.SHORT&&(Y=i.RGBA16I),z===i.INT&&(Y=i.RGBA32I)),M===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),M===i.RGBA){const Pt=nt?$r:ee.getTransfer(j);z===i.FLOAT&&(Y=i.RGBA32F),z===i.HALF_FLOAT&&(Y=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Y=Pt===le?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function x(A,M){let z;return A?M===null||M===Ci||M===Fs?z=i.DEPTH24_STENCIL8:M===Dn?z=i.DEPTH32F_STENCIL8:M===Os&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ci||M===Fs?z=i.DEPTH_COMPONENT24:M===Dn?z=i.DEPTH_COMPONENT32F:M===Os&&(z=i.DEPTH_COMPONENT16),z}function T(A,M){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==un&&A.minFilter!==Ln?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function w(A){const M=A.target;M.removeEventListener("dispose",w),P(M),M.isVideoTexture&&u.delete(M)}function R(A){const M=A.target;M.removeEventListener("dispose",R),b(M)}function P(A){const M=n.get(A);if(M.__webglInit===void 0)return;const z=A.source,j=d.get(z);if(j){const nt=j[M.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&S(A),Object.keys(j).length===0&&d.delete(z)}n.remove(A)}function S(A){const M=n.get(A);i.deleteTexture(M.__webglTexture);const z=A.source,j=d.get(z);delete j[M.__cacheKey],o.memory.textures--}function b(A){const M=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let nt=0;nt<M.__webglFramebuffer[j].length;nt++)i.deleteFramebuffer(M.__webglFramebuffer[j][nt]);else i.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)i.deleteFramebuffer(M.__webglFramebuffer[j]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const z=A.textures;for(let j=0,nt=z.length;j<nt;j++){const Y=n.get(z[j]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(z[j])}n.remove(A)}let L=0;function O(){L=0}function H(){const A=L;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),L+=1,A}function $(A){const M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function q(A,M){const z=n.get(A);if(A.isVideoTexture&&zt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){const j=A.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(z,A,M);return}}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+M)}function k(A,M){const z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){G(z,A,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+M)}function B(A,M){const z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){G(z,A,M);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+M)}function U(A,M){const z=n.get(A);if(A.version>0&&z.__version!==A.version){K(z,A,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+M)}const J={[qr]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[fa]:i.MIRRORED_REPEAT},tt={[un]:i.NEAREST,[Mh]:i.NEAREST_MIPMAP_NEAREST,[$s]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[co]:i.LINEAR_MIPMAP_NEAREST,[Ai]:i.LINEAR_MIPMAP_LINEAR},Z={[Th]:i.NEVER,[Ih]:i.ALWAYS,[wh]:i.LESS,[gu]:i.LEQUAL,[Ah]:i.EQUAL,[Ph]:i.GEQUAL,[Rh]:i.GREATER,[Ch]:i.NOTEQUAL};function et(A,M){if(M.type===Dn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Ln||M.magFilter===co||M.magFilter===$s||M.magFilter===Ai||M.minFilter===Ln||M.minFilter===co||M.minFilter===$s||M.minFilter===Ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,J[M.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,J[M.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,J[M.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,tt[M.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,tt[M.minFilter]),M.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Z[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===un||M.minFilter!==$s&&M.minFilter!==Ai||M.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ct(A,M){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",w));const j=M.source;let nt=d.get(j);nt===void 0&&(nt={},d.set(j,nt));const Y=$(M);if(Y!==A.__cacheKey){nt[Y]===void 0&&(nt[Y]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),nt[Y].usedTimes++;const Pt=nt[A.__cacheKey];Pt!==void 0&&(nt[A.__cacheKey].usedTimes--,Pt.usedTimes===0&&S(M)),A.__cacheKey=Y,A.__webglTexture=nt[Y].texture}return z}function Ut(A,M,z){return Math.floor(Math.floor(A/z)/M)}function kt(A,M,z,j){const Y=A.updateRanges;if(Y.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,z,j,M.data);else{Y.sort((lt,xt)=>lt.start-xt.start);let Pt=0;for(let lt=1;lt<Y.length;lt++){const xt=Y[Pt],Gt=Y[lt],It=xt.start+xt.count,mt=Ut(Gt.start,M.width,4),$t=Ut(xt.start,M.width,4);Gt.start<=It+1&&mt===$t&&Ut(Gt.start+Gt.count-1,M.width,4)===mt?xt.count=Math.max(xt.count,Gt.start+Gt.count-xt.start):(++Pt,Y[Pt]=Gt)}Y.length=Pt+1;const ut=i.getParameter(i.UNPACK_ROW_LENGTH),Tt=i.getParameter(i.UNPACK_SKIP_PIXELS),Rt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let lt=0,xt=Y.length;lt<xt;lt++){const Gt=Y[lt],It=Math.floor(Gt.start/4),mt=Math.ceil(Gt.count/4),$t=It%M.width,D=Math.floor(It/M.width),ct=mt,ht=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,$t),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),e.texSubImage2D(i.TEXTURE_2D,0,$t,D,ct,ht,z,j,M.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ut),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Rt)}}function G(A,M,z){let j=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(j=i.TEXTURE_3D);const nt=Ct(A,M),Y=M.source;e.bindTexture(j,A.__webglTexture,i.TEXTURE0+z);const Pt=n.get(Y);if(Y.version!==Pt.__version||nt===!0){e.activeTexture(i.TEXTURE0+z);const ut=ee.getPrimaries(ee.workingColorSpace),Tt=M.colorSpace===jn?null:ee.getPrimaries(M.colorSpace),Rt=M.colorSpace===jn||ut===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let lt=_(M.image,!1,s.maxTextureSize);lt=Ae(M,lt);const xt=r.convert(M.format,M.colorSpace),Gt=r.convert(M.type);let It=y(M.internalFormat,xt,Gt,M.colorSpace,M.isVideoTexture);et(j,M);let mt;const $t=M.mipmaps,D=M.isVideoTexture!==!0,ct=Pt.__version===void 0||nt===!0,ht=Y.dataReady,bt=T(M,lt);if(M.isDepthTexture)It=x(M.format===zs,M.type),ct&&(D?e.texStorage2D(i.TEXTURE_2D,1,It,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,It,lt.width,lt.height,0,xt,Gt,null));else if(M.isDataTexture)if($t.length>0){D&&ct&&e.texStorage2D(i.TEXTURE_2D,bt,It,$t[0].width,$t[0].height);for(let rt=0,Q=$t.length;rt<Q;rt++)mt=$t[rt],D?ht&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,mt.width,mt.height,xt,Gt,mt.data):e.texImage2D(i.TEXTURE_2D,rt,It,mt.width,mt.height,0,xt,Gt,mt.data);M.generateMipmaps=!1}else D?(ct&&e.texStorage2D(i.TEXTURE_2D,bt,It,lt.width,lt.height),ht&&kt(M,lt,xt,Gt)):e.texImage2D(i.TEXTURE_2D,0,It,lt.width,lt.height,0,xt,Gt,lt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){D&&ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,It,$t[0].width,$t[0].height,lt.depth);for(let rt=0,Q=$t.length;rt<Q;rt++)if(mt=$t[rt],M.format!==Tn)if(xt!==null)if(D){if(ht)if(M.layerUpdates.size>0){const At=_c(mt.width,mt.height,M.format,M.type);for(const Xt of M.layerUpdates){const ge=mt.data.subarray(Xt*At/mt.data.BYTES_PER_ELEMENT,(Xt+1)*At/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,Xt,mt.width,mt.height,1,xt,ge)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,mt.width,mt.height,lt.depth,xt,mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,It,mt.width,mt.height,lt.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,mt.width,mt.height,lt.depth,xt,Gt,mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,It,mt.width,mt.height,lt.depth,0,xt,Gt,mt.data)}else{D&&ct&&e.texStorage2D(i.TEXTURE_2D,bt,It,$t[0].width,$t[0].height);for(let rt=0,Q=$t.length;rt<Q;rt++)mt=$t[rt],M.format!==Tn?xt!==null?D?ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,mt.width,mt.height,xt,mt.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,It,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ht&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,mt.width,mt.height,xt,Gt,mt.data):e.texImage2D(i.TEXTURE_2D,rt,It,mt.width,mt.height,0,xt,Gt,mt.data)}else if(M.isDataArrayTexture)if(D){if(ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,It,lt.width,lt.height,lt.depth),ht)if(M.layerUpdates.size>0){const rt=_c(lt.width,lt.height,M.format,M.type);for(const Q of M.layerUpdates){const At=lt.data.subarray(Q*rt/lt.data.BYTES_PER_ELEMENT,(Q+1)*rt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,lt.width,lt.height,1,xt,Gt,At)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,xt,Gt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,It,lt.width,lt.height,lt.depth,0,xt,Gt,lt.data);else if(M.isData3DTexture)D?(ct&&e.texStorage3D(i.TEXTURE_3D,bt,It,lt.width,lt.height,lt.depth),ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,xt,Gt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,It,lt.width,lt.height,lt.depth,0,xt,Gt,lt.data);else if(M.isFramebufferTexture){if(ct)if(D)e.texStorage2D(i.TEXTURE_2D,bt,It,lt.width,lt.height);else{let rt=lt.width,Q=lt.height;for(let At=0;At<bt;At++)e.texImage2D(i.TEXTURE_2D,At,It,rt,Q,0,xt,Gt,null),rt>>=1,Q>>=1}}else if($t.length>0){if(D&&ct){const rt=ye($t[0]);e.texStorage2D(i.TEXTURE_2D,bt,It,rt.width,rt.height)}for(let rt=0,Q=$t.length;rt<Q;rt++)mt=$t[rt],D?ht&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,xt,Gt,mt):e.texImage2D(i.TEXTURE_2D,rt,It,xt,Gt,mt);M.generateMipmaps=!1}else if(D){if(ct){const rt=ye(lt);e.texStorage2D(i.TEXTURE_2D,bt,It,rt.width,rt.height)}ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Gt,lt)}else e.texImage2D(i.TEXTURE_2D,0,It,xt,Gt,lt);m(M)&&p(j),Pt.__version=Y.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function K(A,M,z){if(M.image.length!==6)return;const j=Ct(A,M),nt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+z);const Y=n.get(nt);if(nt.version!==Y.__version||j===!0){e.activeTexture(i.TEXTURE0+z);const Pt=ee.getPrimaries(ee.workingColorSpace),ut=M.colorSpace===jn?null:ee.getPrimaries(M.colorSpace),Tt=M.colorSpace===jn||Pt===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);const Rt=M.isCompressedTexture||M.image[0].isCompressedTexture,lt=M.image[0]&&M.image[0].isDataTexture,xt=[];for(let Q=0;Q<6;Q++)!Rt&&!lt?xt[Q]=_(M.image[Q],!0,s.maxCubemapSize):xt[Q]=lt?M.image[Q].image:M.image[Q],xt[Q]=Ae(M,xt[Q]);const Gt=xt[0],It=r.convert(M.format,M.colorSpace),mt=r.convert(M.type),$t=y(M.internalFormat,It,mt,M.colorSpace),D=M.isVideoTexture!==!0,ct=Y.__version===void 0||j===!0,ht=nt.dataReady;let bt=T(M,Gt);et(i.TEXTURE_CUBE_MAP,M);let rt;if(Rt){D&&ct&&e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,$t,Gt.width,Gt.height);for(let Q=0;Q<6;Q++){rt=xt[Q].mipmaps;for(let At=0;At<rt.length;At++){const Xt=rt[At];M.format!==Tn?It!==null?D?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,At,0,0,Xt.width,Xt.height,It,Xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,At,$t,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,At,0,0,Xt.width,Xt.height,It,mt,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,At,$t,Xt.width,Xt.height,0,It,mt,Xt.data)}}}else{if(rt=M.mipmaps,D&&ct){rt.length>0&&bt++;const Q=ye(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,$t,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(lt){D?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,xt[Q].width,xt[Q].height,It,mt,xt[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,$t,xt[Q].width,xt[Q].height,0,It,mt,xt[Q].data);for(let At=0;At<rt.length;At++){const ge=rt[At].image[Q].image;D?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,At+1,0,0,ge.width,ge.height,It,mt,ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,At+1,$t,ge.width,ge.height,0,It,mt,ge.data)}}else{D?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,It,mt,xt[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,$t,It,mt,xt[Q]);for(let At=0;At<rt.length;At++){const Xt=rt[At];D?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,At+1,0,0,It,mt,Xt.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,At+1,$t,It,mt,Xt.image[Q])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),Y.__version=nt.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function st(A,M,z,j,nt,Y){const Pt=r.convert(z.format,z.colorSpace),ut=r.convert(z.type),Tt=y(z.internalFormat,Pt,ut,z.colorSpace),Rt=n.get(M),lt=n.get(z);if(lt.__renderTarget=M,!Rt.__hasExternalTextures){const xt=Math.max(1,M.width>>Y),Gt=Math.max(1,M.height>>Y);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,Y,Tt,xt,Gt,M.depth,0,Pt,ut,null):e.texImage2D(nt,Y,Tt,xt,Gt,0,Pt,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),ft(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,nt,lt.__webglTexture,0,te(M)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,nt,lt.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(A,M,z){if(i.bindRenderbuffer(i.RENDERBUFFER,A),M.depthBuffer){const j=M.depthTexture,nt=j&&j.isDepthTexture?j.type:null,Y=x(M.stencilBuffer,nt),Pt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=te(M);ft(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,Y,M.width,M.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,Y,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Y,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,A)}else{const j=M.textures;for(let nt=0;nt<j.length;nt++){const Y=j[nt],Pt=r.convert(Y.format,Y.colorSpace),ut=r.convert(Y.type),Tt=y(Y.internalFormat,Pt,ut,Y.colorSpace),Rt=te(M);z&&ft(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,Tt,M.width,M.height):ft(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt,Tt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _t(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(M.depthTexture);j.__renderTarget=M,(!j.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),q(M.depthTexture,0);const nt=j.__webglTexture,Y=te(M);if(M.depthTexture.format===Bs)ft(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(M.depthTexture.format===zs)ft(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Nt(A){const M=n.get(A),z=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){const j=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),j){const nt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,j.removeEventListener("dispose",nt)};j.addEventListener("dispose",nt),M.__depthDisposeCallback=nt}M.__boundDepthTexture=j}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");const j=A.texture.mipmaps;j&&j.length>0?_t(M.__webglFramebuffer[0],A):_t(M.__webglFramebuffer,A)}else if(z){M.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[j]),M.__webglDepthbuffer[j]===void 0)M.__webglDepthbuffer[j]=i.createRenderbuffer(),Mt(M.__webglDepthbuffer[j],A,!1);else{const nt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,Y)}}else{const j=A.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Mt(M.__webglDepthbuffer,A,!1);else{const nt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,Y)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function de(A,M,z){const j=n.get(A);M!==void 0&&st(j.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Nt(A)}function C(A){const M=A.texture,z=n.get(A),j=n.get(M);A.addEventListener("dispose",R);const nt=A.textures,Y=A.isWebGLCubeRenderTarget===!0,Pt=nt.length>1;if(Pt||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=M.version,o.memory.textures++),Y){z.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer[ut]=[];for(let Tt=0;Tt<M.mipmaps.length;Tt++)z.__webglFramebuffer[ut][Tt]=i.createFramebuffer()}else z.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer=[];for(let ut=0;ut<M.mipmaps.length;ut++)z.__webglFramebuffer[ut]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let ut=0,Tt=nt.length;ut<Tt;ut++){const Rt=n.get(nt[ut]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&ft(A)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ut=0;ut<nt.length;ut++){const Tt=nt[ut];z.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[ut]);const Rt=r.convert(Tt.format,Tt.colorSpace),lt=r.convert(Tt.type),xt=y(Tt.internalFormat,Rt,lt,Tt.colorSpace,A.isXRRenderTarget===!0),Gt=te(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,xt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,z.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Mt(z.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),et(i.TEXTURE_CUBE_MAP,M);for(let ut=0;ut<6;ut++)if(M.mipmaps&&M.mipmaps.length>0)for(let Tt=0;Tt<M.mipmaps.length;Tt++)st(z.__webglFramebuffer[ut][Tt],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt);else st(z.__webglFramebuffer[ut],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(M)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let ut=0,Tt=nt.length;ut<Tt;ut++){const Rt=nt[ut],lt=n.get(Rt);let xt=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(xt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,lt.__webglTexture),et(xt,Rt),st(z.__webglFramebuffer,A,Rt,i.COLOR_ATTACHMENT0+ut,xt,0),m(Rt)&&p(xt)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ut=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,j.__webglTexture),et(ut,M),M.mipmaps&&M.mipmaps.length>0)for(let Tt=0;Tt<M.mipmaps.length;Tt++)st(z.__webglFramebuffer[Tt],A,M,i.COLOR_ATTACHMENT0,ut,Tt);else st(z.__webglFramebuffer,A,M,i.COLOR_ATTACHMENT0,ut,0);m(M)&&p(ut),e.unbindTexture()}A.depthBuffer&&Nt(A)}function ie(A){const M=A.textures;for(let z=0,j=M.length;z<j;z++){const nt=M[z];if(m(nt)){const Y=v(A),Pt=n.get(nt).__webglTexture;e.bindTexture(Y,Pt),p(Y),e.unbindTexture()}}}const Vt=[],it=[];function yt(A){if(A.samples>0){if(ft(A)===!1){const M=A.textures,z=A.width,j=A.height;let nt=i.COLOR_BUFFER_BIT;const Y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(A),ut=M.length>1;if(ut)for(let Rt=0;Rt<M.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer);const Tt=A.texture.mipmaps;Tt&&Tt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Rt=0;Rt<M.length;Rt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Rt]);const lt=n.get(M[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,z,j,0,0,z,j,nt,i.NEAREST),c===!0&&(Vt.length=0,it.length=0,Vt.push(i.COLOR_ATTACHMENT0+Rt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Vt.push(Y),it.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,it)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Vt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let Rt=0;Rt<M.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Rt]);const lt=n.get(M[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const M=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function te(A){return Math.min(s.maxSamples,A.samples)}function ft(A){const M=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function zt(A){const M=o.render.frame;u.get(A)!==M&&(u.set(A,M),A.update())}function Ae(A,M){const z=A.colorSpace,j=A.format,nt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==us&&z!==jn&&(ee.getTransfer(z)===le?(j!==Tn||nt!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),M}function ye(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=O,this.setTexture2D=q,this.setTexture2DArray=k,this.setTexture3D=B,this.setTextureCube=U,this.rebindTextures=de,this.setupRenderTarget=C,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=ft}function Q0(i,t){function e(n,s=jn){let r;const o=ee.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===nl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===il)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===lu)return i.BYTE;if(n===cu)return i.SHORT;if(n===Os)return i.UNSIGNED_SHORT;if(n===el)return i.INT;if(n===Ci)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===On)return i.HALF_FLOAT;if(n===du)return i.ALPHA;if(n===fu)return i.RGB;if(n===Tn)return i.RGBA;if(n===Bs)return i.DEPTH_COMPONENT;if(n===zs)return i.DEPTH_STENCIL;if(n===sl)return i.RED;if(n===rl)return i.RED_INTEGER;if(n===pu)return i.RG;if(n===ol)return i.RG_INTEGER;if(n===al)return i.RGBA_INTEGER;if(n===Fr||n===Br||n===zr||n===kr)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pa||n===ma||n===ga||n===_a)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ma)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ga)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_a)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===va||n===xa||n===ya)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===va||n===xa)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ya)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ma||n===Sa||n===ba||n===Ea||n===Ta||n===wa||n===Aa||n===Ra||n===Ca||n===Pa||n===Ia||n===La||n===Da||n===Ua)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ma)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ba)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ea)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ta)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Aa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ra)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ca)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ia)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===La)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Da)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ua)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Na||n===Oa||n===Fa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Na)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ba||n===za||n===ka||n===Ha)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ba)return r.COMPRESSED_RED_RGTC1_EXT;if(n===za)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ha)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const tg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eg=`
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

}`;class ng{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Ru(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ue({vertexShader:tg,fragmentShader:eg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ft(new Di(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ig extends fs{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",m=new ng,p={},v=e.getContextAttributes();let y=null,x=null;const T=[],w=[],R=new gt;let P=null;const S=new vn;S.viewport=new we;const b=new vn;b.viewport=new we;const L=[S,b],O=new Md;let H=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let K=T[G];return K===void 0&&(K=new Do,T[G]=K),K.getTargetRaySpace()},this.getControllerGrip=function(G){let K=T[G];return K===void 0&&(K=new Do,T[G]=K),K.getGripSpace()},this.getHand=function(G){let K=T[G];return K===void 0&&(K=new Do,T[G]=K),K.getHandSpace()};function q(G){const K=w.indexOf(G.inputSource);if(K===-1)return;const st=T[K];st!==void 0&&(st.update(G.inputSource,G.frame,l||o),st.dispatchEvent({type:G.type,data:G.inputSource}))}function k(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",B);for(let G=0;G<T.length;G++){const K=w[G];K!==null&&(w[G]=null,T[G].disconnect(K))}H=null,$=null,m.reset();for(const G in p)delete p[G];t.setRenderTarget(y),f=null,d=null,h=null,s=null,x=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",k),s.addEventListener("inputsourceschange",B),v.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,Mt=null,_t=null;v.depth&&(_t=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=v.stencil?zs:Bs,Mt=v.stencil?Fs:Ci);const Nt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Nt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new yn(d.textureWidth,d.textureHeight,{format:Tn,type:Bn,depthTexture:new Au(d.textureWidth,d.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const st={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new yn(f.framebufferWidth,f.framebufferHeight,{format:Tn,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),kt.setContext(s),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(G){for(let K=0;K<G.removed.length;K++){const st=G.removed[K],Mt=w.indexOf(st);Mt>=0&&(w[Mt]=null,T[Mt].disconnect(st))}for(let K=0;K<G.added.length;K++){const st=G.added[K];let Mt=w.indexOf(st);if(Mt===-1){for(let Nt=0;Nt<T.length;Nt++)if(Nt>=w.length){w.push(st),Mt=Nt;break}else if(w[Nt]===null){w[Nt]=st,Mt=Nt;break}if(Mt===-1)break}const _t=T[Mt];_t&&_t.connect(st)}}const U=new I,J=new I;function tt(G,K,st){U.setFromMatrixPosition(K.matrixWorld),J.setFromMatrixPosition(st.matrixWorld);const Mt=U.distanceTo(J),_t=K.projectionMatrix.elements,Nt=st.projectionMatrix.elements,de=_t[14]/(_t[10]-1),C=_t[14]/(_t[10]+1),ie=(_t[9]+1)/_t[5],Vt=(_t[9]-1)/_t[5],it=(_t[8]-1)/_t[0],yt=(Nt[8]+1)/Nt[0],te=de*it,ft=de*yt,zt=Mt/(-it+yt),Ae=zt*-it;if(K.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Ae),G.translateZ(zt),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),_t[10]===-1)G.projectionMatrix.copy(K.projectionMatrix),G.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const ye=de+zt,A=C+zt,M=te-Ae,z=ft+(Mt-Ae),j=ie*C/A*ye,nt=Vt*C/A*ye;G.projectionMatrix.makePerspective(M,z,j,nt,ye,A),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function Z(G,K){K===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(K.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let K=G.near,st=G.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(st=m.depthFar)),O.near=b.near=S.near=K,O.far=b.far=S.far=st,(H!==O.near||$!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),H=O.near,$=O.far),O.layers.mask=G.layers.mask|6,S.layers.mask=O.layers.mask&3,b.layers.mask=O.layers.mask&5;const Mt=G.parent,_t=O.cameras;Z(O,Mt);for(let Nt=0;Nt<_t.length;Nt++)Z(_t[Nt],Mt);_t.length===2?tt(O,S,b):O.projectionMatrix.copy(S.projectionMatrix),et(G,O,Mt)};function et(G,K,st){st===null?G.matrix.copy(K.matrixWorld):(G.matrix.copy(st.matrixWorld),G.matrix.invert(),G.matrix.multiply(K.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(K.projectionMatrix),G.projectionMatrixInverse.copy(K.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Va*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(G){c=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(G){return p[G]};let Ct=null;function Ut(G,K){if(u=K.getViewerPose(l||o),g=K,u!==null){const st=u.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let Mt=!1;st.length!==O.cameras.length&&(O.cameras.length=0,Mt=!0);for(let C=0;C<st.length;C++){const ie=st[C];let Vt=null;if(f!==null)Vt=f.getViewport(ie);else{const yt=h.getViewSubImage(d,ie);Vt=yt.viewport,C===0&&(t.setRenderTargetTextures(x,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(x))}let it=L[C];it===void 0&&(it=new vn,it.layers.enable(C),it.viewport=new we,L[C]=it),it.matrix.fromArray(ie.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(ie.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),C===0&&(O.matrix.copy(it.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Mt===!0&&O.cameras.push(it)}const _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();const C=h.getDepthInformation(st[0]);C&&C.isValid&&C.texture&&m.init(C,s.renderState)}if(_t&&_t.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let C=0;C<st.length;C++){const ie=st[C].camera;if(ie){let Vt=p[ie];Vt||(Vt=new Ru,p[ie]=Vt);const it=h.getCameraImage(ie);Vt.sourceTexture=it}}}}for(let st=0;st<T.length;st++){const Mt=w[st],_t=T[st];Mt!==null&&_t!==void 0&&_t.update(Mt,K,l||o)}Ct&&Ct(G,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}const kt=new Cu;kt.setAnimationLoop(Ut),this.setAnimationLoop=function(G){Ct=G},this.dispose=function(){}}}const xi=new zn,sg=new he;function rg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Su(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=t.get(p),y=v.envMap,x=v.envMapRotation;y&&(m.envMap.value=y,xi.copy(x),xi.x*=-1,xi.y*=-1,xi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),m.envMapRotation.value.setFromMatrix4(sg.makeRotationFromEuler(xi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function og(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){const x=y.program;n.uniformBlockBinding(v,x)}function l(v,y){let x=s[v.id];x===void 0&&(g(v),x=u(v),s[v.id]=x,v.addEventListener("dispose",m));const T=y.program;n.updateUBOMapping(v,T);const w=t.render.frame;r[v.id]!==w&&(d(v),r[v.id]=w)}function u(v){const y=h();v.__bindingPointIndex=y;const x=i.createBuffer(),T=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,T,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const y=s[v.id],x=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,R=x.length;w<R;w++){const P=Array.isArray(x[w])?x[w]:[x[w]];for(let S=0,b=P.length;S<b;S++){const L=P[S];if(f(L,w,S,T)===!0){const O=L.__offset,H=Array.isArray(L.value)?L.value:[L.value];let $=0;for(let q=0;q<H.length;q++){const k=H[q],B=_(k);typeof k=="number"||typeof k=="boolean"?(L.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,O+$,L.__data)):k.isMatrix3?(L.__data[0]=k.elements[0],L.__data[1]=k.elements[1],L.__data[2]=k.elements[2],L.__data[3]=0,L.__data[4]=k.elements[3],L.__data[5]=k.elements[4],L.__data[6]=k.elements[5],L.__data[7]=0,L.__data[8]=k.elements[6],L.__data[9]=k.elements[7],L.__data[10]=k.elements[8],L.__data[11]=0):(k.toArray(L.__data,$),$+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,y,x,T){const w=v.value,R=y+"_"+x;if(T[R]===void 0)return typeof w=="number"||typeof w=="boolean"?T[R]=w:T[R]=w.clone(),!0;{const P=T[R];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return T[R]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function g(v){const y=v.uniforms;let x=0;const T=16;for(let R=0,P=y.length;R<P;R++){const S=Array.isArray(y[R])?y[R]:[y[R]];for(let b=0,L=S.length;b<L;b++){const O=S[b],H=Array.isArray(O.value)?O.value:[O.value];for(let $=0,q=H.length;$<q;$++){const k=H[$],B=_(k),U=x%T,J=U%B.boundary,tt=U+J;x+=J,tt!==0&&T-tt<B.storage&&(x+=T-tt),O.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=B.storage}}}const w=x%T;return w>0&&(x+=T-w),v.__size=x,v.__cache={},this}function _(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){const y=v.target;y.removeEventListener("dispose",m);const x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class ag{constructor(t={}){const{canvas:e=Dh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let T=!1;this._outputColorSpace=ze;let w=0,R=0,P=null,S=-1,b=null;const L=new we,O=new we;let H=null;const $=new pt(0);let q=0,k=e.width,B=e.height,U=1,J=null,tt=null;const Z=new we(0,0,k,B),et=new we(0,0,k,B);let Ct=!1;const Ut=new dl;let kt=!1,G=!1;const K=new he,st=new I,Mt=new we,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Nt=!1;function de(){return P===null?U:1}let C=n;function ie(E,N){return e.getContext(E,N)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Qa}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",rt,!1),C===null){const N="webgl2";if(C=ie(N,E),C===null)throw ie(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Vt,it,yt,te,ft,zt,Ae,ye,A,M,z,j,nt,Y,Pt,ut,Tt,Rt,lt,xt,Gt,It,mt,$t;function D(){Vt=new _m(C),Vt.init(),It=new Q0(C,Vt),it=new um(C,Vt,t,It),yt=new Z0(C,Vt),it.reversedDepthBuffer&&d&&yt.buffers.depth.setReversed(!0),te=new ym(C),ft=new B0,zt=new J0(C,Vt,yt,ft,it,It,te),Ae=new dm(x),ye=new gm(x),A=new Td(C),mt=new lm(C,A),M=new vm(C,A,te,mt),z=new Sm(C,M,A,te),lt=new Mm(C,it,zt),ut=new hm(ft),j=new F0(x,Ae,ye,Vt,it,mt,ut),nt=new rg(x,ft),Y=new k0,Pt=new q0(Vt),Rt=new am(x,Ae,ye,yt,z,f,c),Tt=new j0(x,z,it),$t=new og(C,te,it,yt),xt=new cm(C,Vt,te),Gt=new xm(C,Vt,te),te.programs=j.programs,x.capabilities=it,x.extensions=Vt,x.properties=ft,x.renderLists=Y,x.shadowMap=Tt,x.state=yt,x.info=te}D();const ct=new ig(x,C);this.xr=ct,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const E=Vt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Vt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(E){E!==void 0&&(U=E,this.setSize(k,B,!1))},this.getSize=function(E){return E.set(k,B)},this.setSize=function(E,N,V=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=E,B=N,e.width=Math.floor(E*U),e.height=Math.floor(N*U),V===!0&&(e.style.width=E+"px",e.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(k*U,B*U).floor()},this.setDrawingBufferSize=function(E,N,V){k=E,B=N,U=V,e.width=Math.floor(E*V),e.height=Math.floor(N*V),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(Z)},this.setViewport=function(E,N,V,X){E.isVector4?Z.set(E.x,E.y,E.z,E.w):Z.set(E,N,V,X),yt.viewport(L.copy(Z).multiplyScalar(U).round())},this.getScissor=function(E){return E.copy(et)},this.setScissor=function(E,N,V,X){E.isVector4?et.set(E.x,E.y,E.z,E.w):et.set(E,N,V,X),yt.scissor(O.copy(et).multiplyScalar(U).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(E){yt.setScissorTest(Ct=E)},this.setOpaqueSort=function(E){J=E},this.setTransparentSort=function(E){tt=E},this.getClearColor=function(E){return E.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,V=!0){let X=0;if(E){let F=!1;if(P!==null){const ot=P.texture.format;F=ot===al||ot===ol||ot===rl}if(F){const ot=P.texture.type,vt=ot===Bn||ot===Ci||ot===Os||ot===Fs||ot===nl||ot===il,wt=Rt.getClearColor(),St=Rt.getClearAlpha(),Ht=wt.r,Wt=wt.g,Ot=wt.b;vt?(g[0]=Ht,g[1]=Wt,g[2]=Ot,g[3]=St,C.clearBufferuiv(C.COLOR,0,g)):(_[0]=Ht,_[1]=Wt,_[2]=Ot,_[3]=St,C.clearBufferiv(C.COLOR,0,_))}else X|=C.COLOR_BUFFER_BIT}N&&(X|=C.DEPTH_BUFFER_BIT),V&&(X|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),Rt.dispose(),Y.dispose(),Pt.dispose(),ft.dispose(),Ae.dispose(),ye.dispose(),z.dispose(),mt.dispose(),$t.dispose(),j.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Rn),ct.removeEventListener("sessionend",Rl),hi.stop()};function ht(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const E=te.autoReset,N=Tt.enabled,V=Tt.autoUpdate,X=Tt.needsUpdate,F=Tt.type;D(),te.autoReset=E,Tt.enabled=N,Tt.autoUpdate=V,Tt.needsUpdate=X,Tt.type=F}function rt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Q(E){const N=E.target;N.removeEventListener("dispose",Q),At(N)}function At(E){Xt(E),ft.remove(E)}function Xt(E){const N=ft.get(E).programs;N!==void 0&&(N.forEach(function(V){j.releaseProgram(V)}),E.isShaderMaterial&&j.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,V,X,F,ot){N===null&&(N=_t);const vt=F.isMesh&&F.matrixWorld.determinant()<0,wt=$u(E,N,V,X,F);yt.setMaterial(X,vt);let St=V.index,Ht=1;if(X.wireframe===!0){if(St=M.getWireframeAttribute(V),St===void 0)return;Ht=2}const Wt=V.drawRange,Ot=V.attributes.position;let Qt=Wt.start*Ht,fe=(Wt.start+Wt.count)*Ht;ot!==null&&(Qt=Math.max(Qt,ot.start*Ht),fe=Math.min(fe,(ot.start+ot.count)*Ht)),St!==null?(Qt=Math.max(Qt,0),fe=Math.min(fe,St.count)):Ot!=null&&(Qt=Math.max(Qt,0),fe=Math.min(fe,Ot.count));const Te=fe-Qt;if(Te<0||Te===1/0)return;mt.setup(F,X,wt,V,St);let _e,me=xt;if(St!==null&&(_e=A.get(St),me=Gt,me.setIndex(_e)),F.isMesh)X.wireframe===!0?(yt.setLineWidth(X.wireframeLinewidth*de()),me.setMode(C.LINES)):me.setMode(C.TRIANGLES);else if(F.isLine){let Bt=X.linewidth;Bt===void 0&&(Bt=1),yt.setLineWidth(Bt*de()),F.isLineSegments?me.setMode(C.LINES):F.isLineLoop?me.setMode(C.LINE_LOOP):me.setMode(C.LINE_STRIP)}else F.isPoints?me.setMode(C.POINTS):F.isSprite&&me.setMode(C.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ks("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),me.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))me.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Bt=F._multiDrawStarts,Me=F._multiDrawCounts,se=F._multiDrawCount,on=St?A.get(St).bytesPerElement:1,Ui=ft.get(X).currentProgram.getUniforms();for(let an=0;an<se;an++)Ui.setValue(C,"_gl_DrawID",an),me.render(Bt[an]/on,Me[an])}else if(F.isInstancedMesh)me.renderInstances(Qt,Te,F.count);else if(V.isInstancedBufferGeometry){const Bt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Me=Math.min(V.instanceCount,Bt);me.renderInstances(Qt,Te,Me)}else me.render(Qt,Te)};function ge(E,N,V){E.transparent===!0&&E.side===De&&E.forceSinglePass===!1?(E.side=tn,E.needsUpdate=!0,qs(E,N,V),E.side=ci,E.needsUpdate=!0,qs(E,N,V),E.side=De):qs(E,N,V)}this.compile=function(E,N,V=null){V===null&&(V=E),p=Pt.get(V),p.init(N),y.push(p),V.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),E!==V&&E.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const X=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const ot=F.material;if(ot)if(Array.isArray(ot))for(let vt=0;vt<ot.length;vt++){const wt=ot[vt];ge(wt,V,F),X.add(wt)}else ge(ot,V,F),X.add(ot)}),p=y.pop(),X},this.compileAsync=function(E,N,V=null){const X=this.compile(E,N,V);return new Promise(F=>{function ot(){if(X.forEach(function(vt){ft.get(vt).currentProgram.isReady()&&X.delete(vt)}),X.size===0){F(E);return}setTimeout(ot,10)}Vt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let re=null;function Gn(E){re&&re(E)}function Rn(){hi.stop()}function Rl(){hi.start()}const hi=new Cu;hi.setAnimationLoop(Gn),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(E){re=E,ct.setAnimationLoop(E),E===null?hi.stop():hi.start()},ct.addEventListener("sessionstart",Rn),ct.addEventListener("sessionend",Rl),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(N),N=ct.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,N,P),p=Pt.get(E,y.length),p.init(N),y.push(p),K.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Ut.setFromProjectionMatrix(K,Un,N.reversedDepth),G=this.localClippingEnabled,kt=ut.init(this.clippingPlanes,G),m=Y.get(E,v.length),m.init(),v.push(m),ct.enabled===!0&&ct.isPresenting===!0){const ot=x.xr.getDepthSensingMesh();ot!==null&&ao(ot,N,-1/0,x.sortObjects)}ao(E,N,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(J,tt),Nt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Nt&&Rt.addToRenderList(m,E),this.info.render.frame++,kt===!0&&ut.beginShadows();const V=p.state.shadowsArray;Tt.render(V,E,N),kt===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,F=m.transmissive;if(p.setupLights(),N.isArrayCamera){const ot=N.cameras;if(F.length>0)for(let vt=0,wt=ot.length;vt<wt;vt++){const St=ot[vt];Pl(X,F,E,St)}Nt&&Rt.render(E);for(let vt=0,wt=ot.length;vt<wt;vt++){const St=ot[vt];Cl(m,E,St,St.viewport)}}else F.length>0&&Pl(X,F,E,N),Nt&&Rt.render(E),Cl(m,E,N);P!==null&&R===0&&(zt.updateMultisampleRenderTarget(P),zt.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(x,E,N),mt.resetDefaultState(),S=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],kt===!0&&ut.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function ao(E,N,V,X){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)V=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Ut.intersectsSprite(E)){X&&Mt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(K);const vt=z.update(E),wt=E.material;wt.visible&&m.push(E,vt,wt,V,Mt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Ut.intersectsObject(E))){const vt=z.update(E),wt=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Mt.copy(E.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Mt.copy(vt.boundingSphere.center)),Mt.applyMatrix4(E.matrixWorld).applyMatrix4(K)),Array.isArray(wt)){const St=vt.groups;for(let Ht=0,Wt=St.length;Ht<Wt;Ht++){const Ot=St[Ht],Qt=wt[Ot.materialIndex];Qt&&Qt.visible&&m.push(E,vt,Qt,V,Mt.z,Ot)}}else wt.visible&&m.push(E,vt,wt,V,Mt.z,null)}}const ot=E.children;for(let vt=0,wt=ot.length;vt<wt;vt++)ao(ot[vt],N,V,X)}function Cl(E,N,V,X){const F=E.opaque,ot=E.transmissive,vt=E.transparent;p.setupLightsView(V),kt===!0&&ut.setGlobalState(x.clippingPlanes,V),X&&yt.viewport(L.copy(X)),F.length>0&&Xs(F,N,V),ot.length>0&&Xs(ot,N,V),vt.length>0&&Xs(vt,N,V),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Pl(E,N,V,X){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new yn(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?On:Bn,minFilter:Ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));const ot=p.state.transmissionRenderTarget[X.id],vt=X.viewport||L;ot.setSize(vt.z*x.transmissionResolutionScale,vt.w*x.transmissionResolutionScale);const wt=x.getRenderTarget(),St=x.getActiveCubeFace(),Ht=x.getActiveMipmapLevel();x.setRenderTarget(ot),x.getClearColor($),q=x.getClearAlpha(),q<1&&x.setClearColor(16777215,.5),x.clear(),Nt&&Rt.render(V);const Wt=x.toneMapping;x.toneMapping=oi;const Ot=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),kt===!0&&ut.setGlobalState(x.clippingPlanes,X),Xs(E,V,X),zt.updateMultisampleRenderTarget(ot),zt.updateRenderTargetMipmap(ot),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let fe=0,Te=N.length;fe<Te;fe++){const _e=N[fe],me=_e.object,Bt=_e.geometry,Me=_e.material,se=_e.group;if(Me.side===De&&me.layers.test(X.layers)){const on=Me.side;Me.side=tn,Me.needsUpdate=!0,Il(me,V,X,Bt,Me,se),Me.side=on,Me.needsUpdate=!0,Qt=!0}}Qt===!0&&(zt.updateMultisampleRenderTarget(ot),zt.updateRenderTargetMipmap(ot))}x.setRenderTarget(wt,St,Ht),x.setClearColor($,q),Ot!==void 0&&(X.viewport=Ot),x.toneMapping=Wt}function Xs(E,N,V){const X=N.isScene===!0?N.overrideMaterial:null;for(let F=0,ot=E.length;F<ot;F++){const vt=E[F],wt=vt.object,St=vt.geometry,Ht=vt.group;let Wt=vt.material;Wt.allowOverride===!0&&X!==null&&(Wt=X),wt.layers.test(V.layers)&&Il(wt,N,V,St,Wt,Ht)}}function Il(E,N,V,X,F,ot){E.onBeforeRender(x,N,V,X,F,ot),E.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(x,N,V,X,E,ot),F.transparent===!0&&F.side===De&&F.forceSinglePass===!1?(F.side=tn,F.needsUpdate=!0,x.renderBufferDirect(V,N,X,F,E,ot),F.side=ci,F.needsUpdate=!0,x.renderBufferDirect(V,N,X,F,E,ot),F.side=De):x.renderBufferDirect(V,N,X,F,E,ot),E.onAfterRender(x,N,V,X,F,ot)}function qs(E,N,V){N.isScene!==!0&&(N=_t);const X=ft.get(E),F=p.state.lights,ot=p.state.shadowsArray,vt=F.state.version,wt=j.getParameters(E,F.state,ot,N,V),St=j.getProgramCacheKey(wt);let Ht=X.programs;X.environment=E.isMeshStandardMaterial?N.environment:null,X.fog=N.fog,X.envMap=(E.isMeshStandardMaterial?ye:Ae).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Ht===void 0&&(E.addEventListener("dispose",Q),Ht=new Map,X.programs=Ht);let Wt=Ht.get(St);if(Wt!==void 0){if(X.currentProgram===Wt&&X.lightsStateVersion===vt)return Dl(E,wt),Wt}else wt.uniforms=j.getUniforms(E),E.onBeforeCompile(wt,x),Wt=j.acquireProgram(wt,St),Ht.set(St,Wt),X.uniforms=wt.uniforms;const Ot=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ot.clippingPlanes=ut.uniform),Dl(E,wt),X.needsLights=ju(E),X.lightsStateVersion=vt,X.needsLights&&(Ot.ambientLightColor.value=F.state.ambient,Ot.lightProbe.value=F.state.probe,Ot.directionalLights.value=F.state.directional,Ot.directionalLightShadows.value=F.state.directionalShadow,Ot.spotLights.value=F.state.spot,Ot.spotLightShadows.value=F.state.spotShadow,Ot.rectAreaLights.value=F.state.rectArea,Ot.ltc_1.value=F.state.rectAreaLTC1,Ot.ltc_2.value=F.state.rectAreaLTC2,Ot.pointLights.value=F.state.point,Ot.pointLightShadows.value=F.state.pointShadow,Ot.hemisphereLights.value=F.state.hemi,Ot.directionalShadowMap.value=F.state.directionalShadowMap,Ot.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ot.spotShadowMap.value=F.state.spotShadowMap,Ot.spotLightMatrix.value=F.state.spotLightMatrix,Ot.spotLightMap.value=F.state.spotLightMap,Ot.pointShadowMap.value=F.state.pointShadowMap,Ot.pointShadowMatrix.value=F.state.pointShadowMatrix),X.currentProgram=Wt,X.uniformsList=null,Wt}function Ll(E){if(E.uniformsList===null){const N=E.currentProgram.getUniforms();E.uniformsList=Hr.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function Dl(E,N){const V=ft.get(E);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function $u(E,N,V,X,F){N.isScene!==!0&&(N=_t),zt.resetTextureUnits();const ot=N.fog,vt=X.isMeshStandardMaterial?N.environment:null,wt=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:us,St=(X.isMeshStandardMaterial?ye:Ae).get(X.envMap||vt),Ht=X.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Wt=!!V.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ot=!!V.morphAttributes.position,Qt=!!V.morphAttributes.normal,fe=!!V.morphAttributes.color;let Te=oi;X.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Te=x.toneMapping);const _e=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,me=_e!==void 0?_e.length:0,Bt=ft.get(X),Me=p.state.lights;if(kt===!0&&(G===!0||E!==b)){const Ye=E===b&&X.id===S;ut.setState(X,E,Ye)}let se=!1;X.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==Me.state.version||Bt.outputColorSpace!==wt||F.isBatchedMesh&&Bt.batching===!1||!F.isBatchedMesh&&Bt.batching===!0||F.isBatchedMesh&&Bt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Bt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Bt.instancing===!1||!F.isInstancedMesh&&Bt.instancing===!0||F.isSkinnedMesh&&Bt.skinning===!1||!F.isSkinnedMesh&&Bt.skinning===!0||F.isInstancedMesh&&Bt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Bt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Bt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Bt.instancingMorph===!1&&F.morphTexture!==null||Bt.envMap!==St||X.fog===!0&&Bt.fog!==ot||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==ut.numPlanes||Bt.numIntersection!==ut.numIntersection)||Bt.vertexAlphas!==Ht||Bt.vertexTangents!==Wt||Bt.morphTargets!==Ot||Bt.morphNormals!==Qt||Bt.morphColors!==fe||Bt.toneMapping!==Te||Bt.morphTargetsCount!==me)&&(se=!0):(se=!0,Bt.__version=X.version);let on=Bt.currentProgram;se===!0&&(on=qs(X,N,F));let Ui=!1,an=!1,Ms=!1;const Se=on.getUniforms(),fn=Bt.uniforms;if(yt.useProgram(on.program)&&(Ui=!0,an=!0,Ms=!0),X.id!==S&&(S=X.id,an=!0),Ui||b!==E){yt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Se.setValue(C,"projectionMatrix",E.projectionMatrix),Se.setValue(C,"viewMatrix",E.matrixWorldInverse);const sn=Se.map.cameraPosition;sn!==void 0&&sn.setValue(C,st.setFromMatrixPosition(E.matrixWorld)),it.logarithmicDepthBuffer&&Se.setValue(C,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Se.setValue(C,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,an=!0,Ms=!0)}if(F.isSkinnedMesh){Se.setOptional(C,F,"bindMatrix"),Se.setOptional(C,F,"bindMatrixInverse");const Ye=F.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),Se.setValue(C,"boneTexture",Ye.boneTexture,zt))}F.isBatchedMesh&&(Se.setOptional(C,F,"batchingTexture"),Se.setValue(C,"batchingTexture",F._matricesTexture,zt),Se.setOptional(C,F,"batchingIdTexture"),Se.setValue(C,"batchingIdTexture",F._indirectTexture,zt),Se.setOptional(C,F,"batchingColorTexture"),F._colorsTexture!==null&&Se.setValue(C,"batchingColorTexture",F._colorsTexture,zt));const pn=V.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&lt.update(F,V,on),(an||Bt.receiveShadow!==F.receiveShadow)&&(Bt.receiveShadow=F.receiveShadow,Se.setValue(C,"receiveShadow",F.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(fn.envMap.value=St,fn.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&N.environment!==null&&(fn.envMapIntensity.value=N.environmentIntensity),an&&(Se.setValue(C,"toneMappingExposure",x.toneMappingExposure),Bt.needsLights&&Yu(fn,Ms),ot&&X.fog===!0&&nt.refreshFogUniforms(fn,ot),nt.refreshMaterialUniforms(fn,X,U,B,p.state.transmissionRenderTarget[E.id]),Hr.upload(C,Ll(Bt),fn,zt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Hr.upload(C,Ll(Bt),fn,zt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Se.setValue(C,"center",F.center),Se.setValue(C,"modelViewMatrix",F.modelViewMatrix),Se.setValue(C,"normalMatrix",F.normalMatrix),Se.setValue(C,"modelMatrix",F.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Ye=X.uniformsGroups;for(let sn=0,lo=Ye.length;sn<lo;sn++){const di=Ye[sn];$t.update(di,on),$t.bind(di,on)}}return on}function Yu(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function ju(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,N,V){const X=ft.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),ft.get(E.texture).__webglTexture=N,ft.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:V,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,N){const V=ft.get(E);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0};const Ku=C.createFramebuffer();this.setRenderTarget=function(E,N=0,V=0){P=E,w=N,R=V;let X=!0,F=null,ot=!1,vt=!1;if(E){const St=ft.get(E);if(St.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(C.FRAMEBUFFER,null),X=!1;else if(St.__webglFramebuffer===void 0)zt.setupRenderTarget(E);else if(St.__hasExternalTextures)zt.rebindTextures(E,ft.get(E.texture).__webglTexture,ft.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ot=E.depthTexture;if(St.__boundDepthTexture!==Ot){if(Ot!==null&&ft.has(Ot)&&(E.width!==Ot.image.width||E.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(E)}}const Ht=E.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(vt=!0);const Wt=ft.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Wt[N])?F=Wt[N][V]:F=Wt[N],ot=!0):E.samples>0&&zt.useMultisampledRTT(E)===!1?F=ft.get(E).__webglMultisampledFramebuffer:Array.isArray(Wt)?F=Wt[V]:F=Wt,L.copy(E.viewport),O.copy(E.scissor),H=E.scissorTest}else L.copy(Z).multiplyScalar(U).floor(),O.copy(et).multiplyScalar(U).floor(),H=Ct;if(V!==0&&(F=Ku),yt.bindFramebuffer(C.FRAMEBUFFER,F)&&X&&yt.drawBuffers(E,F),yt.viewport(L),yt.scissor(O),yt.setScissorTest(H),ot){const St=ft.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+N,St.__webglTexture,V)}else if(vt){const St=N;for(let Ht=0;Ht<E.textures.length;Ht++){const Wt=ft.get(E.textures[Ht]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Ht,Wt.__webglTexture,V,St)}}else if(E!==null&&V!==0){const St=ft.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,St.__webglTexture,V)}S=-1},this.readRenderTargetPixels=function(E,N,V,X,F,ot,vt,wt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=ft.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&vt!==void 0&&(St=St[vt]),St){yt.bindFramebuffer(C.FRAMEBUFFER,St);try{const Ht=E.textures[wt],Wt=Ht.format,Ot=Ht.type;if(!it.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-X&&V>=0&&V<=E.height-F&&(E.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+wt),C.readPixels(N,V,X,F,It.convert(Wt),It.convert(Ot),ot))}finally{const Ht=P!==null?ft.get(P).__webglFramebuffer:null;yt.bindFramebuffer(C.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(E,N,V,X,F,ot,vt,wt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=ft.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&vt!==void 0&&(St=St[vt]),St)if(N>=0&&N<=E.width-X&&V>=0&&V<=E.height-F){yt.bindFramebuffer(C.FRAMEBUFFER,St);const Ht=E.textures[wt],Wt=Ht.format,Ot=Ht.type;if(!it.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Qt),C.bufferData(C.PIXEL_PACK_BUFFER,ot.byteLength,C.STREAM_READ),E.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+wt),C.readPixels(N,V,X,F,It.convert(Wt),It.convert(Ot),0);const fe=P!==null?ft.get(P).__webglFramebuffer:null;yt.bindFramebuffer(C.FRAMEBUFFER,fe);const Te=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Uh(C,Te,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Qt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ot),C.deleteBuffer(Qt),C.deleteSync(Te),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,N=null,V=0){const X=Math.pow(2,-V),F=Math.floor(E.image.width*X),ot=Math.floor(E.image.height*X),vt=N!==null?N.x:0,wt=N!==null?N.y:0;zt.setTexture2D(E,0),C.copyTexSubImage2D(C.TEXTURE_2D,V,0,0,vt,wt,F,ot),yt.unbindTexture()};const Zu=C.createFramebuffer(),Ju=C.createFramebuffer();this.copyTextureToTexture=function(E,N,V=null,X=null,F=0,ot=null){ot===null&&(F!==0?(ks("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ot=F,F=0):ot=0);let vt,wt,St,Ht,Wt,Ot,Qt,fe,Te;const _e=E.isCompressedTexture?E.mipmaps[ot]:E.image;if(V!==null)vt=V.max.x-V.min.x,wt=V.max.y-V.min.y,St=V.isBox3?V.max.z-V.min.z:1,Ht=V.min.x,Wt=V.min.y,Ot=V.isBox3?V.min.z:0;else{const pn=Math.pow(2,-F);vt=Math.floor(_e.width*pn),wt=Math.floor(_e.height*pn),E.isDataArrayTexture?St=_e.depth:E.isData3DTexture?St=Math.floor(_e.depth*pn):St=1,Ht=0,Wt=0,Ot=0}X!==null?(Qt=X.x,fe=X.y,Te=X.z):(Qt=0,fe=0,Te=0);const me=It.convert(N.format),Bt=It.convert(N.type);let Me;N.isData3DTexture?(zt.setTexture3D(N,0),Me=C.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(zt.setTexture2DArray(N,0),Me=C.TEXTURE_2D_ARRAY):(zt.setTexture2D(N,0),Me=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,N.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,N.unpackAlignment);const se=C.getParameter(C.UNPACK_ROW_LENGTH),on=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Ui=C.getParameter(C.UNPACK_SKIP_PIXELS),an=C.getParameter(C.UNPACK_SKIP_ROWS),Ms=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,_e.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,_e.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ht),C.pixelStorei(C.UNPACK_SKIP_ROWS,Wt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ot);const Se=E.isDataArrayTexture||E.isData3DTexture,fn=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){const pn=ft.get(E),Ye=ft.get(N),sn=ft.get(pn.__renderTarget),lo=ft.get(Ye.__renderTarget);yt.bindFramebuffer(C.READ_FRAMEBUFFER,sn.__webglFramebuffer),yt.bindFramebuffer(C.DRAW_FRAMEBUFFER,lo.__webglFramebuffer);for(let di=0;di<St;di++)Se&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ft.get(E).__webglTexture,F,Ot+di),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ft.get(N).__webglTexture,ot,Te+di)),C.blitFramebuffer(Ht,Wt,vt,wt,Qt,fe,vt,wt,C.DEPTH_BUFFER_BIT,C.NEAREST);yt.bindFramebuffer(C.READ_FRAMEBUFFER,null),yt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(F!==0||E.isRenderTargetTexture||ft.has(E)){const pn=ft.get(E),Ye=ft.get(N);yt.bindFramebuffer(C.READ_FRAMEBUFFER,Zu),yt.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ju);for(let sn=0;sn<St;sn++)Se?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,pn.__webglTexture,F,Ot+sn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,pn.__webglTexture,F),fn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ye.__webglTexture,ot,Te+sn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ye.__webglTexture,ot),F!==0?C.blitFramebuffer(Ht,Wt,vt,wt,Qt,fe,vt,wt,C.COLOR_BUFFER_BIT,C.NEAREST):fn?C.copyTexSubImage3D(Me,ot,Qt,fe,Te+sn,Ht,Wt,vt,wt):C.copyTexSubImage2D(Me,ot,Qt,fe,Ht,Wt,vt,wt);yt.bindFramebuffer(C.READ_FRAMEBUFFER,null),yt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else fn?E.isDataTexture||E.isData3DTexture?C.texSubImage3D(Me,ot,Qt,fe,Te,vt,wt,St,me,Bt,_e.data):N.isCompressedArrayTexture?C.compressedTexSubImage3D(Me,ot,Qt,fe,Te,vt,wt,St,me,_e.data):C.texSubImage3D(Me,ot,Qt,fe,Te,vt,wt,St,me,Bt,_e):E.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ot,Qt,fe,vt,wt,me,Bt,_e.data):E.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ot,Qt,fe,_e.width,_e.height,me,_e.data):C.texSubImage2D(C.TEXTURE_2D,ot,Qt,fe,vt,wt,me,Bt,_e);C.pixelStorei(C.UNPACK_ROW_LENGTH,se),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,on),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ui),C.pixelStorei(C.UNPACK_SKIP_ROWS,an),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ms),ot===0&&N.generateMipmaps&&C.generateMipmap(Me),yt.unbindTexture()},this.initRenderTarget=function(E){ft.get(E).__webglFramebuffer===void 0&&zt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?zt.setTextureCube(E,0):E.isData3DTexture?zt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?zt.setTexture2DArray(E,0):zt.setTexture2D(E,0),yt.unbindTexture()},this.resetState=function(){w=0,R=0,P=null,yt.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}}const Gr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class _s{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const lg=new xl(-1,1,1,-1,0,1);class cg extends Ee{constructor(){super(),this.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Jt([0,2,0,0,2,0],2))}}const ug=new cg;class Ml{constructor(t){this._mesh=new Ft(ug,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,lg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class hg extends _s{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ue?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Hs.clone(t.uniforms),this.material=new Ue({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ml(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Hc extends _s{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class dg extends _s{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class fg{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new gt);this._width=n.width,this._height=n.height,e=new yn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:On}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new hg(Gr),this.copyPass.material.blending=Kn,this.clock=new Sd}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Hc!==void 0&&(o instanceof Hc?n=!0:o instanceof dg&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new gt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class pg extends _s{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new pt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const mg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new pt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class ds extends _s{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new gt(t.x,t.y):new gt(256,256),this.clearColor=new pt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new yn(r,o,{type:On}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const h=new yn(r,o,{type:On});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const d=new yn(r,o,{type:On});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=mg;this.highPassUniforms=Hs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ue({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new gt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Hs.clone(Gr.uniforms),this.blendMaterial=new Ue({uniforms:this.copyUniforms,vertexShader:Gr.vertexShader,fragmentShader:Gr.fragmentShader,blending:wn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new pt,this._oldClearAlpha=1,this._basic=new dn,this._fsQuad=new Ml(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new gt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=ds.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=ds.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ue({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new gt(.5,.5)},direction:{value:new gt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(t){return new Ue({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}ds.BlurDirectionX=new gt(1,0);ds.BlurDirectionY=new gt(0,1);const br={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class gg extends _s{constructor(){super(),this.uniforms=Hs.clone(br.uniforms),this.material=new pd({name:br.name,uniforms:this.uniforms,vertexShader:br.vertexShader,fragmentShader:br.fragmentShader}),this._fsQuad=new Ml(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ee.getTransfer(this._outputColorSpace)===le&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===eu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===nu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===iu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===tl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ru?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ou?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===su&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function Sl(i,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count;let o=0;const a=Object.keys(i.attributes),c={},l={},u=[],h=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let v=0,y=a.length;v<y;v++){const x=a[v],T=i.attributes[x];c[x]=new T.constructor(new T.array.constructor(T.count*T.itemSize),T.itemSize,T.normalized);const w=i.morphAttributes[x];w&&(l[x]||(l[x]=[]),w.forEach((R,P)=>{const S=new R.array.constructor(R.count*R.itemSize);l[x][P]=new R.constructor(S,R.itemSize,R.normalized)}))}const f=t*.5,g=Math.log10(1/t),_=Math.pow(10,g),m=f*_;for(let v=0;v<r;v++){const y=n?n.getX(v):v;let x="";for(let T=0,w=a.length;T<w;T++){const R=a[T],P=i.getAttribute(R),S=P.itemSize;for(let b=0;b<S;b++)x+=`${~~(P[h[b]](y)*_+m)},`}if(x in e)u.push(e[x]);else{for(let T=0,w=a.length;T<w;T++){const R=a[T],P=i.getAttribute(R),S=i.morphAttributes[R],b=P.itemSize,L=c[R],O=l[R];for(let H=0;H<b;H++){const $=h[H],q=d[H];if(L[q](o,P[$](y)),S)for(let k=0,B=S.length;k<B;k++)O[k][q](o,S[k][$](y))}}e[x]=o,u.push(o),o++}}const p=i.clone();for(const v in i.attributes){const y=c[v];if(p.setAttribute(v,new y.constructor(y.array.slice(0,o*y.itemSize),y.itemSize,y.normalized)),v in l)for(let x=0;x<l[v].length;x++){const T=l[v][x];p.morphAttributes[v][x]=new T.constructor(T.array.slice(0,o*T.itemSize),T.itemSize,T.normalized)}}return p.setIndex(u),p}function _g(i,t,e){let n=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)+Math.imul(e|0,1442695041);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295}function ue(i,t,e,n,s=.5,r=1,o=1){const a=new Float32Array(i*i);let c=1,l=0,u=t;for(let h=0;h<e;h++){const d=Math.max(2,Math.min(256,Math.round(u*r))),f=Math.max(2,Math.min(256,Math.round(u*o))),g=new Float32Array(d*f);for(let _=0;_<f;_++)for(let m=0;m<d;m++)g[_*d+m]=_g(m,_,n+h*977);for(let _=0;_<i;_++){const m=_/i*f,p=Math.floor(m),v=p%f,y=(v+1)%f,x=m-p,T=x*x*(3-2*x),w=v*d,R=y*d,P=_*i;for(let S=0;S<i;S++){const b=S/i*d,L=Math.floor(b),O=L%d,H=(O+1)%d,$=b-L,q=$*$*(3-2*$),k=g[w+O],B=g[w+H],U=g[R+O],J=g[R+H],tt=(k+(B-k)*q)*(1-T)+(U+(J-U)*q)*T;a[P+S]+=tt*c}}l+=c,c*=s,u*=2}for(let h=0;h<a.length;h++)a[h]/=l;return a}const Pe=i=>i<0?0:i>1?1:i,nn=(i,t,e)=>{const n=Pe((e-i)/(t-i));return n*n*(3-2*n)},Zt=i=>Math.max(0,Math.min(255,Math.round(i*255)));function $e(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function ae(i,{srgb:t=!1,repeat:e=1,aniso:n=8}={}){const s=new ps(i);return s.wrapS=s.wrapT=qr,Array.isArray(e)?s.repeat.set(e[0],e[1]):s.repeat.set(e,e),t&&(s.colorSpace=ze),s.anisotropy=n,s.needsUpdate=!0,s}function kn(i,t,e){const n=$e(t,t),s=n.getContext("2d"),r=s.createImageData(t,t);for(let o=0;o<t;o++){const a=(o-1+t)%t,c=(o+1)%t;for(let l=0;l<t;l++){const u=(l-1+t)%t,h=(l+1)%t,d=(i[o*t+h]-i[o*t+u])*e,f=(i[c*t+l]-i[a*t+l])*e,g=1/Math.sqrt(d*d+f*f+1),_=(o*t+l)*4;r.data[_]=Zt(-d*g*.5+.5),r.data[_+1]=Zt(f*g*.5+.5),r.data[_+2]=Zt(g*.5+.5),r.data[_+3]=255}}return s.putImageData(r,0,0),n}function Hn(i,t,e,n){const s=$e(t,t),r=s.getContext("2d"),o=r.createImageData(t,t);for(let a=0;a<i.length;a++){const c=Zt(e+(n-e)*Pe(i[a]));o.data[a*4]=c,o.data[a*4+1]=c,o.data[a*4+2]=c,o.data[a*4+3]=255}return r.putImageData(o,0,0),s}function vg(i,t,e,n,s,r,o,a){i.strokeStyle=o,i.lineWidth=a,i.lineCap="round";const c=[e],l=[n],u=20;e<u?c.push(e+t):e>t-u&&c.push(e-t),n<u?l.push(n+t):n>t-u&&l.push(n-t);for(const h of c)for(const d of l)i.beginPath(),i.moveTo(e+h,n+d),i.lineTo(s+h,r+d),i.stroke()}function vs(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}let Er=null;function xg(){if(Er)return Er;const i=512,t=ue(i,4,4,101),e=ue(i,18,4,217),n=ue(i,72,2,331),s=new Float32Array(i*i);for(let h=0;h<s.length;h++)s[h]=t[h]*.42+e[h]*.34+n[h]*.24;const r=$e(i,i),o=r.getContext("2d"),a=o.createImageData(i,i);for(let h=0;h<i;h++)for(let d=0;d<i;d++){const f=h*i+d,g=s[f],_=t[f],m=e[f],p=n[f];let v=.8+g*.17+(m-.5)*.07,y=.82+g*.15+(p-.5)*.05,x=.74+g*.15+(_-.5)*.05;if(_>.61){const w=nn(.61,.92,_)*.35;v+=w*.1,y+=w*.04,x-=w*.08}if(m<.36){const w=nn(.36,.12,m)*.4;v-=w*.26,y-=w*.24,x-=w*.2}const T=f*4;a.data[T]=Zt(v),a.data[T+1]=Zt(y),a.data[T+2]=Zt(x),a.data[T+3]=255}o.putImageData(a,0,0);const c=vs(9917);for(let h=0;h<11e3;h++){const d=c()*i,f=c()*i,g=3+c()*10,_=Math.PI*.5+(c()-.5)*1.15,m=165+c()*85,p=c();let v;p<.5?v=`rgba(${Math.round(m*.86)},${Math.round(m)},${Math.round(m*.7)},${.2+c()*.32})`:p<.8?v=`rgba(${Math.round(m*.95)},${Math.round(m*.98)},${Math.round(m*.78)},${.16+c()*.3})`:v=`rgba(${Math.round(m*.62)},${Math.round(m*.56)},${Math.round(m*.42)},${.2+c()*.28})`,vg(o,i,d,f,d+Math.cos(_)*g,f+Math.sin(_)*g,v,.65+c()*1.25)}for(let h=0;h<420;h++){const d=c()*i,f=c()*i,g=.8+c()*2.1,_=120+c()*80,m=c();o.fillStyle=`rgba(${Math.round(_+m*22)},${Math.round(_+m*12)},${Math.round(_*.86)},${.35+c()*.3})`;for(const p of[0,d<6?i:0,d>i-6?-i:0])for(const v of[0,f<6?i:0,f>i-6?-i:0])(p||v)&&!(p===0||v===0)||(o.beginPath(),o.arc(d+p,f+v,g,0,Math.PI*2),o.fill())}const l=new Float32Array(i*i);for(let h=0;h<l.length;h++)l[h]=.78+t[h]*.1+n[h]*.12;const u=40;return Er={map:ae(r,{srgb:!0,repeat:u,aniso:8}),normalMap:ae(kn(s,i,34),{repeat:u,aniso:8}),roughnessMap:ae(Hn(l,i,.7,1),{repeat:u,aniso:4})},Er}let Tr=null;function Uu(){if(Tr)return Tr;const i=256,t=ue(i,4,4,71),e=ue(i,20,3,83),n=ue(i,80,1,97),s=new Float32Array(i*i),r=new Float32Array(i*i),o=$e(i,i),a=o.getContext("2d"),c=a.createImageData(i,i);for(let u=0;u<s.length;u++){const h=t[u]*.45+e[u]*.33+n[u]*.22;s[u]=h;let d=.84+t[u]*.1+(e[u]-.5)*.09+(n[u]-.5)*.05;e[u]<.3&&(d-=nn(.3,.12,e[u])*.16),d=Pe(d);const f=u*4;c.data[f]=Zt(d),c.data[f+1]=Zt(d*.995),c.data[f+2]=Zt(d*.985),c.data[f+3]=255,r[u]=Pe(.34+(t[u]-.5)*.3+(e[u]-.5)*.24+(e[u]<.3?.18:0))}a.putImageData(c,0,0);const l=vs(773);for(let u=0;u<90;u++){const h=l()*i,d=l()*i,f=5+l()*26,g=l()*Math.PI*2;a.strokeStyle=`rgba(245,245,240,${.05+l()*.13})`,a.lineWidth=.5+l()*.8,a.beginPath(),a.moveTo(h,d),a.lineTo(h+Math.cos(g)*f,d+Math.sin(g)*f),a.stroke()}for(let u=0;u<160;u++){const h=l()*i,d=l()*i;a.fillStyle=`rgba(40,34,28,${.18+l()*.3})`,a.beginPath(),a.arc(h,d,.4+l()*1.3,0,Math.PI*2),a.fill()}for(let u=0;u<26;u++){const h=l()*i,d=l()*i,f=8+l()*34,g=a.createLinearGradient(h,d,h,d+f);g.addColorStop(0,"rgba(35,28,20,0.22)"),g.addColorStop(1,"rgba(35,28,20,0)"),a.fillStyle=g,a.fillRect(h,d,1.4+l()*2.4,f)}return Tr={map:ae(o,{srgb:!0,repeat:1,aniso:8}),normalMap:ae(kn(s,i,11),{repeat:1,aniso:8}),roughnessMap:ae(Hn(r,i,0,1),{repeat:1,aniso:4})},Tr}let wr=null;function Nu(){if(wr)return wr;const i=256,t=ue(i,5,3,137,.55,.28,2.6),e=ue(i,40,2,149,.5,1.4,.7),n=new Float32Array(i*i),s=new Float32Array(i*i),r=$e(i,i),o=r.getContext("2d"),a=o.createImageData(i,i);for(let l=0;l<n.length;l++){const u=t[l]*.68+e[l]*.32;n[l]=u;let h=.79+t[l]*.19+(e[l]-.5)*.07;h=Pe(h);const d=l*4;a.data[d]=Zt(h),a.data[d+1]=Zt(h),a.data[d+2]=Zt(h*1.01),a.data[d+3]=255,s[l]=Pe(.23+t[l]*.24+(e[l]-.5)*.14)}o.putImageData(a,0,0);const c=vs(139);for(let l=0;l<140;l++){const u=c()*i,h=c()*i,d=10+c()*46,f=(c()-.5)*.35;o.strokeStyle=`rgba(${c()>.5?"255,255,250":"45,48,52"},${.06+c()*.15})`,o.lineWidth=.4+c()*.9,o.beginPath(),o.moveTo(u,h),o.lineTo(u+Math.cos(f)*d,h+Math.sin(f)*d),o.stroke()}return wr={map:ae(r,{srgb:!0,repeat:1,aniso:8}),normalMap:ae(kn(n,i,9),{repeat:1,aniso:8}),roughnessMap:ae(Hn(s,i,0,1),{repeat:1,aniso:4})},wr}let Ar=null;function yg(){if(Ar)return Ar;const i=256,t=ue(i,4,4,281),e=ue(i,18,3,293),n=ue(i,70,2,307),s=new Float32Array(i*i),r=new Float32Array(i*i),o=$e(i,i),a=o.getContext("2d"),c=a.createImageData(i,i);for(let u=0;u<s.length;u++){const h=t[u]*.42+e[u]*.34+n[u]*.24;s[u]=h;let d=.6+t[u]*.26+(e[u]-.5)*.14+(n[u]-.5)*.1;n[u]<.28&&(d-=nn(.28,.08,n[u])*.22),t[u]>.72&&(d+=nn(.72,.95,t[u])*.1),d=Pe(d);const f=u*4;c.data[f]=Zt(d*1),c.data[f+1]=Zt(d*.99),c.data[f+2]=Zt(d*.96),c.data[f+3]=255,r[u]=Pe(.8+t[u]*.12+n[u]*.08)}a.putImageData(c,0,0);const l=vs(311);for(let u=0;u<16;u++){let h=l()*i,d=l()*i,f=l()*Math.PI*2;a.strokeStyle=`rgba(40,38,34,${.16+l()*.16})`,a.lineWidth=.5+l()*.7,a.beginPath(),a.moveTo(h,d);for(let g=0;g<9;g++)f+=(l()-.5)*.9,h+=Math.cos(f)*(5+l()*8),d+=Math.sin(f)*(5+l()*8),a.lineTo(h,d);a.stroke()}for(let u=0;u<40;u++){const h=l()*i,d=l()*i,f=6+l()*22,g=a.createRadialGradient(h,d,0,h,d,f);g.addColorStop(0,"rgba(45,42,36,0.16)"),g.addColorStop(1,"rgba(45,42,36,0)"),a.fillStyle=g,a.fillRect(h-f,d-f,f*2,f*2)}return Ar={map:ae(o,{srgb:!0,repeat:1,aniso:8}),normalMap:ae(kn(s,i,22),{repeat:1,aniso:8}),roughnessMap:ae(Hn(r,i,0,1),{repeat:1,aniso:4})},Ar}let Rr=null;function Mg(){if(Rr)return Rr;const i=256,t=ue(i,12,3,409),e=ue(i,48,2,419),n=new Float32Array(i*i),s=new Float32Array(i*i),r=$e(i,i),o=r.getContext("2d"),a=o.createImageData(i,i);for(let c=0;c<i;c++)for(let l=0;l<i;l++){const u=c*i+l,h=(l+c)%64,d=h<32?1:0,f=Math.min(h%32,32-h%32)/2.5,g=Pe(Math.min(1,f)),_=nn(.58,.86,t[u])*.6+nn(.7,.92,e[u])*.36;let m=d?.075:.84,p=d?.08:.63,v=d?.09:.14;m=m*(1-_)+.38*_,p=p*(1-_)+.36*_,v=v*(1-_)+.32*_;const y=.86+(e[u]-.5)*.2+(t[u]-.5)*.1;m*=y,p*=y,v*=y,n[u]=.5+(d?-.22:.2)*g+(e[u]-.5)*.18,s[u]=Pe(.42+_*.32+(t[u]-.5)*.2);const x=u*4;a.data[x]=Zt(m),a.data[x+1]=Zt(p),a.data[x+2]=Zt(v),a.data[x+3]=255}return o.putImageData(a,0,0),Rr={map:ae(r,{srgb:!0,repeat:1,aniso:8}),normalMap:ae(kn(n,i,18),{repeat:1,aniso:8}),roughnessMap:ae(Hn(s,i,0,1),{repeat:1,aniso:4})},Rr}let Cr=null;function Ou(){if(Cr)return Cr;const i=256,t=ue(i,60,2,523),e=ue(i,10,3,541),n=new Float32Array(i*i),s=new Float32Array(i*i),r=$e(i,i),o=r.getContext("2d"),a=o.createImageData(i,i);for(let c=0;c<i;c++)for(let l=0;l<i;l++){const u=c*i+l,h=(c+(1-Math.abs(l/i-.5)*2)*10)%32,d=h<14?nn(0,2.5,h)*nn(14,11.5,h):0,f=t[u]*.6+e[u]*.4;n[u]=d*.72+f*.28;let g=.085+d*.075+(f-.5)*.055;e[u]>.7&&(g+=nn(.7,.92,e[u])*.07),g=Pe(g);const _=u*4;a.data[_]=Zt(g),a.data[_+1]=Zt(g*1.02),a.data[_+2]=Zt(g*1.06),a.data[_+3]=255,s[u]=Pe(.74+(1-d)*.08+(f-.5)*.16+(e[u]>.7?.08:0))}return o.putImageData(a,0,0),Cr={map:ae(r,{srgb:!0,repeat:[1,1],aniso:8}),normalMap:ae(kn(n,i,62),{repeat:[1,1],aniso:8}),roughnessMap:ae(Hn(s,i,0,1),{repeat:[1,1],aniso:4})},Cr}let Pr=null;function Sg(){if(Pr)return Pr;const i=256,t=ue(i,5,4,601,.55,2.7,.32),e=ue(i,22,3,613,.5,2,.5),n=ue(i,6,3,631),s=new Float32Array(i*i),r=new Float32Array(i*i),o=$e(i,i),a=o.getContext("2d"),c=a.createImageData(i,i);for(let l=0;l<s.length;l++){const h=1-Math.abs(t[l]-.5)*2*.72+(e[l]-.5)*.42;s[l]=Pe(h);const d=Pe(.5+h*.5);let f=.2+d*.36,g=.155+d*.29,_=.11+d*.2;if(n[l]>.68){const p=nn(.68,.9,n[l])*.45;f=f*(1-p)+.44*p,g=g*(1-p)+.5*p,_=_*(1-p)+.36*p}const m=l*4;c.data[m]=Zt(f),c.data[m+1]=Zt(g),c.data[m+2]=Zt(_),c.data[m+3]=255,r[l]=Pe(.84+(1-h)*.12+(e[l]-.5)*.08)}return a.putImageData(c,0,0),Pr={map:ae(o,{srgb:!0,repeat:[1,2],aniso:8}),normalMap:ae(kn(s,i,46),{repeat:[1,2],aniso:8}),roughnessMap:ae(Hn(r,i,0,1),{repeat:[1,2],aniso:4})},Pr}let Ir=null;function bg(){if(Ir)return Ir;const i=256,t=ue(i,5,4,701),e=ue(i,22,3,719),n=ue(i,68,2,733),s=new Float32Array(i*i),r=new Float32Array(i*i),o=$e(i,i),a=o.getContext("2d"),c=a.createImageData(i,i);for(let u=0;u<s.length;u++){const d=nn(.28,.72,e[u])*.68+n[u]*.32;s[u]=d;const f=.5+d*.5,g=u*4;c.data[g]=Zt(f*.9),c.data[g+1]=Zt(f),c.data[g+2]=Zt(f*.78),c.data[g+3]=255,r[u]=Pe(.72+(1-d)*.18+(t[u]-.5)*.1)}a.putImageData(c,0,0);const l=vs(751);for(let u=0;u<2400;u++){const h=l()*i,d=l()*i,f=1.2+l()*3.4,g=.8+l()*2,_=l()*Math.PI,m=l();a.fillStyle=m>.55?`rgba(235,255,215,${.1+l()*.18})`:`rgba(40,58,28,${.12+l()*.18})`,a.save(),a.translate(h,d),a.rotate(_),a.beginPath(),a.ellipse(0,0,f,g,0,0,Math.PI*2),a.fill(),a.restore()}return Ir={map:ae(o,{srgb:!0,repeat:[2,2],aniso:8}),normalMap:ae(kn(s,i,38),{repeat:[2,2],aniso:8}),roughnessMap:ae(Hn(r,i,0,1),{repeat:[2,2],aniso:4})},Ir}let Lr=null;function Fu(){if(Lr)return Lr;const i=256,t=ue(i,4,4,809),e=ue(i,14,3,823),n=ue(i,52,2,839),s=ue(i,6,4,853),r=new Float32Array(i*i),o=new Float32Array(i*i),a=$e(i,i),c=a.getContext("2d"),l=c.createImageData(i,i);for(let u=0;u<r.length;u++){const d=(1-Math.abs(s[u]-.5)*2)*.45+e[u]*.33+n[u]*.22;r[u]=d;const f=Pe(.56+d*.44),g=u*4;l.data[g]=Zt(f*1),l.data[g+1]=Zt(f*.98),l.data[g+2]=Zt(f*.92),l.data[g+3]=255,o[u]=Pe(.82+(1-d)*.14+(t[u]-.5)*.08)}return c.putImageData(l,0,0),Lr={map:ae(a,{srgb:!0,repeat:1,aniso:8}),normalMap:ae(kn(r,i,42),{repeat:1,aniso:8}),roughnessMap:ae(Hn(o,i,0,1),{repeat:1,aniso:4})},Lr}let Dr=null;function Eg(){if(Dr)return Dr;const i=256,t=ue(i,5,4,907,.55,.32,2.7),e=ue(i,24,3,919),n=new Float32Array(i*i),s=new Float32Array(i*i),r=$e(i,i),o=r.getContext("2d"),a=o.createImageData(i,i);for(let c=0;c<n.length;c++){const l=Math.sin(t[c]*30)*.5+.5,u=t[c]*.45+e[c]*.3+l*.25;n[c]=u;const h=Pe(.56+u*.44),d=t[c],f=c*4;a.data[f]=Zt(h*(.92+d*.1)),a.data[f+1]=Zt(h*(.82+d*.05)),a.data[f+2]=Zt(h*(.68+d*.02)),a.data[f+3]=255,s[c]=Pe(.86+(1-u)*.1)}return o.putImageData(a,0,0),Dr={map:ae(r,{srgb:!0,repeat:[2,2],aniso:8}),normalMap:ae(kn(n,i,30),{repeat:[2,2],aniso:8}),roughnessMap:ae(Hn(s,i,0,1),{repeat:[2,2],aniso:4})},Dr}function $o(i=1){const n=ue(256,5,5,i*37+11),s=ue(256,14,3,i*53+29),r=$e(512,256),o=r.getContext("2d"),a=o.createImageData(512,256);for(let l=0;l<256;l++)for(let u=0;u<512;u++){const h=Math.floor(u/512*255),d=Math.floor(l/256*255),f=n[d*256+h],g=s[d*256+h],_=(u/512-.5)/.47,m=(l/256-.58)/.34,p=1-nn(.32,1.08,Math.hypot(_,m)),v=f*.72+g*.28,y=nn(.43,.66,v)*p,x=nn(.45,.78,v+(.5-l/256)*.5);let T=.63+x*.36,w=.69+x*.3,R=.79+x*.19;const P=Pe(y*.94),S=(l*512+u)*4;a.data[S]=Zt(T),a.data[S+1]=Zt(w),a.data[S+2]=Zt(R),a.data[S+3]=Zt(P)}o.putImageData(a,0,0);const c=new ps(r);return c.colorSpace=ze,c.anisotropy=4,c.needsUpdate=!0,c}let Yo=null;function Tg(){if(Yo)return Yo;const i=256,t=256,e=$e(i,t),n=e.getContext("2d");n.clearRect(0,0,i,t);const s=vs(4711);for(let a=0;a<42;a++){const c=i*.5+(s()-.5)*i*.5,l=t*(.42+s()*.52),u=(s()-.5)*i*.62,h=3+s()*5.5,d=(s()-.5)*i*.35,f=c+u,g=t-l,_=c+u*.35+d,m=t-l*.62,p=78+s()*34,v=32+s()*26,y=30+s()*28,x=n.createLinearGradient(0,t,0,g);x.addColorStop(0,`hsl(${p-8}, ${v}%, ${y-12}%)`),x.addColorStop(.55,`hsl(${p}, ${v}%, ${y+4}%)`),x.addColorStop(1,`hsl(${p+14}, ${v+12}%, ${y+20}%)`),n.fillStyle=x,n.beginPath(),n.moveTo(c-h,t),n.quadraticCurveTo(_-h*.55,m,f,g),n.quadraticCurveTo(_+h*.55,m,c+h,t),n.closePath(),n.fill(),s()>.82&&(n.fillStyle=`hsla(${p+18}, ${v+15}%, ${y+34}%, 0.9)`,n.beginPath(),n.ellipse(f,g+4,2.2+s()*1.8,6+s()*5,u*.004,0,Math.PI*2),n.fill())}const r=n.createLinearGradient(0,t-30,0,t);r.addColorStop(0,"rgba(35,45,20,0)"),r.addColorStop(1,"rgba(30,38,18,0.55)"),n.fillStyle=r,n.fillRect(0,t-30,i,30);const o=new ps(e);return o.colorSpace=ze,o.anisotropy=4,o.premultiplyAlpha=!1,o.needsUpdate=!0,Yo=o,o}function wg(i){if(!i)return null;const t=512,e=256,n=$e(t,e),s=n.getContext("2d"),r=s.createLinearGradient(0,0,0,e);r.addColorStop(0,"#2a5c9e"),r.addColorStop(.28,"#5f96ca"),r.addColorStop(.46,"#b7d5e6"),r.addColorStop(.5,"#e8e2cd"),r.addColorStop(.53,"#8d9983"),r.addColorStop(.72,"#4d5d3f"),r.addColorStop(1,"#2c3628"),s.fillStyle=r,s.fillRect(0,0,t,e);const o=new I(-32,50,30).normalize(),a=(Math.atan2(o.z,o.x)/(Math.PI*2)+.5)*t,c=(.5-Math.asin(o.y)/Math.PI)*e,l=s.createRadialGradient(a,c,0,a,c,t*.42);l.addColorStop(0,"rgba(255,244,214,0.95)"),l.addColorStop(.08,"rgba(255,225,170,0.7)"),l.addColorStop(.3,"rgba(255,196,130,0.22)"),l.addColorStop(1,"rgba(255,196,130,0)"),s.fillStyle=l,s.fillRect(0,0,t,e);const u=s.createRadialGradient(a,c,0,a,c,t*.035);u.addColorStop(0,"rgba(255,255,248,1)"),u.addColorStop(.35,"rgba(255,246,224,0.95)"),u.addColorStop(1,"rgba(255,230,190,0)"),s.fillStyle=u,s.beginPath(),s.arc(a,c,t*.04,0,Math.PI*2),s.fill();const h=s.createLinearGradient(0,e*.54,t,e);h.addColorStop(0,"rgba(20,30,20,0.0)"),h.addColorStop(1,"rgba(20,30,20,0.35)"),s.fillStyle=h,s.fillRect(0,e*.54,t,e*.46);const d=(a+t*.5)%t,f=s.createRadialGradient(d,e*.3,0,d,e*.3,t*.3);f.addColorStop(0,"rgba(190,220,255,0.32)"),f.addColorStop(1,"rgba(190,220,255,0)"),s.fillStyle=f,s.fillRect(0,0,t,e);const g=new ps(n);g.mapping=Xr,g.colorSpace=ze;const _=new Ya(i);_.compileEquirectangularShader();const m=_.fromEquirectangular(g);return g.dispose(),_.dispose(),m.texture}let Ls=null;function Bu(){if(Ls)return Ls;const i=128,t=$e(i,i),e=t.getContext("2d"),n=e.createRadialGradient(i/2,i/2,0,i/2,i/2,i/2);return n.addColorStop(0,"rgba(0,0,0,0.62)"),n.addColorStop(.45,"rgba(0,0,0,0.34)"),n.addColorStop(.8,"rgba(0,0,0,0.08)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,i,i),Ls=new ps(t),Ls.colorSpace=jn,Ls}function Ka(i,t,e){return Math.max(t,Math.min(e,i))}function rs(i,t,e){return i+(t-i)*e}function Pn(i,t,e){const n=Ka((e-i)/(t-i),0,1);return n*n*(3-2*n)}function bl(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ns(i,t){let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967295}function Ag(i,t){const e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r),c=Ns(e,n),l=Ns(e+1,n),u=Ns(e,n+1),h=Ns(e+1,n+1);return rs(rs(c,l,o),rs(u,h,o),a)}function Ri(i,t,e=4){let n=.5,s=1,r=0,o=0;for(let a=0;a<e;a++)r+=n*Ag(i*s+a*17.3,t*s-a*9.1),o+=n,n*=.5,s*=2.03;return r/o}function Le(i,t){const e=Math.hypot(i,t),n=Pn(16,44,e),s=(Ri(i*.032+3.1,t*.032-1.7)-.5)*8.5+(Ri(i*.085-9.2,t*.085+4.4,3)-.5)*1.8,r=Math.pow(Pn(48,120,e),1.5)*(16+Ri(i*.018+9.2,t*.018-4.1)*11),o=(Ri(i*.32+11,t*.32+7,2)-.5)*.2;return n*(s+r)+o}const El=new I(-32,50,30).normalize(),Be=(i,t=1.25)=>new pt(i).multiplyScalar(t),Rg=[{id:"iron-a",type:"iron_ore",x:7.2,z:-5.8,purity:"Pure"},{id:"copper-a",type:"copper_ore",x:11.6,z:5.4,purity:"Normal"},{id:"limestone-a",type:"limestone",x:-8.6,z:4.8,purity:"Pure"},{id:"iron-b",type:"iron_ore",x:-11.6,z:-8.6,purity:"Normal"},{id:"coal-a",type:"coal",x:2.4,z:-14.6,purity:"Normal"},{id:"copper-b",type:"copper_ore",x:17.4,z:-7.4,purity:"Impure"}],Cg={iron_ore:{rock:5663618,rock2:8229799,gem:12967152,emissive:1793426,ring:8379647,glow:7261183},copper_ore:{rock:8150858,rock2:11174756,gem:16753239,emissive:8532231,ring:16753229,glow:16751182},limestone:{rock:10195842,rock2:13813933,gem:16182482,emissive:4866866,ring:16770726,glow:16773840},coal:{rock:3159356,rock2:5067870,gem:16742959,emissive:9054726,ring:16747066,glow:16742959}},Pg=new dn({map:Bu(),color:0,transparent:!0,opacity:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,toneMapped:!1});function Ig(i,t){const e=Cg[i.type],n=bl(1337+t*71),s=new ce,r=Le(i.x,i.z);s.position.set(i.x,r,i.z);const o=Fu(),a=new He({color:Be(e.rock,1.28),map:o.map,normalMap:o.normalMap,roughnessMap:o.roughnessMap,normalScale:new gt(1.2,1.2),roughness:1,metalness:.08,envMapIntensity:.65}),c=new He({color:Be(e.rock2,1.22),map:o.map,normalMap:o.normalMap,roughnessMap:o.roughnessMap,normalScale:new gt(1,1),roughness:1,metalness:.1,envMapIntensity:.7}),l=new He({color:Be(e.gem,1.05),emissive:new pt(e.emissive),emissiveIntensity:.62,roughness:.12,metalness:.42,envMapIntensity:1.9,flatShading:!1}),u=new pl(1,1),h=new Qr(1,1),d=new ms(.3,1,6),f=new Ft(new Di(6.2,6.2),Pg);f.rotation.x=-Math.PI/2,f.position.y=.03,f.renderOrder=1,s.add(f);const g=new Ft(new hn(2.1,2.48,.34,14),a);g.position.y=.02,g.rotation.y=n()*3,g.receiveShadow=!0,g.castShadow=!0,s.add(g);const _=[[-.9,.55,.3,1.15],[.9,.5,-.2,1],[.1,.75,-.85,1.05],[-.55,.42,-.95,.8],[.95,.38,.85,.8],[-1.15,.32,.95,.65],[.35,.3,1.15,.55]];for(const[R,P,S,b]of _){const L=new Ft(n()>.5?u:h,n()>.45?a:c);L.position.set(R+(n()-.5)*.25,P*.72,S+(n()-.5)*.25),L.scale.set(b*(.95+n()*.3),P*(1.1+n()*.4),b*(.95+n()*.25)),L.rotation.set(n()*2,n()*3,n()*1.4),L.castShadow=!0,L.receiveShadow=!0,s.add(L)}for(let R=0;R<11;R++){const P=R/11*Math.PI*2+n()*.6,S=.3+n()*1.15,b=new Ft(d,l),L=.5+n()*.95;b.scale.set(.55+n()*.45,L,.55+n()*.45),b.position.set(Math.cos(P)*S,.48+L*.3,Math.sin(P)*S),b.rotation.set((n()-.5)*.55,n()*3,(n()-.5)*.55),b.castShadow=!0,b.receiveShadow=!0,s.add(b)}const m=new dn({color:e.ring,transparent:!0,opacity:.66,blending:wn,depthWrite:!1,side:De}),p=new Ft(new Pi(2.54,2.65,96),m);p.rotation.x=-Math.PI/2,p.position.y=.16,s.add(p);const v=m.clone();v.opacity=.3;const y=new Ft(new Pi(2.84,2.88,64,1,0,Math.PI*.6),v);y.rotation.x=-Math.PI/2,y.position.y=.17,s.add(y);const x=new dn({color:e.glow,transparent:!0,opacity:.72,blending:wn,depthWrite:!1}),T=new Ft(new hn(.03,.045,1.5,8),x);T.position.set(1.65,2.15,-1.1),s.add(T);const w=new Ft(new Qr(.14,1),x);return w.position.set(1.65,2.98,-1.1),s.add(w),{id:i.id,type:i.type,purity:i.purity,x:i.x,z:i.z,y:r,group:s,ring:p,ringMat:m,ring2:y,ringMat2:v,beaconTip:w,beaconMat:x,occupiedBy:null,radius:2.1}}function Lg(){const i=new Qn(470,48,28),t=new Ue({side:tn,depthWrite:!1,fog:!1,toneMapped:!1,uniforms:{uZenith:{value:new pt(2120350)},uMid:{value:new pt(7252440)},uHorizon:{value:new pt(15392714)},uGround:{value:new pt(10135195)},uSun:{value:El.clone()},uSunColor:{value:new pt(16773849)},uTime:{value:0}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      varying vec3 vDir;
      uniform vec3 uZenith; uniform vec3 uMid; uniform vec3 uHorizon; uniform vec3 uGround;
      uniform vec3 uSun; uniform vec3 uSunColor; uniform float uTime;

      float hash21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
      float noise2(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
                   mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x), u.y);
      }
      float fbm2(vec2 p) {
        float v = 0.0, a = 0.5;
        mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);
        for (int i = 0; i < 5; i++) { v += a * noise2(p); p = rot * p * 2.03 + 11.7; a *= 0.5; }
        return v;
      }

      void main() {
        vec3 d = normalize(vDir);
        float h = clamp(d.y, -1.0, 1.0);
        float up = max(h, 0.0);

        // Rayleigh-style vertical gradient
        vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.24, up));
        col = mix(col, uZenith, smoothstep(0.15, 0.78, up));

        // warm forward scattering around the sun
        float sd = max(dot(d, uSun), 0.0);
        float mie = pow(sd, 6.0) * 0.16 + pow(sd, 42.0) * 0.3 + pow(sd, 180.0) * 0.8;
        col += uSunColor * mie * (0.4 + 0.6 * (1.0 - up));

        // crisp solar disc
        float disc = smoothstep(0.99955, 0.99982, sd);
        col += uSunColor * disc * 12.0;

        // high-altitude cirrus wisps painted onto the sky dome
        if (h > 0.0) {
          vec2 cuv = d.xz / (h + 0.24) * 1.45;
          cuv.x += uTime * 0.005;
          float n = fbm2(cuv * 1.12);
          float n2 = fbm2(cuv * 2.85 + vec2(5.2, 1.4));
          float wisps = smoothstep(0.52, 0.8, n * 0.7 + n2 * 0.3);
          wisps *= smoothstep(0.0, 0.2, h) * 0.55;
          float lit = smoothstep(0.3, 0.78, n2 * 0.55 + n * 0.45 + sd * 0.3);
          vec3 ccol = mix(vec3(0.5, 0.6, 0.74), vec3(1.0, 0.965, 0.9), lit);
          ccol += uSunColor * pow(sd, 5.0) * 0.28;
          col = mix(col, ccol, wisps);
        }

        // horizon haze band
        col = mix(col, uHorizon * 1.05, exp(-up * 17.0) * 0.62);
        // below the horizon blend into hazy ground bounce
        col = mix(col, uGround, smoothstep(0.0, -0.22, h));

        gl_FragColor = vec4(col, 1.0);
      }`}),e=new Ft(i,t);return e.renderOrder=-20,e.frustumCulled=!1,e}function Dg(){const i=new ce,t=new Qn(24,64,44),e=new Ue({fog:!1,toneMapped:!1,transparent:!0,depthWrite:!1,uniforms:{uA:{value:new pt(11062246)},uB:{value:new pt(4157343)},uC:{value:new pt(15324084)},uLight:{value:El.clone()}},vertexShader:`
      varying vec3 vN; varying vec3 vL; varying vec3 vV; varying vec3 vW;
      void main() {
        vL = normalize(position);
        vN = normalize(normalMatrix * normal);
        vW = normalize(mat3(modelMatrix) * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying vec3 vN; varying vec3 vL; varying vec3 vV; varying vec3 vW;
      uniform vec3 uA; uniform vec3 uB; uniform vec3 uC; uniform vec3 uLight;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) { vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
        return mix(mix(hash(i), hash(i+vec2(1,0)), u.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), u.x), u.y); }
      float fbm(vec2 p) { float v=0.0, a=0.5; for(int i=0;i<4;i++){ v+=a*noise(p); p=p*2.07+3.1; a*=0.5; } return v; }
      void main() {
        float lat = vL.y;
        float turb = fbm(vec2(lat * 26.0, atan(vL.z, vL.x) * 2.2));
        float bands = sin(lat * 15.0 + turb * 2.2 + sin(vL.x * 4.0) * 1.1) * 0.5 + 0.5;
        float swirl = smoothstep(0.62, 0.86, fbm(vec2(lat * 34.0 + 4.0, atan(vL.z, vL.x) * 3.0))) * 0.4;
        vec3 base = mix(uB, uA, bands);
        base = mix(base, uC, swirl);
        float diff = clamp(dot(normalize(vW), normalize(uLight)) * 0.85 + 0.15, 0.0, 1.0);
        float rim = pow(1.0 - clamp(dot(normalize(vN), normalize(vV)), 0.0, 1.0), 2.8);
        vec3 col = base * (0.045 + 1.15 * diff) + vec3(0.48, 0.72, 1.0) * rim * 0.8;
        gl_FragColor = vec4(col, 0.97);
      }`}),n=new Ft(t,e);i.add(n);const s=new Pi(31,47,96,1),r=new Ue({transparent:!0,side:De,depthWrite:!1,fog:!1,toneMapped:!1,uniforms:{uCol:{value:new pt(14339304)}},vertexShader:"varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`varying vec2 vP; uniform vec3 uCol;
      void main(){ float r = length(vP); float t = (r - 31.0) / 16.0;
        float band = 0.35 + 0.45 * sin(t * 42.0) + 0.16 * sin(t * 88.0 + 1.3);
        float edge = smoothstep(0.0, 0.1, t) * smoothstep(1.0, 0.8, t);
        gl_FragColor = vec4(uCol, max(band, 0.0) * edge * 0.58); }`}),o=new Ft(s,r);return o.rotation.set(-Math.PI/2+.42,.24,.32),i.add(o),i.userData.sphere=n,i.userData.ring=o,i}function Gc(i,t,e){let n=new gl(i,t);n=Sl(n,1e-4);const s=n.attributes.position,r=new I;for(let o=0;o<s.count;o++){r.fromBufferAttribute(s,o);const a=r.clone().normalize(),c=1+.2*Math.sin(a.x*4.3+e)+.15*Math.sin(a.y*5.7+a.z*3.1+e*1.7)+.09*Math.sin(a.z*7.2+a.x*2.2+e*2.3);r.multiplyScalar(c),s.setXYZ(o,r.x,r.y,r.z)}return n.computeVertexNormals(),n.computeBoundingSphere(),n}function Ug(i){let t=new ms(1,1,14,5,!1);t=Sl(t,1e-4);const e=t.attributes.position,n=new I;for(let s=0;s<e.count;s++){n.fromBufferAttribute(e,s);const r=n.y+.5,o=Math.atan2(n.z,n.x),a=Math.hypot(n.x,n.z),c=1+.2*Math.sin(o*3+r*7+i)+.12*Math.sin(o*5-r*11+i*2.1);n.x*=c,n.z*=c,n.y-=a*.14+Math.sin(o*4+i)*.025,e.setXYZ(s,n.x,n.y,n.z)}return t.computeVertexNormals(),t.computeBoundingSphere(),t}function Ng(i){const t=[];for(let o=0;o<=14;o++){const a=o/14,c=1-.52*Pn(0,.74,a)-.46*Pn(.74,1,a);t.push(new gt(Math.max(.015,c),a))}let n=new _l(t,16);n=Sl(n,1e-4);const s=n.attributes.position,r=new I;for(let o=0;o<s.count;o++){r.fromBufferAttribute(s,o);const a=Math.atan2(r.z,r.x),c=r.y,l=1+.12*Math.sin(c*21+i)+.09*Math.sin(a*3+i)+.06*Math.sin(a*7+c*9+i*2);r.x*=l,r.z*=l,s.setXYZ(o,r.x,r.y,r.z)}return n.computeVertexNormals(),n.computeBoundingSphere(),n}function Og(){const e=[],n=[],s=[],r=[],o=(c,l)=>{const u=e.length/3;e.push(-c*.5,0,-l*.5,c*.5,0,l*.5,c*.5,.8,l*.5,-c*.5,.8,-l*.5),n.push(0,0,1,0,1,1,0,1),r.push(0,1,0,0,1,0,0,1,0,0,1,0),s.push(u,u+1,u+2,u,u+2,u+3)};o(1,0),o(0,1),o(.7071,.7071);const a=new Ee;return a.setAttribute("position",new Jt(e,3)),a.setAttribute("normal",new Jt(r,3)),a.setAttribute("uv",new Jt(n,2)),a.setIndex(s),a}function Fg(){const e=new Di(300,300,180,180);e.rotateX(-Math.PI/2);const n=e.attributes.position,s=new Float32Array(n.count*3),r=new pt(6064709),o=new pt(9808728),a=new pt(12560220),c=new pt(10128504),l=new pt(4091984),u=new pt(9073752),h=new pt;for(let _=0;_<n.count;_++){const m=n.getX(_),p=n.getZ(_),v=Le(m,p);n.setY(_,v);const y=Ri(m*.055+5.1,p*.055-2.4,3),x=Ri(m*.14-8.2,p*.14+6.3,3);h.copy(r).lerp(o,Pn(.3,.72,y)),h.lerp(l,Pn(.55,.8,Ri(m*.11+21,p*.11-14,2))*.5),h.lerp(a,Pn(.57,.78,x)*.55),h.lerp(u,Pn(9.5,5.2,Math.hypot(m,p))*.36);const T=Le(m+.9,p)-Le(m-.9,p),w=Le(m,p+.9)-Le(m,p-.9),R=Math.min(1,Math.hypot(T,w)*.75);h.lerp(c,Math.min(1,Pn(.35,.95,R)+Pn(4.5,16,v)*.85));const P=.9+(Ns(Math.floor(m*3.1),Math.floor(p*3.1))-.5)*.16;s[_*3]=h.r*P,s[_*3+1]=h.g*P,s[_*3+2]=h.b*P}e.setAttribute("color",new en(s,3)),e.computeVertexNormals();const d=xg(),f=new He({vertexColors:!0,map:d.map,normalMap:d.normalMap,roughnessMap:d.roughnessMap,normalScale:new gt(1.15,1.15),roughness:1,metalness:0,envMapIntensity:.35}),g=new Ft(e,f);return g.receiveShadow=!0,g.name="terrain",g}function Bg(i){const t=[],e=new Qn(.2,12,8);e.scale(1.5,.8,1);const n=new fl(.34,10);n.rotateX(-Math.PI/2);const s=new He({color:16761418,emissive:16747034,emissiveIntensity:.35,roughness:.45}),r=new dn({color:16771535,transparent:!0,opacity:.45,side:De,depthWrite:!1}),o=bl(4242);for(let a=0;a<11;a++){const c=new ce;c.add(new Ft(e,s));const l=new Ft(n,r);l.position.x=-.24,l.rotation.z=.25,c.add(l);const u=new Ft(n,r);u.position.x=.24,u.rotation.z=-.25,c.add(u),c.scale.setScalar(.7+o()*.5);const h=13+o()*21,d=o()*Math.PI*2;c.userData={radius:h,ang:d,speed:(.07+o()*.1)*(o()>.5?1:-1),phase:o()*6,height:2.2+o()*4.2,cx:(o()-.5)*14,cz:(o()-.5)*14,wl:l,wr:u},i.add(c),t.push(c)}return t}function zg(i,t,e={}){const n=bl(20261228),s=!!e.lowPower,r=Lg();i.add(r);const o=Dg();o.position.set(64,72,-330),o.scale.setScalar(1.45),i.add(o);const a=new Ee,c=[];for(let B=0;B<180;B++){const U=n()*Math.PI*2,J=.25+n()*.72,tt=430;c.push(Math.cos(U)*Math.cos(J)*tt,Math.sin(J)*tt,Math.sin(U)*Math.cos(J)*tt)}a.setAttribute("position",new Jt(c,3));const l=new uc(a,new Xa({color:14674431,size:1,sizeAttenuation:!1,transparent:!0,opacity:.4,depthWrite:!1,fog:!1}));l.renderOrder=-19,i.add(l);const u=new _d(12442111,6972744,.82);i.add(u);const h=new yd(16771538,.16);i.add(h);const d=new pc(16773330,3.45);d.position.copy(El).multiplyScalar(90),d.target.position.set(0,0,0),d.castShadow=!0,s?d.shadow.mapSize.set(1024,1024):d.shadow.mapSize.set(2048,2048),d.shadow.camera.left=-38,d.shadow.camera.right=38,d.shadow.camera.top=38,d.shadow.camera.bottom=-38,d.shadow.camera.near=20,d.shadow.camera.far=180,d.shadow.bias=-28e-5,d.shadow.normalBias=.035,i.add(d),i.add(d.target);const f=new pc(9354495,.42);f.position.set(38,20,-36),i.add(f),i.fog=new ul(12834266,.0046),i.background=new pt(10274274);let g=null;t&&(g=wg(t),i.environment=g,i.environmentIntensity=.95);const _=[$o(1),$o(2),$o(3)],m=[],p=[[-150,92,-280,160,58,0],[86,108,-330,190,66,1],[235,82,-200,118,40,2],[-58,124,-400,200,72,2],[-265,98,-175,140,48,1],[175,100,-148,98,34,0],[22,136,-470,190,62,1],[-210,124,-350,160,54,0],[285,90,-84,128,44,2],[-132,88,85,112,36,2],[64,92,118,120,40,0]];for(const[B,U,J,tt,Z,et]of p){const Ct=new hl({map:_[et],transparent:!0,opacity:.86,depthWrite:!1,fog:!1,color:et===1?16774890:16775922}),Ut=new wu(Ct);Ut.position.set(B,U,J),Ut.scale.set(tt,Z,1),Ut.renderOrder=-15,m.push(Ut),i.add(Ut)}const v=Fg();i.add(v);const y=Rg.map((B,U)=>Ig(B,U));for(const B of y)i.add(B.group);const x=y.map(B=>({x:B.x,z:B.z,r:3.1})),T=(B,U,J=0)=>{if(Math.hypot(B,U)<6.4+J)return!1;for(const tt of x)if(Math.hypot(B-tt.x,U-tt.z)<tt.r+J)return!1;return!0};{const tt=Og(),Z=new He({map:Tg(),alphaTest:.34,side:De,roughness:.92,metalness:0,color:16777215,envMapIntensity:.45}),et=new gi(tt,Z,3720),Ct=new xe,Ut=[new pt(16056281),new pt(16777215),new pt(14872772),new pt(16774351),new pt(14215360)],kt=[new pt(12113572),new pt(10930586),new pt(13229218),new pt(10469538)];let G=0,K=0;for(;G<3720&&K++<3e4;){const st=G>=3300,Mt=3.6+Math.pow(n(),.7)*(st?38:44),_t=n()*Math.PI*2,Nt=Math.cos(_t)*Mt,de=Math.sin(_t)*Mt;if(!T(Nt,de,st?.4:Mt<12?.6:-.4)||Math.abs(Nt)<2.6&&de>0&&de<14)continue;const C=st?1.25+n()*.9:.62+n()*.82;Ct.position.set(Nt,Le(Nt,de)-.02,de),Ct.rotation.set(0,n()*6.28,0),Ct.scale.set(C*(st?1.45:1),C*(st?.72:.8+n()*.65),C*(st?1.45:1)),Ct.updateMatrix(),et.setMatrixAt(G,Ct.matrix);const ie=st?kt:Ut;et.setColorAt(G,ie[Math.floor(n()*ie.length)]),G++}et.count=G,et.instanceMatrix.needsUpdate=!0,et.instanceColor&&(et.instanceColor.needsUpdate=!0),et.receiveShadow=!0,et.castShadow=!1,et.frustumCulled=!1,i.add(et)}{const B=new Qn(.2,10,8);B.scale(.85,1.15,.85);const U=new He({color:12255216,emissive:3137736,emissiveIntensity:1.15,roughness:.28,metalness:.05,envMapIntensity:1.2}),J=new gi(B,U,65),tt=new xe;let Z=0,et=0;for(;Z<65&&et++<5e3;){const Ct=7+Math.pow(n(),.8)*34,Ut=n()*Math.PI*2,kt=Math.cos(Ut)*Ct,G=Math.sin(Ut)*Ct;if(!T(kt,G,.9))continue;const K=Le(kt,G),st=.65+n()*.75;tt.position.set(kt,K+.26*st,G),tt.rotation.set(n()*.3,n()*6,n()*.3),tt.scale.setScalar(st),tt.updateMatrix(),J.setMatrixAt(Z,tt.matrix),Z++}J.count=Z,J.instanceMatrix.needsUpdate=!0,J.castShadow=!1,J.receiveShadow=!0,J.frustumCulled=!1,i.add(J)}{const U=Gc(1,1,3.7),J=Fu(),tt=new He({color:16777215,map:J.map,normalMap:J.normalMap,roughnessMap:J.roughnessMap,normalScale:new gt(1.1,1.1),roughness:1,metalness:.04,envMapIntensity:.55}),Z=new gi(U,tt,115),et=[Be(8354928,1.15),Be(10130051,1.15),Be(6714488,1.2),Be(10851453,1.1),Be(7897713,1.15)],Ct=new xe;let Ut=0,kt=0;for(;Ut<115&&kt++<7e3;){const G=8.5+Math.pow(n(),.8)*42,K=n()*Math.PI*2,st=Math.cos(K)*G,Mt=Math.sin(K)*G;if(!T(st,Mt,1.2))continue;const _t=.35+Math.pow(n(),1.7)*1.9;Ct.position.set(st,Le(st,Mt)+_t*.24,Mt),Ct.rotation.set(n()*3,n()*6,n()*3),Ct.scale.set(_t*(.8+n()*.6),_t*(.55+n()*.48),_t*(.8+n()*.6)),Ct.updateMatrix(),Z.setMatrixAt(Ut,Ct.matrix),Z.setColorAt(Ut,et[Math.floor(n()*et.length)]),Ut++}Z.count=Ut,Z.castShadow=!0,Z.receiveShadow=!0,Z.frustumCulled=!1,Z.instanceMatrix.needsUpdate=!0,Z.instanceColor&&(Z.instanceColor.needsUpdate=!0),i.add(Z)}{const B=[],U=[[22.5,-8.5,1.15,0],[26,8,1,1],[-21.5,-11.5,1.2,0],[-25,10,1.05,1],[17.5,20,.95,0],[-18,22,1.1,0],[28,-22,1.25,1],[-30,-20,1.1,0],[12,-29,1.15,0],[-10,-30,1.25,1],[31,2,1.15,0],[-33,-2,1.3,1],[40,19,1.2,0],[-40,18,1.15,0],[38,-12,1.3,1],[-39,-15,1.2,1]];for(const[K,st,Mt,_t]of U)B.push({x:K,z:st,s:Mt,kind:_t,hue:n()});let J=0;for(;B.length<62&&J++<1200;){const K=28+n()*42,st=n()*Math.PI*2,Mt=Math.cos(st)*K,_t=Math.sin(st)*K;T(Mt,_t,2)&&B.push({x:Mt,z:_t,s:.85+n()*.7,kind:n()<.48?0:1,hue:n()})}const tt=B.filter(K=>K.kind===0),Z=B.filter(K=>K.kind===1),et=new xe,Ct=Sg(),Ut=bg(),kt=new He({color:Be(9072213,1.35),map:Ct.map,normalMap:Ct.normalMap,roughnessMap:Ct.roughnessMap,normalScale:new gt(1.15,1.15),roughness:1,metalness:0,envMapIntensity:.45}),G=new He({color:16777215,map:Ut.map,normalMap:Ut.normalMap,roughnessMap:Ut.roughnessMap,normalScale:new gt(1.15,1.15),roughness:1,metalness:0,envMapIntensity:.5});if(tt.length){const K=new hn(.14,.34,3.9,12,3);K.translate(0,1.95,0);const st=new gi(K,kt,tt.length),Mt=5,_t=Gc(1.28,2,11.3),Nt=new gi(_t,G,tt.length*Mt),de=[Be(3116149,1.35),Be(3906391,1.3),Be(8018096,1.35),Be(4881842,1.35),Be(11818650,1.25)],C=[.3,.28,.17,.15,.1],ie=it=>{let yt=0;for(let te=0;te<C.length;te++)if(yt+=C[te],it<yt)return de[te];return de[0]},Vt=[[0,3.55,0,1.12,1.02],[.96,3.02,.3,.86,.78],[-.92,3.12,-.34,.9,.82],[.22,3.08,-.98,.82,.76],[-.24,2.86,.98,.82,.74]];tt.forEach((it,yt)=>{const te=Le(it.x,it.z);et.position.set(it.x,te,it.z),et.rotation.set(0,it.hue*6.28,0),et.scale.set(it.s,it.s,it.s),et.updateMatrix(),st.setMatrixAt(yt,et.matrix);const ft=ie(it.hue);for(let zt=0;zt<Mt;zt++){const[Ae,ye,A,M,z]=Vt[zt],j=it.hue*6.28+zt*2.2,nt=Math.cos(j),Y=Math.sin(j),Pt=it.x+(Ae*nt-A*Y)*it.s,ut=it.z+(Ae*Y+A*nt)*it.s;et.position.set(Pt,te+(ye+(zt-1)*.16)*it.s,ut),et.rotation.set(it.hue*2+zt,j,.1*zt),et.scale.set(it.s*M,it.s*z,it.s*M),et.updateMatrix();const Tt=yt*Mt+zt;Nt.setMatrixAt(Tt,et.matrix);const Rt=ft.clone().multiplyScalar(zt===0?1.1:.92);Nt.setColorAt(Tt,Rt)}}),st.castShadow=!0,st.receiveShadow=!0,Nt.castShadow=!0,Nt.receiveShadow=!0,st.frustumCulled=!1,Nt.frustumCulled=!1,st.instanceMatrix.needsUpdate=!0,Nt.instanceMatrix.needsUpdate=!0,Nt.instanceColor.needsUpdate=!0,i.add(st,Nt)}if(Z.length){const K=new hn(.11,.27,5.2,10,3);K.translate(0,2.6,0);const st=new gi(K,kt,Z.length),Mt=5,_t=Ug(2.4),Nt=[];for(let it=0;it<Mt;it++)Nt.push(new gi(_t,G,Z.length));const de=[Be(2977362,1.32),Be(3504992,1.3),Be(5147220,1.28),Be(2842736,1.35)],C=[2.7,3.75,4.75,5.65,6.45],ie=[1.95,1.8,1.6,1.38,1.05],Vt=[1.38,1.15,.94,.72,.48];Z.forEach((it,yt)=>{const te=Le(it.x,it.z);et.position.set(it.x,te,it.z),et.rotation.set(0,it.hue*6.28,0),et.scale.set(it.s,it.s,it.s),et.updateMatrix(),st.setMatrixAt(yt,et.matrix);for(let ft=0;ft<Mt;ft++)et.position.set(it.x,te+(C[ft]+ie[ft]*.5)*it.s,it.z),et.rotation.set(0,it.hue*5+ft*.7,0),et.scale.set(it.s*Vt[ft],it.s*ie[ft],it.s*Vt[ft]),et.updateMatrix(),Nt[ft].setMatrixAt(yt,et.matrix),Nt[ft].setColorAt(yt,de[(yt+ft)%de.length].clone().multiplyScalar(1-ft*.035))});for(const it of[st,...Nt])it.castShadow=!0,it.receiveShadow=!0,it.frustumCulled=!1,it.instanceMatrix.needsUpdate=!0,it.instanceColor&&(it.instanceColor.needsUpdate=!0),i.add(it)}}{const B=Eg(),U=[16777215,15919318,14210760].map(tt=>new He({color:tt,map:B.map,normalMap:B.normalMap,roughnessMap:B.roughnessMap,normalScale:new gt(1.2,1.2),roughness:1,metalness:0,envMapIntensity:.3}));[[-58,-74,7,30],[-38,-92,9,24],[-78,-50,6,25],[58,-84,8,34],[80,-50,6,27],[22,-104,10,26],[-12,-112,8,23],[102,8,8,31],[-103,6,10,36],[88,52,7,25],[-86,60,9,29],[18,104,9,26],[54,98,8,23],[-52,96,11,27]].forEach(([tt,Z,et,Ct],Ut)=>{const kt=Ng(Ut*1.9),G=new Ft(kt,U[Ut%3]);G.scale.set(et,Ct,et*(.8+n()*.3)),G.position.set(tt,Le(tt,Z)-3,Z),G.rotation.y=n()*6,i.add(G)})}const w=85,R=new Ee,P=new Float32Array(w*3),S=new Float32Array(w*3),b=[],L=new pt(11075567),O=new pt(16769946);for(let B=0;B<w;B++){const U=3+n()*26,J=n()*Math.PI*2,tt=Math.cos(J)*U,Z=Math.sin(J)*U*.85,et=Le(tt,Z)+1.2+n()*6;b.push([tt,et,Z,n()*6.28,.4+n()*.8]),P.set([tt,et,Z],B*3);const Ct=n()<.72?L:O;S.set([Ct.r,Ct.g,Ct.b],B*3)}R.setAttribute("position",new en(P,3)),R.setAttribute("color",new en(S,3));const H=new uc(R,new Xa({size:.12,vertexColors:!0,transparent:!0,opacity:.62,blending:wn,depthWrite:!1,sizeAttenuation:!0}));i.add(H);const $=Bg(i),q=m.map(B=>({obj:B,baseX:B.position.x}));function k(B,U,J){r.position.copy(J.position),r.material.uniforms.uTime.value=U,l.position.copy(J.position),o.rotation.y+=B*.006,o.userData.ring.rotation.z+=B*.012;for(const Z of q)Z.obj.position.x=Z.baseX+Math.sin(U*.012+Z.baseX*.05)*14+U*.22;for(const Z of y){const et=.52+Math.sin(U*2.2+Z.x)*.2;Z.ringMat.opacity=Z.occupiedBy?.24:et,Z.ringMat2.opacity=Z.occupiedBy?.1:et*.5,Z.ring.rotation.z=U*.25,Z.ring2.rotation.z=-U*.35,Z.beaconTip.position.y=2.98+Math.sin(U*2.6+Z.z)*.07,Z.beaconTip.rotation.y=U*1.4,Z.beaconMat.opacity=Z.occupiedBy?.26:.62+Math.sin(U*2.2+Z.x)*.16}const tt=R.attributes.position.array;for(let Z=0;Z<w;Z++){const[et,Ct,Ut,kt,G]=b[Z];tt[Z*3]=et+Math.sin(U*.22*G+kt)*.9,tt[Z*3+1]=Ct+Math.sin(U*.5*G+kt*2)*.55,tt[Z*3+2]=Ut+Math.cos(U*.18*G+kt)*.9}R.attributes.position.needsUpdate=!0;for(const Z of $){const et=Z.userData;et.ang+=B*et.speed;const Ct=et.cx+Math.cos(et.ang)*et.radius,Ut=et.cz+Math.sin(et.ang)*et.radius,kt=Le(Ct,Ut)+et.height+Math.sin(U*1.3+et.phase)*.6;Z.position.set(Ct,kt,Ut),Z.rotation.y=-et.ang+(et.speed>0?0:Math.PI);const G=Math.sin(U*9+et.phase)*.55;et.wl.rotation.z=.25+G,et.wr.rotation.z=-.25-G}}return{sky:r,planet:o,stars:l,sun:d,hemi:u,terrain:v,nodes:y,spires:[],critters:$,environment:g,update:k}}const Ds=new I;function gn(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ds.copy(t),Ds[n]=0,Ds.normalize();const l=.5*o/(o+a),u=1-Ds.angleTo(i)/c;return Math.sign(Ds[e])===1?u*l:a/(o+a)+l+l*(1-u)}class Tl extends Jn{constructor(t=1,e=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new I,l=new I,u=new I(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=h.length/6,_=new I,m=.5/o;for(let p=0,v=0;p<h.length;p+=3,v+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[p+0]=u.x*Math.sign(c.x)+l.x*r,h[p+1]=u.y*Math.sign(c.y)+l.y*r,h[p+2]=u.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:_.set(1,0,0),f[v+0]=gn(_,l,"z","y",r,n),f[v+1]=1-gn(_,l,"y","z",r,e);break;case 1:_.set(-1,0,0),f[v+0]=1-gn(_,l,"z","y",r,n),f[v+1]=1-gn(_,l,"y","z",r,e);break;case 2:_.set(0,1,0),f[v+0]=1-gn(_,l,"x","z",r,t),f[v+1]=gn(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),f[v+0]=1-gn(_,l,"x","z",r,t),f[v+1]=1-gn(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),f[v+0]=1-gn(_,l,"x","y",r,t),f[v+1]=1-gn(_,l,"y","x",r,e);break;case 5:_.set(0,0,-1),f[v+0]=gn(_,l,"x","y",r,t),f[v+1]=1-gn(_,l,"y","x",r,e);break}}static fromJSON(t){return new Tl(t.width,t.height,t.depth,t.segments,t.radius)}}const qt={miner:{name:"MINER MK.1",short:"MINER",power:5,radius:1.6,grid:2,cost:{iron_plate:4,concrete:6},desc:"Extracts the resource below it. Must sit on a resource node.",inputs:[],output:{x:0,y:1.42,z:1.78}},smelter:{name:"SMELTER",short:"SMELTER",power:4,radius:1.8,grid:2,cost:{iron_plate:3,concrete:4},desc:"Auto-smelts ore into ingots, or limestone into concrete.",inputs:[{x:0,y:1.05,z:-1.66}],output:{x:0,y:1.05,z:1.66}},constructor:{name:"CONSTRUCTOR",short:"CONSTRUCTOR",power:4,radius:1.8,grid:2,cost:{iron_plate:4,iron_rod:4},desc:"Crafts basic parts. Pick a recipe in the build bar.",inputs:[{x:0,y:1.05,z:-1.7}],output:{x:0,y:1.05,z:1.7}},assembler:{name:"ASSEMBLER",short:"ASSEMBLER",power:10,radius:2.15,grid:2,cost:{iron_plate:6,iron_rod:6,wire:4},desc:"Combines two components into advanced parts.",inputs:[{x:-.85,y:1.1,z:-1.92},{x:.85,y:1.1,z:-1.92}],output:{x:0,y:1.1,z:1.92}},storage:{name:"STORAGE",short:"STORAGE",power:0,radius:1.65,grid:2,cost:{concrete:6,iron_rod:2},desc:"Buffers up to 120 items. Works as a pass-through container.",inputs:[{x:0,y:1.15,z:-1.4}],output:{x:0,y:1.15,z:1.4}},pole:{name:"POWER POLE",short:"POLE",power:0,radius:.7,grid:2,cost:{iron_rod:2,concrete:1},desc:"Extends the HUB power field by 13 m. Chain poles together.",inputs:[],output:null},hub:{name:"HUB",short:"HUB",power:0,radius:4.8,grid:0,cost:{},desc:"Orbital delivery point and 120 MW power source.",inputs:[{x:0,y:1.38,z:4.22}],output:null},conveyor:{name:"CONVEYOR BELT",short:"CONVEYOR",power:0,radius:0,grid:0,cost:{iron_plate:2},desc:"Tap a source machine, then a target machine to link them."}},kg=["miner","smelter","constructor","assembler","storage","pole","conveyor","demolish"],Et={orange:15890970,orangeHi:16749368,orangeDark:11883534,orangeDeep:8141324,dark:2304046,darker:1382685,steel:8885152,steelDark:5068899,light:13884128,concrete:10065550,concreteDark:7171175,belt:1843236,rail:15901215},jo=new Map,Hg=new Set([Et.orange,Et.orangeHi,Et.orangeDark,Et.orangeDeep,Et.dark,Et.darker,Et.light,15002093,1843495,4608606,3357765]),Gg=new Set([Et.steel,Et.steelDark]),Vg=new Set([Et.concrete,Et.concreteDark,10723738,7697518]);function Wg(i){return Hg.has(i)?"paint":Gg.has(i)?"metal":Vg.has(i)?"concrete":i===Et.rail?"hazard":i===Et.belt?"rubber":null}function Lt(i,t={}){const e=i+"|"+JSON.stringify(t);if(jo.has(e))return jo.get(e);const{roughness:n=.55,metalness:s=.25,smooth:r=!1,...o}=t,c=r||o.map||o.emissive!==void 0?null:Wg(i),l=c==="paint"?Uu():c==="metal"?Nu():c==="concrete"?yg():c==="hazard"?Mg():c==="rubber"?Ou():null,u={color:c==="hazard"?16777215:i,roughness:l?1:n,metalness:s,...o};if(l){const d=c==="metal"?.58:c==="rubber"?1.25:c==="concrete"?1.05:.36;u.map=l.map,u.normalMap=l.normalMap,u.roughnessMap=l.roughnessMap,u.normalScale=new gt(d,d),u.envMapIntensity=o.envMapIntensity??(c==="metal"?1.25:.95)}const h=new He(u);return jo.set(e,h),h}function Xe(i,t=2.2,e=1118481){return Lt(e,{emissive:i,emissiveIntensity:t,roughness:.3,metalness:.2})}function W(i,t,e,n,s,r=0,o=0,a=0,c=0,l=0,u=0){const h=Math.min(.032,Math.min(t,e,n)*.2),d=h>.003?new Tl(t,e,n,2,h):new Jn(t,e,n),f=new Ft(d,s);return f.position.set(r,o,a),f.rotation.set(l,c,u),f.castShadow=!0,f.receiveShadow=!0,i.add(f),f}function ne(i,t,e,n,s,r,o=0,a=0,c=0,l=0,u=0,h=0){const d=s<=6?s:Math.max(12,Math.round(s*1.4)),f=new Ft(new hn(t,e,n,d),r);return f.position.set(o,a,c),f.rotation.set(l,u,h),f.castShadow=!0,f.receiveShadow=!0,i.add(f),f}function Fn(i,t,e,n=0,s=0,r=0,o=1,a=1,c=1,l=12){const u=new Ft(new Qn(t,l,Math.max(6,l-4)),e);return u.position.set(n,s,r),u.scale.set(o,a,c),u.castShadow=!0,u.receiveShadow=!0,i.add(u),u}function Je(i,t,e,n,s=0,r=0,o=0,a=0,c=0,l=0,u=8,h=28){const d=new Ft(new li(t,e,u,h),n);return d.position.set(s,r,o),d.rotation.set(a,c,l),d.castShadow=!0,d.receiveShadow=!0,i.add(d),d}function Ko(i,t,e,n,s,r=6){const o=new I(...t),c=new I(...e).clone().sub(o),l=c.length(),u=new Ft(new hn(n,n,l,Math.max(r,10)),s);return u.position.copy(o).addScaledVector(c,.5),u.quaternion.setFromUnitVectors(new I(0,1,0),c.normalize()),u.castShadow=!0,u.receiveShadow=!0,i.add(u),u}const Xg=new dn({map:Bu(),color:0,transparent:!0,opacity:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,toneMapped:!1});function zu(i,t,e=1){const n=new Di(t*2.05,t*2.05*e),s=new Ft(n,Xg);return s.rotation.x=-Math.PI/2,s.position.y=.028,s.renderOrder=1,s.userData.isDecal=!0,s.name="contactShadow",i.add(s),s}function An(i,t,e,n,s,r){const o=Lt(Et.darker,{roughness:.45,metalness:.7}),a=Lt(Et.steelDark,{roughness:.4,metalness:.75});W(i,.66,.54,.3,a,t,e,n-s*.04);const l=Xe(r?16747308:4184319,2,1184274);Je(i,.19,.055,l,t,e,n+s*.12,0,0,0,7,16),ne(i,.16,.16,.16,12,o,t,e,n+s*.045,Math.PI/2);const u=new Ft(new ms(.075,.13,4),l);u.position.set(t,e,n+s*.2),u.rotation.x=s>0?Math.PI/2:-Math.PI/2,i.add(u);const h=Lt(Et.rail,{roughness:.6,metalness:.2});W(i,.12,.08,.12,h,t-.24,e+.23,n-s*.12),W(i,.12,.08,.12,h,t+.24,e+.23,n-s*.12)}function xs(i,t,e,n,s,r){const o=Lt(Et.rail,{roughness:.6,metalness:.2});W(i,t,.06,e,o,n,s,r)}function qg(){const i=new ce,t=Lt(Et.orange,{roughness:.44,metalness:.35}),e=Lt(Et.dark,{roughness:.5,metalness:.65}),n=Lt(Et.steel,{roughness:.35,metalness:.78}),s=Lt(Et.light,{roughness:.45,metalness:.4});W(i,2.5,.36,2.9,e,0,.34,0),W(i,.42,.46,3.1,n,-1.02,.26,0),W(i,.42,.46,3.1,n,1.02,.26,0),W(i,2.9,.16,.4,t,0,.42,1.38),W(i,1.72,1.32,1.72,t,0,1.2,-.42),W(i,1.86,.2,1.86,e,0,1.9,-.42),W(i,1.5,.14,.1,s,0,1.52,.46),W(i,.08,.7,.9,Lt(Et.orangeDark),-.9,1.15,-.35),W(i,.08,.7,.9,Lt(Et.orangeDark),.9,1.15,-.35);for(let c=0;c<4;c++)W(i,.52,.05,.06,e,.25,1.05+c*.14,.46);W(i,.24,1.8,.24,e,-.62,1.55,.72),W(i,.24,1.8,.24,e,.62,1.55,.72),W(i,1.6,.24,.34,n,0,2.42,.72),W(i,1.2,.16,.28,t,0,2.6,.72);const r=new ce;r.position.set(0,1.55,.92),i.add(r),ne(r,.3,.42,.95,8,n,0,.35,0);const o=new Ft(new ms(.4,.9,8),n);o.position.y=-.55,o.rotation.x=Math.PI,o.castShadow=!0,r.add(o),Je(r,.46,.07,t,0,.42,0,Math.PI/2,0,0,6,18),ne(i,.62,.68,.2,10,e,0,1.16,.92,Math.PI/2,0,0);const a=Xe(6479103,2.2,793122);return ne(i,.08,.1,.22,8,e,.5,2.12,-.9),Fn(i,.095,a,.5,2.28,-.9,1,1,1,8),An(i,0,1.42,1.6,1,!0),W(i,.72,.36,.7,e,0,1.25,1.42,0,.35),xs(i,.62,.2,0,1.46,1.33),i.userData.anim=(c,l,u)=>{l&&(r.rotation.y+=c*7,r.position.y=1.55+Math.sin(u*11)*.045),a.emissiveIntensity=1.5+Math.sin(u*(l?8:2))*.8},i}function $g(){const i=new ce,t=Lt(Et.orange,{roughness:.44,metalness:.35}),e=Lt(Et.orangeDark,{roughness:.5,metalness:.35}),n=Lt(Et.dark,{roughness:.5,metalness:.65}),s=Lt(Et.steel,{roughness:.38,metalness:.78}),r=Lt(Et.concreteDark,{roughness:.9,metalness:.05});W(i,2.9,.42,2.9,r,0,.21,0),W(i,2.24,1.95,2.24,n,0,1.42,0),W(i,.16,1.5,1.8,t,-1.18,1.45,0),W(i,.16,1.5,1.8,t,1.18,1.45,0),W(i,2.5,.26,2.5,e,0,2.5,0),W(i,2.6,.1,2.6,s,0,2.32,0);for(const l of[-1.1,1.1])for(const u of[-1.1,1.1])W(i,.2,2,.2,s,l,1.42,u);W(i,1.42,.82,.14,Lt(Et.darker),0,1.72,1.15);const o=Xe(16738840,2.8,3805188);W(i,1.12,.56,.08,o,0,1.72,1.23),W(i,.08,.58,.1,n,-.3,1.72,1.26),W(i,.08,.58,.1,n,.3,1.72,1.26),xs(i,2.1,.14,0,2.66,1.14),ne(i,.42,.52,1.5,10,n,-.58,3.24,-.48),Je(i,.44,.08,t,-.58,3.98,-.48,Math.PI/2,0,0,6,16),ne(i,.48,.48,.14,10,s,-.58,3.45,-.48),ne(i,.18,.2,.9,8,s,.65,3.02,-.45),ne(i,.26,.2,.18,8,t,.65,3.5,-.45);const a=[],c=new Qn(.36,7,5);for(let l=0;l<4;l++){const u=new Ft(c,new dn({color:14673379,transparent:!0,opacity:0,depthWrite:!1}));u.position.set(-.58,4.1,-.48),i.add(u),a.push(u)}return An(i,0,1.05,1.6,1,!0),An(i,0,1.05,-1.6,-1,!1),ne(i,.09,.09,1.6,6,s,1.3,1.8,0,Math.PI/2,0,0),ne(i,.09,.09,.55,6,s,1.3,1.52,.55),i.userData.anim=(l,u,h)=>{o.emissiveIntensity=u?2.4+Math.sin(h*9)*.5:.35;for(let d=0;d<a.length;d++){let f=(h*.3+d/a.length)%1;const g=a[d];g.position.set(-.58+Math.sin(f*5+d)*.22+f*.5,4.15+f*2.2,-.48+Math.cos(f*4+d)*.15-f*.35),g.scale.setScalar(.35+f*1.3),g.material.opacity=u?(1-f)*.46:Math.max(0,g.material.opacity-l*.5)}},i}function Yg(){const i=new ce,t=Lt(Et.orange,{roughness:.44,metalness:.35}),e=Lt(Et.orangeDark,{roughness:.5,metalness:.35}),n=Lt(Et.dark,{roughness:.5,metalness:.65}),s=Lt(Et.steel,{roughness:.36,metalness:.8}),r=Lt(Et.rail,{roughness:.6,metalness:.2}),o=Xe(4775167,1.6,728615);W(i,2.8,.36,2.9,n,0,.18,0);for(const h of[-1.08,1.08])for(const d of[-1.15,1.15])W(i,.24,2.05,.24,s,h,1.38,d),W(i,.28,.42,.28,t,h,.62,d);W(i,.14,1.34,1.95,t,-1.2,1.28,0),W(i,.14,1.34,1.95,e,1.2,1.28,0),W(i,.05,.8,1.1,n,-1.28,1.32,-.25);for(let h=0;h<5;h++)W(i,.06,.07,.9,s,-1.32,1.02+h*.15,-.25);W(i,.06,.62,.86,Lt(Et.darker),1.29,1.48,-.15),W(i,.03,.4,.62,o,1.33,1.48,-.15),W(i,2.72,.34,2.86,n,0,2.54,0),W(i,2.86,.16,3,t,0,2.76,0),W(i,1.5,.18,.26,e,0,2.92,-.9),W(i,.36,.16,.5,Xe(6479103,2,990498),0,2.92,.94),xs(i,1.9,.1,0,2.86,1.43);const a=new ce;a.position.set(0,1.62,.15),i.add(a),ne(i,.16,.16,.9,8,s,0,2.08,.15),W(a,.72,.34,.72,t,0,0,0),W(a,.5,.12,.5,s,0,-.22,0),W(a,.86,.26,.86,n,0,-.36,0),W(i,1.05,.28,.95,s,0,.5,.15),W(i,.8,.2,.74,e,0,.7,.15);const c=new li(.34,.11,5,8),l=new Ft(c,s);l.position.set(-.62,1.15,1.23),l.castShadow=!0,i.add(l);const u=new Ft(new li(.25,.09,5,8),t);return u.position.set(.62,1.15,1.23),u.castShadow=!0,i.add(u),ne(i,.11,.11,.12,8,n,-.62,1.15,1.24,Math.PI/2,0,0),ne(i,.08,.08,.12,8,n,.62,1.15,1.24,Math.PI/2,0,0),W(i,2.2,.18,.16,r,0,.36,1.3),An(i,0,1.05,1.62,1,!0),An(i,0,1.05,-1.62,-1,!1),i.userData.anim=(h,d,f)=>{d?(a.position.y=1.62+Math.sin(f*6.5)*.2,l.rotation.z+=h*2.8,u.rotation.z-=h*4.2,o.emissiveIntensity=1.7+Math.sin(f*5)*.5):(a.position.y+=(1.62-a.position.y)*Math.min(1,h*4),o.emissiveIntensity=.45)},i}function jg(){const i=new ce,t=Lt(Et.orange,{roughness:.44,metalness:.35}),e=Lt(Et.orangeDark,{roughness:.5,metalness:.35}),n=Lt(Et.dark,{roughness:.5,metalness:.65}),s=Lt(Et.steel,{roughness:.36,metalness:.8}),r=Lt(Et.light,{roughness:.45,metalness:.4}),o=Xe(4775167,1.8,728615);W(i,3.7,.38,3.5,n,0,.19,0),W(i,3.45,.12,3.25,s,0,.43,0);for(const d of[-1.58,1.58]){W(i,.48,1.5,2.5,t,d,1.24,.05),W(i,.52,.22,2.6,e,d,.62,.05),W(i,.2,.85,1.15,n,d*1.1,1.35,.05);for(let f=0;f<4;f++)W(i,.06,.08,.9,s,d*1.19,1+f*.18,.05);W(i,.52,.2,2.6,e,d,2,.05)}W(i,2.9,2,.42,n,0,1.45,-1.42),W(i,2.5,.5,.14,t,0,2.06,-1.65),W(i,1.8,.3,.12,e,0,.8,1.55);for(const d of[-1.2,1.2])for(const f of[-1.25,1.25])W(i,.2,2.22,.2,s,d,1.52,f);W(i,3.5,.34,3.1,s,0,2.72,0),W(i,3.25,.16,2.5,t,0,2.95,0),W(i,2.2,.18,1.5,n,0,3.06,0),W(i,.7,.2,.7,r,0,3.22,0),W(i,.48,.16,.48,o,0,3.35,0),W(i,.06,.08,2,o,-1.86,1.6,.05),W(i,.06,.08,2,o,1.86,1.6,.05),ne(i,.95,1.05,.24,12,n,0,.72,.12),ne(i,.78,.82,.1,12,s,0,.89,.12);const a=new ce;a.position.set(0,1.2,.12),i.add(a),ne(a,.42,.48,.38,8,t,0,0,0),Je(a,.5,.09,s,0,0,0,Math.PI/2,0,0,6,12),Je(a,.28,.07,o,0,.24,0,Math.PI/2,0,0,6,12),W(a,.22,.24,.22,r,0,.32,0);const c=d=>{const f=new ce;f.position.set(d*1.05,1.72,-.55),i.add(f),Fn(f,.26,s,0,0,0,1,1,1,10),ne(f,.2,.28,.36,8,t,0,-.5,0);const g=new ce;g.position.y=-.18,f.add(g),W(g,.24,1.15,.3,r,0,-.48,.1,0,.45),W(g,.28,.3,.4,n,0,-.88,.44,0,.45);const _=new ce;return _.position.set(0,-.96,.55),g.add(_),Fn(_,.2,t,0,0,0,1,1,1,8),W(_,.2,.86,.22,t,0,0,.4,0,Math.PI/2),W(_,.34,.2,.26,n,0,0,.88),W(_,.12,.26,.12,s,-.14,-.16,.96),W(_,.12,.26,.12,s,.14,-.16,.96),{base:f,upper:g,fore:_}},l=c(-1),u=c(1),h=Xe(6479103,2,728615);return ne(i,.06,.08,.5,8,n,-1.35,3.25,-1.1),Fn(i,.12,h,-1.35,3.56,-1.1,1,1,1,8),An(i,-.85,1.1,-1.86,-1,!1),An(i,.85,1.1,-1.86,-1,!1),An(i,0,1.1,1.86,1,!0),xs(i,1.5,.12,0,.45,1.68),i.userData.anim=(d,f,g)=>{f?(a.rotation.y+=d*2.2,a.position.y=1.2+Math.sin(g*5)*.06,l.base.rotation.x=-.12+Math.sin(g*3.4)*.34,l.base.rotation.z=.18+Math.sin(g*2.3)*.15,u.base.rotation.x=-.12+Math.sin(g*3.4+2.2)*.34,u.base.rotation.z=-.18-Math.sin(g*2.6+1.1)*.15,l.fore.rotation.x=.2+Math.sin(g*4.2)*.25,u.fore.rotation.x=.2+Math.sin(g*4.2+1.8)*.25,h.emissiveIntensity=2+Math.sin(g*7)*.9):(l.base.rotation.x+=(-.35-l.base.rotation.x)*Math.min(1,d*3),u.base.rotation.x+=(-.35-u.base.rotation.x)*Math.min(1,d*3),h.emissiveIntensity=.5)},i}function Kg(){const i=new ce,t=Lt(Et.orange,{roughness:.44,metalness:.35}),e=Lt(Et.dark,{roughness:.5,metalness:.65}),n=Lt(Et.steel,{roughness:.38,metalness:.78}),s=Lt(4608606,{roughness:.62,metalness:.35}),r=Lt(3357765,{roughness:.7,metalness:.3});W(i,2.55,.32,2.55,e,0,.16,0),W(i,2.15,1.65,2.15,s,0,1.15,0);for(let a=-2;a<=2;a++)W(i,.12,1.6,.08,r,a*.38,1.15,1.09),W(i,.08,1.6,.12,r,1.09,1.15,a*.38);for(const a of[-1,1])for(const c of[-1,1])W(i,.2,1.82,.2,t,a*1.05,1.2,c*1.05);W(i,2.35,.2,2.35,t,0,2.08,0),W(i,1.75,.26,1.75,n,0,2.3,0),W(i,1.2,.12,1.2,e,0,2.48,0),xs(i,1.5,.14,0,1.58,1.14),W(i,.8,.5,.08,Lt(Et.light),0,1.18,1.14),W(i,.55,.12,.09,t,0,1.28,1.17),W(i,.55,.09,.09,e,0,1.1,1.17);const o=Xe(6479103,1.6,728615);return W(i,.16,.1,.08,o,.86,2.3,.86),An(i,0,1.15,1.34,1,!0),An(i,0,1.15,-1.34,-1,!1),i.userData.anim=(a,c,l)=>{o.emissiveIntensity=1.2+Math.sin(l*2.4)*.6},i}function Zg(){const i=new ce,t=Lt(Et.dark,{roughness:.5,metalness:.65}),e=Lt(Et.steel,{roughness:.38,metalness:.78}),n=Lt(Et.orange,{roughness:.44,metalness:.35}),s=Lt(Et.concrete,{roughness:.9,metalness:.05});ne(i,.5,.62,.34,8,s,0,.17,0),W(i,.86,.1,.86,t,0,.39,0),ne(i,.085,.13,4.8,8,e,0,2.75,0),Je(i,.14,.055,n,0,1.2,0,Math.PI/2,0,0,6,12),Je(i,.12,.05,n,0,2.3,0,Math.PI/2,0,0,6,12),Je(i,.105,.045,n,0,3.3,0,Math.PI/2,0,0,6,12),W(i,1.75,.14,.16,t,0,5.05,0),W(i,1.2,.12,.14,e,0,4.6,0);const r=Xe(6479103,2.2,793122);for(const o of[-.7,0,.7])ne(i,.075,.09,.28,6,r,o,5.24,0),Fn(i,.095,r,o,5.43,0,1,1,1,8);return W(i,.38,.42,.26,t,0,2,.16),W(i,.22,.16,.06,r,0,2.06,.3),i.userData.anim=(o,a,c)=>{r.emissiveIntensity=1.8+Math.sin(c*3)*.6},i}const Vc={miner:1.95,smelter:2.15,constructor:2.15,assembler:2.65,storage:1.95,pole:.85};function ku(i){let t;switch(i){case"miner":t=qg();break;case"smelter":t=$g();break;case"constructor":t=Yg();break;case"assembler":t=jg();break;case"storage":t=Kg();break;case"pole":t=Zg();break;default:t=new ce}return Vc[i]&&zu(t,Vc[i]),t.userData.type=i,t}function Jg(i){const t=ku(i),e=[];t.traverse(s=>{s.userData.isDecal&&e.push(s)});for(const s of e)s.parent?.remove(s);const n=new He({color:7208864,emissive:2873706,emissiveIntensity:.9,transparent:!0,opacity:.58,depthWrite:!1,roughness:.35,metalness:.1});return t.traverse(s=>{s.isMesh&&(s.material=n,s.castShadow=!1,s.receiveShadow=!1,s.renderOrder=6)}),t.userData.anim=null,t.userData.ghostMat=n,t}function Qg(i,t){const e=i.userData.ghostMat;e&&(e.color.setHex(t?7208864:16735050),e.emissive.setHex(t?2873706:16722714))}function t_(i,t){const e=document.createElement("canvas");e.width=512,e.height=128;const n=e.getContext("2d");n.fillStyle="rgba(8,12,16,0.82)";const s=14,r=8,o=10,a=496,c=108;n.beginPath(),n.moveTo(r+s,o),n.lineTo(r+a-26,o),n.lineTo(r+a,o+26),n.lineTo(r+a,o+c-s),n.lineTo(r+a-s,o+c),n.lineTo(r+s,o+c),n.lineTo(r,o+c-s),n.lineTo(r,o+s),n.closePath(),n.fill(),n.strokeStyle="rgba(255,140,50,0.9)",n.lineWidth=3,n.stroke(),n.fillStyle="#ff8c36",n.fillRect(24,32,8,64),n.fillStyle="#ffffff",n.font='900 62px "Arial Black", Impact, sans-serif',n.textBaseline="middle",n.fillText("HUB",48,54),n.fillStyle="#ff9a45",n.font="700 22px Arial, sans-serif",n.fillText(t,50,96);const l=new ps(e);l.colorSpace=ze,l.anisotropy=4;const u=new hl({map:l,transparent:!0,depthWrite:!1,depthTest:!1,fog:!1}),h=new wu(u);return h.scale.set(5.6,1.4,1),h.renderOrder=20,h}function e_(){const i=new ce;zu(i,6.1);const t=Lt(Et.orange,{roughness:.42,metalness:.38}),e=Lt(Et.orange,{roughness:.36,metalness:.5,smooth:!0,envMapIntensity:1.15}),n=Lt(Et.light,{roughness:.3,metalness:.55,smooth:!0,envMapIntensity:1.4}),s=Lt(Et.orangeHi,{roughness:.4,metalness:.35}),r=Lt(Et.orangeDark,{roughness:.5,metalness:.35}),o=Lt(Et.dark,{roughness:.48,metalness:.68}),a=Lt(Et.darker,{roughness:.55,metalness:.6}),c=Lt(Et.steel,{roughness:.36,metalness:.8});Lt(Et.light,{roughness:.45,metalness:.4});const l=Lt(10723738,{roughness:.92,metalness:.02}),u=Lt(7697518,{roughness:.95,metalness:.02}),h=Lt(Et.rail,{roughness:.6,metalness:.2}),d=Xe(5037311,.9,533039);ne(i,5,5.15,.24,10,u,0,.05,0),ne(i,4.6,4.7,.36,10,l,0,.3,0),Je(i,4.42,.07,t,0,.5,0,Math.PI/2,0,0,6,48),Je(i,3.6,.035,h,0,.5,0,Math.PI/2,0,0,6,48);for(let k=0;k<12;k++){const B=k/12*Math.PI*2;W(i,.55,.06,.16,k%2?h:a,Math.sin(B)*4.05,.51,Math.cos(B)*4.05,B)}const f=Xe(16747050,2.2,2757380);for(let k=0;k<8;k++){const B=k/8*Math.PI*2+Math.PI/8;W(i,.34,.12,.14,f,Math.sin(B)*4.6,.54,Math.cos(B)*4.6,B)}ne(i,2.5,2.7,.42,8,o,0,.66,0),ne(i,2.15,2.35,.36,8,c,0,1.02,0),ne(i,1.85,2.05,.5,8,a,0,1.4,0),ne(i,1.22,1.75,3.5,10,e,0,3.3,0),ne(i,1.5,1.73,.26,8,c,0,2.26,0),Je(i,1.54,.055,s,0,2.42,0,Math.PI/2,0,0,6,32),ne(i,1.33,1.47,.2,8,r,0,4.92,0),Fn(i,1.24,n,0,5.22,0,1,1.05,1,24),Je(i,.98,.13,d,0,5.42,0,Math.PI/2,0,0,8,32),Je(i,1.14,.05,t,0,5.05,0,Math.PI/2,0,0,6,32);const g=Xe(5430527,1.2,533039);for(const k of[-.62,0,.62])W(i,k===0?.52:.44,.62,.1,g,Math.sin(k)*1.56,3.7,Math.cos(k)*1.56,k),W(i,k===0?.64:.56,.74,.06,a,Math.sin(k)*(1.56-.045),3.7,Math.cos(k)*(1.56-.045),k);W(i,.84,1.25,.15,a,0,2,1.69),W(i,.62,1.02,.09,r,0,2,1.77),W(i,.1,.3,.08,h,.2,2,1.83);for(const k of[-1,1])for(const B of[-1,1])Ko(i,[k*1.25,1.65,B*1.25],[k*2.85,.58,B*2.85],.14,o,8),Ko(i,[k*1.55,.72,B*1.55],[k*2.6,.58,B*2.6],.1,c,8),ne(i,.42,.5,.2,10,o,k*2.85,.58,B*2.85),ne(i,.24,.3,.16,8,t,k*2.85,.72,B*2.85);W(i,1.15,1.05,1.65,t,2.65,1.08,.35,.55),W(i,1.17,.14,1.67,o,2.65,1.24,.35,.55),W(i,1.17,.14,1.67,h,2.65,1.08,.35,.55),W(i,.95,.85,1.25,c,-2.6,1.05,-.2,-.45),W(i,.97,.12,1.27,r,-2.6,1.25,-.2,-.45),Ko(i,[-2.15,.55,-2.2],[-2.15,7.2,-2.2],.075,o,6),W(i,1.15,.08,.08,c,-2.15,6.2,-2.2),W(i,.75,.08,.08,c,-2.15,6.65,-2.2);const _=Xe(16734774,2.4,2754564);Fn(i,.16,_,-2.15,7.3,-2.2,1,1,1,10);const m=new Ft(new Qn(.72,12,8,0,Math.PI*2,0,Math.PI*.38),c);m.position.set(-1.85,5.55,-1.95),m.rotation.set(1.05,.5,-.4),m.castShadow=!0,i.add(m),ne(i,.05,.07,1.9,6,o,.25,7.05,.1);const p=Xe(16742954,2.6,2756612);Fn(i,.14,p,.25,8.06,.1,1,1,1,10),Je(i,.35,.035,t,.25,7.7,.1,Math.PI/2,0,0,5,16),W(i,1.75,.95,1.25,o,0,.92,3.72),W(i,1.9,.2,1.4,t,0,1.44,3.72),W(i,1,.55,.12,a,0,1.05,4.36),An(i,0,1.38,4.15,1,!0),xs(i,1.25,.16,0,1.55,4.32);const v=new dn({color:16751173,transparent:!0,opacity:.55,blending:wn,depthWrite:!1,side:De}),y=new Ft(new li(2.25,.028,5,64),v);y.rotation.x=Math.PI/2,y.position.y=4.45,i.add(y);const x=new Ft(new li(2.55,.02,5,64,Math.PI*.72),v.clone());x.rotation.x=Math.PI/2,x.position.y=4.7,i.add(x);const T=new Ft(new li(1.95,.018,5,48,Math.PI*.5),v.clone());T.rotation.x=Math.PI/2,T.position.y=4.2,i.add(T);const w=new Ue({transparent:!0,depthWrite:!1,blending:wn,side:De,fog:!1,toneMapped:!1,uniforms:{uTime:{value:0},uColor:{value:new pt(16756832)},uStrength:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`varying vec2 vUv; uniform float uTime; uniform vec3 uColor; uniform float uStrength;
      void main(){
        float fade = pow(1.0 - vUv.y, 1.8) * smoothstep(0.0, 0.015, vUv.y);
        float bands = 0.62 + 0.38 * sin(vUv.y * 110.0 - uTime * 5.0);
        float edge = 0.55 + 0.45 * sin(vUv.x * 6.2831 * 2.0 + uTime * 0.7);
        gl_FragColor = vec4(uColor * (0.8 + edge * 0.5), fade * bands * 0.72 * uStrength);
      }`}),R=new hn(.11,.11,110,12,1,!0),P=new Ft(R,w);P.position.set(.25,5.2+55,.1),i.add(P);const S=w.clone();S.uniforms.uColor.value=new pt(16742954),S.uniforms.uStrength.value=.35;const b=new Ft(new hn(.55,.42,110,16,1,!0),S);b.position.copy(P.position),i.add(b);const L=new dn({color:16748346,transparent:!0,opacity:.2,blending:wn,depthWrite:!1}),O=new Ft(new hn(1.1,.7,18,16,1,!0),L);O.position.set(.25,5.2+9,.1),i.add(O);const H=t_("HUB","ORBITAL ELEVATOR // DELIVERY POINT");H.position.set(0,9.4,0),i.add(H);let $=0;const q={pulse:0};return i.userData.anim=(k,B,U)=>{y.rotation.z=U*.35,x.rotation.z=-U*.5,T.rotation.z=U*.7,v.opacity=.42+Math.sin(U*2.4)*.15,w.uniforms.uTime.value=U,S.uniforms.uTime.value=U*.7,w.uniforms.uStrength.value=1+q.pulse*3+$*4,S.uniforms.uStrength.value=.35+q.pulse*1.5+$*2,_.emissiveIntensity=1.6+Math.sin(U*3.6)*1,p.emissiveIntensity=2+Math.sin(U*4.4+1)*.9,q.pulse=Math.max(0,q.pulse-k*2.2),$=Math.max(0,$-k*.25),H.position.y=9.4+Math.sin(U*1.2)*.12;const J=1+q.pulse*.04+$*.08;H.scale.set(5.6*J,1.4*J,1)},i.userData.pulse=()=>{q.pulse=1},i.userData.launch=()=>{$=1},i.userData.state=q,i.userData.beam=P,i}function n_(){const i=new ce,t=Lt(Et.orange,{roughness:.5,metalness:.25}),e=Lt(Et.orangeDark,{roughness:.55,metalness:.3}),n=Lt(1843495,{roughness:.6,metalness:.45}),s=Lt(15002093,{roughness:.4,metalness:.35,smooth:!0,envMapIntensity:1.15}),r=Lt(Et.steel,{roughness:.35,metalness:.8}),o=Xe(3134719,1.1,465959),a=Xe(16742938,2.2,1903106),c=new ce;i.add(c),W(c,.66,.2,.42,n,0,.9,0),W(c,.16,.22,.46,e,-.35,.9,0),W(c,.16,.22,.46,e,.35,.9,0);const l=x=>{const T=new ce;return T.position.set(x*.22,.9,0),c.add(T),W(T,.26,.48,.3,n,0,-.25,0),W(T,.28,.16,.34,t,0,-.1,.02),W(T,.22,.44,.26,t,0,-.66,.02),W(T,.24,.16,.28,s,0,-.45,.04),W(T,.27,.16,.44,n,0,-.9,.07),W(T,.27,.1,.16,s,0,-.83,.18),T},u=l(-1),h=l(1),d=new ce;d.position.y=.98,c.add(d),W(d,.7,.62,.44,t,0,.32,0),W(d,.76,.14,.48,n,0,.03,0),W(d,.48,.28,.08,s,0,.4,.24),W(d,.34,.1,.09,e,0,.28,.26),Je(d,.24,.075,n,0,.64,0,Math.PI/2,0,0,6,14),W(d,.56,.62,.26,n,0,.33,-.33),W(d,.48,.14,.3,r,0,.66,-.33),W(d,.12,.3,.05,a,-.16,.38,-.48),W(d,.12,.3,.05,a,.16,.38,-.48),W(d,.36,.08,.05,a,0,.15,-.48),ne(d,.025,.025,.55,5,r,.25,.85,-.38),W(d,.26,.2,.42,s,-.49,.57,0),W(d,.26,.2,.42,s,.49,.57,0),W(d,.08,.22,.34,t,-.62,.55,0),W(d,.08,.22,.34,t,.62,.55,0);const f=x=>{const T=new ce;return T.position.set(x*.5,.54,0),d.add(T),W(T,.2,.4,.24,t,0,-.18,0),W(T,.17,.12,.26,n,0,-.38,0),W(T,.18,.34,.22,n,0,-.56,.02),W(T,.22,.14,.28,s,0,-.78,.04),T},g=f(-1),_=f(1),m=new ce;m.position.set(0,.86,0),d.add(m),Fn(m,.27,s,0,0,0,1,1.02,1.02,16),W(m,.36,.15,.12,o,0,.02,.2),W(m,.4,.07,.14,n,0,.11,.2),W(m,.12,.1,.1,t,0,-.12,.23),W(m,.06,.1,.2,t,.25,.08,0),W(m,.06,.1,.2,t,-.25,.08,0),Fn(d,.07,a,-.49,.68,.1,1,1,1,8);let p=0,v=0,y=0;return i.userData.update=(x,{moving:T,speedNorm:w,grounded:R,verticalVel:P,time:S})=>{v+=((T&&R?1:0)-v)*Math.min(1,x*10),y+=((R?0:1)-y)*Math.min(1,x*9),p+=x*(5.2+w*5.5)*(T?1:.25);const b=Math.sin(p)*.68*v,L=Math.cos(p)*.4*v;u.rotation.x=b+y*.35,h.rotation.x=-b-y*.15,g.rotation.x=-b*.75-y*.65,_.rotation.x=b*.75-y*.45,g.rotation.z=.08+y*.35,_.rotation.z=-.08-y*.35,c.position.y=Math.abs(Math.sin(p))*.045*v+Math.sin(S*1.8)*.012*(1-v),d.rotation.x=.07*v+(P<-1?.1:0)-(P>1?.06:0),d.rotation.y=L*.45,m.rotation.x=-.04*v,o.emissiveIntensity=.95+Math.sin(S*3.2)*.18,a.emissiveIntensity=1.8+Math.sin(S*5.1)*.5},i}function Wc(i,t,e,n,s=40){const r=[],o=[],a=[],c=[],l=new I(0,1,0),u=new I,h=new I,d=new I;for(let g=0;g<=s;g++){const _=g/s;i.getPointAt(_,h),i.getTangentAt(_,d),u.crossVectors(d,l),u.lengthSq()<1e-5?u.set(1,0,0):u.normalize();const m=h.x+u.x*e,p=h.y+n,v=h.z+u.z*e;if(r.push(m-u.x*t,p,v-u.z*t,m+u.x*t,p,v+u.z*t),o.push(0,1,0,0,1,0),a.push(0,_*8,1,_*8),g<s){const y=g*2;c.push(y,y+2,y+1,y+1,y+2,y+3)}}const f=new Ee;return f.setAttribute("position",new Jt(r,3)),f.setAttribute("normal",new Jt(o,3)),f.setAttribute("uv",new Jt(a,2)),f.setIndex(c),f}const Zo=Ou(),i_=new He({color:2764339,map:Zo.map,normalMap:Zo.normalMap,roughnessMap:Zo.roughnessMap,roughness:1,metalness:.08,normalScale:new gt(1.3,1.3),envMapIntensity:.7,side:De}),Jo=Uu(),s_=new He({color:Et.rail,map:Jo.map,normalMap:Jo.normalMap,roughnessMap:Jo.roughnessMap,roughness:1,metalness:.3,normalScale:new gt(.6,.6),envMapIntensity:1,side:De}),Qo=Nu(),r_=new He({color:5397865,map:Qo.map,normalMap:Qo.normalMap,roughnessMap:Qo.roughnessMap,roughness:1,metalness:.72,normalScale:new gt(.8,.8),envMapIntensity:1.2});function o_(i,t){const e=new ce,n=Math.max(16,Math.min(64,Math.round(t*4))),s=new Ft(Wc(i,.44,0,0,n),i_);s.receiveShadow=!0,e.add(s);for(const a of[-1,1]){const c=new Ft(Wc(i,.065,a*.5,.07,n),s_);c.castShadow=!1,e.add(c)}const r=new I,o=Math.max(1,Math.floor(t/3.2));for(let a=1;a<=o;a++){const c=a/(o+1);i.getPointAt(c,r);const l=new Ft(new hn(.055,.08,1,5),r_),u=Math.max(.3,r.y+.3);l.scale.y=u,l.position.set(r.x,r.y-u*.5,r.z),e.add(l)}return e}function Xc(i){return new fd(i,!1,"centripetal",.5)}const oe={iron_ore:{name:"Iron Ore",short:"Fe",color:"#71869b",raw:!0,desc:"Raw ferrous ore. Smelt into iron ingots."},copper_ore:{name:"Copper Ore",short:"Cu",color:"#d9793f",raw:!0,desc:"Raw copper ore. Smelt into copper ingots."},limestone:{name:"Limestone",short:"Ls",color:"#d8cda9",raw:!0,desc:"Crush or smelt into concrete."},coal:{name:"Coal",short:"C",color:"#2b3036",raw:!0,desc:"Carbon-rich fuel. Reserved for future power."},iron_ingot:{name:"Iron Ingot",short:"Ing",color:"#cbd5df",raw:!1,desc:"Smelted iron. Used for plates, rods and more."},copper_ingot:{name:"Copper Ingot",short:"Cui",color:"#f59a52",raw:!1,desc:"Smelted copper. Used for wire."},concrete:{name:"Concrete",short:"Con",color:"#b3b0a4",raw:!1,desc:"Building material for foundations and machines."},iron_plate:{name:"Iron Plate",short:"Plt",color:"#aab6c3",raw:!1,desc:"Core building part. Used in almost everything."},iron_rod:{name:"Iron Rod",short:"Rod",color:"#dde3e9",raw:!1,desc:"Structural part for poles, frames and rotors."},screw:{name:"Screws",short:"Scr",color:"#98a3ae",raw:!1,desc:"Fasteners for reinforced plates and rotors."},wire:{name:"Copper Wire",short:"Wir",color:"#e3a25c",raw:!1,desc:"Drawn copper wire. Used in advanced components."},reinforced_plate:{name:"Reinforced Plate",short:"RPl",color:"#7e8fa1",raw:!1,desc:"Pressed plate with screw reinforcement."},rotor:{name:"Rotor",short:"Rot",color:"#b9c5d3",raw:!1,desc:"Spinning component for smart plating."},smart_plating:{name:"Smart Plating",short:"Smt",color:"#3f8cff",raw:!1,desc:"Adaptive orbital coating. Phase I delivery part."},modular_frame:{name:"Modular Frame",short:"Frm",color:"#d8a03d",raw:!1,desc:"Heavy structural frame."}},Nn=[{id:"iron_ingot",name:"Iron Ingot",in:{iron_ore:1},out:{iron_ingot:1},time:2.2},{id:"copper_ingot",name:"Copper Ingot",in:{copper_ore:1},out:{copper_ingot:1},time:2},{id:"concrete",name:"Concrete",in:{limestone:1},out:{concrete:1},time:2.4}],Vr=[{id:"iron_plate",name:"Iron Plate",in:{iron_ingot:1},out:{iron_plate:1},time:1.6,blurb:"1 Ingot → 1 Plate"},{id:"iron_rod",name:"Iron Rod",in:{iron_ingot:1},out:{iron_rod:1},time:1.4,blurb:"1 Ingot → 1 Rod"},{id:"screw",name:"Screws",in:{iron_rod:1},out:{screw:4},time:1.2,blurb:"1 Rod → 4 Screws"},{id:"wire",name:"Copper Wire",in:{copper_ingot:1},out:{wire:2},time:1.2,blurb:"1 Ingot → 2 Wire"}],Wr=[{id:"reinforced_plate",name:"Reinforced Plate",in:{iron_plate:2,screw:4},out:{reinforced_plate:1},time:5,blurb:"2 Plates + 4 Screws"},{id:"rotor",name:"Rotor",in:{iron_rod:2,screw:4},out:{rotor:1},time:4.4,blurb:"2 Rods + 4 Screws"},{id:"smart_plating",name:"Smart Plating",in:{reinforced_plate:1,rotor:1},out:{smart_plating:1},time:5.6,blurb:"1 Reinforced Plate + 1 Rotor"},{id:"modular_frame",name:"Modular Frame",in:{reinforced_plate:3,iron_rod:6},out:{modular_frame:1},time:8,blurb:"3 Reinforced Plates + 6 Rods"}],so={smelter:Nn,constructor:Vr,assembler:Wr};function Qe(i,t){return(so[i]||[]).find(e=>e.id===t)||null}function a_(i){if(!i)return null;if(i.type==="smelter"){if(i.crafting&&i.recipeId)return Qe("smelter",i.recipeId);for(const t of Nn)if(Object.keys(t.in).every(e=>(i.inputs[e]||0)>=t.in[e]))return t;return null}return i.type==="constructor"||i.type==="assembler"?Qe(i.type,i.recipeId)||so[i.type][0]:null}function Hu(i){if(!i)return null;if(i.type==="smelter"){const t=a_(i);if(t)return t;for(const e of Nn)if(Object.keys(e.in).some(n=>(i.inputs[n]||0)>0))return e;return Nn[0]}return i.type==="constructor"||i.type==="assembler"?Qe(i.type,i.recipeId)||so[i.type][0]:null}const wl=12,to=24,Za=16,Ja=120,Ze=[{tag:"SET UP EXTRACTION",title:"Place a Miner",desc:"Open BUILD, pick MINER and place it on a glowing resource node.",target:1,reward:{iron_plate:8,concrete:8},progress:i=>Math.min(1,i.buildings.filter(t=>t.type==="miner").length)},{tag:"FIRST SMELT",title:"Link Miner → Smelter",desc:"Place a Smelter, then use CONVEYOR to tap the Miner, then the Smelter.",target:1,reward:{iron_rod:6,concrete:6},progress:i=>i.belts.some(t=>qc(i,t.sourceId)?.type==="miner"&&qc(i,t.targetId)?.type==="smelter")?1:0},{tag:"GET THE LINE ROLLING",title:"Produce 10 Iron Ingots",desc:"Keep the Smelter powered and fed. It turns Iron Ore into Iron Ingots.",target:10,reward:{iron_plate:8,wire:4},progress:i=>Math.min(10,i.stats.produced.iron_ingot||0)},{tag:"PLATE PRESS",title:"Build a Constructor",desc:"Place a CONSTRUCTOR and set its recipe to IRON PLATE. Link the Smelter to it.",target:1,reward:{concrete:8,iron_rod:6},progress:i=>Math.min(1,i.buildings.filter(t=>t.type==="constructor").length)},{tag:"STOCKPILE",title:"Produce 8 Iron Plates",desc:"A Constructor turns Iron Ingots into Iron Plates. Feed it ingots by belt or by hand.",target:8,reward:{wire:4,reinforced_plate:4,rotor:4},progress:i=>Math.min(8,i.stats.produced.iron_plate||0)},{tag:"AUTOMATE THE HUB",title:"Build an Assembler",desc:"Place an ASSEMBLER. It combines two components into advanced parts.",target:1,reward:{iron_plate:8,concrete:8,wire:4},progress:i=>Math.min(1,i.buildings.filter(t=>t.type==="assembler").length)},{tag:"ORBITAL SHIPMENT",title:"Ship 2 Smart Plating",desc:"Set the Assembler to SMART PLATING. Feed it 1 Reinforced Plate + 1 Rotor per cycle, then link its output to the HUB.",target:2,reward:{},progress:i=>Math.min(2,i.hubDelivered.smart_plating||0)}];function qc(i,t){return t==="hub"?{type:"hub"}:i.buildings.find(e=>e.id===t)}const Ur="satisfy-mobile-save-v1",l_=3.4,Gu=.95,$c=17,Yc=13,yi=22,c_=4.95;function We(i){let t=0;for(const e in i)t+=i[e]||0;return t}function Vu(i){for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i}function u_(i,t,e){return i+Vu(t-i)*e}const h_=new Jn(.34,.3,.34);new Jn(.25,.24,.25);const ta=new Map;function d_(i){if(!ta.has(i)){const t=new pt(oe[i]?.color||"#cccccc"),e=i==="smart_plating"?new pt(1857023):t.clone().multiplyScalar(.18);ta.set(i,new He({color:t,emissive:e,emissiveIntensity:i==="smart_plating"?.9:.35,roughness:.45,metalness:.35}))}return ta.get(i)}class Wu{constructor({scene:t,world:e,camera:n,domElement:s}){this.scene=t,this.world=e,this.camera=n,this.domElement=s,this.heightAt=Le,this.ui=null,this.audio=null,this.mode="explore",this.started=!1,this.simTime=0,this.raycaster=new bd,this.raycaster.far=300,this.state=this.freshState(),this.player={x:.4,z:11.3,y:Le(.4,11.3),vx:0,vz:0,vy:0,grounded:!0,facing:Math.PI,moving:!1,speed:0},this.cursor=new I(.4,0,11.3),this.ghostRot=0,this.ghost=null,this.ghostPlan=null,this.linkSource=null,this.inspected=null,this.hub={id:"hub",type:"hub",x:0,z:0,y:Le(0,0),rot:0,inputs:{},output:{},powered:!0,power:0,status:"hub",inputsTotal:0,outputTotal:0},this.hub.group=e_(),this.hub.group.position.set(0,this.hub.y,0),this.hub.group.traverse(c=>{c.userData.owner=this.hub}),t.add(this.hub.group),this.hub.group.updateMatrixWorld(!0),this.playerModel=n_(),t.add(this.playerModel),this.playerModel.position.set(this.player.x,this.player.y,this.player.z),this.playerModel.rotation.y=this.player.facing,this.powerLines=new ce,this.powerLines.name="power-lines",t.add(this.powerLines);const r=new Pi(.92,1,64),o=new dn({color:16751173,transparent:!0,opacity:.9,side:De,blending:wn,depthWrite:!1});this.selectRing=new Ft(r,o),this.selectRing.rotation.x=-Math.PI/2,this.selectRing.visible=!1,this.selectRing.renderOrder=3,t.add(this.selectRing);const a=new dn({color:7208864,transparent:!0,opacity:.5,side:De,depthWrite:!1,blending:wn});this.ghostPad=new Ft(new Pi(.86,1,48),a),this.ghostPad.rotation.x=-Math.PI/2,this.ghostPad.visible=!1,this.ghostPad.renderOrder=3,t.add(this.ghostPad),this.padPulse=0,this.dirty=!1,this.saveTimer=0,this.objTimer=0,this.hudTimer=0,this.victoryTimer=-1,this.victoryShown=!1,this.lastHubToast=-10,this.phaseFlash=0,this.loadSave(),this.recomputePower(),this.started&&this.enterExplore(!0)}freshState(){const t={};for(const e of Object.keys(oe))t[e]=0;return Object.assign(t,{iron_plate:16,iron_rod:12,concrete:24,wire:8}),{version:3,stage:0,freeplay:!1,nextId:1,inventory:t,buildings:[],belts:[],hubDelivered:{},stats:{produced:{},delivered:{},links:0,placed:0,demolished:0},player:{x:.4,z:11.3,facing:Math.PI},tool:"miner",recipeSel:{constructor:"iron_plate",assembler:"reinforced_plate"},ghostRot:0}}serialize(){const t=this.state;return{version:3,stage:t.stage,freeplay:t.freeplay,nextId:t.nextId,inventory:{...t.inventory},hubDelivered:{...t.hubDelivered},stats:{produced:{...t.stats.produced},delivered:{...t.stats.delivered},links:t.stats.links,placed:t.stats.placed,demolished:t.stats.demolished},player:{x:this.player.x,z:this.player.z,facing:this.player.facing},tool:t.tool,recipeSel:{...t.recipeSel},ghostRot:this.ghostRot,buildings:t.buildings.map(e=>({id:e.id,type:e.type,x:e.x,z:e.z,rot:e.rot,recipeId:e.recipeId||null,nodeId:e.nodeId||null,inputs:{...e.inputs},output:{...e.output},crafting:!!e.crafting,progress:e.progress||0})),belts:t.belts.map(e=>({id:e.id,sourceId:e.sourceId,targetId:e.targetId,inputIndex:e.inputIndex||0}))}}save(){if(this.started)try{localStorage.setItem(Ur,JSON.stringify(this.serialize())),this.dirty=!1}catch{}}markDirty(){this.dirty=!0,this.saveTimer=.8}hasSave(){try{return!!localStorage.getItem(Ur)}catch{return!1}}loadSave(){let t=null;try{const e=localStorage.getItem(Ur);e&&(t=JSON.parse(e))}catch{t=null}if(!t||t.version!==3)return this.applyPlayerFromState(),!1;try{const e=this.freshState(),n={...e.inventory};for(const r of Object.keys(n))n[r]=Number(t.inventory?.[r])||0;const s={...e,stage:Ka(Number(t.stage)||0,0,Ze.length),freeplay:!!t.freeplay,nextId:Number(t.nextId)||1,inventory:n,hubDelivered:{...t.hubDelivered||{}},stats:{produced:{...t.stats?.produced||{}},delivered:{...t.stats?.delivered||{}},links:Number(t.stats?.links)||0,placed:Number(t.stats?.placed)||0,demolished:Number(t.stats?.demolished)||0},recipeSel:{...e.recipeSel,...t.recipeSel||{}},tool:t.tool||"miner",buildings:[],belts:[]};this.state=s,this.ghostRot=Number(t.ghostRot)||0;for(const r of this.world.nodes)r.occupiedBy=null;for(const r of t.buildings||[])!qt[r.type]||r.type==="hub"||!this.spawnBuilding({id:r.id,type:r.type,x:r.x,z:r.z,rot:r.rot,recipeId:r.recipeId,nodeId:r.nodeId,inputs:r.inputs,output:r.output,crafting:r.crafting,progress:r.progress},{silent:!0})||(s.nextId=Math.max(s.nextId,(Number(r.id)||0)+1));for(const r of t.belts||[]){const o=this.machineById(r.sourceId),a=this.machineById(r.targetId);!o||!a||!qt[o.type]?.output||!qt[a.type]?.inputs?.length||(this.createBelt(o,a,{id:r.id,inputIndex:r.inputIndex||0}),s.nextId=Math.max(s.nextId,(Number(r.id)||0)+1))}return s.player=t.player||e.player,this.applyPlayerFromState(),!0}catch(e){return console.warn("Failed to load save, starting fresh.",e),this.state=this.freshState(),this.applyPlayerFromState(),!1}}applyPlayerFromState(){const t=this.state.player||{x:.4,z:11.3,facing:Math.PI};this.player.x=Number(t.x)||0,this.player.z=Number(t.z)||11.3,this.player.y=this.heightAt(this.player.x,this.player.z),this.player.facing=Number(t.facing)||Math.PI,this.player.vx=this.player.vz=this.player.vy=0,this.player.grounded=!0,this.cursor.set(this.player.x,0,this.player.z),this.playerModel.position.set(this.player.x,this.player.y,this.player.z),this.playerModel.rotation.y=this.player.facing}start(){this.started||(this.started=!0,this.mode="explore",this.ensureToolState(),this.recomputePower(),this.checkObjectives(!0),this.refreshUi(),this.save())}resetGame(){try{localStorage.removeItem(Ur)}catch{}window.location.reload()}count(t){return this.state.inventory[t]||0}canAfford(t){return Object.entries(t).every(([e,n])=>this.count(e)>=n)}pay(t){for(const[e,n]of Object.entries(t))this.state.inventory[e]=this.count(e)-n}refund(t,e=!0){for(const[n,s]of Object.entries(t)){const r=e?s:Math.max(1,Math.floor(s*.5));this.state.inventory[n]=this.count(n)+r}}addItems(t){for(const[e,n]of Object.entries(t))this.state.inventory[e]=this.count(e)+n}costText(t){return Object.entries(t).map(([e,n])=>`${n} ${oe[e]?.name||e}`).join(", ")}machineById(t){return t==="hub"?this.hub:this.state.buildings.find(e=>e.id===t)||null}specOf(t){return qt[t?.type]||null}forwardOf(t){return{x:Math.sin(t.rot||0),z:Math.cos(t.rot||0)}}portWorld(t,e){const n=Math.cos(t.rot||0),s=Math.sin(t.rot||0);return new I(t.x+e.x*n+e.z*s,t.y+e.y,t.z-e.x*s+e.z*n)}nodeById(t){return this.world.nodes.find(e=>e.id===t)||null}nodeOccupied(t){return t?this.state.buildings.some(e=>e.type==="miner"&&e.nodeId===t.id):!0}starterNode(t,e,n=26){const s=this.world.nodes.filter(u=>!this.nodeOccupied(u)&&Math.hypot(u.x-t,u.z-e)<=n);if(!s.length)return null;const o=this.state.buildings.some(u=>u.type==="miner"&&this.nodeById(u.nodeId)?.type==="iron_ore")?s:s.filter(u=>u.type==="iron_ore"),a=o.length?o:s;let c=null,l=1/0;for(const u of a){const h=(u.x-t)**2+(u.z-e)**2;h<l&&(l=h,c=u)}return c}nearestNode(t,e,n=1/0,s=!1){let r=null,o=n*n;for(const a of this.world.nodes){if(s&&this.nodeOccupied(a))continue;const c=(a.x-t)**2+(a.z-e)**2;c<o&&(o=c,r=a)}return r}spawnBuilding(t,e={}){const n=qt[t.type];if(!n||!n.grid)return null;const s={id:Number(t.id)||this.state.nextId++,type:t.type,x:Number(t.x)||0,z:Number(t.z)||0,rot:Number(t.rot)||0,y:this.heightAt(Number(t.x)||0,Number(t.z)||0),nodeId:t.nodeId||null,recipeId:t.type==="constructor"?t.recipeId||this.state.recipeSel.constructor||"iron_plate":t.type==="assembler"?t.recipeId||this.state.recipeSel.assembler||"reinforced_plate":t.type==="smelter"&&t.recipeId||null,inputs:{...t.inputs||{}},output:{...t.output||{}},crafting:!!t.crafting,progress:Number(t.progress)||0,power:n.power,powered:!1,overloaded:!1,working:!1,status:"idle",inputsTotal:0,outputTotal:0};if(s.type==="miner"&&s.nodeId){const r=this.nodeById(s.nodeId);r&&(r.occupiedBy=s.id)}return s.group=ku(s.type),s.group.position.set(s.x,s.y,s.z),s.group.rotation.y=s.rot,s.group.traverse(r=>{r.userData.owner=s}),this.scene.add(s.group),s.group.updateMatrixWorld(!0),s.inputsTotal=We(s.inputs),s.outputTotal=We(s.output),this.state.buildings.push(s),s}computePlacement(t,e,n){const s=qt[t.type];return n==="output"?this.portWorld(t,s.output):this.portWorld(t,s.inputs[e]||s.inputs[0])}computeBeltPath(t,e,n){const s=this.computePlacement(t,0,"output"),r=this.computePlacement(e,n||0,"input"),o=this.forwardOf(t),a=this.forwardOf(e),c=(x,T,w)=>new I(x,T,w),l=s.clone(),u=c(l.x+o.x*.95,l.y-.12,l.z+o.z*.95),h=c(l.x+o.x*2.1,0,l.z+o.z*2.1);h.y=Math.max(l.y-.35,this.heightAt(h.x,h.z)+.44);const d=c(r.x-a.x*2.2,0,r.z-a.z*2.2);d.y=Math.max(r.y-.35,this.heightAt(d.x,d.z)+.44);const f=c(r.x-a.x*.95,r.y-.12,r.z-a.z*.95),g=r.clone(),_=[l,u,h];h.distanceTo(d)>.7&&_.push(h.clone().lerp(d,.34),h.clone().lerp(d,.67)),_.push(d,f,g);const p=Xc(_),v=[],y=34;for(let x=0;x<=y;x++){const T=p.getPointAt(x/y);x>0&&x<y&&(T.y=Math.max(T.y,this.heightAt(T.x,T.z)+.36)),v.push(T)}return Xc(v)}createBelt(t,e,n={}){let s=n.inputIndex;if(s==null){const c=qt[e.type].inputs.length;if(c>1){const l=new Set(this.state.belts.filter(h=>h.targetId===e.id).map(h=>h.inputIndex||0));let u=-1;for(let h=0;h<c;h++)if(!l.has(h)){u=h;break}if(u>=0)s=u;else{let h=1/0;s=0;for(let d=0;d<c;d++){const f=this.computePlacement(e,d,"input"),g=(f.x-t.x)**2+(f.z-t.z)**2;g<h&&(h=g,s=d)}}}else s=0}const r=this.computeBeltPath(t,e,s),o=Math.max(1.2,r.getLength()),a={id:n.id||this.state.nextId++,sourceId:t.id,targetId:e.id,inputIndex:s,items:[],curve:r,length:o,group:null};return a.group=o_(r,o),a.group.userData.beltId=a.id,a.group.traverse(c=>{c.userData.beltId=a.id}),this.scene.add(a.group),a.group.updateMatrixWorld(!0),this.state.belts.push(a),a}removeBelt(t,e=!1){this.scene.remove(t.group),t.group.traverse(s=>{s.isMesh&&s.geometry&&s.geometry.dispose()});const n=this.state.belts.indexOf(t);n>=0&&this.state.belts.splice(n,1),e&&(this.refund(qt.conveyor.cost,!0),this.audio?.play("refund")),this.markDirty()}removeBuilding(t){if(t.type==="hub")return!1;for(const n of[...this.state.belts])(n.sourceId===t.id||n.targetId===t.id)&&this.removeBelt(n,!1);if(t.nodeId){const n=this.nodeById(t.nodeId);n&&n.occupiedBy===t.id&&(n.occupiedBy=null)}this.scene.remove(t.group),t.group.traverse(n=>{n.isMesh&&n.geometry&&n.geometry.dispose()});const e=this.state.buildings.indexOf(t);return e>=0&&this.state.buildings.splice(e,1),this.refund(qt[t.type].cost,!0),this.state.stats.demolished++,this.linkSource===t&&(this.linkSource=null),this.inspected===t&&this.closeInspector(),this.recomputePower(),this.markDirty(),!0}recomputePower(){const t=this.hub,e=this.state.buildings.filter(h=>h.type==="pole");for(const h of e)h.powered=!1,h._powerParent=null;const n=[];let s=!0,r=0;for(;s&&r++<100;){s=!1;for(const h of e){if(h.powered)continue;if(Math.hypot(h.x-t.x,h.z-t.z)<=$c-.01){h.powered=!0,h._powerParent=t,n.push(h),s=!0;continue}let d=null,f=Yc+.01;for(const g of n){const _=Math.hypot(h.x-g.x,h.z-g.z);_<=f&&(f=_,d=g)}d&&(h.powered=!0,h._powerParent=d,n.push(h),s=!0)}}const o=[{id:"hub",device:t,x:t.x,z:t.z,range:$c}].concat(n.map(h=>({id:h.id,device:h,x:h.x,z:h.z,range:Yc})));let a=0;const c=this.state.buildings.filter(h=>h.type!=="pole"&&h.type!=="storage");for(const h of c)h._powerSource=null;for(const h of o)h.load=0;for(const h of c){let d=null,f=1/0;for(const g of o){const _=Math.hypot(h.x-g.x,h.z-g.z);_<=g.range&&_<f&&(f=_,d=g)}h._powerSource=d,d?(h.powered=!0,h.overloaded=!1,a+=h.power,d.load+=h.power):(h.powered=!1,h.overloaded=!1)}const l=120,u=a>l;if(u)for(const h of c)h.overloaded=!!h._powerSource,h.powered=!1;for(const h of this.state.buildings)h.type==="storage"&&(h.powered=!0,h.overloaded=!1);this.power={capacity:l,requested:a,draw:u?0:a,overloaded:u,sources:o,poweredPoles:n,consumers:c,connectedCount:c.filter(h=>h._powerSource).length},this.rebuildPowerLines()}rebuildPowerLines(){for(;this.powerLines.children.length;){const r=this.powerLines.children.pop();r.geometry&&r.geometry.dispose()}const t=new Wa({color:7003391,transparent:!0,opacity:.65}),e=new Wa({color:7003391,transparent:!0,opacity:.32}),n=(r,o,a,c)=>{const l=[];for(let d=0;d<=10;d++){const f=d/10;l.push(new I(rs(r.x,o.x,f),rs(r.y,o.y,f)-Math.sin(f*Math.PI)*c,rs(r.z,o.z,f)))}const u=new Ee().setFromPoints(l),h=new hd(u,a);h.frustumCulled=!1,this.powerLines.add(h)},s=r=>{const o=r.x-this.hub.x,a=r.z-this.hub.z,c=Math.hypot(o,a)||1;return new I(this.hub.x+o/c*1.8,this.hub.y+4.9,this.hub.z+a/c*1.8)};for(const r of this.power?.poweredPoles||[]){const o=r._powerParent;o&&(o.type==="hub"?n(new I(r.x,r.y+5.2,r.z),s(r),t,.7):n(new I(r.x,r.y+5.2,r.z),new I(o.x,o.y+5.2,o.z),t,.55))}for(const r of this.power?.consumers||[]){const o=r._powerSource;if(!o)continue;const a=o.id==="hub"?s(r):new I(o.x,o.y+5,o.z),c=r.type==="assembler"?3.35:r.type==="smelter"?3.9:(r.type==="miner",2.45);n(new I(r.x,r.y+c,r.z),a,e,.35)}}allowFeedTypes(t){if(!t)return[];if(t.type==="smelter")return["iron_ore","copper_ore","limestone"];if(t.type==="constructor"||t.type==="assembler"){const e=Hu(t);return e?Object.keys(e.in):[]}return[]}recipeAccepts(t,e){if(!t)return!1;if(t.type==="hub"||t.type==="storage")return!0;if(t.type==="smelter")return Nn.some(n=>e in n.in);if(t.type==="constructor"||t.type==="assembler"){const n=Qe(t.type,t.recipeId);return!!n&&e in n.in}return!1}canAcceptType(t,e){return t?t.type==="hub"||t.type==="storage"?!0:!(!this.recipeAccepts(t,e)||(t.inputs[e]||0)>=wl||We(t.inputs)>=to):!1}acceptItem(t,e){return t?t.type==="hub"?(this.state.hubDelivered[e]=(this.state.hubDelivered[e]||0)+1,this.state.stats.delivered[e]=(this.state.stats.delivered[e]||0)+1,this.onHubDelivery(e),!0):t.type==="storage"?We(t.output)>=Ja?!1:(t.output[e]=(t.output[e]||0)+1,t.outputTotal=We(t.output),!0):this.canAcceptType(t,e)?(t.inputs[e]=(t.inputs[e]||0)+1,t.inputsTotal=We(t.inputs),!0):!1:!1}outputTypesFor(t){if(t.type==="hub"||t.type==="pole")return[];if(t.type==="storage"){const n=Object.keys(t.output).filter(s=>t.output[s]>0);return n.length?n:Object.keys(oe)}if(t.type==="miner"){const n=this.nodeById(t.nodeId);return n?[n.type]:[]}if(t.type==="smelter")return Nn.map(n=>Object.keys(n.out)[0]);const e=Qe(t.type,t.recipeId);return e?Object.keys(e.out):[]}hasInputs(t,e){return Object.entries(t.in).every(([n,s])=>(e.inputs[n]||0)>=s)}outputRoom(t,e){let n=0;for(const s of Object.values(t.out))n+=s;return We(e.output)+n<=Za}updateMachine(t,e,n){if(t.type==="pole"){t.working=!1,t.status=t.powered?"online":"no_power";return}if(t.type==="storage"){t.working=!1,t.status="storage",t.powered=!0;return}if(!t.powered){t.working=!1,t.status=t.overloaded?"low_power":"no_power";return}const s=t.type;if(s==="miner"){const o=this.nodeById(t.nodeId);if(p_(t)>=Za){t.working=!1,t.status="output_full";return}t.working=!0,t.status="working",t.progress+=e,f_(t,o,this);return}if(!t.crafting){let o=null;if(s==="smelter"){for(const a of Nn)if(this.hasInputs(a,t)&&this.outputRoom(a,t)){o=a;break}}else{const a=Qe(s,t.recipeId);a&&this.hasInputs(a,t)&&this.outputRoom(a,t)&&(o=a)}if(o){for(const[a,c]of Object.entries(o.in))t.inputs[a]-=c;t.inputsTotal=We(t.inputs),t.crafting=!0,t.recipeId=o.id,t.progress=0}else{if(t.working=!1,We(t.inputs)===0)t.status="no_input";else if(s==="smelter")t.status="wrong_input";else{const a=Qe(s,t.recipeId);a&&!this.hasInputs(a,t)?t.status="wrong_input":a&&!this.outputRoom(a,t)?t.status="output_full":t.status="blocked"}return}}const r=Qe(s,t.recipeId)||(s==="smelter"?Nn[0]:null);if(!r){t.crafting=!1,t.working=!1,t.status="idle";return}if(t.working=!0,t.status="working",t.progress<r.time&&(t.progress=Math.min(r.time,t.progress+e)),t.progress>=r.time){if(!this.outputRoom(r,t)){t.working=!1,t.status="output_full";return}for(const[o,a]of Object.entries(r.out))t.output[o]=(t.output[o]||0)+a,this.state.stats.produced[o]=(this.state.stats.produced[o]||0)+a,this.onProduced(t,o,a);t.outputTotal=We(t.output),t.crafting=!1,t.progress=0,s==="smelter"&&(t.recipeId=null)}}pushOutputs(){for(const t of this.state.buildings){if(!t.powered&&t.type!=="storage"||t.type==="pole")continue;const e=this.state.belts.filter(n=>n.sourceId===t.id);if(e.length)for(const n of e){if(!m_(n))continue;const s=this.machineById(n.targetId);if(!s)continue;const r=Object.keys(t.output);let o=null;for(const a of r)if(!((t.output[a]||0)<=0)&&this.acceptCandidate(s,a)){o=a;break}o&&(t.output[o]--,t.type==="storage"&&(t.outputTotal=We(t.output)),this.addBeltItem(n,o))}}}acceptCandidate(t,e){return t?t.type==="hub"?!0:t.type==="storage"?We(t.output)<Ja:this.canAcceptType(t,e):!1}addBeltItem(t,e){const n=new Ft(h_,d_(e));n.castShadow=!1,n.userData.beltId=t.id,t.group.add(n);const s={item:e,dist:0,mesh:n,spin:Math.random()*6};t.items.push(s),this.positionBeltItem(t,s,0)}positionBeltItem(t,e,n){const s=Ka(e.dist/t.length,0,1),r=t.curve.getPointAt(s);e.mesh.position.set(r.x,r.y+.17,r.z),e.mesh.rotation.y+=n*.9+0,e.mesh.rotation.x=.15}updateBelts(t){for(const e of this.state.belts){const n=this.machineById(e.targetId);if(!n)continue;e.items.length>1&&e.items.sort((o,a)=>a.dist-o.dist);const s=[];let r=1/0;for(const o of e.items){let a=o.dist+l_*t;if(a>=e.length-.001){if(this.acceptItem(n,o.item)){e.group.remove(o.mesh);continue}a=e.length}const c=r-Gu;a>c&&(a=c),a<0&&(a=0),o.dist=a,r=a,s.push(o),this.positionBeltItem(e,o,t)}e.items=s}}}function f_(i,t,e){if(!t){i.working=!1,i.status="wrong_input";return}if(i.progress>=1.9){if(We(i.output)>=Za){i.working=!1,i.status="output_full";return}i.output[t.type]=(i.output[t.type]||0)+1,i.outputTotal=We(i.output),e.state.stats.produced[t.type]=(e.state.stats.produced[t.type]||0)+1,e.onProduced(i,t.type,1),i.progress=0}}function p_(i){let t=0;for(const e in i.output)t+=i.output[e]||0;return t}function m_(i){if(!i.items.length)return!0;let t=1/0;for(const e of i.items)e.dist<t&&(t=e.dist);return t>=Gu}Object.assign(Wu.prototype,{ensureToolState(){!qt[this.state.tool]&&this.state.tool!=="demolish"&&(this.state.tool="miner");for(const i of["constructor","assembler"])Qe(i,this.state.recipeSel?.[i])||(this.state.recipeSel[i]=so[i][0].id)},enterBuild(i){if(!this.started)return;this.mode="build",this.cursor.set(this.player.x,0,this.player.z),this.ensureToolState();let t=i;t||(t=this.state.buildings.some(n=>n.type==="miner")?this.state.tool==="demolish"?"miner":this.state.tool:"miner"),this.selectTool(t,{fromEnter:!0}),this.ghost&&(this.ghost.visible=!0),this.ui?.buildUi&&this.ui.buildUi.classList.add("active"),this.ui?.onModeChange?.("build"),this.audio?.play("open"),this.inspected&&this.closeInspector()},enterExplore(i=!1){this.mode="explore",this.linkSource=null,this.clearGhost(),this.ghostPad.visible=!1,this.closeInspector(),this.ui?.buildUi&&this.ui.buildUi.classList.remove("active"),this.ui?.onModeChange?.("explore"),i||this.audio?.play("close"),this.markDirty(),this.refreshUi()},selectTool(i,t={}){if(this.mode==="build"&&!(!qt[i]&&i!=="demolish")){if(this.ensureToolState(),this.state.tool=i,this.linkSource=null,this.inspected&&this.closeInspector(),i==="conveyor"||i==="demolish")this.clearGhost();else if((!this.ghost||this.ghost.userData.type!==i)&&(this.clearGhost(),this.ghost=Jg(i),this.scene.add(this.ghost)),this.ghost.visible=!0,i==="miner"){const e=this.starterNode(this.player.x,this.player.z,26)||this.starterNode(this.cursor.x,this.cursor.z,26);e&&(this.cursor.set(e.x,0,e.z),this.ghostRot=Math.atan2(this.hub.x-e.x,this.hub.z-e.z))}this.updateGhost(),this.refreshUi(),this.markDirty()}},clearGhost(){this.ghost&&(this.scene.remove(this.ghost),this.ghost.traverse(i=>{i.isMesh&&i.geometry&&i.geometry.dispose()}),this.ghost=null),this.ghostPlan=null,this.ghostPad&&(this.ghostPad.visible=!1)},setBuildRecipe(i,t){i!=="constructor"&&i!=="assembler"||Qe(i,t)&&(this.state.recipeSel[i]=t,this.audio?.play("click"),this.refreshUi(),this.markDirty())},rotateGhost(){this.mode!=="build"||!this.ghost||(this.ghostRot=Vu(this.ghostRot+Math.PI/2),this.state.ghostRot=this.ghostRot,this.updateGhost(),this.audio?.play("rotate"),this.ui?.pulseGhostButton?.("rotate"))},updateBuildCursor(i,t,e,n){if(!this.started||this.mode!=="build")return;const s=Math.hypot(t,e);if(s>.02){const r=Math.min(1,s)/s;t*=r,e*=r;const o=Math.sin(n),a=-Math.cos(n),c=Math.cos(n),l=Math.sin(n),u=c*t+o*e,h=l*t+a*e,d=9.2;this.cursor.x+=u*d*i,this.cursor.z+=h*d*i;const f=this.cursor.x-this.player.x,g=this.cursor.z-this.player.z,_=Math.hypot(f,g);_>yi-.2&&(this.cursor.x=this.player.x+f/_*(yi-.2),this.cursor.z=this.player.z+g/_*(yi-.2))}this.updateGhost()},updateGhost(){if(this.mode!=="build"||!this.ghost||this.inspected){this.ghost&&(this.ghost.visible=!1),this.ghostPad&&(this.ghostPad.visible=!1),this.ghostPlan=null,this.ui?.onGhostUpdate?.(null);return}const i=this.ghost.userData.type,t=qt[i];let e,n,s=!0,r="",o=null;const a=this.cursor;i==="miner"?(o=this.nearestNode(a.x,a.z,4.4),o?(e=o.x,n=o.z):(e=Math.round(a.x/2)*2,n=Math.round(a.z/2)*2)):(e=Math.round(a.x/2)*2,n=Math.round(a.z/2)*2);const c=Math.hypot(e-this.player.x,n-this.player.z);if(i==="miner"&&!o)s=!1,r="Place on a glowing resource node";else if(i==="miner"&&this.nodeOccupied(o))s=!1,r="This node already has a Miner";else if(c>yi)s=!1,r="Out of build range — move closer";else if(Math.hypot(e,n)>48)s=!1,r="Outside the landing zone";else if(i!=="miner"){if(Math.hypot(e-this.hub.x,n-this.hub.z)<c_+t.radius&&(s=!1,r="Too close to the HUB"),s){for(const d of this.world.nodes)if(Math.hypot(e-d.x,n-d.z)<t.radius+2.15){s=!1,r="Clear the resource node first";break}}if(s)for(const d of this.state.buildings){const f=qt[d.type];if(d.type==="miner"&&d.nodeId){const g=this.nodeById(d.nodeId);if(g&&Math.hypot(e-g.x,n-g.z)<t.radius+2.15){s=!1,r="Clear the resource node first";break}}else if(Math.hypot(e-d.x,n-d.z)<(t.radius+f.radius)*.88){s=!1,r="Space is occupied";break}}}if(s){for(const[d,f]of Object.entries(t.cost||{}))if(this.count(d)<f){s=!1,r=`Not enough ${oe[d]?.name||d}`;break}}const l=this.heightAt(e,n),u=this.ghostRot;this.ghost.visible=!0,this.ghost.position.set(e,l,n),this.ghost.rotation.y=u,Qg(this.ghost,s);const h=i==="pole"?.55:i==="miner"?2.05:t.radius*.95;this.ghostPad.visible=!0,this.ghostPad.position.set(e,l+.07,n),this.ghostPad.scale.setScalar(h),this.ghostPad.material.color.setHex(s?7208864:16735050),this.ghostPad.material.opacity=.42+.16*Math.sin(this.simTime*4.2)+this.padPulse*.45,this.ghostPad.rotation.z=this.simTime*.35,this.ghostPlan={type:i,x:e,y:l,z:n,rot:u,node:o,valid:s,reason:r},this.ui?.onGhostUpdate?.(this.ghostPlan)},placeGhost(){if(this.mode!=="build"||!this.ghost)return this.ui?.toast("NO TOOL SELECTED","Pick a machine from the build bar first.","info",1800),!1;this.inspected&&this.closeInspector(),this.updateGhost();const i=this.ghostPlan;if(!i)return!1;if(!i.valid)return this.audio?.play("error"),this.ui?.toast("CANNOT PLACE",i.reason||"Invalid position","warn",1800),this.ui?.shakePlaceButton?.(),!1;const t=qt[i.type],e=t.cost;this.pay(e);const n=this.spawnBuilding({type:i.type,x:i.x,z:i.z,rot:i.rot,nodeId:i.node?.id||null,recipeId:i.type==="constructor"?this.state.recipeSel.constructor:i.type==="assembler"?this.state.recipeSel.assembler:null});return n.y=i.y,n.group.position.y=i.y,this.state.stats.placed++,this.recomputePower(),this.padPulse=1,this.audio?.play("place"),this.ui?.pulseBuild?.(),this.ui?.toast(`${t.name} ONLINE`,`−${this.costText(e)}`,"success",1900),i.type!=="storage"&&!n.powered&&window.setTimeout(()=>{this.state.buildings.includes(n)&&!n.powered&&!this.power.overloaded&&this.ui?.toast("NO POWER","Place a POWER POLE within 13 m to connect this machine.","warn",3400)},900),i.type!=="miner"&&(this.state.ghostRot=this.ghostRot),this.updateGhost(),this.checkObjectives(),this.refreshUi(),this.markDirty(),!0},pickAt(i,t){const e=this.domElement.getBoundingClientRect();if(!e.width||!e.height)return{};const n=new gt((i-e.left)/e.width*2-1,-((t-e.top)/e.height)*2+1);this.raycaster.setFromCamera(n,this.camera);const s=[this.hub.group,...this.state.buildings.map(a=>a.group),...this.state.belts.map(a=>a.group)],r=this.raycaster.intersectObjects(s,!0);for(const a of r){if(!a.object.visible)continue;let c=a.object;for(;c;){if(c.userData.owner)return{device:c.userData.owner,point:a.point};if(c.userData.beltId!=null){const l=this.state.belts.find(u=>u.id===c.userData.beltId);if(l)return{belt:l,point:a.point}}c=c.parent}}const o=this.raycaster.intersectObject(this.world.terrain,!1)[0];return o?{terrain:!0,point:o.point}:{}},handleTap(i,t){if(!this.started)return;const e=this.pickAt(i,t);if(this.mode!=="build"){e.device&&this.openInspector(e.device);return}if(this.state.tool==="demolish"){e.device?e.device.id==="hub"?this.ui?.toast("HUB LOCKED","Orbital infrastructure cannot be demolished.","warn",1800):this.demolishDevice(e.device):e.belt&&(this.removeBelt(e.belt,!0),this.ui?.toast("CONVEYOR RECYCLED","+2 Iron Plates refunded","info",1600),this.refreshUi());return}if(this.state.tool==="conveyor"){e.device?this.handleLinkTap(e.device):e.terrain&&this.linkSource&&(this.linkSource=null,this.audio?.play("close"),this.ui?.toast("LINK CANCELLED","Tap a source machine to start a new conveyor.","info",1500),this.refreshUi());return}if(e.device){this.openInspector(e.device);return}if(e.terrain){this.cursor.x=e.point.x,this.cursor.z=e.point.z;const n=this.cursor.x-this.player.x,s=this.cursor.z-this.player.z,r=Math.hypot(n,s);r>yi-.2&&(this.cursor.x=this.player.x+n/r*(yi-.2),this.cursor.z=this.player.z+s/r*(yi-.2)),this.updateGhost()}},openInspector(i){i&&(this.inspected=i,this.ui?.openInspector?.(i),this.audio?.play("click"),this.mode==="build"&&this.updateGhost())},closeInspector(){this.inspected&&(this.inspected=null,this.ui?.closeInspector?.(),this.mode==="build"&&this.ghost&&this.updateGhost())},beginLinkFrom(i){if(!i||!qt[i.type]?.output){this.ui?.toast("NO OUTPUT PORT","This structure cannot start a conveyor.","warn",2e3);return}this.mode!=="build"?this.enterBuild("conveyor"):this.selectTool("conveyor"),this.linkSource=i,this.closeInspector();const t=this.outputTypesFor(i).slice(0,3).map(e=>oe[e]?.name||e).join(" / ");this.ui?.toast("SELECT DESTINATION",`Tap a machine that accepts ${t}.`,"info",2600),this.refreshUi()},linkMachines(i,t){if(!i||!t)return{ok:!1,msg:"Pick two machines"};if(i===t)return{ok:!1,msg:"Pick a different destination"};const e=qt[i.type],n=qt[t.type];if(!e?.output)return{ok:!1,msg:`${e?.short||"Source"} has no output port`};if(!n?.inputs?.length)return{ok:!1,msg:`${n?.short||"Target"} has no input port`};if(this.state.belts.some(a=>a.sourceId===i.id&&a.targetId===t.id))return{ok:!1,msg:"These machines are already linked"};const s=this.outputTypesFor(i);if(!s.filter(a=>this.recipeAccepts(t,a)).length)return{ok:!1,msg:`${n.short} does not accept ${oe[s[0]]?.name||"that item"}`};if(!this.canAfford(qt.conveyor.cost))return{ok:!1,msg:"Need 2 Iron Plates to build a conveyor"};this.pay(qt.conveyor.cost),this.state.stats.links++;const o=this.createBelt(i,t);return this.audio?.play("belt"),this.markDirty(),this.refreshUi(),{ok:!0,belt:o}},handleLinkTap(i){if(!i)return;if(!this.linkSource){if(i.type==="pole"){this.ui?.toast("NO ITEM PORTS","Power poles only carry electricity.","warn",1800);return}if(!qt[i.type]?.output){this.ui?.toast("NO OUTPUT PORT",`${qt[i.type]?.short||"This structure"} has no output.`,"warn",1800);return}this.linkSource=i,this.audio?.play("select");const n=this.outputTypesFor(i).slice(0,3).map(s=>oe[s]?.name||s).join(" / ");this.ui?.toast("SOURCE SELECTED",`Now tap a destination for ${n} — or the HUB to ship.`,"info",2400),this.refreshUi();return}if(this.linkSource===i){this.linkSource=null,this.audio?.play("close"),this.ui?.toast("LINK CANCELLED","Tap a source machine to start again.","info",1400),this.refreshUi();return}const t=this.linkSource,e=this.linkMachines(t,i);if(!e.ok){this.audio?.play("error"),this.ui?.toast("LINK FAILED",e.msg,"warn",2200),qt[i.type]?.output&&!this.state.belts.some(n=>n.sourceId===t.id&&n.targetId===i.id)&&(!qt[i.type]?.inputs?.length||i.type==="pole")&&(this.linkSource=null),this.refreshUi();return}this.audio?.play("link"),this.ui?.toast("CONVEYOR LINKED",`${qt[t.type].short} → ${qt[i.type].short} · −2 Iron Plates`,"success",2e3),this.linkSource=qt[i.type]?.output?i:null,this.checkObjectives(),this.refreshUi(),this.markDirty()},setRecipe(i,t){if(!i||i.type!=="constructor"&&i.type!=="assembler")return!1;const e=Qe(i.type,t);if(!e)return!1;if(i.recipeId===t)return!0;if(i.crafting){const s=Qe(i.type,i.recipeId);if(s)for(const[r,o]of Object.entries(s.in))i.inputs[r]=(i.inputs[r]||0)+o;i.crafting=!1,i.progress=0}let n=0;for(const[s,r]of Object.entries(i.inputs))r>0&&(this.state.inventory[s]=this.count(s)+r,n+=r);return i.inputs={},i.inputsTotal=0,i.recipeId=t,i.status="no_input",this.audio?.play("recipe"),this.ui?.toast(`${qt[i.type].short} RECIPE SET`,`${e.name} — ${e.blurb}${n?" · inputs returned":""}`,"info",2400),this.refreshUi(),this.markDirty(),!0},feedMachine(i,t,e=1){if(!i||!this.allowFeedTypes(i).includes(t))return 0;let n=0;for(let s=0;s<e&&!(this.count(t)<=0||(i.inputs[t]||0)>=wl||We(i.inputs)>=to);s++)this.state.inventory[t]--,i.inputs[t]=(i.inputs[t]||0)+1,n++;return n>0?(i.inputsTotal=We(i.inputs),this.audio?.play("feed"),this.markDirty(),this.refreshUi()):this.audio?.play("error"),n},demolishDevice(i){if(!i||i.id==="hub")return;const t=qt[i.type],e=t.name,n=this.costText(t.cost);this.removeBuilding(i),this.audio?.play("demolish"),this.ui?.toast(`${e} RECYCLED`,`Refunded ${n}`,"info",2e3),this.refreshUi()},onProduced(i,t,e){this.ui?.pulseResource?.(t)},onHubDelivery(i){if(this.hub.group.userData.pulse?.(),this.audio?.play("delivery"),i==="smart_plating"&&!this.state.freeplay){const t=this.state.hubDelivered.smart_plating||0,e=Ze[Ze.length-1].target;this.ui?.toast("HUB RECEIVED SMART PLATING",`${Math.min(t,e)} / ${e} delivered to orbit`,"hub",2600)}else this.simTime-this.lastHubToast>1.5&&(this.lastHubToast=this.simTime,this.ui?.toast("HUB RECEIVED",`+1 ${oe[i]?.name||i} shipped`,"info",1400));this.checkObjectives()},checkObjectives(i=!1){if(!this.started)return!1;let t=!1,e=0;for(;!this.state.freeplay&&this.state.stage<Ze.length&&e++<4;){const n=Ze[this.state.stage];if(n.progress(this.state)<n.target)break;const s=Object.entries(n.reward||{}).map(([r,o])=>`+${o} ${oe[r]?.name||r}`).join(", ");this.addItems(n.reward||{}),this.state.stage++,t=!0,this.ui?.flashObjective?.(),this.audio?.play("objective"),this.state.stage>=Ze.length?this.completePhase():this.ui?.toast("OBJECTIVE COMPLETE",`${n.tag} ✓${s?`  Reward: ${s}`:""}`,"success",4200)}return t&&(this.refreshUi(),this.markDirty()),t},completePhase(){this.state.freeplay=!0,this.padPulse=1,this.victoryTimer=2.7,this.victoryShown=!1,this.hub.group.userData.launch?.(),this.audio?.play("victory"),this.ui?.celebrate?.(),this.ui?.toast("ORBITAL SHIPMENT AWAY","Phase I complete. Smart Plating is climbing the elevator beam!","success",5200),this.save()},refreshUi(){this.ui?.refreshHud?.(),this.ui?.refreshInspector?.(),this.ui?.syncBuildUi?.()},jumpPlayer(){!this.started||this.mode!=="explore"||this.player.grounded&&(this.player.vy=6.4,this.player.grounded=!1,this.audio?.play("jump"))},updatePlayer(i,t,e,n,s){const r=this.player;if(this.mode!=="explore"){r.vx+=(0-r.vx)*Math.min(1,i*12),r.vz+=(0-r.vz)*Math.min(1,i*12),r.speed=Math.hypot(r.vx,r.vz),r.moving=r.speed>.4,this.playerModel.position.set(r.x,r.y,r.z),this.playerModel.userData.update(i,{moving:r.moving,speedNorm:r.speed/5.4,grounded:r.grounded,verticalVel:r.vy,time:s});return}let o=Math.hypot(t,e);o>1&&(t/=o,e/=o,o=1);const a=Math.sin(n),c=-Math.cos(n),l=Math.cos(n),u=Math.sin(n),h=l*t+a*e,d=u*t+c*e,f=5.5,g=1-Math.exp(-i*(o>.05?13:16));r.vx+=(h*f-r.vx)*g,r.vz+=(d*f-r.vz)*g;let _=r.x+r.vx*i,m=r.z+r.vz*i;const p=Math.hypot(_,m);p>72&&(_=_/p*72,m=m/p*72);const v=this.resolveCollisions(_,m);r.x=v.x,r.z=v.z;const y=this.heightAt(r.x,r.z);if(r.grounded?(r.y+=(y-r.y)*Math.min(1,i*16),Math.abs(y-r.y)>1.2&&(r.y=y)):(r.vy-=19*i,r.y+=r.vy*i,r.y<=y&&(r.y=y,r.vy=0,r.grounded=!0,this.audio?.play("land"))),r.speed=Math.hypot(r.vx,r.vz),r.moving=r.speed>.45,r.moving){const x=Math.atan2(r.vx,r.vz);r.facing=u_(r.facing,x,1-Math.exp(-i*12))}this.playerModel.position.set(r.x,r.y,r.z),this.playerModel.rotation.y=r.facing,this.playerModel.userData.update(i,{moving:r.moving,speedNorm:Math.min(1,r.speed/f),grounded:r.grounded,verticalVel:r.vy,time:s})},resolveCollisions(i,t){const e=[{x:this.hub.x,z:this.hub.z,r:5.15}];for(const r of this.world.nodes)e.push({x:r.x,z:r.z,r:2.05});for(const r of this.state.buildings){let a=qt[r.type].radius*.82;if(r.type==="pole"&&(a=.3),r.type==="miner"&&r.nodeId){const c=this.nodeById(r.nodeId);if(c){e.push({x:c.x,z:c.z,r:2.05});continue}}e.push({x:r.x,z:r.z,r:a+.35})}let n=i,s=t;for(let r=0;r<3;r++)for(const o of e){const a=n-o.x,c=s-o.z,l=Math.hypot(a,c);if(l<o.r){const u=o.r-l;l>1e-4?(n+=a/l*u,s+=c/l*u):n+=o.r}}return{x:n,z:s}},updateSelectionRing(i){let t=null,e=1.8;this.mode==="build"&&this.linkSource?(t=this.linkSource,e=t.id==="hub"?5.2:qt[t.type].radius):this.inspected&&(t=this.inspected,e=t.id==="hub"?5.3:qt[t.type].radius+.25),t?(this.selectRing.visible=!0,this.selectRing.position.set(t.x,this.heightAt(t.x,t.z)+.1,t.z),this.selectRing.scale.setScalar(e*1.2),this.selectRing.material.opacity=.6+.25*Math.sin(i*5),this.selectRing.rotation.z=i*.25):this.selectRing.visible=!1},updateAmbient(i,t){this.hub.group.userData.anim?.(i,!0,t);for(const e of this.state.buildings)e.group.userData.anim?.(i,!1,t);this.playerModel.userData.update(i,{moving:!1,speedNorm:0,grounded:!0,verticalVel:0,time:t}),this.updateSelectionRing(t)},update(i){this.simTime+=i,this.victoryTimer>0&&(this.victoryTimer-=i,this.victoryTimer<=0&&!this.victoryShown&&(this.victoryShown=!0,this.ui?.showVictory?.(this.victoryStats()))),this.padPulse>0&&(this.padPulse=Math.max(0,this.padPulse-i*2.6)),this.hub.group.userData.anim?.(i,!0,this.simTime);for(const t of this.state.buildings)this.updateMachine(t,i,this.simTime),t.group.userData.anim?.(i,t.working,this.simTime);this.pushOutputs(),this.updateBelts(i),this.updateSelectionRing(this.simTime),this.mode==="build"&&this.ghost&&this.updateGhost(),this.objTimer-=i,this.objTimer<=0&&(this.objTimer=.25,this.checkObjectives()),this.hudTimer-=i,this.hudTimer<=0&&(this.hudTimer=.2,this.ui?.refreshHud?.(),this.inspected&&this.ui?.refreshInspector?.(),this.mode==="build"&&this.ui?.syncBuildUi?.()),this.dirty&&(this.saveTimer-=i,this.saveTimer<=0&&this.save()),this.ui?.updateWorldLabels&&this.ui.updateWorldLabels()},victoryStats(){const i=this.state,t=i.stats.produced;return{placed:i.buildings.length,links:i.belts.length,produced:Object.values(t).reduce((e,n)=>e+n,0),delivered:Object.values(i.hubDelivered).reduce((e,n)=>e+n,0),smart:i.hubDelivered.smart_plating||0}}});const at=(i,t=document)=>t.querySelector(i),jc=["iron_ingot","iron_plate","concrete","iron_rod","reinforced_plate","smart_plating"],g_={miner:'<path d="M4 21h16M7 21V9l5-4 5 4v12"/><path d="M9 9h6M12 5v6"/><path d="m12 11-2.2 2.2L12 17l2.2-3.8L12 11Z"/><path d="M5.5 13h1.2M17.3 13h1.2"/>',smelter:'<path d="M5 21V8l4-3h6l4 3v13"/><path d="M5 21h14M8 11h8v6H8z"/><path d="M12 16.8c-1.5-1.1-1.5-2.7 0-4 1.5 1.3 1.5 2.9 0 4Z"/><path d="M15.5 5V2.8M18 5.6V3.5"/>',constructor:'<path d="M4 21h16M5 4h14v3.5H5zM7.5 7.5v4M16.5 7.5v4M9.5 8.5v3.5h5V8.5"/><path d="M8 14h8l1.4 4.5H6.6L8 14Z"/><path d="M12 14v4.5"/>',assembler:'<circle cx="12" cy="4.6" r="2.1"/><path d="M12 6.8v6.2M12 13 7 16M12 13l5 3"/><circle cx="6.4" cy="17.2" r="1.7"/><circle cx="17.6" cy="17.2" r="1.7"/><path d="M3 21h18M8 21v-2.2M16 21v-2.2"/>',storage:'<path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5v-9Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9M8 5.2l8 4.6M16 5.2 8 9.8"/>',pole:'<path d="M12 21V7M6 9.5h12M8 13h8M4 21h16"/><path d="M6 9.5V6M12 9.5V4.5M18 9.5V6"/><circle cx="6" cy="5" r="1"/><circle cx="12" cy="3.6" r="1"/><circle cx="18" cy="5" r="1"/>',conveyor:'<rect x="2.5" y="9.5" width="19" height="7" rx="3.5"/><circle cx="6.5" cy="13" r="1.5"/><circle cx="17.5" cy="13" r="1.5"/><path d="M9 6.5h6M12 3.5v3M9.5 13h5M12.5 11l2 2-2 2"/>',demolish:'<path d="M4 7h16M9.5 7V4h5v3M6 7l1 13h10l1-13M10 11v5.5M14 11v5.5"/><path d="m17 3 3 3M20 3l-3 3"/>'},__={ore:'<path d="M12 3 20 8l-2 9-9 2-5-7 3-6 5-3Z" fill="var(--c)" stroke="rgba(255,255,255,.32)" stroke-width="1.2" stroke-linejoin="round"/><path d="m7 6 5 4 6-2M12 10l1 8" stroke="rgba(0,0,0,.3)" stroke-width="1.2" fill="none"/><path d="m10.5 5.5-1.8 4.3" stroke="rgba(255,255,255,.35)" stroke-width="1"/>',limestone:'<path d="M4 10 10 5l8 2 2 8-7 5-7-3-2-7Z" fill="var(--c)" stroke="rgba(255,255,255,.4)" stroke-width="1.2" stroke-linejoin="round"/><path d="m4 10 7 3 9-6M11 13l2 7M11 13l4-4" stroke="rgba(0,0,0,.24)" stroke-width="1.2" fill="none"/>',coal:'<path d="m5 16 1-7 5-4 6 2 3 7-4 6-7-1-4-3Z" fill="var(--c)" stroke="rgba(255,255,255,.32)" stroke-width="1.2" stroke-linejoin="round"/><path d="m7 11 4 3 6-2M11 14l1 5" stroke="rgba(255,255,255,.22)" stroke-width="1.2" fill="none"/>',ingot:'<path d="M5 14.5h13l2-5.5H7l-2 5.5Z" fill="var(--c)" stroke="rgba(255,255,255,.45)" stroke-width="1.2"/><path d="M5 14.5V18h13l2-3.5H5Z" fill="rgba(0,0,0,.28)"/><path d="M8 11.8h7" stroke="rgba(255,255,255,.45)" stroke-width="1.1"/>',plate:'<path d="m4 8.5 12-4.5 4 3L8 11.5l-4-3Z" fill="var(--c)" stroke="rgba(255,255,255,.4)" stroke-width="1.2"/><path d="m4 11.5 12-4.5 4 3-12 4.5-4-3Z" fill="rgba(0,0,0,.32)"/><path d="m4 14.5 12-4.5 4 3-12 4.5-4-3Z" fill="var(--c)" stroke="rgba(255,255,255,.34)" stroke-width="1.2"/>',rod:'<path d="M6.5 19 18 6.5" stroke="rgba(0,0,0,.4)" stroke-width="5.5" stroke-linecap="round"/><path d="M6 18.5 17.5 6" stroke="var(--c)" stroke-width="4.6" stroke-linecap="round"/><path d="M7 17.5 17.5 6.5" stroke="rgba(255,255,255,.45)" stroke-width="1.3" stroke-linecap="round"/><circle cx="18" cy="5.5" r="2.4" fill="var(--c)" stroke="rgba(255,255,255,.4)" stroke-width="1"/>',screw:'<circle cx="12" cy="12" r="8" fill="var(--c)" stroke="rgba(255,255,255,.4)" stroke-width="1.2"/><path d="M8 12a4 4 0 1 1 4 4M7.5 9.7h9M7.5 12h9M8.5 14.3h7" stroke="rgba(0,0,0,.45)" stroke-width="1.3" fill="none"/><circle cx="12" cy="12" r="1.2" fill="rgba(0,0,0,.45)"/>',wire:'<circle cx="8.5" cy="12" r="5" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="3.2"/><circle cx="8.2" cy="12" r="5" fill="none" stroke="var(--c)" stroke-width="2.7"/><circle cx="14" cy="12" r="5" fill="none" stroke="var(--c)" stroke-width="2.4"/><circle cx="14" cy="12" r="5" fill="none" stroke="rgba(255,255,255,.38)" stroke-width="1.1"/><path d="m18 8.2 3-2.2M18 15.8l3 2.2" stroke="var(--c)" stroke-width="2.2" stroke-linecap="round"/>',block:'<path d="M4 8 12 4l8 4v8l-8 4-8-4V8Z" fill="var(--c)" stroke="rgba(255,255,255,.35)" stroke-width="1.2" stroke-linejoin="round"/><path d="m4 8 8 4 8-4M12 12v8" stroke="rgba(0,0,0,.3)" stroke-width="1.2" fill="none"/><path d="M8 6v4M16 6v4" stroke="rgba(255,255,255,.34)" stroke-width="1.2"/><circle cx="8" cy="8" r=".7" fill="rgba(0,0,0,.3)"/>',reinforced:'<path d="m3 8 11-4 7 4v7l-11 5-7-5V8Z" fill="var(--c)" stroke="rgba(255,255,255,.4)" stroke-width="1.2" stroke-linejoin="round"/><path d="m6 9 8-3 4 3v5l-8 3-4-3V9Z" fill="rgba(0,0,0,.16)" stroke="rgba(0,0,0,.4)" stroke-width="1.3"/><circle cx="8.2" cy="10" r="1" fill="#fff" opacity=".9"/><circle cx="14.8" cy="8.6" r="1" fill="#fff" opacity=".9"/><circle cx="14.8" cy="13.4" r="1" fill="#fff" opacity=".9"/><circle cx="8.2" cy="14" r="1" fill="#fff" opacity=".9"/>',rotor:'<path d="M12 2.5v4.5M12 17v4.5M2.5 12H7M17 12h4.5M5.2 5.2l3.2 3.2M15.6 15.6l3.2 3.2M18.8 5.2l-3.2 3.2M8.4 15.6l-3.2 3.2" stroke="var(--c)" stroke-width="3.2" stroke-linecap="round"/><circle cx="12" cy="12" r="4.4" fill="var(--c)" stroke="rgba(0,0,0,.4)" stroke-width="1.3"/><circle cx="12" cy="12" r="1.8" fill="rgba(0,0,0,.4)"/>',smart:'<path d="M12 2 21 7v10l-9 5-9-5V7l9-5Z" fill="var(--c)" stroke="rgba(255,255,255,.55)" stroke-width="1.3"/><path d="M12 6 17 9v6l-5 3-5-3V9l5-3Z" fill="rgba(255,255,255,.2)" stroke="#b9e0ff" stroke-width="1.1"/><circle cx="12" cy="12" r="1.8" fill="#e5f5ff"/>',frame:'<rect x="4" y="4" width="16" height="16" rx="1.5" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="4"/><rect x="4" y="4" width="16" height="16" rx="1.5" fill="none" stroke="var(--c)" stroke-width="3"/><path d="M4 9h16M4 15h16M9 4v16M15 4v16" stroke="var(--c)" stroke-width="1.2" opacity=".6"/><rect x="8.5" y="8.5" width="7" height="7" fill="rgba(0,0,0,.3)"/>'},v_={iron_ore:"ore",copper_ore:"ore",limestone:"limestone",coal:"coal",iron_ingot:"ingot",copper_ingot:"ingot",concrete:"block",iron_plate:"plate",iron_rod:"rod",screw:"screw",wire:"wire",reinforced_plate:"reinforced",rotor:"rotor",smart_plating:"smart",modular_frame:"frame"};function Nr(i){return`<svg viewBox="0 0 24 24" aria-hidden="true" style="--c:${oe[i]?.color||"#aaa"}">${__[v_[i]||"ore"]}</svg>`}function x_(i){return Object.entries(i).map(([t,e])=>`<span class="cost-chip" title="${e} ${oe[t].name}"><i class="cost-dot" style="--c:${oe[t].color}"></i>${e}</span>`).join("")}const y_={working:["PROCESSING","working"],no_power:["NO POWER","warn"],low_power:["GRID OVERLOAD","warn"],no_input:["WAITING FOR INPUT",""],wrong_input:["WRONG INGREDIENT","warn"],output_full:["OUTPUT FULL","warn"],blocked:["STALLED","warn"],idle:["IDLE",""],storage:["BUFFERING","powered"],online:["GRID ONLINE","powered"],hub:["ORBITAL LINK ONLINE","powered"],no_recipe:["NO RECIPE","warn"]},M_={no_power:"NO POWER",low_power:"OVERLOAD",no_input:"NO INPUT",wrong_input:"WRONG ITEM",output_full:"OUTPUT FULL",blocked:"STALLED",working:"",idle:"",storage:"",online:""},S_={miner:3.5,smelter:4.95,constructor:3.7,assembler:4.2,storage:3.35,pole:6.45};function ea(i,t,e){return Math.max(t,Math.min(e,i))}function b_(i){let t=0;for(const e in i)t+=i[e]||0;return t}const Kc={iron_ore:"#7fdcff",copper_ore:"#ffa24d",limestone:"#ffe6a6",coal:"#ff8a3a"},E_=new Set(["no_power","low_power","wrong_input","output_full","blocked"]);class T_{constructor({game:t,audio:e}){this.game=t,this.audio=e,this.started=!1,this.joy={x:0,y:0,active:!1,pointerId:null,cx:0,cy:0,r:40},this.sheet=null,this.victoryOpen=!1,this.resetArmed=!1,this.resetTimer=null,this.buildUi=at("#build-ui"),this.toolDock=at("#tool-dock"),this.recipeRow=at("#recipe-row"),this.inspector=at("#inspector"),this.inspBody=at("#insp-body"),this.inspActions=at("#insp-actions"),this.strip=at("#resource-strip"),this.toasts=at("#toasts"),this.labelLayer=at("#world-labels"),this.selectedDevice=null,this.labelEls=new Map,this._ghostSig="",this._recipeKey="",this._bannerKey="",this._inspSig="",this._objKey="",this._powerKey="",this._worldText=new Map,this._stripPrev={},this._bumpTimers=new Map,this._v=new I,this._inspSig="",this._inspFlows=null}init(){this.game.ui=this,this.buildStrip(),this.buildToolDock(),this.bind(),this.refreshHud(!0),this.syncBuildUi(),this.updateWorldLabels();try{if(this.game.hasSave()){const t=at("#start-foot");t.textContent="SAVE DETECTED · CONTINUING YOUR FACTORY",t.classList.add("saved")}}catch{}window.addEventListener("resize",()=>this.onResize()),this.onResize()}onResize(){const t=at("#joystick");this.joy.r=Math.max(32,(t?.clientWidth||112)*.35)}bind(){at("#start-btn").addEventListener("click",()=>this.startGame()),at("#build-btn").addEventListener("click",()=>{this.audio.unlock(),this.audio.play("open"),this.game.enterBuild()}),at("#jump-btn").addEventListener("click",()=>{this.audio.unlock(),this.game.jumpPlayer()}),at("#place-btn").addEventListener("click",()=>{this.audio.unlock(),this.game.placeGhost()}),at("#rotate-btn").addEventListener("click",()=>{this.audio.unlock(),this.game.rotateGhost()}),at("#build-exit-btn").addEventListener("click",()=>{this.audio.unlock(),this.game.enterExplore()}),at("#inventory-btn").addEventListener("click",()=>{this.audio.unlock(),this.audio.play("click"),this.openSheet("inventory")}),at("#menu-btn").addEventListener("click",()=>{this.audio.unlock(),this.audio.play("click"),this.openSheet("menu")});const t=at("#joystick"),e=at("#joy-knob"),n=r=>{if(r.pointerId!==this.joy.pointerId)return;let o=r.clientX-this.joy.cx,a=r.clientY-this.joy.cy;const c=Math.hypot(o,a);c>this.joy.r&&(o=o/c*this.joy.r,a=a/c*this.joy.r),e.style.transition="none",e.style.transform=`translate(${o}px, ${a}px)`,this.joy.x=o/this.joy.r,this.joy.y=-a/this.joy.r,r.preventDefault()},s=r=>{r.pointerId===this.joy.pointerId&&(this.joy.pointerId=null,this.joy.x=0,this.joy.y=0,this.joy.active=!1,t.classList.remove("active"),e.style.transition="transform .14s cubic-bezier(.2,.8,.2,1)",e.style.transform="translate(0px, 0px)")};t.addEventListener("pointerdown",r=>{if(!this.started||this.isBlocked()||this.joy.pointerId!==null)return;const o=t.getBoundingClientRect();this.joy.pointerId=r.pointerId,this.joy.cx=o.left+o.width/2,this.joy.cy=o.top+o.height/2,this.joy.r=Math.max(30,o.width*.35),this.joy.active=!0,t.classList.add("active");try{t.setPointerCapture(r.pointerId)}catch{}this.audio.unlock(),n(r),r.preventDefault()}),t.addEventListener("pointermove",n),t.addEventListener("pointerup",s),t.addEventListener("pointercancel",s),t.addEventListener("lostpointercapture",r=>{r.pointerId===this.joy.pointerId&&s(r)}),this.toolDock.addEventListener("click",r=>{const o=r.target.closest(".tool-card");o&&(this.audio.unlock(),this.audio.play("click"),this.game.selectTool(o.dataset.tool))}),this.recipeRow.addEventListener("click",r=>{const o=r.target.closest("[data-build-recipe]");o&&(this.audio.unlock(),this.game.setBuildRecipe(o.dataset.type,o.dataset.buildRecipe))}),this.inspector.addEventListener("click",r=>{const o=r.target.closest("[data-action]");if(!o)return;const a=this.selectedDevice,c=o.dataset.action;if(this.audio.unlock(),c==="close"){this.game.closeInspector();return}if(a){if(c==="link")this.audio.play("click"),this.game.beginLinkFrom(a);else if(c==="demolish")this.game.demolishDevice(a);else if(c==="recipe")this.game.setRecipe(a,o.dataset.recipe),this.refreshInspector(!0);else if(c==="feed"){const l=Number(o.dataset.amount)||1;this.game.feedMachine(a,o.dataset.item,l),this.refreshInspector(!0)}}}),document.querySelectorAll(".sheet-close").forEach(r=>r.addEventListener("click",()=>{this.audio.play("click"),this.closeSheet()}));for(const r of["inventory-modal","menu-modal"]){const o=at("#"+r);o.addEventListener("pointerdown",a=>{a.target===o&&this.closeSheet()})}at("#menu-resume").addEventListener("click",()=>{this.audio.play("click"),this.closeSheet()}),at("#menu-save").addEventListener("click",()=>{this.game.save(),this.audio.play("objective");const r=at("#menu-save-note");r.textContent="SAVED ✓",window.setTimeout(()=>{r.textContent="AUTOSAVE ON"},1500)}),at("#menu-sound").addEventListener("click",()=>{this.audio.unlock();const r=this.audio.toggleMute();at("#menu-sound-state").textContent=r?"OFF":"ON",r||this.audio.play("click")}),at("#menu-reset").addEventListener("click",()=>{if(!this.resetArmed){this.resetArmed=!0,at("#menu-reset").classList.add("armed"),at("#menu-reset-note").textContent="TAP AGAIN TO WIPE",this.audio.play("warn")||this.audio.play("error"),clearTimeout(this.resetTimer),this.resetTimer=window.setTimeout(()=>{this.resetArmed=!1,at("#menu-reset").classList.remove("armed"),at("#menu-reset-note").textContent="TAP TWICE"},4e3);return}clearTimeout(this.resetTimer),this.game.resetGame()}),at("#victory-continue").addEventListener("click",()=>{this.audio.play("click"),this.closeVictory()})}startGame(){if(this.started)return;this.audio.unlock(),this.audio.play("open"),this.started=!0,at("#app").classList.add("started");const e=at("#start-screen");e.classList.add("leaving"),window.setTimeout(()=>{e.style.display="none"},560),this.game.start(),this.audio.startAmbient?.(),this.onModeChange("explore"),this.refreshHud(!0),this.syncBuildUi(),this.updateWorldLabels();try{document.activeElement?.blur?.()}catch{}window.setTimeout(()=>{this.game.started&&(this.game.state.buildings.length===0?this.toast("WELCOME, PIONEER","Tap BUILD to place your first Miner on a glowing resource node.","info",4600):this.toast("WELCOME BACK, PIONEER","Your factory is running. Tap BUILD to expand it.","info",3600))},700)}onModeChange(t){const e=at("#app");e.classList.toggle("build-mode",t==="build"),e.classList.toggle("explore-mode",t!=="build"),at("#joy-label").textContent=t==="build"?"PAN":"MOVE",at("#hint-bar").textContent=t==="build"?"STICK PAN · DRAG ORBIT · R ROTATE · F PLACE · ESC EXIT":"WASD MOVE · DRAG LOOK · SPACE JUMP · B BUILD",this.joy.active&&(this.joy.x=0,this.joy.y=0,this.joy.active=!1,this.joy.pointerId=null,at("#joystick").classList.remove("active"),at("#joy-knob").style.transform="translate(0px,0px)"),this._ghostSig="",this._bannerKey="",this.syncBuildUi()}isBlocked(){return this.sheet!==null||this.victoryOpen}openSheet(t){this.closeVictory(!0),this.sheet=t;const e=at("#"+t+"-modal");e&&(at("#app").classList.add("sheet-open"),e.classList.add("open"),e.setAttribute("aria-hidden","false"),t==="inventory"&&this.renderInventory(),t==="menu"&&(at("#menu-sound-state").textContent=this.audio.muted?"OFF":"ON",this.resetArmed=!1,at("#menu-reset").classList.remove("armed"),at("#menu-reset-note").textContent="TAP TWICE",at("#menu-save-note").textContent="AUTOSAVE ON"),document.exitPointerLock?.())}closeSheet(){if(!this.sheet)return;const t=at("#"+this.sheet+"-modal");t&&(t.classList.remove("open"),t.setAttribute("aria-hidden","true")),this.sheet=null,at("#app").classList.remove("sheet-open"),clearTimeout(this.resetTimer),this.resetArmed=!1}handleEscape(){return this.victoryOpen?(this.closeVictory(),!0):this.sheet?(this.closeSheet(),!0):this.game.inspected?(this.game.closeInspector(),!0):!1}showVictory(t){this.closeSheet(),this.victoryOpen=!0,at("#victory-stats").innerHTML=`
      <div class="victory-stat"><b>${t.placed}</b><span>Machines</span></div>
      <div class="victory-stat"><b>${t.links}</b><span>Conveyors</span></div>
      <div class="victory-stat"><b>${t.produced}</b><span>Parts made</span></div>
      <div class="victory-stat"><b>${t.smart}</b><span>Smart Plating</span></div>`;const e=at("#victory-modal");e.classList.add("open"),e.setAttribute("aria-hidden","false"),at("#app").classList.add("modal-open"),this.audio.play("delivery"),window.setTimeout(()=>{try{at("#victory-continue").focus({preventScroll:!0})}catch{}},80)}closeVictory(t=!1){if(!this.victoryOpen)return;this.victoryOpen=!1;const e=at("#victory-modal");e.classList.remove("open"),e.setAttribute("aria-hidden","true"),at("#app").classList.remove("modal-open")}celebrate(){const t=at("#app");t.classList.remove("celebrate"),t.offsetWidth,t.classList.add("celebrate"),window.setTimeout(()=>t.classList.remove("celebrate"),2400),this.spawnSparks(34)}spawnSparks(t=24){const e=["#ffb05e","#ff7a1a","#65dcff","#7bf29a","#fff2d6","#ffc857"];for(let n=0;n<t;n++){const s=document.createElement("i");s.className="fx-spark";const r=50+(Math.random()-.5)*46;s.style.setProperty("--x",`${r}vw`),s.style.setProperty("--y",`${4+Math.random()*16}vh`),s.style.setProperty("--dx",`${(Math.random()-.5)*180}px`),s.style.setProperty("--dy",`${180+Math.random()*380}px`),s.style.setProperty("--d",`${1.5+Math.random()*1.4}s`),s.style.setProperty("--c",e[n%e.length]),s.style.animationDelay=`${Math.random()*.4}s`,app.appendChild(s),window.setTimeout(()=>s.remove(),3400)}}toast(t,e="",n="info",s=2600){if(!this.toasts)return;for(;this.toasts.children.length>=4;)this.toasts.firstElementChild.remove();const r=document.createElement("div");r.className=`toast ${n}`,r.innerHTML='<span class="toast-mark"></span><div class="toast-body"><div class="toast-title"></div><div class="toast-text"></div></div>',r.querySelector(".toast-title").textContent=t;const o=r.querySelector(".toast-text");e?o.textContent=e:o.remove(),this.toasts.appendChild(r),window.setTimeout(()=>{r.classList.add("out"),window.setTimeout(()=>r.remove(),320)},s)}renderInventory(){const t=this.game,e=t.state,n=at("#inv-grid");n.innerHTML=Object.keys(oe).map(u=>{const h=t.count(u);return`<div class="inv-item ${h===0?"zero":""}" title="${oe[u].desc}">
        ${Nr(u)}
        <div><b>${oe[u].name}</b><small>${oe[u].desc}</small></div>
        <strong>${h}</strong>
      </div>`}).join("");const s=Object.values(e.stats.produced).reduce((u,h)=>u+h,0),r=Object.values(e.hubDelivered).reduce((u,h)=>u+h,0),o=t.power?.draw||0,a=t.power?.capacity||120;at("#inv-stats").innerHTML=`
      <div class="stat-box"><b>${e.buildings.length}</b><span>Machines built</span></div>
      <div class="stat-box"><b>${e.belts.length}</b><span>Conveyor links</span></div>
      <div class="stat-box"><b>${o}<small style="font-size:13px;color:var(--muted)"> / ${a} MW</small></b><span>Power grid draw</span></div>
      <div class="stat-box"><b>${s}</b><span>Parts produced</span></div>
      <div class="stat-box"><b>${r}</b><span>Items shipped to HUB</span></div>
      <div class="stat-box"><b>${e.stats.link||e.stats.links||0}</b><span>Conveyors installed</span></div>`;const c=at("#inv-hub"),l=Object.entries(e.hubDelivered).filter(([,u])=>u>0);c.innerHTML=l.length?l.map(([u,h])=>`<span class="res-chip" style="--c:${oe[u].color}">${Nr(u)}${oe[u].name} <b>×${h}</b></span>`).join(""):"<span>No shipments yet. Link a machine to the HUB input dock to ship its output into orbit.</span>"}buildStrip(){this.strip.innerHTML=jc.map(t=>`
      <div class="res-chip" data-item="${t}" title="${oe[t].name}">
        ${Nr(t)}<span class="res-name">${oe[t].name}</span><span class="res-count">0</span>
      </div>`).join("")}buildToolDock(){const t={name:"DEMOLISH",short:"DEMOLISH",desc:"Recycle a machine, belt or pole for a full material refund.",cost:{}};this.toolDock.innerHTML=kg.map(e=>{const n=qt[e]||t;let s;return e==="demolish"?s='<span class="free">REFUND</span>':s=x_(n.cost),`<button class="tool-card" type="button" data-tool="${e}" aria-label="${n.name}" title="${n.desc}">
        <svg class="tool-ico" viewBox="0 0 24 24" aria-hidden="true">${g_[e]}</svg>
        <span class="tool-name">${e==="constructor"?"CONSTR":e==="conveyor"?"BELT":e==="demolish"?"DEMOLISH":n.short}</span>
        <span class="tool-cost">${s}</span>
      </button>`}).join("")}syncRecipeRow(t){const e=this.game.state;let n=t,s="";const r=(o,a,c)=>(n+=":"+c,'<span class="recipe-label">RECIPE</span>'+a.map(l=>`<button class="recipe-pill ${l.id===c?"active":""}" type="button" data-build-recipe="${l.id}" data-type="${o}">${l.name} <small>${l.blurb}</small></button>`).join(""));if(t==="constructor"?s=r("constructor",Vr,e.recipeSel.constructor):t==="assembler"?s=r("assembler",Wr,e.recipeSel.assembler):t==="smelter"&&(s='<span class="recipe-auto"><b>AUTO RECIPE</b> Iron Ore → Iron Ingot · Copper Ore → Copper Ingot · Limestone → Concrete</span>'),n!==this._recipeKey){this._recipeKey=n,this.recipeRow.innerHTML=s;const o=this.recipeRow.scrollLeft;this.recipeRow.classList.toggle("hidden",!s);const a=this.recipeRow.querySelector(".recipe-pill.active");if(a&&this.game.mode==="build"){const c=a.getBoundingClientRect(),l=this.recipeRow.getBoundingClientRect();(c.left<l.left+8||c.right>l.right-8)&&a.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"})}this.recipeRow.scrollLeft=o}}syncBuildUi(){if(!this.game)return;const t=this.game,e=t.state,n=at("#app"),s=e.tool||"miner";n.dataset.tool=s;for(const f of this.toolDock.querySelectorAll(".tool-card")){const g=f.dataset.tool;f.classList.toggle("selected",t.mode==="build"&&g===s);const _=g==="demolish"||g==="conveyor"||t.canAfford(qt[g].cost);f.classList.toggle("unaffordable",!_)}if(t.mode==="build"){if(this._shownTool!==s){this._shownTool=s;const f=this.toolDock.querySelector(".tool-card.selected");if(f){const g=this.toolDock.getBoundingClientRect(),_=f.getBoundingClientRect();if(_.left<g.left+8||_.right>g.right-8){const m=this.toolDock.scrollLeft+(_.left-g.left)-(g.width-_.width)/2;this.toolDock.scrollTo({left:Math.max(0,m),behavior:"smooth"})}}}}else this._shownTool=null;t.mode==="build"&&this.syncRecipeRow(s);const r=s!=="conveyor"&&s!=="demolish";at("#build-actions").classList.toggle("only-exit",!r);const a=qt[s];let c="BUILD MODE",l=a?.name||"",u=a?.desc||"";if(s==="conveyor")if(c="CONVEYOR BELT · 2 IRON PLATES / LINK",t.linkSource){const f=t.linkSource;l=`LINK FROM ${qt[f.type].short}`,u=`Tap the destination for ${t.outputTypesFor(f).slice(0,3).map(g=>oe[g].name).join(" / ")} — or tap HUB to ship. Tap ${qt[f.type].short} again to cancel.`}else l="SELECT A SOURCE MACHINE",u="Tap the machine that produces the item you want to move. Then tap the destination.";else s==="demolish"&&(c="DEMOLISH TOOL",l="RECYCLE STRUCTURES",u="Tap a machine, conveyor or pole to remove it. Full material refund. The HUB is locked.");const h=`${s}|${c}|${l}|${u}`;h!==this._bannerKey&&(this._bannerKey=h,at("#build-tag").textContent=c,at("#build-title").textContent=l,at("#build-hint").textContent=u),t.mode==="build"&&r?this.syncGhostFeedback():at("#reticle-reason").classList.remove("show");const d=at("#build-btn");t.started&&d.classList.toggle("pulse",e.buildings.length===0)}syncGhostFeedback(){const e=this.game.ghostPlan,n=at("#build-reticle"),s=at("#reticle-reason"),r=at("#place-btn");if(!e){n.className="",s.classList.remove("show"),r.classList.remove("invalid");return}n.className=e.valid?"valid":"invalid",r.classList.toggle("invalid",!e.valid),!e.valid&&e.reason?(s.textContent!==e.reason&&(s.textContent=e.reason),s.classList.add("show")):s.classList.remove("show");const o=qt[e.type],a=at("#build-hint"),c=e.valid?o.desc:e.reason;a.textContent!==c&&(a.textContent=c)}onGhostUpdate(t){if(!t){this._ghostSig!==""&&(this._ghostSig="",this.syncGhostFeedback());return}const e=`${t.type}|${t.valid}|${t.reason}`;e!==this._ghostSig&&(this._ghostSig=e,this.syncGhostFeedback())}pulseGhostButton(t){const n=at(t==="rotate"?"#rotate-btn":"#place-btn");n&&(n.classList.remove("bump"),n.offsetWidth,n.classList.add("bump"))}shakePlaceButton(){const t=at("#place-btn");t&&(t.classList.remove("shake"),t.offsetWidth,t.classList.add("shake"))}pulseBuild(){const t=at("#build-btn");t&&(t.classList.remove("bump"),t.offsetWidth,t.classList.add("bump"))}refreshHud(t=!1){const e=this.game;if(!e.state)return;if(this.refreshStrip(t),this.refreshObjective(),this.refreshPower(),e.state.tool)for(const r of this.toolDock.querySelectorAll(".tool-card")){const o=r.dataset.tool,a=o==="demolish"||o==="conveyor"||e.canAfford(qt[o].cost);r.classList.toggle("unaffordable",!a),r.classList.toggle("selected",e.mode==="build"&&o===e.state.tool)}const n=at("#build-btn");n&&e.started&&n.classList.toggle("pulse",e.state.buildings.length===0);const s=at("#inventory-btn");s&&s.classList.toggle("bump",!1)}refreshStrip(t=!1){const e=this.game;for(const n of this.strip.querySelectorAll(".res-chip")){const s=n.dataset.item,r=e.count(s),o=n.querySelector(".res-count");o.textContent!==String(r)&&(o.textContent=r),n.classList.toggle("zero",r===0),!t&&this._stripPrev[s]!==void 0&&this._stripPrev[s]!==r&&this.bumpChip(s),this._stripPrev[s]=r}}bumpChip(t){const e=this.strip.querySelector(`.res-chip[data-item="${t}"]`);e&&(e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump"),clearTimeout(this._bumpTimers.get(t)),this._bumpTimers.set(t,window.setTimeout(()=>e.classList.remove("bump"),420)))}pulseResource(t){if(!jc.includes(t))return;const e=this.strip.querySelector(`.res-chip[data-item="${t}"]`);if(!e)return;const n=this.game.count(t),s=e.querySelector(".res-count");s.textContent!==String(n)&&(s.textContent=n),e.classList.toggle("zero",n===0),this._stripPrev[t]=n,this.bumpChip(t)}refreshObjective(){const t=this.game,e=t.state,n=at("#obj-step"),s=at("#obj-tag"),r=at("#obj-title"),o=at("#obj-desc"),a=at("#obj-bar-fill"),c=at("#obj-count");let l,u,h,d,f,g,_;if(e.freeplay||e.stage>=Ze.length)l="freeplay",u="FREE PLAY MODE",h="PHASE I DONE",d="FACTORY ONLINE",f="Orbital shipment launched. Keep expanding your factory — build, link and optimize at your own pace.",g="DONE",_=100;else{const m=Ze[e.stage],p=m.progress(e);l=`s${e.stage}:${Math.min(p,m.target)}:${m.target}`,u=`OBJECTIVE ${e.stage+1}/${Ze.length}`,h=e.stage===Ze.length-1?"FINAL STEP":`PHASE I · ${e.stage+1}/${Ze.length}`,d=m.title,f=m.desc,g=`${Math.min(p,m.target)} / ${m.target}`,_=Math.round(ea(p/m.target,0,1)*100)}l!==this._objKey&&(this._objKey=l,n.textContent=u,s.textContent=h,r.textContent=d,o.textContent=f,c.textContent=g,a.style.width=_+"%")}flashObjective(){const t=at("#objective-card");t&&(t.classList.remove("flash"),t.offsetWidth,t.classList.add("flash"))}refreshPower(){const t=this.game,e=t.power;if(!e)return;const n=at("#power-chip"),s=at("#power-text"),r=Math.round(e.draw),o=Math.round(e.requested||e.draw),a=e.capacity;let c=`${r}:${o}:${a}:${e.overloaded}:${e.consumers.filter(u=>!u._powerSource).length}`;if(c===this._powerKey)return;this._powerKey=c;const l=e.consumers.filter(u=>!u._powerSource).length;s.textContent=e.overloaded?`OVERLOAD ${o} / ${a} MW`:`${r} / ${a} MW`,n.classList.toggle("low",e.overloaded||o>a),n.classList.toggle("unpowered",!e.overloaded&&l>0),n.title=`Power grid: ${r} MW used of ${a} MW · ${l?l+" machine(s) out of range — place Power Poles":"All machines connected"}`}openInspector(t){t&&(this.selectedDevice=t,this._inspSig="",this._inspFlows=null,at("#app").classList.add("inspector-open"),this.refreshInspector(!0))}closeInspector(){this.selectedDevice=null,this._inspSig="",this._inspFlows=null,at("#app").classList.remove("inspector-open"),this.inspBody&&(this.inspBody.innerHTML=""),this.inspActions&&(this.inspActions.innerHTML="")}_bufferRow(t,e,n=!1){const s=this.game;let r="";if(n){const o=s.count(t)<=0?" disabled":"";r=`<button class="feed-btn" type="button" data-action="feed" data-item="${t}" data-amount="1"${o}>+1</button><button class="feed-btn more" type="button" data-action="feed" data-item="${t}" data-amount="5"${o}>+5</button>`}return`<div class="buffer-row" data-buffer-item="${t}">${Nr(t)}<span class="buffer-name">${oe[t].name}</span><span class="buffer-count">${e}</span>${r}</div>`}_inspSignature(t){const e=this.game,n=e.state;let s=`${t.id}|${t.type}`;return(t.type==="constructor"||t.type==="assembler")&&(s+=`|${t.recipeId||""}`),t.type==="storage"&&(s+=`|${Object.keys(t.output||{}).filter(r=>t.output[r]>0).sort().join(",")}`),t.type==="hub"&&(s+=`|${Object.keys(n.hubDelivered).filter(r=>n.hubDelivered[r]>0).sort().join(",")}|${n.freeplay?1:0}`),s}_buildInspectorBody(t){const e=this.game,n=e.state,s=t.type;if(s==="hub"){const c=n.hubDelivered.smart_plating||0,l=Object.entries(n.hubDelivered).filter(([,u])=>u>0).map(([u,h])=>this._bufferRow(u,h)).join("");return`
        <div class="insp-section-title">PHASE I SHIPMENT</div>
        <div class="ship-target"><span data-ship-count>${c}</span><small> Smart Plating shipped</small></div>
        <div class="insp-progress" data-ship-prog><i style="width:${Math.min(100,c/Ze[Ze.length-1].target*100)}%"></i></div>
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
        <div class="insp-note" data-pole-grid></div>`;let r="",o=null;if(s==="constructor"||s==="assembler"?(o=Qe(s,t.recipeId)||(s==="constructor"?Vr[0]:Wr[0]),r+='<div class="insp-section-title">RECIPE</div><div class="recipe-chips">'+(s==="constructor"?Vr:Wr).map(l=>`<button class="recipe-chip ${l.id===t.recipeId?"active":""}" type="button" data-action="recipe" data-recipe="${l.id}">${l.name}<small>${l.blurb||""}</small></button>`).join("")+"</div>"):s==="smelter"&&(r+=`<div class="insp-section-title">AUTO RECIPE</div>
        <div class="insp-note" style="margin-top:0">Accepts any raw ore and smelts it automatically:<br><b>Iron Ore → Iron Ingot · Copper Ore → Copper Ingot · Limestone → Concrete</b></div>`),s==="miner"){const c=e.nodeById(t.nodeId);r+=`<div class="insp-section-title">EXTRACTION</div>
        <div class="insp-note" style="margin-top:0">${c?`Mining <b>${oe[c.type].name}</b> from a <b>${c.purity}</b> node. One ore every 1.9 s at 5 MW.`:"No resource node assigned. Recycle the Miner and place it on a glowing resource node."}</div>`}let a=[];if(s==="smelter"?a=["iron_ore","copper_ore","limestone"]:o&&(a=Object.keys(o.in)),a.length&&(r+='<div class="insp-section-title">INPUT BUFFER</div><div data-buffer-group="inputs">'+a.map(c=>this._bufferRow(c,t.inputs[c]||0,!0)).join("")+`</div><div class="insp-note">Tap +1 / +5 to load from your pack. Buffer limit ${to} items.</div>`),s==="storage"){const c=Object.keys(t.output||{}).filter(l=>(t.output[l]||0)>0&&oe[l]);r+='<div class="insp-section-title">STORED ITEMS</div><div data-buffer-group="storage">'+(c.length?c.map(l=>this._bufferRow(l,t.output[l])).join(""):'<div class="buffer-empty">Empty. Link a conveyor into STORAGE to buffer items, or use it as a pass-through.</div>')+`</div><div class="insp-note">Pass-through buffer · capacity ${Ja} items. Works without power.</div>`}else{let c=[];if(s==="miner"){const l=e.nodeById(t.nodeId);c=l?[l.type]:[]}else s==="smelter"?c=Nn.map(l=>Object.keys(l.out)[0]):o&&(c=Object.keys(o.out));r+='<div class="insp-section-title">OUTPUT BUFFER</div><div data-buffer-group="outputs">'+(c.length?c.map(l=>this._bufferRow(l,t.output[l]||0)).join(""):'<div class="buffer-empty">No output item.</div>')+"</div>"}return s!=="storage"&&(r+=`<div class="insp-section-title">PRODUCTION</div>
        <div class="insp-progress" data-prog><i></i></div>
        <div class="insp-note" data-note="prog"></div>`),r+='<div class="insp-section-title">CONVEYOR FLOWS</div><div class="insp-flows" data-flows></div>',r}_buildInspectorActions(t){if(t.id==="hub")return"";const e=qt[t.type];let n="";return e?.output&&(n+='<button class="insp-btn primary" type="button" data-action="link"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 14.5 14.5 9.5"/><path d="M7.5 10.5 5 13a3.5 3.5 0 0 0 5 5l2.5-2.5"/><path d="M16.5 13.5 19 11a3.5 3.5 0 0 0-5-5l-2.5 2.5"/></svg>LINK OUTPUT</button>'),n+='<button class="insp-btn danger" type="button" data-action="demolish"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9.5 7V4h5v3M6 7l1 13h10l1-13M10 11v5.5M14 11v5.5"/></svg>RECYCLE</button>',n}refreshInspector(t=!1){const e=this.selectedDevice;if(!e)return;const n=this.game,s=n.state;if(e.id!=="hub"&&n.machineById(e.id)!==e){this.closeInspector();return}const r=this._inspSignature(e);if(t||r!==this._inspSig){this._inspSig=r;const _={hub:"ORBITAL INFRASTRUCTURE",pole:"POWER GRID",storage:"LOGISTICS"};at("#insp-kicker").textContent=_[e.type]||"PRODUCTION STRUCTURE",at("#insp-title").textContent=e.type==="hub"?"HUB ELEVATOR":qt[e.type].name;const m=t?0:this.inspBody.scrollTop;this.inspBody.innerHTML=this._buildInspectorBody(e),this.inspActions.innerHTML=this._buildInspectorActions(e),this.inspBody.scrollTop=m,this._inspFlows=null}const o=y_[e.status]||["IDLE",""],a=at("#insp-status-dot");a.className=o[1]||"";const c=at("#insp-status");c.textContent!==o[0]&&(c.textContent=o[0]);const l=n.power||{draw:0,capacity:120,consumers:[]};let u;e.type==="hub"?u=`GRID ${Math.round(l.draw)} / ${l.capacity} MW`:e.type==="storage"?u="NO POWER NEEDED":e.type==="pole"?u=e.powered?"RELAY ONLINE":"OUT OF RANGE":u=e.powered?`${e.power} MW`:`OFFLINE · ${e.power} MW`;const h=at("#insp-power");h.textContent!==u&&(h.textContent=u);const d=b_(e.inputs||{});if(this.inspBody.querySelectorAll('[data-buffer-group="inputs"] [data-buffer-item]').forEach(_=>{const m=_.dataset.bufferItem,p=e.inputs[m]||0,v=_.querySelector(".buffer-count");v.textContent!==String(p)&&(v.textContent=p);const y=p>=wl||d>=to,x=n.count(m)>0;_.querySelectorAll(".feed-btn").forEach(T=>{T.disabled=y||!x})}),this.inspBody.querySelectorAll('[data-buffer-group="outputs"] [data-buffer-item]').forEach(_=>{const m=e.output[_.dataset.bufferItem]||0,p=_.querySelector(".buffer-count");p.textContent!==String(m)&&(p.textContent=m)}),this.inspBody.querySelectorAll('[data-buffer-group="storage"] [data-buffer-item]').forEach(_=>{const m=e.output[_.dataset.bufferItem]||0,p=_.querySelector(".buffer-count");p.textContent!==String(m)&&(p.textContent=m)}),this.inspBody.querySelectorAll('[data-buffer-group="hub"] [data-buffer-item]').forEach(_=>{const m=s.hubDelivered[_.dataset.bufferItem]||0,p=_.querySelector(".buffer-count");p.textContent!==String(m)&&(p.textContent=m)}),e.type==="hub"){const _=Ze[Ze.length-1].target,m=s.hubDelivered.smart_plating||0,p=this.inspBody.querySelector("[data-ship-count]");p&&(p.textContent=m);const v=this.inspBody.querySelector("[data-ship-prog] i");v&&(v.style.width=`${Math.min(100,m/_*100)}%`);const y=this.inspBody.querySelector("[data-ship-note]");if(y){const x=Math.max(0,_-m);let T;s.freeplay?T="Phase I complete. Keep shipping parts to orbit — the elevator is running at full strength.":x>0?T=`Link an output machine to the HUB input dock on its south side. ${x} more Smart Plating needed to complete Phase I.`:T="Smart Plating received. Orbital insertion in progress…",y.textContent!==T&&(y.textContent=T)}}if(e.type==="pole"){const _=this.inspBody.querySelector("[data-pole-note]");if(_){const p=e.powered?"ONLINE — extending the HUB power grid by 13 m. Chain poles within 13 m of each other.":"OFFLINE — move within 13 m of a powered pole or 17 m of the HUB to join the grid.";_.textContent!==p&&(_.textContent=p)}const m=this.inspBody.querySelector("[data-pole-grid]");if(m){const p=l.consumers.filter(y=>y._powerSource).length,v=`${Math.round(l.draw)} / ${l.capacity} MW drawn · ${p} / ${l.consumers.length} machines connected.`;m.textContent!==v&&(m.textContent=v)}}const f=this.inspBody.querySelector("[data-prog]");if(f){const _=f.querySelector("i"),m=this.inspBody.querySelector('[data-note="prog"]');let p=0,v="";if(e.type==="miner"){const y=n.nodeById(e.nodeId);p=ea((e.progress||0)/1.9,0,1),e.status==="no_power"||e.status==="low_power"?v="No power — stay within 17 m of the HUB or place a powered Power Pole nearby.":e.status==="output_full"?v="Output buffer full — connect a conveyor to keep the Miner running.":y?v=`Mining ${oe[y.type].name} · ${y.purity} node · next ore in ${Math.max(0,1.9-(e.progress||0)).toFixed(1)} s`:v="No resource node assigned. Recycle the Miner and place it on a glowing resource node."}else{let y=null;if(e.type==="smelter"?y=e.crafting?Qe("smelter",e.recipeId):Hu(e)||Nn[0]:y=Qe(e.type,e.recipeId),y){p=e.crafting?ea((e.progress||0)/y.time,0,1):0;const x=Object.entries(y.in).map(([w,R])=>`${R} ${oe[w]?.name||w}`).join(" + "),T=Object.entries(y.out).map(([w,R])=>`${R} ${oe[w]?.name||w}`).join(" + ");e.status==="no_power"||e.status==="low_power"?v="No power — connect within 17 m of the HUB or 13 m of a powered Power Pole.":e.status==="output_full"?v="Output buffer full — link a conveyor or clear space in the output buffer.":e.crafting?v=`${y.name}: ${x} → ${T} · ${Math.round(p*100)}%`:e.status==="wrong_input"?v=e.type==="smelter"?"Holding ore that cannot be smelted right now — check the input buffer.":`${y.name} needs ${x}. Feed it by hand below or link a conveyor.`:v=e.type==="smelter"?"Auto-smelts Iron Ore, Copper Ore or Limestone. Feed the input buffer or link a conveyor.":`${y.name} needs ${x} → ${T}. Feed it by hand below or link a conveyor.`}}_&&(_.style.width=`${(p*100).toFixed(1)}%`),m&&m.textContent!==v&&(m.textContent=v)}const g=this.inspBody.querySelector("[data-flows]");if(g){const _=n.state.belts.filter(v=>v.sourceId===e.id),m=n.state.belts.filter(v=>v.targetId===e.id);let p="";for(const v of _){const y=n.machineById(v.targetId);p+=`<span><b>OUT →</b> ${y?y.id==="hub"?"HUB":qt[y.type].short:"—"}${v.items.length?` · ${v.items.length} on belt`:""}</span>`}for(const v of m){const y=n.machineById(v.sourceId);p+=`<span><b>IN ←</b> ${y?qt[y.type].short:"—"}${v.items.length?` · ${v.items.length} on belt`:""}</span>`}p||(p="<span>No conveyor links yet.</span>"),p!==this._inspFlows&&(this._inspFlows=p,g.innerHTML=p)}}_ensureLabel(t,e){let n=this.labelEls.get(t);return n||(n=document.createElement("div"),n.className=`world-label ${e}`,n.innerHTML='<span class="wl-pill"><i class="wl-dot"></i><span class="wl-name"></span><span class="wl-sub"></span><span class="wl-status"></span></span>',n.style.display="none",n._sig="",this.labelLayer.appendChild(n),this.labelEls.set(t,n)),n}_setLabelText(t,e,n,s,r){const o=`${e}|${n}|${s}|${r||""}`;if(t._sig===o)return;t._sig=o,t.querySelector(".wl-name").textContent=e;const a=t.querySelector(".wl-sub");a.textContent=n||"",a.style.display=n?"":"none";const c=t.querySelector(".wl-status");c.textContent=s||"",c.style.display=s?"":"none",r&&t.style.setProperty("--c",r)}_placeLabel(t,e,n,s,r,o){const a=this.camera;if(!a){t.style.display="none";return}const c=e-a.position.x,l=n-a.position.y,u=s-a.position.z;if(c*c+l*l+u*u>3025){t.style.display="none";return}const h=this._v;if(h.set(e,n,s),h.project(a),h.z<-1||h.z>1||h.x<-1.15||h.x>1.15||h.y<-1.15||h.y>1.15){t.style.display="none";return}const d=(h.x*.5+.5)*r,f=(-h.y*.5+.5)*o;t.style.transform=`translate3d(${d.toFixed(1)}px, ${f.toFixed(1)}px, 0) translate(-50%, -100%)`,t.style.display!=="inline-flex"&&(t.style.display="inline-flex")}updateWorldLabels(){const t=this.game;if(!this.labelLayer)return;if(!(t.started&&this.camera&&!this.sheet&&!this.victoryOpen)){for(const a of this.labelEls.values())a.style.display!=="none"&&(a.style.display="none");return}const n=window.innerWidth,s=window.innerHeight,r=new Set,o=t.mode==="build"&&t.ghostPlan?.node?t.ghostPlan.node.id:null;for(const a of t.world.nodes){const c=`node:${a.id}`;r.add(c);const l=this._ensureLabel(c,"node");if(t.nodeOccupied(a)){l.style.display!=="none"&&(l.style.display="none");continue}const u=oe[a.type];u&&(this._setLabelText(l,u.name.toUpperCase(),(a.purity||"").toUpperCase(),"",Kc[a.type]||u.color),l.classList.toggle("target",a.id===o),this._placeLabel(l,a.x,a.y+3.45,a.z,n,s))}for(const a of t.state.buildings){const c=`b:${a.id}`;r.add(c);const l=this._ensureLabel(c,"bld"),u=qt[a.type];if(!u)continue;const h=M_[a.status]||"";l.classList.toggle("warn",E_.has(a.status)),l.classList.toggle("idle",a.status==="idle"||a.status==="no_input"||a.status==="storage");let d="#ffb05e",f=u.short;if(a.type==="miner"){const _=t.nodeById(a.nodeId);_&&(d=Kc[_.type]||"#7fdcff",f=`MINER · ${oe[_.type]?.short||""}`)}this._setLabelText(l,f,"",h,d);const g=S_[a.type]||3.6;this._placeLabel(l,a.x,a.y+g,a.z,n,s)}{const c=this._ensureLabel("hub","bld hubdeliver");t.mode==="build"&&t.state.tool==="conveyor"?(r.add("hub"),this._setLabelText(c,"HUB","DELIVERY DOCK","","#7bf29a"),c.classList.toggle("target",!!t.linkSource),this._placeLabel(c,t.hub.x,t.hub.y+6.6,t.hub.z,n,s)):c.style.display!=="none"&&(c.style.display="none")}for(const[a,c]of[...this.labelEls])!r.has(a)&&a!=="hub"&&(c.remove(),this.labelEls.delete(a))}}class w_{constructor(){this.ctx=null,this.master=null,this.ambientGain=null,this.muted=!1;try{this.muted=localStorage.getItem("satisfy-muted")==="1"}catch{}this.ambientStarted=!1}unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(t)try{this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.42,this.master.connect(this.ctx.destination),this.startAmbient()}catch{this.ctx=null}}startAmbient(){if(!this.ctx||this.ambientStarted)return;this.ambientStarted=!0;const t=this.ctx,e=t.createGain();e.gain.value=0,e.connect(this.master),e.gain.linearRampToValueAtTime(.55,t.currentTime+3),this.ambientGain=e;const n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=420,n.Q.value=.6,n.connect(e),[55,82.4,110,164.8].forEach((f,g)=>{const _=t.createOscillator();_.type=g%2?"triangle":"sine",_.frequency.value=f;const m=t.createGain();m.gain.value=[.11,.07,.055,.03][g];const p=t.createOscillator();p.frequency.value=.05+g*.023;const v=t.createGain();v.gain.value=m.gain.value*.55,p.connect(v),v.connect(m.gain),_.connect(m),m.connect(n),_.start(),p.start()});const r=t.sampleRate*4,o=t.createBuffer(1,r,t.sampleRate),a=o.getChannelData(0);for(let f=0;f<r;f++)a[f]=Math.random()*2-1;const c=t.createBufferSource();c.buffer=o,c.loop=!0;const l=t.createBiquadFilter();l.type="bandpass",l.frequency.value=520,l.Q.value=.7;const u=t.createGain();u.gain.value=.035,c.connect(l),l.connect(u),u.connect(e),c.start();const h=[329.6,392,493.9,659.3,587.3,493.9,392,293.7];let d=0;this.motif=setInterval(()=>{if(this.muted||!this.ctx||this.ctx.state!=="running")return;if(Math.random()<.35){d++;return}const f=h[d%h.length];d++;const g=t.createOscillator();g.type="sine",g.frequency.value=f;const _=t.createGain();_.gain.value=0;const m=t.currentTime;_.gain.linearRampToValueAtTime(.028,m+.25),_.gain.exponentialRampToValueAtTime(1e-4,m+2.2),g.connect(_),_.connect(this.ambientGain),g.start(m),g.stop(m+2.4)},2400)}setMuted(t){this.muted=!!t;try{localStorage.setItem("satisfy-muted",this.muted?"1":"0")}catch{}this.master&&this.ctx&&(this.master.gain.cancelScheduledValues(this.ctx.currentTime),this.master.gain.linearRampToValueAtTime(this.muted?0:.42,this.ctx.currentTime+.15))}toggleMute(){return this.setMuted(!this.muted),this.muted}tone(t,e,{type:n="sine",gain:s=.12,delay:r=0,freqEnd:o=null,attack:a=.008}={}){if(!this.ctx||this.muted)return;const c=this.ctx,l=c.currentTime+r,u=c.createOscillator();u.type=n,u.frequency.setValueAtTime(t,l),o&&u.frequency.exponentialRampToValueAtTime(Math.max(20,o),l+e);const h=c.createGain();h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(s,l+a),h.gain.exponentialRampToValueAtTime(1e-4,l+e),u.connect(h),h.connect(this.master),u.start(l),u.stop(l+e+.03)}noiseBurst(t,{gain:e=.12,delay:n=0,freq:s=900,q:r=.8,type:o="bandpass"}={}){if(!this.ctx||this.muted)return;const a=this.ctx,c=a.currentTime+n,l=Math.max(.05,t)*a.sampleRate,u=a.createBuffer(1,Math.ceil(l),a.sampleRate),h=u.getChannelData(0);for(let _=0;_<l;_++)h[_]=(Math.random()*2-1)*(1-_/l);const d=a.createBufferSource();d.buffer=u;const f=a.createBiquadFilter();f.type=o,f.frequency.value=s,f.Q.value=r;const g=a.createGain();g.gain.value=e,d.connect(f),f.connect(g),g.connect(this.master),d.start(c)}play(t){if(!(!this.ctx||this.muted))switch(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),t){case"click":this.tone(620,.05,{type:"triangle",gain:.07,freqEnd:760});break;case"select":this.tone(440,.07,{type:"triangle",gain:.08,freqEnd:660});break;case"open":this.tone(300,.1,{type:"triangle",gain:.09,freqEnd:480}),this.tone(600,.12,{type:"sine",gain:.06,delay:.06,freqEnd:900});break;case"close":this.tone(480,.1,{type:"triangle",gain:.08,freqEnd:260});break;case"rotate":this.tone(330,.045,{type:"square",gain:.045,freqEnd:240});break;case"place":this.tone(96,.22,{type:"sine",gain:.32,freqEnd:46}),this.noiseBurst(.16,{gain:.14,freq:700,q:.6}),this.tone(740,.1,{type:"triangle",gain:.07,delay:.04,freqEnd:1080}),this.tone(1110,.14,{type:"sine",gain:.045,delay:.1});break;case"belt":for(let e=0;e<4;e++)this.tone(180+e*22,.05,{type:"square",gain:.045,delay:e*.055});this.tone(523,.14,{type:"triangle",gain:.07,delay:.24});break;case"link":this.tone(660,.12,{type:"sine",gain:.1}),this.tone(880,.16,{type:"sine",gain:.09,delay:.08}),this.tone(1320,.2,{type:"sine",gain:.06,delay:.16});break;case"error":this.tone(160,.11,{type:"sawtooth",gain:.07}),this.tone(120,.16,{type:"sawtooth",gain:.07,delay:.1});break;case"feed":this.tone(420,.06,{type:"triangle",gain:.08,freqEnd:560});break;case"recipe":this.tone(500,.05,{type:"triangle",gain:.07}),this.tone(700,.07,{type:"triangle",gain:.06,delay:.05});break;case"delivery":this.tone(659,.18,{type:"sine",gain:.11}),this.tone(988,.26,{type:"sine",gain:.085,delay:.09}),this.noiseBurst(.25,{gain:.05,freq:2600,q:2});break;case"demolish":this.noiseBurst(.3,{gain:.2,freq:420,q:.5}),this.tone(170,.28,{type:"sawtooth",gain:.11,freqEnd:52});break;case"refund":this.tone(880,.08,{type:"triangle",gain:.07}),this.tone(1175,.12,{type:"triangle",gain:.06,delay:.06});break;case"jump":this.tone(290,.13,{type:"sine",gain:.1,freqEnd:560}),this.noiseBurst(.12,{gain:.045,freq:1800,q:1});break;case"land":this.tone(90,.1,{type:"sine",gain:.16,freqEnd:55}),this.noiseBurst(.08,{gain:.06,freq:500});break;case"objective":{[523.25,659.25,783.99,1046.5].forEach((n,s)=>this.tone(n,.3,{type:"triangle",gain:.09,delay:s*.09})),this.tone(261.6,.55,{type:"sine",gain:.07,delay:.27});break}case"victory":{[392,523.25,659.25,783.99,1046.5,1318.5].forEach((n,s)=>{this.tone(n,.5,{type:"triangle",gain:.1,delay:s*.12}),this.tone(n/2,.55,{type:"sine",gain:.07,delay:s*.12})}),this.noiseBurst(1.2,{gain:.06,freq:1200,q:.4,delay:.1}),this.tone(130.8,1.6,{type:"sine",gain:.12,delay:.5});break}}}}const Mn=document.getElementById("scene");let rn;try{rn=new ag({canvas:Mn,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch(i){console.error("WebGL unavailable",i);const t=document.getElementById("start-foot");throw t&&(t.textContent="WEBGL UNAVAILABLE — ENABLE HARDWARE ACCELERATION"),i}rn.setClearColor(9421538,1);rn.shadowMap.enabled=!0;rn.shadowMap.type=Qc;rn.toneMapping=tl;rn.toneMappingExposure=1.02;rn.outputColorSpace=ze;let ro=!1;try{const i=rn.getContext(),t=i.getExtension("WEBGL_debug_renderer_info"),e=String(t?i.getParameter(t.UNMASKED_RENDERER_WEBGL):i.getParameter(i.RENDERER)||"");ro=/swiftshader|llvmpipe|software|basic render/i.test(e)}catch{}const A_=window.matchMedia?.("(pointer: coarse)")?.matches||!1,oo=new sd,ke=new vn(56,1,.1,1100),Al=zg(oo,rn,{lowPower:ro}),Re=new Wu({scene:oo,world:Al,camera:ke,domElement:Mn}),Ws=new w_,Ce=new T_({game:Re,audio:Ws});Ce.camera=ke;Ce.init();const be={composer:null,bloom:null,renderPass:null,outputPass:null,pixelRatio:1,quality:1};function Xu(){const i=window.devicePixelRatio||1;return ro?.8:A_?Math.min(i,1.5):Math.min(i,2)}{const i=Xu(),t=new yn(1,1,{type:On,samples:ro?0:i>1.5?2:4});be.pixelRatio=i,be.composer=new fg(rn,t),be.composer.setPixelRatio(i),be.renderPass=new pg(oo,ke),be.bloom=new ds(new gt(window.innerWidth,window.innerHeight),.36,.55,.92),be.outputPass=new gg,be.composer.addPass(be.renderPass),be.composer.addPass(be.bloom),be.composer.addPass(be.outputPass)}function ys(){const i=Math.max(1,window.innerWidth),t=Math.max(1,window.innerHeight),e=Math.max(.5,Xu()*(be.quality<1?.72:1));be.pixelRatio=e,rn.setPixelRatio(e),rn.setSize(i,t,!1),be.composer.setPixelRatio(e),be.composer.setSize(i,t),ke.aspect=i/t,ke.fov=ke.aspect<.72?70:ke.aspect<1.05?62:54,ke.updateProjectionMatrix()}ys();window.addEventListener("resize",ys);window.addEventListener("orientationchange",()=>window.setTimeout(ys,120));window.visualViewport&&window.visualViewport.addEventListener("resize",ys);window.addEventListener("pageshow",ys);const Dt={yaw:0,pitch:.28,dist:8,tx:0,ty:3.4,tz:0,explorePitch:.28,buildPitch:.9,exploreZoom:1,buildZoom:1,booted:!1},Ti=new I,ts=new I,os=(i,t,e)=>Math.max(t,Math.min(e,i));function R_(i){const t=.8+i*.02+Math.sin(i*.06)*.12,e=16.5,n=Math.sin(t)*e,s=Math.cos(t)*e,r=Le(n,s),o=Math.max(r+3.4,6.4)+Math.sin(i*.32)*.2;ke.position.set(n,o,s);const a=ke.aspect>1.05?4.4:0,c=Math.cos(t),l=-Math.sin(t);Ti.set(-c*a,3.4,-l*a),ke.lookAt(Ti),Dt.tx=Ti.x,Dt.ty=Ti.y,Dt.tz=Ti.z}function C_(i,t){if(!Ce.started){R_(t);return}const e=Re,n=e.mode!=="build";let s,r,o,a;if(n)s=e.player.x,r=e.player.y+1.55,o=e.player.z,Dt.pitch+=(Dt.explorePitch-Dt.pitch)*(1-Math.exp(-i*6)),a=(ke.aspect<.72?8.2:7.4)*Dt.exploreZoom;else{const _=e.cursor;s=_.x,r=e.heightAt(_.x,_.z)+.9,o=_.z,Dt.pitch+=(Dt.buildPitch-Dt.pitch)*(1-Math.exp(-i*5)),a=(ke.aspect<.72?25:ke.aspect<1.1?23:21)*Dt.buildZoom}Dt.booted||(Dt.booted=!0,Dt.tx=s,Dt.ty=r,Dt.tz=o,Dt.pitch=n?Dt.explorePitch:Dt.buildPitch,Dt.dist=a);const c=1-Math.exp(-i*(n?8:6.5));Dt.tx+=(s-Dt.tx)*c,Dt.ty+=(r-Dt.ty)*c,Dt.tz+=(o-Dt.tz)*c,Dt.dist+=(a-Dt.dist)*(1-Math.exp(-i*5.5));const l=os(Dt.pitch,.05,1.32),u=Math.sin(Dt.yaw),h=-Math.cos(Dt.yaw),d=Math.cos(l),f=Math.sin(l);Ti.set(Dt.tx,Dt.ty,Dt.tz),ts.set(Dt.tx-u*Dt.dist*d,Dt.ty+Dt.dist*f,Dt.tz-h*Dt.dist*d);const g=Le(ts.x,ts.z)+.55;ts.y<g&&(ts.y=g),ke.position.lerp(ts,1-Math.exp(-i*13)),ke.lookAt(Ti)}const _n=new Set,P_=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);function I_(i){if(!i)return!1;const t=i.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||i.isContentEditable}window.addEventListener("pointerdown",()=>Ws.unlock(),{passive:!0});window.addEventListener("keydown",i=>{if(I_(i.target))return;Ws.unlock();const t=i.code;if(t==="Escape"){if(Ce.handleEscape()){i.preventDefault();return}Ce.started&&Re.mode==="build"&&(Re.enterExplore(),i.preventDefault());return}if(!Ce.started){t==="Enter"&&(Ce.startGame(),i.preventDefault());return}if(!Ce.isBlocked()){if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(t)&&i.preventDefault(),document.activeElement&&document.activeElement.tagName==="BUTTON")try{document.activeElement.blur()}catch{}if(t==="KeyB"){if(i.repeat)return;Re.mode==="build"?Re.enterExplore():Re.enterBuild()}else if(t==="KeyR"){if(i.repeat)return;Re.mode==="build"&&Re.rotateGhost()}else if(t==="KeyF"){if(i.repeat)return;Re.mode==="build"&&Re.placeGhost()}else if(t==="Space"||t==="KeyJ"){if(i.repeat)return;Re.jumpPlayer()}else t==="KeyQ"?Dt.yaw+=.13:t==="KeyE"&&(Dt.yaw-=.13);(P_.has(t)||t==="Space")&&_n.add(t)}});window.addEventListener("keyup",i=>{_n.delete(i.code)});window.addEventListener("blur",()=>_n.clear());document.addEventListener("visibilitychange",()=>{document.hidden&&_n.clear()});const ve={id:null,lastX:0,lastY:0,startX:0,startY:0,moved:!1,t0:0};Mn.addEventListener("pointerdown",i=>{if(Ws.unlock(),!(!Ce.started||Ce.isBlocked())&&ve.id===null&&!(i.pointerType==="mouse"&&i.button!==0)){ve.id=i.pointerId,ve.lastX=ve.startX=i.clientX,ve.lastY=ve.startY=i.clientY,ve.moved=!1,ve.t0=performance.now();try{Mn.setPointerCapture(i.pointerId)}catch{}}});Mn.addEventListener("pointermove",i=>{if(i.pointerId!==ve.id)return;const t=i.clientX-ve.lastX,e=i.clientY-ve.lastY;if(ve.lastX=i.clientX,ve.lastY=i.clientY,!ve.moved&&Math.hypot(i.clientX-ve.startX,i.clientY-ve.startY)>7&&(ve.moved=!0),!ve.moved)return;const n=i.pointerType==="mouse"?.0042:.0058;Dt.yaw-=t*n,Re.mode==="build"?Dt.buildPitch=os(Dt.buildPitch-e*.0035,.48,1.3):Dt.explorePitch=os(Dt.explorePitch-e*.0035,.05,.82),i.preventDefault()});function qu(i){if(i.pointerId!==ve.id)return;const t=!ve.moved&&performance.now()-ve.t0<600,e=i.clientX,n=i.clientY;ve.id=null;try{Mn.releasePointerCapture(i.pointerId)}catch{}t&&i.type==="pointerup"&&Ce.started&&!Ce.isBlocked()&&Re.handleTap(e,n)}Mn.addEventListener("pointerup",qu);Mn.addEventListener("pointercancel",qu);Mn.addEventListener("lostpointercapture",i=>{i.pointerId===ve.id&&(ve.id=null)});Mn.addEventListener("wheel",i=>{if(!Ce.started||Ce.isBlocked())return;i.preventDefault();const t=Math.exp(os(i.deltaY,-140,140)*.0012);Re.mode==="build"?Dt.buildZoom=os(Dt.buildZoom*t,.62,1.35):Dt.exploreZoom=os(Dt.exploreZoom*t,.62,1.5)},{passive:!1});Mn.addEventListener("contextmenu",i=>i.preventDefault());Mn.addEventListener("webglcontextlost",i=>i.preventDefault());let Zc=performance.now(),es=0,Or=0,na=0;function L_(i){const t=typeof i=="number"?i:performance.now();let e=(t-Zc)/1e3,n=e;if(Zc=t,n>0||(n=.016),n>.05&&(n=.05),es+=n,es>2.5&&e>0&&e<.5&&(Or+=e,na++,Or>3.5&&(na/Or<26&&be.quality>0&&(be.quality=Math.max(0,be.quality-1),be.quality===0&&(be.bloom.strength=0),ys()),Or=0,na=0)),!Ce.started||Ce.isBlocked())Re.updateAmbient(n,es);else{let r=Ce.joy.x,o=Ce.joy.y;(_n.has("KeyD")||_n.has("ArrowRight"))&&(r+=1),(_n.has("KeyA")||_n.has("ArrowLeft"))&&(r-=1),(_n.has("KeyW")||_n.has("ArrowUp"))&&(o+=1),(_n.has("KeyS")||_n.has("ArrowDown"))&&(o-=1),Re.mode==="build"?Re.updateBuildCursor(n,r,o,Dt.yaw):Re.updatePlayer(n,r,o,Dt.yaw,es),Re.update(n)}C_(n,es),Al.update(n,es,ke),Ce.started&&Ce.updateWorldLabels(),be.composer.render()}rn.setAnimationLoop(L_);window.__satisfy={game:Re,ui:Ce,audio:Ws,camera:ke,renderer:rn,world:Al,cam:Dt,scene:oo,post:be};
