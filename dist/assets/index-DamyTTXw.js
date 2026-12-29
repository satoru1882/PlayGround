(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Ul="180",Zu=0,gc=1,Ju=2,Nl=1,Ol=2,ii=3,yi=0,hn=1,Ue=2,ai=0,xs=1,tn=2,xc=3,vc=4,Qu=5,Ni=100,tf=101,ef=102,nf=103,sf=104,rf=200,of=201,af=202,lf=203,Ua=204,Na=205,cf=206,hf=207,uf=208,ff=209,df=210,pf=211,mf=212,gf=213,xf=214,Oa=0,Fa=1,ka=2,ys=3,Ba=4,za=5,Ha=6,Ga=7,Bh=0,vf=1,_f=2,vi=0,zh=1,Hh=2,Gh=3,Fl=4,Vh=5,Wh=6,Xh=7,qh=300,Ms=301,Ss=302,bo=303,Va=304,No=306,wo=1e3,ki=1001,Wa=1002,vn=1003,yf=1004,Mr=1005,Bn=1006,Vo=1007,Bi=1008,Wn=1009,$h=1010,Yh=1011,nr=1012,kl=1013,Gi=1014,zn=1015,Vn=1016,Bl=1017,zl=1018,ir=1020,jh=35902,Kh=35899,Zh=1021,Jh=1022,Dn=1023,sr=1026,rr=1027,Hl=1028,Gl=1029,Qh=1030,Vl=1031,Wl=1033,po=33776,mo=33777,go=33778,xo=33779,Xa=35840,qa=35841,$a=35842,Ya=35843,ja=36196,Ka=37492,Za=37496,Ja=37808,Qa=37809,tl=37810,el=37811,nl=37812,il=37813,sl=37814,rl=37815,ol=37816,al=37817,ll=37818,cl=37819,hl=37820,ul=37821,fl=36492,dl=36494,pl=36495,ml=36283,gl=36284,xl=36285,vl=36286,Mf=3200,Sf=3201,tu=0,bf=1,si="",Ye="srgb",bs="srgb-linear",Eo="linear",pe="srgb",ji=7680,_c=519,wf=512,Ef=513,Tf=514,eu=515,Af=516,Rf=517,Cf=518,Pf=519,_l=35044,yc="300 es",Hn=2e3,To=2001;class Cs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wo=Math.PI/180,yl=180/Math.PI;function li(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]).toLowerCase()}function se(n,t,e){return Math.max(t,Math.min(e,n))}function If(n,t){return(n%t+t)%t}function Xo(n,t,e){return(1-e)*n+e*t}function kn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ve(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class rt{constructor(t=0,e=0){rt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wi{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==p){let g=1-a;const m=l*f+c*d+h*p+u*x,_=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const w=Math.sqrt(y),T=Math.atan2(w,m*_);g=Math.sin(g*T)/w,a=Math.sin(a*T)/w}const v=a*_;if(l=l*g+f*v,c=c*g+d*v,h=h*g+p*v,u=u*g+x*v,g===1-a){const w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){const d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,i=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return qo.copy(this).projectOnVector(t),this.sub(qo)}reflect(t){return this.sub(qo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const qo=new I,Mc=new Wi;class ne{constructor(t,e,i,s,r,o,a,l,c){ne.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],x=s[0],g=s[3],m=s[6],_=s[1],y=s[4],v=s[7],w=s[2],T=s[5],A=s[8];return r[0]=o*x+a*_+l*w,r[3]=o*g+a*y+l*T,r[6]=o*m+a*v+l*A,r[1]=c*x+h*_+u*w,r[4]=c*g+h*y+u*T,r[7]=c*m+h*v+u*A,r[2]=f*x+d*_+p*w,r[5]=f*g+d*y+p*T,r[8]=f*m+d*v+p*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=e*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply($o.makeScale(t,e)),this}rotate(t){return this.premultiply($o.makeRotation(-t)),this}translate(t,e){return this.premultiply($o.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const $o=new ne;function nu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ao(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Lf(){const n=Ao("canvas");return n.style.display="block",n}const Sc={};function or(n){n in Sc||(Sc[n]=!0,console.warn(n))}function Df(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const bc=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wc=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Uf(){const n={enabled:!0,workingColorSpace:bs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pe&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===si?Eo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return or("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return or("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[bs]:{primaries:t,whitePoint:i,transfer:Eo,toXYZ:bc,fromXYZ:wc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:i,transfer:pe,toXYZ:bc,fromXYZ:wc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),n}const ce=Uf();function ci(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ki;class Nf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ki===void 0&&(Ki=Ao("canvas")),Ki.width=t.width,Ki.height=t.height;const s=Ki.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ki}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ao("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ci(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ci(e[i]/255)*255):e[i]=ci(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Of=0;class Xl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=li(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yo(s[o].image)):r.push(Yo(s[o]))}else r=Yo(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Yo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Nf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ff=0;const jo=new I;class en extends Cs{constructor(t=en.DEFAULT_IMAGE,e=en.DEFAULT_MAPPING,i=ki,s=ki,r=Bn,o=Bi,a=Dn,l=Wn,c=en.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=li(),this.name="",this.source=new Xl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(jo).x}get height(){return this.source.getSize(jo).y}get depth(){return this.source.getSize(jo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wo:t.x=t.x-Math.floor(t.x);break;case ki:t.x=t.x<0?0:1;break;case Wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wo:t.y=t.y-Math.floor(t.y);break;case ki:t.y=t.y<0?0:1;break;case Wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=qh;en.DEFAULT_ANISOTROPY=1;class Le{constructor(t=0,e=0,i=0,s=1){Le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,v=(d+1)/2,w=(m+1)/2,T=(h+f)/4,A=(u+x)/4,C=(p+g)/4;return y>v&&y>w?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=T/i,r=A/i):v>w?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=T/s,r=C/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=A/r,s=C/r),this.set(i,s,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class kf extends Cs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new en(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rn extends kf{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class iu extends en{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bf extends en{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xi{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Pn):Pn.fromBufferAttribute(r,o),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Sr.copy(i.boundingBox)),Sr.applyMatrix4(t.matrixWorld),this.union(Sr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ks),br.subVectors(this.max,ks),Zi.subVectors(t.a,ks),Ji.subVectors(t.b,ks),Qi.subVectors(t.c,ks),ui.subVectors(Ji,Zi),fi.subVectors(Qi,Ji),wi.subVectors(Zi,Qi);let e=[0,-ui.z,ui.y,0,-fi.z,fi.y,0,-wi.z,wi.y,ui.z,0,-ui.x,fi.z,0,-fi.x,wi.z,0,-wi.x,-ui.y,ui.x,0,-fi.y,fi.x,0,-wi.y,wi.x,0];return!Ko(e,Zi,Ji,Qi,br)||(e=[1,0,0,0,1,0,0,0,1],!Ko(e,Zi,Ji,Qi,br))?!1:(wr.crossVectors(ui,fi),e=[wr.x,wr.y,wr.z],Ko(e,Zi,Ji,Qi,br))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Kn=[new I,new I,new I,new I,new I,new I,new I,new I],Pn=new I,Sr=new Xi,Zi=new I,Ji=new I,Qi=new I,ui=new I,fi=new I,wi=new I,ks=new I,br=new I,wr=new I,Ei=new I;function Ko(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ei.fromArray(n,r);const a=s.x*Math.abs(Ei.x)+s.y*Math.abs(Ei.y)+s.z*Math.abs(Ei.z),l=t.dot(Ei),c=e.dot(Ei),h=i.dot(Ei);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const zf=new Xi,Bs=new I,Zo=new I;class qi{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):zf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bs.subVectors(t,this.center);const e=Bs.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Bs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bs.copy(t.center).add(Zo)),this.expandByPoint(Bs.copy(t.center).sub(Zo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Zn=new I,Jo=new I,Er=new I,di=new I,Qo=new I,Tr=new I,ta=new I;class Oo{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zn.copy(this.origin).addScaledVector(this.direction,e),Zn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Jo.copy(t).add(e).multiplyScalar(.5),Er.copy(e).sub(t).normalize(),di.copy(this.origin).sub(Jo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Er),a=di.dot(this.direction),l=-di.dot(Er),c=di.lengthSq(),h=Math.abs(1-o*o);let u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){const x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Jo).addScaledVector(Er,f),d}intersectSphere(t,e){Zn.subVectors(t.center,this.origin);const i=Zn.dot(this.direction),s=Zn.dot(Zn)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Zn)!==null}intersectTriangle(t,e,i,s,r){Qo.subVectors(e,t),Tr.subVectors(i,t),ta.crossVectors(Qo,Tr);let o=this.direction.dot(ta),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;di.subVectors(this.origin,t);const l=a*this.direction.dot(Tr.crossVectors(di,Tr));if(l<0)return null;const c=a*this.direction.dot(Qo.cross(di));if(c<0||l+c>o)return null;const h=-a*di.dot(ta);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ge{constructor(t,e,i,s,r,o,a,l,c,h,u,f,d,p,x,g){ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,d,p,x,g)}set(t,e,i,s,r,o,a,l,c,h,u,f,d,p,x,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ge().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/ts.setFromMatrixColumn(t,0).length(),r=1/ts.setFromMatrixColumn(t,1).length(),o=1/ts.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f+x*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){const f=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hf,t,Gf)}lookAt(t,e,i){const s=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),pi.crossVectors(i,gn),pi.lengthSq()===0&&(Math.abs(i.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),pi.crossVectors(i,gn)),pi.normalize(),Ar.crossVectors(gn,pi),s[0]=pi.x,s[4]=Ar.x,s[8]=gn.x,s[1]=pi.y,s[5]=Ar.y,s[9]=gn.y,s[2]=pi.z,s[6]=Ar.z,s[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],x=i[6],g=i[10],m=i[14],_=i[3],y=i[7],v=i[11],w=i[15],T=s[0],A=s[4],C=s[8],b=s[12],M=s[1],L=s[5],k=s[9],V=s[13],Z=s[2],X=s[6],Y=s[10],st=s[14],F=s[3],tt=s[7],ot=s[11],ut=s[15];return r[0]=o*T+a*M+l*Z+c*F,r[4]=o*A+a*L+l*X+c*tt,r[8]=o*C+a*k+l*Y+c*ot,r[12]=o*b+a*V+l*st+c*ut,r[1]=h*T+u*M+f*Z+d*F,r[5]=h*A+u*L+f*X+d*tt,r[9]=h*C+u*k+f*Y+d*ot,r[13]=h*b+u*V+f*st+d*ut,r[2]=p*T+x*M+g*Z+m*F,r[6]=p*A+x*L+g*X+m*tt,r[10]=p*C+x*k+g*Y+m*ot,r[14]=p*b+x*V+g*st+m*ut,r[3]=_*T+y*M+v*Z+w*F,r[7]=_*A+y*L+v*X+w*tt,r[11]=_*C+y*k+v*Y+w*ot,r[15]=_*b+y*V+v*st+w*ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*d-i*l*d)+x*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+e*c*u-e*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+m*(-s*a*h-e*l*u+e*a*f+s*o*u-i*o*f+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],_=u*g*c-x*f*c+x*l*d-a*g*d-u*l*m+a*f*m,y=p*f*c-h*g*c-p*l*d+o*g*d+h*l*m-o*f*m,v=h*x*c-p*u*c+p*a*d-o*x*d-h*a*m+o*u*m,w=p*u*l-h*x*l-p*a*f+o*x*f+h*a*g-o*u*g,T=e*_+i*y+s*v+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=_*A,t[1]=(x*f*r-u*g*r-x*s*d+i*g*d+u*s*m-i*f*m)*A,t[2]=(a*g*r-x*l*r+x*s*c-i*g*c-a*s*m+i*l*m)*A,t[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*d-i*l*d)*A,t[4]=y*A,t[5]=(h*g*r-p*f*r+p*s*d-e*g*d-h*s*m+e*f*m)*A,t[6]=(p*l*r-o*g*r-p*s*c+e*g*c+o*s*m-e*l*m)*A,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*A,t[8]=v*A,t[9]=(p*u*r-h*x*r-p*i*d+e*x*d+h*i*m-e*u*m)*A,t[10]=(o*x*r-p*a*r+p*i*c-e*x*c-o*i*m+e*a*m)*A,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*d-e*a*d)*A,t[12]=w*A,t[13]=(h*x*s-p*u*s+p*i*f-e*x*f-h*i*g+e*u*g)*A,t[14]=(p*a*s-o*x*s-p*i*l+e*x*l+o*i*g-e*a*g)*A,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*f+e*a*f)*A,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,x=o*h,g=o*u,m=a*u,_=l*c,y=l*h,v=l*u,w=i.x,T=i.y,A=i.z;return s[0]=(1-(x+m))*w,s[1]=(d+v)*w,s[2]=(p-y)*w,s[3]=0,s[4]=(d-v)*T,s[5]=(1-(f+m))*T,s[6]=(g+_)*T,s[7]=0,s[8]=(p+y)*A,s[9]=(g-_)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=ts.set(s[0],s[1],s[2]).length();const o=ts.set(s[4],s[5],s[6]).length(),a=ts.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],In.copy(this);const c=1/r,h=1/o,u=1/a;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=u,In.elements[9]*=u,In.elements[10]*=u,e.setFromRotationMatrix(In),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Hn,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s);let p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Hn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===To)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Hn,l=!1){const c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s);let p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Hn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===To)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const ts=new I,In=new ge,Hf=new I(0,0,0),Gf=new I(1,1,1),pi=new I,Ar=new I,gn=new I,Ec=new ge,Tc=new Wi;class Xn{constructor(t=0,e=0,i=0,s=Xn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ec.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ec,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tc.setFromEuler(this),this.setFromQuaternion(Tc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xn.DEFAULT_ORDER="XYZ";class ql{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Vf=0;const Ac=new I,es=new Wi,Jn=new ge,Rr=new I,zs=new I,Wf=new I,Xf=new Wi,Rc=new I(1,0,0),Cc=new I(0,1,0),Pc=new I(0,0,1),Ic={type:"added"},qf={type:"removed"},ns={type:"childadded",child:null},ea={type:"childremoved",child:null};class Te extends Cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Te.DEFAULT_UP.clone();const t=new I,e=new Xn,i=new Wi,s=new I(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new ne}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=Te.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ql,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.multiply(es),this}rotateOnWorldAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.premultiply(es),this}rotateX(t){return this.rotateOnAxis(Rc,t)}rotateY(t){return this.rotateOnAxis(Cc,t)}rotateZ(t){return this.rotateOnAxis(Pc,t)}translateOnAxis(t,e){return Ac.copy(t).applyQuaternion(this.quaternion),this.position.add(Ac.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rc,t)}translateY(t){return this.translateOnAxis(Cc,t)}translateZ(t){return this.translateOnAxis(Pc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Rr.copy(t):Rr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(zs,Rr,this.up):Jn.lookAt(Rr,zs,this.up),this.quaternion.setFromRotationMatrix(Jn),s&&(Jn.extractRotation(s.matrixWorld),es.setFromRotationMatrix(Jn),this.quaternion.premultiply(es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ic),ns.child=t,this.dispatchEvent(ns),ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qf),ea.child=t,this.dispatchEvent(ea),ea.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ic),ns.child=t,this.dispatchEvent(ns),ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,t,Wf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,Xf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Te.DEFAULT_UP=new I(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ln=new I,Qn=new I,na=new I,ti=new I,is=new I,ss=new I,Lc=new I,ia=new I,sa=new I,ra=new I,oa=new Le,aa=new Le,la=new Le;class Tn{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ln.subVectors(t,e),s.cross(Ln);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ln.subVectors(s,e),Qn.subVectors(i,e),na.subVectors(t,e);const o=Ln.dot(Ln),a=Ln.dot(Qn),l=Ln.dot(na),c=Qn.dot(Qn),h=Qn.dot(na),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ti.x),l.addScaledVector(o,ti.y),l.addScaledVector(a,ti.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return oa.setScalar(0),aa.setScalar(0),la.setScalar(0),oa.fromBufferAttribute(t,e),aa.fromBufferAttribute(t,i),la.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(oa,r.x),o.addScaledVector(aa,r.y),o.addScaledVector(la,r.z),o}static isFrontFacing(t,e,i,s){return Ln.subVectors(i,e),Qn.subVectors(t,e),Ln.cross(Qn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),Ln.cross(Qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Tn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Tn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Tn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Tn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Tn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;is.subVectors(s,i),ss.subVectors(r,i),ia.subVectors(t,i);const l=is.dot(ia),c=ss.dot(ia);if(l<=0&&c<=0)return e.copy(i);sa.subVectors(t,s);const h=is.dot(sa),u=ss.dot(sa);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(is,o);ra.subVectors(t,r);const d=is.dot(ra),p=ss.dot(ra);if(p>=0&&d<=p)return e.copy(r);const x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(ss,a);const g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Lc.subVectors(r,s),a=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(Lc,a);const m=1/(g+x+f);return o=x*m,a=f*m,e.copy(i).addScaledVector(is,o).addScaledVector(ss,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function ca(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class St{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ce.workingColorSpace){if(t=If(t,1),e=se(e,0,1),i=se(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ca(o,r,t+1/3),this.g=ca(o,r,t),this.b=ca(o,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=Ye){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){const i=su[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ci(t.r),this.g=ci(t.g),this.b=ci(t.b),this}copyLinearToSRGB(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return ce.workingToColorSpace(Je.copy(this),t),Math.round(se(Je.r*255,0,255))*65536+Math.round(se(Je.g*255,0,255))*256+Math.round(se(Je.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(Je.copy(this),e);const i=Je.r,s=Je.g,r=Je.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=Ye){ce.workingToColorSpace(Je.copy(this),t);const e=Je.r,i=Je.g,s=Je.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(Cr);const i=Xo(mi.h,Cr.h,e),s=Xo(mi.s,Cr.s,e),r=Xo(mi.l,Cr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Je=new St;St.NAMES=su;let $f=0;class Mi extends Cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=li(),this.name="",this.type="Material",this.blending=xs,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ua,this.blendDst=Na,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_c,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==xs&&(i.blending=this.blending),this.side!==yi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ua&&(i.blendSrc=this.blendSrc),this.blendDst!==Na&&(i.blendDst=this.blendDst),this.blendEquation!==Ni&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_c&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class je extends Mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Fe=new I,Pr=new rt;let Yf=0;class Ke{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=_l,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Pr.fromBufferAttribute(this,e),Pr.applyMatrix3(t),this.setXY(e,Pr.x,Pr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=kn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ve(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=kn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=kn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=kn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=kn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array),s=ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array),s=ve(s,this.array),r=ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==_l&&(t.usage=this.usage),t}}class ru extends Ke{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class ou extends Ke{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class te extends Ke{constructor(t,e,i){super(new Float32Array(t),e,i)}}let jf=0;const Sn=new ge,ha=new Te,rs=new I,xn=new Xi,Hs=new Xi,qe=new I;class ye extends Cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nu(t)?ou:ru)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ne().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,i){return Sn.makeTranslation(t,e,i),this.applyMatrix4(Sn),this}scale(t,e,i){return Sn.makeScale(t,e,i),this.applyMatrix4(Sn),this}lookAt(t){return ha.lookAt(t),ha.updateMatrix(),this.applyMatrix4(ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new te(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const i=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Hs.setFromBufferAttribute(a),this.morphTargetsRelative?(qe.addVectors(xn.min,Hs.min),xn.expandByPoint(qe),qe.addVectors(xn.max,Hs.max),xn.expandByPoint(qe)):(xn.expandByPoint(Hs.min),xn.expandByPoint(Hs.max))}xn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(qe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)qe.fromBufferAttribute(a,c),l&&(rs.fromBufferAttribute(t,c),qe.add(rs)),s=Math.max(s,i.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ke(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new I,l[C]=new I;const c=new I,h=new I,u=new I,f=new rt,d=new rt,p=new rt,x=new I,g=new I;function m(C,b,M){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,M),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,b),p.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),p.sub(f);const L=1/(d.x*p.y-p.x*d.y);isFinite(L)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(L),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(L),a[C].add(x),a[b].add(x),a[M].add(x),l[C].add(g),l[b].add(g),l[M].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,b=_.length;C<b;++C){const M=_[C],L=M.start,k=M.count;for(let V=L,Z=L+k;V<Z;V+=3)m(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const y=new I,v=new I,w=new I,T=new I;function A(C){w.fromBufferAttribute(s,C),T.copy(w);const b=a[C];y.copy(b),y.sub(w.multiplyScalar(w.dot(b))).normalize(),v.crossVectors(T,b);const L=v.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,L)}for(let C=0,b=_.length;C<b;++C){const M=_[C],L=M.start,k=M.count;for(let V=L,Z=L+k;V<Z;V+=3)A(t.getX(V+0)),A(t.getX(V+1)),A(t.getX(V+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ke(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new Ke(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ye,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Dc=new ge,Ti=new Oo,Ir=new qi,Uc=new I,Lr=new I,Dr=new I,Ur=new I,ua=new I,Nr=new I,Nc=new I,Or=new I;class kt extends Te{constructor(t=new ye,e=new je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Nr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(ua.fromBufferAttribute(u,t),o?Nr.addScaledVector(ua,h):Nr.addScaledVector(ua.sub(e),h))}e.add(Nr)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ir.copy(i.boundingSphere),Ir.applyMatrix4(r),Ti.copy(t.ray).recast(t.near),!(Ir.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(Ir,Uc)===null||Ti.origin.distanceToSquared(Uc)>(t.far-t.near)**2))&&(Dc.copy(r).invert(),Ti.copy(t.ray).applyMatrix4(Dc),!(i.boundingBox!==null&&Ti.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ti)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){const g=f[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,w=y;v<w;v+=3){const T=a.getX(v),A=a.getX(v+1),C=a.getX(v+2);s=Fr(this,m,t,i,c,h,u,T,A,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){const _=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);s=Fr(this,o,t,i,c,h,u,_,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){const g=f[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,w=y;v<w;v+=3){const T=v,A=v+1,C=v+2;s=Fr(this,m,t,i,c,h,u,T,A,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){const _=g,y=g+1,v=g+2;s=Fr(this,o,t,i,c,h,u,_,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Kf(n,t,e,i,s,r,o,a){let l;if(t.side===hn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===yi,a),l===null)return null;Or.copy(a),Or.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Or);return c<e.near||c>e.far?null:{distance:c,point:Or.clone(),object:n}}function Fr(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Lr),n.getVertexPosition(l,Dr),n.getVertexPosition(c,Ur);const h=Kf(n,t,e,i,Lr,Dr,Ur,Nc);if(h){const u=new I;Tn.getBarycoord(Nc,Lr,Dr,Ur,u),s&&(h.uv=Tn.getInterpolatedAttribute(s,a,l,c,u,new rt)),r&&(h.uv1=Tn.getInterpolatedAttribute(r,a,l,c,u,new rt)),o&&(h.normal=Tn.getInterpolatedAttribute(o,a,l,c,u,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new I,materialIndex:0};Tn.getNormal(Lr,Dr,Ur,f.normal),h.face=f,h.barycoord=u}return h}class hi extends ye{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function p(x,g,m,_,y,v,w,T,A,C,b){const M=v/A,L=w/C,k=v/2,V=w/2,Z=T/2,X=A+1,Y=C+1;let st=0,F=0;const tt=new I;for(let ot=0;ot<Y;ot++){const ut=ot*L-V;for(let at=0;at<X;at++){const ft=at*M-k;tt[x]=ft*_,tt[g]=ut*y,tt[m]=Z,c.push(tt.x,tt.y,tt.z),tt[x]=0,tt[g]=0,tt[m]=T>0?1:-1,h.push(tt.x,tt.y,tt.z),u.push(at/A),u.push(1-ot/C),st+=1}}for(let ot=0;ot<C;ot++)for(let ut=0;ut<A;ut++){const at=f+ut+X*ot,ft=f+ut+X*(ot+1),At=f+(ut+1)+X*(ot+1),bt=f+(ut+1)+X*ot;l.push(at,ft,bt),l.push(ft,At,bt),F+=6}a.addGroup(d,F,b),d+=F,f+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ws(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function ln(n){const t={};for(let e=0;e<n.length;e++){const i=ws(n[e]);for(const s in i)t[s]=i[s]}return t}function Zf(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function au(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const ar={clone:ws,merge:ln};var Jf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ve extends Mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jf,this.fragmentShader=Qf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ws(t.uniforms),this.uniformsGroups=Zf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class lu extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const gi=new I,Oc=new rt,Fc=new rt;class En extends lu{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=yl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Wo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yl*2*Math.atan(Math.tan(Wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gi.x,gi.y).multiplyScalar(-t/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gi.x,gi.y).multiplyScalar(-t/gi.z)}getViewSize(t,e){return this.getViewBounds(t,Oc,Fc),e.subVectors(Fc,Oc)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Wo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const os=-90,as=1;class td extends Te{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new En(os,as,t,e);s.layers=this.layers,this.add(s);const r=new En(os,as,t,e);r.layers=this.layers,this.add(r);const o=new En(os,as,t,e);o.layers=this.layers,this.add(o);const a=new En(os,as,t,e);a.layers=this.layers,this.add(a);const l=new En(os,as,t,e);l.layers=this.layers,this.add(l);const c=new En(os,as,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Hn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===To)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class cu extends en{constructor(t=[],e=Ms,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ed extends Rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new cu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hi(5,5,5),r=new Ve({name:"CubemapFromEquirect",uniforms:ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:ai});r.uniforms.tEquirect.value=e;const o=new kt(s,r),a=e.minFilter;return e.minFilter===Bi&&(e.minFilter=Bn),new td(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class ae extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}}const nd={type:"move"};class fa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(nd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ae;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class $l{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new St(t),this.density=e}clone(){return new $l(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class id extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class sd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=_l,this.updateRanges=[],this.version=0,this.uuid=li()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=li()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=li()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const an=new I;class Ro{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=kn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ve(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=kn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=kn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=kn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=kn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array),s=ve(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array),s=ve(s,this.array),r=ve(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ro(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Yl extends Mi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ls;const Gs=new I,cs=new I,hs=new I,us=new rt,Vs=new rt,hu=new ge,kr=new I,Ws=new I,Br=new I,kc=new rt,da=new rt,Bc=new rt;class uu extends Te{constructor(t=new Yl){if(super(),this.isSprite=!0,this.type="Sprite",ls===void 0){ls=new ye;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new sd(e,5);ls.setIndex([0,1,2,0,2,3]),ls.setAttribute("position",new Ro(i,3,0,!1)),ls.setAttribute("uv",new Ro(i,2,3,!1))}this.geometry=ls,this.material=t,this.center=new rt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cs.setFromMatrixScale(this.matrixWorld),hu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),hs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cs.multiplyScalar(-hs.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;zr(kr.set(-.5,-.5,0),hs,o,cs,s,r),zr(Ws.set(.5,-.5,0),hs,o,cs,s,r),zr(Br.set(.5,.5,0),hs,o,cs,s,r),kc.set(0,0),da.set(1,0),Bc.set(1,1);let a=t.ray.intersectTriangle(kr,Ws,Br,!1,Gs);if(a===null&&(zr(Ws.set(-.5,.5,0),hs,o,cs,s,r),da.set(0,1),a=t.ray.intersectTriangle(kr,Br,Ws,!1,Gs),a===null))return;const l=t.ray.origin.distanceTo(Gs);l<t.near||l>t.far||e.push({distance:l,point:Gs.clone(),uv:Tn.getInterpolation(Gs,kr,Ws,Br,kc,da,Bc,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function zr(n,t,e,i,s,r){us.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Vs.x=r*us.x-s*us.y,Vs.y=s*us.x+r*us.y):Vs.copy(us),n.copy(t),n.x+=Vs.x,n.y+=Vs.y,n.applyMatrix4(hu)}class rd extends en{constructor(t=null,e=1,i=1,s,r,o,a,l,c=vn,h=vn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zc extends Ke{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const fs=new ge,Hc=new ge,Hr=[],Gc=new Xi,od=new ge,Xs=new kt,qs=new qi;class Ai extends kt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,od)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,fs),Gc.copy(t.boundingBox).applyMatrix4(fs),this.boundingBox.union(Gc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,fs),qs.copy(t.boundingSphere).applyMatrix4(fs),this.boundingSphere.union(qs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Xs.geometry=this.geometry,Xs.material=this.material,Xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qs.copy(this.boundingSphere),qs.applyMatrix4(i),t.ray.intersectsSphere(qs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fs),Hc.multiplyMatrices(i,fs),Xs.matrixWorld=Hc,Xs.raycast(t,Hr);for(let o=0,a=Hr.length;o<a;o++){const l=Hr[o];l.instanceId=r,l.object=this,e.push(l)}Hr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new zc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new rd(new Float32Array(s*this.count),s,this.count,Hl,zn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const pa=new I,ad=new I,ld=new ne;class Di{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=pa.subVectors(i,e).cross(ad.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(pa),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||ld.getNormalMatrix(t),s=this.coplanarPoint(pa).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ri=new qi,cd=new rt(.5,.5),Gr=new I;class jl{constructor(t=new Di,e=new Di,i=new Di,s=new Di,r=new Di,o=new Di){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Hn,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],_=r[12],y=r[13],v=r[14],w=r[15];if(s[0].setComponents(c-o,d-h,m-p,w-_).normalize(),s[1].setComponents(c+o,d+h,m+p,w+_).normalize(),s[2].setComponents(c+a,d+u,m+x,w+y).normalize(),s[3].setComponents(c-a,d-u,m-x,w-y).normalize(),i)s[4].setComponents(l,f,g,v).normalize(),s[5].setComponents(c-l,d-f,m-g,w-v).normalize();else if(s[4].setComponents(c-l,d-f,m-g,w-v).normalize(),e===Hn)s[5].setComponents(c+l,d+f,m+g,w+v).normalize();else if(e===To)s[5].setComponents(l,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(t){Ri.center.set(0,0,0);const e=cd.distanceTo(t.center);return Ri.radius=.7071067811865476+e,Ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Gr.x=s.normal.x>0?t.max.x:t.min.x,Gr.y=s.normal.y>0?t.max.y:t.min.y,Gr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ml extends Mi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new St(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Co=new I,Po=new I,Vc=new ge,$s=new Oo,Vr=new qi,ma=new I,Wc=new I;class hd extends Te{constructor(t=new ye,e=new Ml){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Co.fromBufferAttribute(e,s-1),Po.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Co.distanceTo(Po);t.setAttribute("lineDistance",new te(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Vr.copy(i.boundingSphere),Vr.applyMatrix4(s),Vr.radius+=r,t.ray.intersectsSphere(Vr)===!1)return;Vc.copy(s).invert(),$s.copy(t.ray).applyMatrix4(Vc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){const m=h.getX(x),_=h.getX(x+1),y=Wr(this,t,$s,l,m,_,x);y&&e.push(y)}if(this.isLineLoop){const x=h.getX(p-1),g=h.getX(d),m=Wr(this,t,$s,l,x,g,p-1);m&&e.push(m)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){const m=Wr(this,t,$s,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){const x=Wr(this,t,$s,l,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Wr(n,t,e,i,s,r,o){const a=n.geometry.attributes.position;if(Co.fromBufferAttribute(a,s),Po.fromBufferAttribute(a,r),e.distanceSqToSegment(Co,Po,ma,Wc)>i)return;ma.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ma);if(!(c<t.near||c>t.far))return{distance:c,point:Wc.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}class Io extends Mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Xc=new ge,Sl=new Oo,Xr=new qi,qr=new I;class bl extends Te{constructor(t=new ye,e=new Io){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xr.copy(i.boundingSphere),Xr.applyMatrix4(s),Xr.radius+=r,t.ray.intersectsSphere(Xr)===!1)return;Xc.copy(s).invert(),Sl.copy(t.ray).applyMatrix4(Xc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,x=d;p<x;p++){const g=c.getX(p);qr.fromBufferAttribute(u,g),qc(qr,g,l,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,x=d;p<x;p++)qr.fromBufferAttribute(u,p),qc(qr,p,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function qc(n,t,e,i,s,r,o){const a=Sl.distanceSqToPoint(n);if(a<e){const l=new I;Sl.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Ps extends en{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fu extends en{constructor(t,e,i=Gi,s,r,o,a=vn,l=vn,c,h=sr,u=1){if(h!==sr&&h!==rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class du extends en{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Kl extends ye{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new I,h=new rt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(a,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ne extends ye{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let p=0;const x=[],g=i/2;let m=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(d,2));function _(){const v=new I,w=new I;let T=0;const A=(e-t)/i;for(let C=0;C<=r;C++){const b=[],M=C/r,L=M*(e-t)+t;for(let k=0;k<=s;k++){const V=k/s,Z=V*l+a,X=Math.sin(Z),Y=Math.cos(Z);w.x=L*X,w.y=-M*i+g,w.z=L*Y,u.push(w.x,w.y,w.z),v.set(X,A,Y).normalize(),f.push(v.x,v.y,v.z),d.push(V,1-M),b.push(p++)}x.push(b)}for(let C=0;C<s;C++)for(let b=0;b<r;b++){const M=x[b][C],L=x[b+1][C],k=x[b+1][C+1],V=x[b][C+1];(t>0||b!==0)&&(h.push(M,L,V),T+=3),(e>0||b!==r-1)&&(h.push(L,k,V),T+=3)}c.addGroup(m,T,0),m+=T}function y(v){const w=p,T=new rt,A=new I;let C=0;const b=v===!0?t:e,M=v===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),p++;const L=p;for(let k=0;k<=s;k++){const Z=k/s*l+a,X=Math.cos(Z),Y=Math.sin(Z);A.x=b*Y,A.y=g*M,A.z=b*X,u.push(A.x,A.y,A.z),f.push(0,M,0),T.x=X*.5+.5,T.y=Y*.5*M+.5,d.push(T.x,T.y),p++}for(let k=0;k<s;k++){const V=w+k,Z=L+k;v===!0?h.push(Z,Z+1,V):h.push(Z+1,Z,V),C+=3}c.addGroup(m,C,v===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ne(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Is extends Ne{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Is(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class dr extends ye{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const y=new I,v=new I,w=new I;for(let T=0;T<e.length;T+=3)d(e[T+0],y),d(e[T+1],v),d(e[T+2],w),l(y,v,w,_)}function l(_,y,v,w){const T=w+1,A=[];for(let C=0;C<=T;C++){A[C]=[];const b=_.clone().lerp(v,C/T),M=y.clone().lerp(v,C/T),L=T-C;for(let k=0;k<=L;k++)k===0&&C===T?A[C][k]=b:A[C][k]=b.clone().lerp(M,k/L)}for(let C=0;C<T;C++)for(let b=0;b<2*(T-C)-1;b++){const M=Math.floor(b/2);b%2===0?(f(A[C][M+1]),f(A[C+1][M]),f(A[C][M])):(f(A[C][M+1]),f(A[C+1][M+1]),f(A[C+1][M]))}}function c(_){const y=new I;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(_),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){const _=new I;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];const v=g(_)/2/Math.PI+.5,w=m(_)/Math.PI+.5;o.push(v,1-w)}p(),u()}function u(){for(let _=0;_<o.length;_+=6){const y=o[_+0],v=o[_+2],w=o[_+4],T=Math.max(y,v,w),A=Math.min(y,v,w);T>.9&&A<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),w<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,y){const v=_*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function p(){const _=new I,y=new I,v=new I,w=new I,T=new rt,A=new rt,C=new rt;for(let b=0,M=0;b<r.length;b+=9,M+=6){_.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),T.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),w.copy(_).add(y).add(v).divideScalar(3);const L=g(w);x(T,M+0,_,L),x(A,M+2,y,L),x(C,M+4,v,L)}}function x(_,y,v,w){w<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=w/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dr(t.vertices,t.indices,t.radius,t.details)}}class Zl extends dr{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Zl(t.radius,t.detail)}}class qn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new rt:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new I,s=[],r=[],o=[],a=new I,l=new ge;for(let d=0;d<=t;d++){const p=d/t;s[d]=this.getTangentAt(p,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(se(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(se(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Jl extends qn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new rt){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ud extends Jl{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ql(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const $r=new I,ga=new Ql,xa=new Ql,va=new Ql;class pu extends qn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new I){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:($r.subVectors(s[0],s[1]).add(s[0]),c=$r);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:($r.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$r),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),ga.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,g),xa.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,g),va.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(ga.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),xa.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),va.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(ga.calc(l),xa.calc(l),va.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function $c(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function fd(n,t){const e=1-n;return e*e*t}function dd(n,t){return 2*(1-n)*n*t}function pd(n,t){return n*n*t}function tr(n,t,e,i){return fd(n,t)+dd(n,e)+pd(n,i)}function md(n,t){const e=1-n;return e*e*e*t}function gd(n,t){const e=1-n;return 3*e*e*n*t}function xd(n,t){return 3*(1-n)*n*n*t}function vd(n,t){return n*n*n*t}function er(n,t,e,i,s){return md(n,t)+gd(n,e)+xd(n,i)+vd(n,s)}class mu extends qn{constructor(t=new rt,e=new rt,i=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new rt){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(er(t,s.x,r.x,o.x,a.x),er(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class _d extends qn{constructor(t=new I,e=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new I){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(er(t,s.x,r.x,o.x,a.x),er(t,s.y,r.y,o.y,a.y),er(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class gu extends qn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yd extends qn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xu extends qn{constructor(t=new rt,e=new rt,i=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new rt){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(tr(t,s.x,r.x,o.x),tr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Md extends qn{constructor(t=new I,e=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new I){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(tr(t,s.x,r.x,o.x),tr(t,s.y,r.y,o.y),tr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vu extends qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set($c(a,l.x,c.x,h.x,u.x),$c(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new rt().fromArray(s))}return this}}var wl=Object.freeze({__proto__:null,ArcCurve:ud,CatmullRomCurve3:pu,CubicBezierCurve:mu,CubicBezierCurve3:_d,EllipseCurve:Jl,LineCurve:gu,LineCurve3:yd,QuadraticBezierCurve:xu,QuadraticBezierCurve3:Md,SplineCurve:vu});class Sd extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wl[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new wl[s.type]().fromJSON(s))}return this}}class El extends Sd{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new gu(this.currentPoint.clone(),new rt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new xu(this.currentPoint.clone(),new rt(t,e),new rt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new mu(this.currentPoint.clone(),new rt(t,e),new rt(i,s),new rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new vu(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){const c=new Jl(t,e,i,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class _u extends El{constructor(t){super(t),this.uuid=li(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new El().fromJSON(s))}return this}}function bd(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=yu(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Rd(n,t,r,e)),n.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){const d=n[f],p=n[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return lr(r,o,e,a,l,c,0),o}function yu(n,t,e,i,s){let r;if(s===Bd(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Yc(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Yc(o/i|0,n[o],n[o+1],r);return r&&Es(r,r.next)&&(hr(r),r=r.next),r}function Vi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Es(e,e.next)||Pe(e.prev,e,e.next)===0)){if(hr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function lr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Dd(n,i,s,r);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(r?Ed(n,i,s,r):wd(n)){t.push(l.i,n.i,c.i),hr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Td(Vi(n),t),lr(n,t,e,i,s,r,2)):o===2&&Ad(n,t,e,i,s,r):lr(Vi(n),t,e,i,s,r,1);break}}}function wd(n){const t=n.prev,e=n,i=n.next;if(Pe(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c);let p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Zs(s,a,r,l,o,c,p.x,p.y)&&Pe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ed(n,t,e,i){const s=n.prev,r=n,o=n.next;if(Pe(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),x=Math.max(a,l,c),g=Math.max(h,u,f),m=Tl(d,p,t,e,i),_=Tl(x,g,t,e,i);let y=n.prevZ,v=n.nextZ;for(;y&&y.z>=m&&v&&v.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Zs(a,h,l,u,c,f,y.x,y.y)&&Pe(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&Zs(a,h,l,u,c,f,v.x,v.y)&&Pe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Zs(a,h,l,u,c,f,y.x,y.y)&&Pe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&Zs(a,h,l,u,c,f,v.x,v.y)&&Pe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Td(n,t){let e=n;do{const i=e.prev,s=e.next.next;!Es(i,s)&&Su(i,e,e.next,s)&&cr(i,s)&&cr(s,i)&&(t.push(i.i,e.i,s.i),hr(e),hr(e.next),e=n=s),e=e.next}while(e!==n);return Vi(e)}function Ad(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Od(o,a)){let l=bu(o,a);o=Vi(o,o.next),l=Vi(l,l.next),lr(o,t,e,i,s,r,0),lr(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Rd(n,t,e,i){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=yu(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Nd(c))}s.sort(Cd);for(let r=0;r<s.length;r++)e=Pd(s[r],e);return e}function Cd(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Pd(n,t){const e=Id(n,t);if(!e)return t;const i=bu(e,n);return Vi(i,i.next),Vi(e,e.next)}function Id(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,o;if(Es(n,e))return e;do{if(Es(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Mu(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){const u=Math.abs(s-e.y)/(i-e.x);cr(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Ld(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Ld(n,t){return Pe(n.prev,n,t.prev)<0&&Pe(t.next,n,n.next)<0}function Dd(n,t,e,i){let s=n;do s.z===0&&(s.z=Tl(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Ud(s)}function Ud(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Tl(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Nd(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Mu(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Zs(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Mu(n,t,e,i,s,r,o,a)}function Od(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Fd(n,t)&&(cr(n,t)&&cr(t,n)&&kd(n,t)&&(Pe(n.prev,n,t.prev)||Pe(n,t.prev,t))||Es(n,t)&&Pe(n.prev,n,n.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Es(n,t){return n.x===t.x&&n.y===t.y}function Su(n,t,e,i){const s=jr(Pe(n,t,e)),r=jr(Pe(n,t,i)),o=jr(Pe(e,i,n)),a=jr(Pe(e,i,t));return!!(s!==r&&o!==a||s===0&&Yr(n,e,t)||r===0&&Yr(n,i,t)||o===0&&Yr(e,n,i)||a===0&&Yr(e,t,i))}function Yr(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function jr(n){return n>0?1:n<0?-1:0}function Fd(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Su(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function cr(n,t){return Pe(n.prev,n,n.next)<0?Pe(n,t,n.next)>=0&&Pe(n,n.prev,t)>=0:Pe(n,t,n.prev)<0||Pe(n,n.next,t)<0}function kd(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function bu(n,t){const e=Al(n.i,n.x,n.y),i=Al(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Yc(n,t,e,i){const s=Al(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function hr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Al(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bd(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class zd{static triangulate(t,e,i=2){return bd(t,e,i)}}class ms{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return ms.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];jc(t),Kc(i,t);let o=t.length;e.forEach(jc);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Kc(i,e[l]);const a=zd.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function jc(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Kc(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class tc extends ye{constructor(t=new _u([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new te(s,3)),this.setAttribute("uv",new te(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Hd;let y,v=!1,w,T,A,C;m&&(y=m.getSpacedPoints(h),v=!0,f=!1,w=m.computeFrenetFrames(h,!1),T=new I,A=new I,C=new I),f||(g=0,d=0,p=0,x=0);const b=a.extractPoints(c);let M=b.shape;const L=b.holes;if(!ms.isClockWise(M)){M=M.reverse();for(let j=0,Q=L.length;j<Q;j++){const et=L[j];ms.isClockWise(et)&&(L[j]=et.reverse())}}function V(j){const et=10000000000000001e-36;let G=j[0];for(let gt=1;gt<=j.length;gt++){const dt=gt%j.length,pt=j[dt],Wt=pt.x-G.x,Yt=pt.y-G.y,R=Wt*Wt+Yt*Yt,S=Math.max(Math.abs(pt.x),Math.abs(pt.y),Math.abs(G.x),Math.abs(G.y)),H=et*S*S;if(R<=H){j.splice(dt,1),gt--;continue}G=pt}}V(M),L.forEach(V);const Z=L.length,X=M;for(let j=0;j<Z;j++){const Q=L[j];M=M.concat(Q)}function Y(j,Q,et){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(Q,et)}const st=M.length;function F(j,Q,et){let G,gt,dt;const pt=j.x-Q.x,Wt=j.y-Q.y,Yt=et.x-j.x,R=et.y-j.y,S=pt*pt+Wt*Wt,H=pt*R-Wt*Yt;if(Math.abs(H)>Number.EPSILON){const K=Math.sqrt(S),ht=Math.sqrt(Yt*Yt+R*R),J=Q.x-Wt/K,Ut=Q.y+pt/K,yt=et.x-R/ht,Nt=et.y+Yt/ht,Lt=((yt-J)*R-(Nt-Ut)*Yt)/(pt*R-Wt*Yt);G=J+pt*Lt-j.x,gt=Ut+Wt*Lt-j.y;const mt=G*G+gt*gt;if(mt<=2)return new rt(G,gt);dt=Math.sqrt(mt/2)}else{let K=!1;pt>Number.EPSILON?Yt>Number.EPSILON&&(K=!0):pt<-Number.EPSILON?Yt<-Number.EPSILON&&(K=!0):Math.sign(Wt)===Math.sign(R)&&(K=!0),K?(G=-Wt,gt=pt,dt=Math.sqrt(S)):(G=pt,gt=Wt,dt=Math.sqrt(S/2))}return new rt(G/dt,gt/dt)}const tt=[];for(let j=0,Q=X.length,et=Q-1,G=j+1;j<Q;j++,et++,G++)et===Q&&(et=0),G===Q&&(G=0),tt[j]=F(X[j],X[et],X[G]);const ot=[];let ut,at=tt.concat();for(let j=0,Q=Z;j<Q;j++){const et=L[j];ut=[];for(let G=0,gt=et.length,dt=gt-1,pt=G+1;G<gt;G++,dt++,pt++)dt===gt&&(dt=0),pt===gt&&(pt=0),ut[G]=F(et[G],et[dt],et[pt]);ot.push(ut),at=at.concat(ut)}let ft;if(g===0)ft=ms.triangulateShape(X,L);else{const j=[],Q=[];for(let et=0;et<g;et++){const G=et/g,gt=d*Math.cos(G*Math.PI/2),dt=p*Math.sin(G*Math.PI/2)+x;for(let pt=0,Wt=X.length;pt<Wt;pt++){const Yt=Y(X[pt],tt[pt],dt);it(Yt.x,Yt.y,-gt),G===0&&j.push(Yt)}for(let pt=0,Wt=Z;pt<Wt;pt++){const Yt=L[pt];ut=ot[pt];const R=[];for(let S=0,H=Yt.length;S<H;S++){const K=Y(Yt[S],ut[S],dt);it(K.x,K.y,-gt),G===0&&R.push(K)}G===0&&Q.push(R)}}ft=ms.triangulateShape(j,Q)}const At=ft.length,bt=p+x;for(let j=0;j<st;j++){const Q=f?Y(M[j],at[j],bt):M[j];v?(A.copy(w.normals[0]).multiplyScalar(Q.x),T.copy(w.binormals[0]).multiplyScalar(Q.y),C.copy(y[0]).add(A).add(T),it(C.x,C.y,C.z)):it(Q.x,Q.y,0)}for(let j=1;j<=h;j++)for(let Q=0;Q<st;Q++){const et=f?Y(M[Q],at[Q],bt):M[Q];v?(A.copy(w.normals[j]).multiplyScalar(et.x),T.copy(w.binormals[j]).multiplyScalar(et.y),C.copy(y[j]).add(A).add(T),it(C.x,C.y,C.z)):it(et.x,et.y,u/h*j)}for(let j=g-1;j>=0;j--){const Q=j/g,et=d*Math.cos(Q*Math.PI/2),G=p*Math.sin(Q*Math.PI/2)+x;for(let gt=0,dt=X.length;gt<dt;gt++){const pt=Y(X[gt],tt[gt],G);it(pt.x,pt.y,u+et)}for(let gt=0,dt=L.length;gt<dt;gt++){const pt=L[gt];ut=ot[gt];for(let Wt=0,Yt=pt.length;Wt<Yt;Wt++){const R=Y(pt[Wt],ut[Wt],G);v?it(R.x,R.y+y[h-1].y,y[h-1].x+et):it(R.x,R.y,u+et)}}}D(),U();function D(){const j=s.length/3;if(f){let Q=0,et=st*Q;for(let G=0;G<At;G++){const gt=ft[G];ct(gt[2]+et,gt[1]+et,gt[0]+et)}Q=h+g*2,et=st*Q;for(let G=0;G<At;G++){const gt=ft[G];ct(gt[0]+et,gt[1]+et,gt[2]+et)}}else{for(let Q=0;Q<At;Q++){const et=ft[Q];ct(et[2],et[1],et[0])}for(let Q=0;Q<At;Q++){const et=ft[Q];ct(et[0]+st*h,et[1]+st*h,et[2]+st*h)}}i.addGroup(j,s.length/3-j,0)}function U(){const j=s.length/3;let Q=0;W(X,Q),Q+=X.length;for(let et=0,G=L.length;et<G;et++){const gt=L[et];W(gt,Q),Q+=gt.length}i.addGroup(j,s.length/3-j,1)}function W(j,Q){let et=j.length;for(;--et>=0;){const G=et;let gt=et-1;gt<0&&(gt=j.length-1);for(let dt=0,pt=h+g*2;dt<pt;dt++){const Wt=st*dt,Yt=st*(dt+1),R=Q+G+Wt,S=Q+gt+Wt,H=Q+gt+Yt,K=Q+G+Yt;Et(R,S,H,K)}}}function it(j,Q,et){l.push(j),l.push(Q),l.push(et)}function ct(j,Q,et){Bt(j),Bt(Q),Bt(et);const G=s.length/3,gt=_.generateTopUV(i,s,G-3,G-2,G-1);P(gt[0]),P(gt[1]),P(gt[2])}function Et(j,Q,et,G){Bt(j),Bt(Q),Bt(G),Bt(Q),Bt(et),Bt(G);const gt=s.length/3,dt=_.generateSideWallUV(i,s,gt-6,gt-3,gt-2,gt-1);P(dt[0]),P(dt[1]),P(dt[3]),P(dt[1]),P(dt[2]),P(dt[3])}function Bt(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function P(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Gd(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new wl[s.type]().fromJSON(s)),new tc(i,t.options)}}const Hd={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new rt(r,o),new rt(a,l),new rt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new rt(o,1-l),new rt(c,1-u),new rt(f,1-p),new rt(x,1-m)]:[new rt(a,1-l),new rt(h,1-u),new rt(d,1-p),new rt(g,1-m)]}};function Gd(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ec extends dr{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ec(t.radius,t.detail)}}class nc extends ye{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=se(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,u=new I,f=new rt,d=new I,p=new I,x=new I;let g=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let _=0;_<=e;_++){const y=i+_*h*s,v=Math.sin(y),w=Math.cos(y);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*v,u.y=t[T].y,u.z=t[T].x*w,o.push(u.x,u.y,u.z),f.x=_/e,f.y=T/(t.length-1),a.push(f.x,f.y);const A=l[3*T+0]*v,C=l[3*T+1],b=l[3*T+0]*w;c.push(A,C,b)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){const v=y+_*t.length,w=v,T=v+t.length,A=v+t.length+1,C=v+1;r.push(w,T,C),r.push(A,C,T)}this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("uv",new te(a,2)),this.setAttribute("normal",new te(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nc(t.points,t.segments,t.phiStart,t.phiLength)}}class ur extends dr{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ur(t.radius,t.detail)}}class $i extends ye{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){const _=m*f-o;for(let y=0;y<c;y++){const v=y*u-r;p.push(v,-_,0),x.push(0,0,1),g.push(y/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){const y=_+c*m,v=_+c*(m+1),w=_+1+c*(m+1),T=_+1+c*m;d.push(y,v,T),d.push(v,w,T)}this.setIndex(d),this.setAttribute("position",new te(p,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $i(t.width,t.height,t.widthSegments,t.heightSegments)}}class oi extends ye{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let u=t;const f=(e-t)/s,d=new I,p=new rt;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){const m=r+g/i*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<s;x++){const g=x*(i+1);for(let m=0;m<i;m++){const _=m+g,y=_,v=_+i+1,w=_+i+2,T=_+1;a.push(y,v,T),a.push(v,w,T)}}this.setIndex(a),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oi(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class An extends ye{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new I,f=new I,d=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){const _=[],y=m/i;let v=0;m===0&&o===0?v=.5/e:m===i&&l===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){const T=w/e;u.x=-t*Math.cos(s+T*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+T*r)*Math.sin(o+y*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(T+v,1-y),_.push(c++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){const y=h[m][_+1],v=h[m][_],w=h[m+1][_],T=h[m+1][_+1];(m!==0||o>0)&&d.push(y,v,T),(m!==i-1||l<Math.PI)&&d.push(v,w,T)}this.setIndex(d),this.setAttribute("position",new te(p,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new An(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ke extends ye{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new I,u=new I,f=new I;for(let d=0;d<=i;d++)for(let p=0;p<=s;p++){const x=p/s*r,g=d/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(p/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let p=1;p<=s;p++){const x=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,_=(s+1)*d+p;o.push(x,g,_),o.push(g,m,_)}this.setIndex(o),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Vd extends Ve{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class He extends Mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tu,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Wd extends He{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return se(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new St(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new St(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new St(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Xd extends Mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class qd extends Mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class ic extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new St(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class $d extends ic{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const _a=new ge,Zc=new I,Jc=new I;class Yd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jl,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Zc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zc),Jc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Jc),e.updateMatrixWorld(),_a.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_a,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(_a)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class sc extends lu{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class jd extends Yd{constructor(){super(new sc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Qc extends ic{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new jd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Kd extends ic{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Zd extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Jd{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const th=new ge;class Qd{constructor(t,e,i=0,s=1/0){this.ray=new Oo(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ql,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return th.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(th),this}intersectObject(t,e=!0,i=[]){return Rl(t,this,i,e),i.sort(eh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Rl(t[s],this,i,e);return i.sort(eh),i}}function eh(n,t){return n.distance-t.distance}function Rl(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)Rl(r[o],t,e,!0)}}function nh(n,t,e,i){const s=tp(i);switch(e){case Zh:return n*t;case Hl:return n*t/s.components*s.byteLength;case Gl:return n*t/s.components*s.byteLength;case Qh:return n*t*2/s.components*s.byteLength;case Vl:return n*t*2/s.components*s.byteLength;case Jh:return n*t*3/s.components*s.byteLength;case Dn:return n*t*4/s.components*s.byteLength;case Wl:return n*t*4/s.components*s.byteLength;case po:case mo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case go:case xo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case qa:case Ya:return Math.max(n,16)*Math.max(t,8)/4;case Xa:case $a:return Math.max(n,8)*Math.max(t,8)/2;case ja:case Ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case tl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case el:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case nl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case il:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case sl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case rl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ol:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case al:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ll:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case cl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case hl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ul:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case fl:case dl:case pl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ml:case gl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case xl:case vl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function tp(n){switch(n){case Wn:case $h:return{byteLength:1,components:1};case nr:case Yh:case Vn:return{byteLength:2,components:1};case Bl:case zl:return{byteLength:2,components:4};case Gi:case kl:case zn:return{byteLength:4,components:1};case jh:case Kh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ul}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ul);function wu(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function ep(n){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const x=u[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var np=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ip=`#ifdef USE_ALPHAHASH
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
#endif`,sp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,op=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ap=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lp=`#ifdef USE_AOMAP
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
#endif`,cp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hp=`#ifdef USE_BATCHING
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
#endif`,up=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mp=`#ifdef USE_IRIDESCENCE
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
#endif`,gp=`#ifdef USE_BUMPMAP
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
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ep=`#define PI 3.141592653589793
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
} // validated`,Tp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ap=`vec3 transformedNormal = objectNormal;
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
#endif`,Rp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ip=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Up=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Op=`#ifdef USE_ENVMAP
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
#endif`,Fp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kp=`#ifdef USE_ENVMAP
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
#endif`,Bp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vp=`#ifdef USE_GRADIENTMAP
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
}`,Wp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$p=`uniform bool receiveShadow;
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
#endif`,Yp=`#ifdef USE_ENVMAP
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
#endif`,jp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qp=`PhysicalMaterial material;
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
#endif`,t0=`struct PhysicalMaterial {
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
}`,e0=`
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
#endif`,n0=`#if defined( RE_IndirectDiffuse )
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
#endif`,i0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,r0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,l0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,u0=`#if defined( USE_POINTS_UV )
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
#endif`,f0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,d0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,p0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,m0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,g0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x0=`#ifdef USE_MORPHTARGETS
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
#endif`,v0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,y0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,M0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,w0=`#ifdef USE_NORMALMAP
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
#endif`,E0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,T0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,A0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,R0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,C0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,I0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,L0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,D0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,N0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,O0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,F0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,z0=`float getShadowMask() {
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
}`,H0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,G0=`#ifdef USE_SKINNING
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
#endif`,V0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,W0=`#ifdef USE_SKINNING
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
#endif`,X0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,q0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Y0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,j0=`#ifdef USE_TRANSMISSION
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
#endif`,K0=`#ifdef USE_TRANSMISSION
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const em=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nm=`uniform sampler2D t2D;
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
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,om=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`#include <common>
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
}`,lm=`#if DEPTH_PACKING == 3200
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
}`,cm=`#define DISTANCE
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
}`,hm=`#define DISTANCE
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
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dm=`uniform float scale;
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
}`,pm=`uniform vec3 diffuse;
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
}`,mm=`#include <common>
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
}`,gm=`uniform vec3 diffuse;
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
}`,xm=`#define LAMBERT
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
}`,vm=`#define LAMBERT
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
}`,_m=`#define MATCAP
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
}`,ym=`#define MATCAP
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
}`,Mm=`#define NORMAL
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
}`,Sm=`#define NORMAL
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
}`,bm=`#define PHONG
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
}`,wm=`#define PHONG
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
}`,Em=`#define STANDARD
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
}`,Tm=`#define STANDARD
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
}`,Am=`#define TOON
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
}`,Rm=`#define TOON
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
}`,Cm=`uniform float size;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Im=`#include <common>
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
}`,Lm=`uniform vec3 color;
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
}`,Dm=`uniform float rotation;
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
}`,Um=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:np,alphahash_pars_fragment:ip,alphamap_fragment:sp,alphamap_pars_fragment:rp,alphatest_fragment:op,alphatest_pars_fragment:ap,aomap_fragment:lp,aomap_pars_fragment:cp,batching_pars_vertex:hp,batching_vertex:up,begin_vertex:fp,beginnormal_vertex:dp,bsdfs:pp,iridescence_fragment:mp,bumpmap_pars_fragment:gp,clipping_planes_fragment:xp,clipping_planes_pars_fragment:vp,clipping_planes_pars_vertex:_p,clipping_planes_vertex:yp,color_fragment:Mp,color_pars_fragment:Sp,color_pars_vertex:bp,color_vertex:wp,common:Ep,cube_uv_reflection_fragment:Tp,defaultnormal_vertex:Ap,displacementmap_pars_vertex:Rp,displacementmap_vertex:Cp,emissivemap_fragment:Pp,emissivemap_pars_fragment:Ip,colorspace_fragment:Lp,colorspace_pars_fragment:Dp,envmap_fragment:Up,envmap_common_pars_fragment:Np,envmap_pars_fragment:Op,envmap_pars_vertex:Fp,envmap_physical_pars_fragment:Yp,envmap_vertex:kp,fog_vertex:Bp,fog_pars_vertex:zp,fog_fragment:Hp,fog_pars_fragment:Gp,gradientmap_pars_fragment:Vp,lightmap_pars_fragment:Wp,lights_lambert_fragment:Xp,lights_lambert_pars_fragment:qp,lights_pars_begin:$p,lights_toon_fragment:jp,lights_toon_pars_fragment:Kp,lights_phong_fragment:Zp,lights_phong_pars_fragment:Jp,lights_physical_fragment:Qp,lights_physical_pars_fragment:t0,lights_fragment_begin:e0,lights_fragment_maps:n0,lights_fragment_end:i0,logdepthbuf_fragment:s0,logdepthbuf_pars_fragment:r0,logdepthbuf_pars_vertex:o0,logdepthbuf_vertex:a0,map_fragment:l0,map_pars_fragment:c0,map_particle_fragment:h0,map_particle_pars_fragment:u0,metalnessmap_fragment:f0,metalnessmap_pars_fragment:d0,morphinstance_vertex:p0,morphcolor_vertex:m0,morphnormal_vertex:g0,morphtarget_pars_vertex:x0,morphtarget_vertex:v0,normal_fragment_begin:_0,normal_fragment_maps:y0,normal_pars_fragment:M0,normal_pars_vertex:S0,normal_vertex:b0,normalmap_pars_fragment:w0,clearcoat_normal_fragment_begin:E0,clearcoat_normal_fragment_maps:T0,clearcoat_pars_fragment:A0,iridescence_pars_fragment:R0,opaque_fragment:C0,packing:P0,premultiplied_alpha_fragment:I0,project_vertex:L0,dithering_fragment:D0,dithering_pars_fragment:U0,roughnessmap_fragment:N0,roughnessmap_pars_fragment:O0,shadowmap_pars_fragment:F0,shadowmap_pars_vertex:k0,shadowmap_vertex:B0,shadowmask_pars_fragment:z0,skinbase_vertex:H0,skinning_pars_vertex:G0,skinning_vertex:V0,skinnormal_vertex:W0,specularmap_fragment:X0,specularmap_pars_fragment:q0,tonemapping_fragment:$0,tonemapping_pars_fragment:Y0,transmission_fragment:j0,transmission_pars_fragment:K0,uv_pars_fragment:Z0,uv_pars_vertex:J0,uv_vertex:Q0,worldpos_vertex:tm,background_vert:em,background_frag:nm,backgroundCube_vert:im,backgroundCube_frag:sm,cube_vert:rm,cube_frag:om,depth_vert:am,depth_frag:lm,distanceRGBA_vert:cm,distanceRGBA_frag:hm,equirect_vert:um,equirect_frag:fm,linedashed_vert:dm,linedashed_frag:pm,meshbasic_vert:mm,meshbasic_frag:gm,meshlambert_vert:xm,meshlambert_frag:vm,meshmatcap_vert:_m,meshmatcap_frag:ym,meshnormal_vert:Mm,meshnormal_frag:Sm,meshphong_vert:bm,meshphong_frag:wm,meshphysical_vert:Em,meshphysical_frag:Tm,meshtoon_vert:Am,meshtoon_frag:Rm,points_vert:Cm,points_frag:Pm,shadow_vert:Im,shadow_frag:Lm,sprite_vert:Dm,sprite_frag:Um},wt={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},On={basic:{uniforms:ln([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:ln([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new St(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:ln([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:ln([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:ln([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new St(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:ln([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:ln([wt.points,wt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:ln([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:ln([wt.common,wt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:ln([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:ln([wt.sprite,wt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:ln([wt.common,wt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:ln([wt.lights,wt.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};On.physical={uniforms:ln([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const Kr={r:0,b:0,g:0},Ci=new Xn,Nm=new ge;function Om(n,t,e,i,s,r,o){const a=new St(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function p(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1;const w=p(y);w===null?m(a,l):w&&w.isColor&&(m(w,1),v=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,v){const w=p(v);w&&(w.isCubeTexture||w.mapping===No)?(h===void 0&&(h=new kt(new hi(1,1,1),new Ve({name:"BackgroundCubeMaterial",uniforms:ws(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ci.copy(v.backgroundRotation),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Nm.makeRotationFromEuler(Ci)),h.material.toneMapped=ce.getTransfer(w.colorSpace)!==pe,(u!==w||f!==w.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,d=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new kt(new $i(2,2),new Ve({name:"BackgroundMaterial",uniforms:ws(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ce.getTransfer(w.colorSpace)!==pe,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=w,f=w.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,v){y.getRGB(Kr,au(n)),i.buffers.color.setClear(Kr.r,Kr.g,Kr.b,v,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:x,addToRenderList:g,dispose:_}}function Fm(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function a(M,L,k,V,Z){let X=!1;const Y=u(V,k,L);r!==Y&&(r=Y,c(r.object)),X=d(M,V,k,Z),X&&p(M,V,k,Z),Z!==null&&t.update(Z,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,v(M,L,k,V),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,L,k){const V=k.wireframe===!0;let Z=i[M.id];Z===void 0&&(Z={},i[M.id]=Z);let X=Z[L.id];X===void 0&&(X={},Z[L.id]=X);let Y=X[V];return Y===void 0&&(Y=f(l()),X[V]=Y),Y}function f(M){const L=[],k=[],V=[];for(let Z=0;Z<e;Z++)L[Z]=0,k[Z]=0,V[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:V,object:M,attributes:{},index:null}}function d(M,L,k,V){const Z=r.attributes,X=L.attributes;let Y=0;const st=k.getAttributes();for(const F in st)if(st[F].location>=0){const ot=Z[F];let ut=X[F];if(ut===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(ut=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(ut=M.instanceColor)),ot===void 0||ot.attribute!==ut||ut&&ot.data!==ut.data)return!0;Y++}return r.attributesNum!==Y||r.index!==V}function p(M,L,k,V){const Z={},X=L.attributes;let Y=0;const st=k.getAttributes();for(const F in st)if(st[F].location>=0){let ot=X[F];ot===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor));const ut={};ut.attribute=ot,ot&&ot.data&&(ut.data=ot.data),Z[F]=ut,Y++}r.attributes=Z,r.attributesNum=Y,r.index=V}function x(){const M=r.newAttributes;for(let L=0,k=M.length;L<k;L++)M[L]=0}function g(M){m(M,0)}function m(M,L){const k=r.newAttributes,V=r.enabledAttributes,Z=r.attributeDivisors;k[M]=1,V[M]===0&&(n.enableVertexAttribArray(M),V[M]=1),Z[M]!==L&&(n.vertexAttribDivisor(M,L),Z[M]=L)}function _(){const M=r.newAttributes,L=r.enabledAttributes;for(let k=0,V=L.length;k<V;k++)L[k]!==M[k]&&(n.disableVertexAttribArray(k),L[k]=0)}function y(M,L,k,V,Z,X,Y){Y===!0?n.vertexAttribIPointer(M,L,k,Z,X):n.vertexAttribPointer(M,L,k,V,Z,X)}function v(M,L,k,V){x();const Z=V.attributes,X=k.getAttributes(),Y=L.defaultAttributeValues;for(const st in X){const F=X[st];if(F.location>=0){let tt=Z[st];if(tt===void 0&&(st==="instanceMatrix"&&M.instanceMatrix&&(tt=M.instanceMatrix),st==="instanceColor"&&M.instanceColor&&(tt=M.instanceColor)),tt!==void 0){const ot=tt.normalized,ut=tt.itemSize,at=t.get(tt);if(at===void 0)continue;const ft=at.buffer,At=at.type,bt=at.bytesPerElement,D=At===n.INT||At===n.UNSIGNED_INT||tt.gpuType===kl;if(tt.isInterleavedBufferAttribute){const U=tt.data,W=U.stride,it=tt.offset;if(U.isInstancedInterleavedBuffer){for(let ct=0;ct<F.locationSize;ct++)m(F.location+ct,U.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let ct=0;ct<F.locationSize;ct++)g(F.location+ct);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let ct=0;ct<F.locationSize;ct++)y(F.location+ct,ut/F.locationSize,At,ot,W*bt,(it+ut/F.locationSize*ct)*bt,D)}else{if(tt.isInstancedBufferAttribute){for(let U=0;U<F.locationSize;U++)m(F.location+U,tt.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let U=0;U<F.locationSize;U++)g(F.location+U);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let U=0;U<F.locationSize;U++)y(F.location+U,ut/F.locationSize,At,ot,ut*bt,ut/F.locationSize*U*bt,D)}}else if(Y!==void 0){const ot=Y[st];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(F.location,ot);break;case 3:n.vertexAttrib3fv(F.location,ot);break;case 4:n.vertexAttrib4fv(F.location,ot);break;default:n.vertexAttrib1fv(F.location,ot)}}}}_()}function w(){C();for(const M in i){const L=i[M];for(const k in L){const V=L[k];for(const Z in V)h(V[Z].object),delete V[Z];delete L[k]}delete i[M]}}function T(M){if(i[M.id]===void 0)return;const L=i[M.id];for(const k in L){const V=L[k];for(const Z in V)h(V[Z].object),delete V[Z];delete L[k]}delete i[M.id]}function A(M){for(const L in i){const k=i[L];if(k[M.id]===void 0)continue;const V=k[M.id];for(const Z in V)h(V[Z].object),delete V[Z];delete k[M.id]}}function C(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function km(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*f[x];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Bm(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Dn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const C=A===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Wn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==zn&&!C)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=p>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:w,maxSamples:T}}function zm(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new Di,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{const _=r?0:i,y=_*4;let v=m.clippingState||null;l.value=v,v=h(p,f,y,d);for(let w=0;w!==y;++w)v[w]=e[w];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,p){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=l.value,p!==!0||g===null){const m=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,v=d;y!==x;++y,v+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Hm(n){let t=new WeakMap;function e(o,a){return a===bo?o.mapping=Ms:a===Va&&(o.mapping=Ss),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===bo||a===Va)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new ed(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const gs=4,ih=[.125,.215,.35,.446,.526,.582],Oi=20,ya=new sc,sh=new St;let Ma=null,Sa=0,ba=0,wa=!1;const Ui=(1+Math.sqrt(5))/2,ds=1/Ui,rh=[new I(-Ui,ds,0),new I(Ui,ds,0),new I(-ds,0,Ui),new I(ds,0,Ui),new I(0,Ui,-ds),new I(0,Ui,ds),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Gm=new I;class Cl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=Gm}=r;Ma=this._renderer.getRenderTarget(),Sa=this._renderer.getActiveCubeFace(),ba=this._renderer.getActiveMipmapLevel(),wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ah(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ma,Sa,ba),this._renderer.xr.enabled=wa,t.scissorTest=!1,Zr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ms||t.mapping===Ss?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ma=this._renderer.getRenderTarget(),Sa=this._renderer.getActiveCubeFace(),ba=this._renderer.getActiveMipmapLevel(),wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Bn,minFilter:Bn,generateMipmaps:!1,type:Vn,format:Dn,colorSpace:bs,depthBuffer:!1},s=oh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=oh(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vm(r)),this._blurMaterial=Wm(r,t,e)}return s}_compileMaterial(t){const e=new kt(this._lodPlanes[0],t);this._renderer.compile(e,ya)}_sceneToCubeUV(t,e,i,s,r){const l=new En(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(sh),u.toneMapping=vi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const x=new je({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),g=new kt(new hi,x);let m=!1;const _=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,m=!0):(x.color.copy(sh),m=!0);for(let y=0;y<6;y++){const v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));const w=this._cubeSize;Zr(s,v*w,y>2?w:0,w,w),u.setRenderTarget(s),m&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=_}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Ms||t.mapping===Ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=lh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ah());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new kt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Zr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,ya)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=rh[(s-r-1)%rh.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new kt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Oi-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):Oi;g>Oi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Oi}`);const m=[];let _=0;for(let A=0;A<Oi;++A){const C=A/x,b=Math.exp(-C*C/2);m.push(b),A===0?_+=b:A<g&&(_+=2*b)}for(let A=0;A<m.length;A++)m[A]=m[A]/_;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=p,f.mipInt.value=y-i;const v=this._sizeLods[s],w=3*v*(s>y-gs?s-y+gs:0),T=4*(this._cubeSize-v);Zr(e,w,T,3*v,2*v),l.setRenderTarget(e),l.render(u,ya)}}function Vm(n){const t=[],e=[],i=[];let s=n;const r=n-gs+1+ih.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-gs?l=ih[o-n+gs-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,x=3,g=2,m=1,_=new Float32Array(x*p*d),y=new Float32Array(g*p*d),v=new Float32Array(m*p*d);for(let T=0;T<d;T++){const A=T%3*2/3-1,C=T>2?0:-1,b=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];_.set(b,x*p*T),y.set(f,g*p*T);const M=[T,T,T,T,T,T];v.set(M,m*p*T)}const w=new ye;w.setAttribute("position",new Ke(_,x)),w.setAttribute("uv",new Ke(y,g)),w.setAttribute("faceIndex",new Ke(v,m)),t.push(w),s>gs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function oh(n,t,e){const i=new Rn(n,t,e);return i.texture.mapping=No,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Zr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Wm(n,t,e){const i=new Float32Array(Oi),s=new I(0,1,0);return new Ve({name:"SphericalGaussianBlur",defines:{n:Oi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:rc(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function ah(){return new Ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rc(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function lh(){return new Ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function rc(){return`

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
	`}function Xm(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===bo||l===Va,h=l===Ms||l===Ss;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Cl(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Cl(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function qm(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&or("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function $m(n,t,e,i){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],n.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,p=u.attributes.position;let x=0;if(d!==null){const _=d.array;x=d.version;for(let y=0,v=_.length;y<v;y+=3){const w=_[y+0],T=_[y+1],A=_[y+2];f.push(w,T,T,A,A,w)}}else if(p!==void 0){const _=p.array;x=p.version;for(let y=0,v=_.length/3-1;y<v;y+=3){const w=y+0,T=y+1,A=y+2;f.push(w,T,T,A,A,w)}}else return;const g=new(nu(f)?ou:ru)(f,1);g.version=x;const m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Ym(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,f*o,p),e.update(d,i,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,i,1)}function u(f,d,p,x){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,p);let m=0;for(let _=0;_<p;_++)m+=d[_]*x[_];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function jm(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Km(n,t,e){const i=new WeakMap,s=new Le;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(a);if(f===void 0||f.count!==u){let M=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",M)};var d=M;f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let v=0;p===!0&&(v=1),x===!0&&(v=2),g===!0&&(v=3);let w=a.attributes.position.count*v,T=1;w>t.maxTextureSize&&(T=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const A=new Float32Array(w*T*4*u),C=new iu(A,w,T,u);C.type=zn,C.needsUpdate=!0;const b=v*4;for(let L=0;L<u;L++){const k=m[L],V=_[L],Z=y[L],X=w*T*4*L;for(let Y=0;Y<k.count;Y++){const st=Y*b;p===!0&&(s.fromBufferAttribute(k,Y),A[X+st+0]=s.x,A[X+st+1]=s.y,A[X+st+2]=s.z,A[X+st+3]=0),x===!0&&(s.fromBufferAttribute(V,Y),A[X+st+4]=s.x,A[X+st+5]=s.y,A[X+st+6]=s.z,A[X+st+7]=0),g===!0&&(s.fromBufferAttribute(Z,Y),A[X+st+8]=s.x,A[X+st+9]=s.y,A[X+st+10]=s.z,A[X+st+11]=Z.itemSize===4?s.w:1)}}f={count:u,texture:C,size:new rt(w,T)},i.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const x=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Zm(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Eu=new en,ch=new fu(1,1),Tu=new iu,Au=new Bf,Ru=new cu,hh=[],uh=[],fh=new Float32Array(16),dh=new Float32Array(9),ph=new Float32Array(4);function Ls(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=hh[s];if(r===void 0&&(r=new Float32Array(s),hh[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function We(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Xe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Fo(n,t){let e=uh[t];e===void 0&&(e=new Int32Array(t),uh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Jm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Qm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2fv(this.addr,t),Xe(e,t)}}function tg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;n.uniform3fv(this.addr,t),Xe(e,t)}}function eg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4fv(this.addr,t),Xe(e,t)}}function ng(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,i))return;ph.set(i),n.uniformMatrix2fv(this.addr,!1,ph),Xe(e,i)}}function ig(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,i))return;dh.set(i),n.uniformMatrix3fv(this.addr,!1,dh),Xe(e,i)}}function sg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,i))return;fh.set(i),n.uniformMatrix4fv(this.addr,!1,fh),Xe(e,i)}}function rg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function og(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2iv(this.addr,t),Xe(e,t)}}function ag(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;n.uniform3iv(this.addr,t),Xe(e,t)}}function lg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4iv(this.addr,t),Xe(e,t)}}function cg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function hg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2uiv(this.addr,t),Xe(e,t)}}function ug(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;n.uniform3uiv(this.addr,t),Xe(e,t)}}function fg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4uiv(this.addr,t),Xe(e,t)}}function dg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ch.compareFunction=eu,r=ch):r=Eu,e.setTexture2D(t||r,s)}function pg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Au,s)}function mg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Ru,s)}function gg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Tu,s)}function xg(n){switch(n){case 5126:return Jm;case 35664:return Qm;case 35665:return tg;case 35666:return eg;case 35674:return ng;case 35675:return ig;case 35676:return sg;case 5124:case 35670:return rg;case 35667:case 35671:return og;case 35668:case 35672:return ag;case 35669:case 35673:return lg;case 5125:return cg;case 36294:return hg;case 36295:return ug;case 36296:return fg;case 35678:case 36198:case 36298:case 36306:case 35682:return dg;case 35679:case 36299:case 36307:return pg;case 35680:case 36300:case 36308:case 36293:return mg;case 36289:case 36303:case 36311:case 36292:return gg}}function vg(n,t){n.uniform1fv(this.addr,t)}function _g(n,t){const e=Ls(t,this.size,2);n.uniform2fv(this.addr,e)}function yg(n,t){const e=Ls(t,this.size,3);n.uniform3fv(this.addr,e)}function Mg(n,t){const e=Ls(t,this.size,4);n.uniform4fv(this.addr,e)}function Sg(n,t){const e=Ls(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function bg(n,t){const e=Ls(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function wg(n,t){const e=Ls(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Eg(n,t){n.uniform1iv(this.addr,t)}function Tg(n,t){n.uniform2iv(this.addr,t)}function Ag(n,t){n.uniform3iv(this.addr,t)}function Rg(n,t){n.uniform4iv(this.addr,t)}function Cg(n,t){n.uniform1uiv(this.addr,t)}function Pg(n,t){n.uniform2uiv(this.addr,t)}function Ig(n,t){n.uniform3uiv(this.addr,t)}function Lg(n,t){n.uniform4uiv(this.addr,t)}function Dg(n,t,e){const i=this.cache,s=t.length,r=Fo(e,s);We(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Eu,r[o])}function Ug(n,t,e){const i=this.cache,s=t.length,r=Fo(e,s);We(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Au,r[o])}function Ng(n,t,e){const i=this.cache,s=t.length,r=Fo(e,s);We(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ru,r[o])}function Og(n,t,e){const i=this.cache,s=t.length,r=Fo(e,s);We(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Tu,r[o])}function Fg(n){switch(n){case 5126:return vg;case 35664:return _g;case 35665:return yg;case 35666:return Mg;case 35674:return Sg;case 35675:return bg;case 35676:return wg;case 5124:case 35670:return Eg;case 35667:case 35671:return Tg;case 35668:case 35672:return Ag;case 35669:case 35673:return Rg;case 5125:return Cg;case 36294:return Pg;case 36295:return Ig;case 36296:return Lg;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Ng;case 36289:case 36303:case 36311:case 36292:return Og}}class kg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=xg(e.type)}}class Bg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fg(e.type)}}class zg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const Ea=/(\w+)(\])?(\[|\.)?/g;function mh(n,t){n.seq.push(t),n.map[t.id]=t}function Hg(n,t,e){const i=n.name,s=i.length;for(Ea.lastIndex=0;;){const r=Ea.exec(i),o=Ea.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){mh(e,c===void 0?new kg(a,n,t):new Bg(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new zg(a),mh(e,u)),e=u}}}class vo{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Hg(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function gh(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Gg=37297;let Vg=0;function Wg(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const xh=new ne;function Xg(n){ce._getMatrix(xh,ce.workingColorSpace,n);const t=`mat3( ${xh.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(n)){case Eo:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function vh(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Wg(n.getShaderSource(t),a)}else return r}function qg(n,t){const e=Xg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function $g(n,t){let e;switch(t){case zh:e="Linear";break;case Hh:e="Reinhard";break;case Gh:e="Cineon";break;case Fl:e="ACESFilmic";break;case Wh:e="AgX";break;case Xh:e="Neutral";break;case Vh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Jr=new I;function Yg(){ce.getLuminanceCoefficients(Jr);const n=Jr.x.toFixed(4),t=Jr.y.toFixed(4),e=Jr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Js).join(`
`)}function Kg(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Zg(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Js(n){return n!==""}function _h(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Jg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pl(n){return n.replace(Jg,t1)}const Qg=new Map;function t1(n,t){let e=ie[t];if(e===void 0){const i=Qg.get(t);if(i!==void 0)e=ie[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Pl(e)}const e1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mh(n){return n.replace(e1,n1)}function n1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sh(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function i1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Nl?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ol?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ii&&(t="SHADOWMAP_TYPE_VSM"),t}function s1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ms:case Ss:t="ENVMAP_TYPE_CUBE";break;case No:t="ENVMAP_TYPE_CUBE_UV";break}return t}function r1(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ss&&(t="ENVMAP_MODE_REFRACTION"),t}function o1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Bh:t="ENVMAP_BLENDING_MULTIPLY";break;case vf:t="ENVMAP_BLENDING_MIX";break;case _f:t="ENVMAP_BLENDING_ADD";break}return t}function a1(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function l1(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=i1(e),c=s1(e),h=r1(e),u=o1(e),f=a1(e),d=jg(e),p=Kg(r),x=s.createProgram();let g,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Js).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Js).join(`
`),m.length>0&&(m+=`
`)):(g=[Sh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Js).join(`
`),m=[Sh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?ie.tonemapping_pars_fragment:"",e.toneMapping!==vi?$g("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,qg("linearToOutputTexel",e.outputColorSpace),Yg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Js).join(`
`)),o=Pl(o),o=_h(o,e),o=yh(o,e),a=Pl(a),a=_h(a,e),a=yh(a,e),o=Mh(o),a=Mh(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===yc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=_+g+o,v=_+m+a,w=gh(s,s.VERTEX_SHADER,y),T=gh(s,s.FRAGMENT_SHADER,v);s.attachShader(x,w),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(L){if(n.debug.checkShaderErrors){const k=s.getProgramInfoLog(x)||"",V=s.getShaderInfoLog(w)||"",Z=s.getShaderInfoLog(T)||"",X=k.trim(),Y=V.trim(),st=Z.trim();let F=!0,tt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,w,T);else{const ot=vh(s,w,"vertex"),ut=vh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+X+`
`+ot+`
`+ut)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(Y===""||st==="")&&(tt=!1);tt&&(L.diagnostics={runnable:F,programLog:X,vertexShader:{log:Y,prefix:g},fragmentShader:{log:st,prefix:m}})}s.deleteShader(w),s.deleteShader(T),C=new vo(s,x),b=Zg(s,x)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Gg)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=T,this}let c1=0;class h1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new u1(t),e.set(t,i)),i}}class u1{constructor(t){this.id=c1++,this.code=t,this.usedTimes=0}}function f1(n,t,e,i,s,r,o){const a=new ql,l=new h1,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,M,L,k,V){const Z=k.fog,X=V.geometry,Y=b.isMeshStandardMaterial?k.environment:null,st=(b.isMeshStandardMaterial?e:t).get(b.envMap||Y),F=st&&st.mapping===No?st.image.height:null,tt=p[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const ot=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ut=ot!==void 0?ot.length:0;let at=0;X.morphAttributes.position!==void 0&&(at=1),X.morphAttributes.normal!==void 0&&(at=2),X.morphAttributes.color!==void 0&&(at=3);let ft,At,bt,D;if(tt){const ue=On[tt];ft=ue.vertexShader,At=ue.fragmentShader}else ft=b.vertexShader,At=b.fragmentShader,l.update(b),bt=l.getVertexShaderID(b),D=l.getFragmentShaderID(b);const U=n.getRenderTarget(),W=n.state.buffers.depth.getReversed(),it=V.isInstancedMesh===!0,ct=V.isBatchedMesh===!0,Et=!!b.map,Bt=!!b.matcap,P=!!st,j=!!b.aoMap,Q=!!b.lightMap,et=!!b.bumpMap,G=!!b.normalMap,gt=!!b.displacementMap,dt=!!b.emissiveMap,pt=!!b.metalnessMap,Wt=!!b.roughnessMap,Yt=b.anisotropy>0,R=b.clearcoat>0,S=b.dispersion>0,H=b.iridescence>0,K=b.sheen>0,ht=b.transmission>0,J=Yt&&!!b.anisotropyMap,Ut=R&&!!b.clearcoatMap,yt=R&&!!b.clearcoatNormalMap,Nt=R&&!!b.clearcoatRoughnessMap,Lt=H&&!!b.iridescenceMap,mt=H&&!!b.iridescenceThicknessMap,Ct=K&&!!b.sheenColorMap,jt=K&&!!b.sheenRoughnessMap,Gt=!!b.specularMap,Tt=!!b.specularColorMap,ee=!!b.specularIntensityMap,O=ht&&!!b.transmissionMap,_t=ht&&!!b.thicknessMap,Mt=!!b.gradientMap,Dt=!!b.alphaMap,xt=b.alphaTest>0,lt=!!b.alphaHash,zt=!!b.extensions;let Qt=vi;b.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Qt=n.toneMapping);const Me={shaderID:tt,shaderType:b.type,shaderName:b.name,vertexShader:ft,fragmentShader:At,defines:b.defines,customVertexShaderID:bt,customFragmentShaderID:D,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:ct,batchingColor:ct&&V._colorsTexture!==null,instancing:it,instancingColor:it&&V.instanceColor!==null,instancingMorph:it&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:U===null?n.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:bs,alphaToCoverage:!!b.alphaToCoverage,map:Et,matcap:Bt,envMap:P,envMapMode:P&&st.mapping,envMapCubeUVHeight:F,aoMap:j,lightMap:Q,bumpMap:et,normalMap:G,displacementMap:f&&gt,emissiveMap:dt,normalMapObjectSpace:G&&b.normalMapType===bf,normalMapTangentSpace:G&&b.normalMapType===tu,metalnessMap:pt,roughnessMap:Wt,anisotropy:Yt,anisotropyMap:J,clearcoat:R,clearcoatMap:Ut,clearcoatNormalMap:yt,clearcoatRoughnessMap:Nt,dispersion:S,iridescence:H,iridescenceMap:Lt,iridescenceThicknessMap:mt,sheen:K,sheenColorMap:Ct,sheenRoughnessMap:jt,specularMap:Gt,specularColorMap:Tt,specularIntensityMap:ee,transmission:ht,transmissionMap:O,thicknessMap:_t,gradientMap:Mt,opaque:b.transparent===!1&&b.blending===xs&&b.alphaToCoverage===!1,alphaMap:Dt,alphaTest:xt,alphaHash:lt,combine:b.combine,mapUv:Et&&x(b.map.channel),aoMapUv:j&&x(b.aoMap.channel),lightMapUv:Q&&x(b.lightMap.channel),bumpMapUv:et&&x(b.bumpMap.channel),normalMapUv:G&&x(b.normalMap.channel),displacementMapUv:gt&&x(b.displacementMap.channel),emissiveMapUv:dt&&x(b.emissiveMap.channel),metalnessMapUv:pt&&x(b.metalnessMap.channel),roughnessMapUv:Wt&&x(b.roughnessMap.channel),anisotropyMapUv:J&&x(b.anisotropyMap.channel),clearcoatMapUv:Ut&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:yt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Nt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:jt&&x(b.sheenRoughnessMap.channel),specularMapUv:Gt&&x(b.specularMap.channel),specularColorMapUv:Tt&&x(b.specularColorMap.channel),specularIntensityMapUv:ee&&x(b.specularIntensityMap.channel),transmissionMapUv:O&&x(b.transmissionMap.channel),thicknessMapUv:_t&&x(b.thicknessMap.channel),alphaMapUv:Dt&&x(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(G||Yt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!X.attributes.uv&&(Et||Dt),fog:!!Z,useFog:b.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:W,skinning:V.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:at,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Qt,decodeVideoTexture:Et&&b.map.isVideoTexture===!0&&ce.getTransfer(b.map.colorSpace)===pe,decodeVideoTextureEmissive:dt&&b.emissiveMap.isVideoTexture===!0&&ce.getTransfer(b.emissiveMap.colorSpace)===pe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ue,flipSided:b.side===hn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:zt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&b.extensions.multiDraw===!0||ct)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function m(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const L in b.defines)M.push(L),M.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(_(M,b),y(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){const M=p[b.type];let L;if(M){const k=On[M];L=ar.clone(k.uniforms)}else L=b.uniforms;return L}function w(b,M){let L;for(let k=0,V=h.length;k<V;k++){const Z=h[k];if(Z.cacheKey===M){L=Z,++L.usedTimes;break}}return L===void 0&&(L=new l1(n,M,b,r),h.push(L)),L}function T(b){if(--b.usedTimes===0){const M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function A(b){l.remove(b)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:w,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:C}}function d1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function p1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function bh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function wh(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,p,x,g){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},n[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),t++,m}function a(u,f,d,p,x,g){const m=o(u,f,d,p,x,g);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(u,f,d,p,x,g){const m=o(u,f,d,p,x,g);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||p1),i.length>1&&i.sort(f||bh),s.length>1&&s.sort(f||bh)}function h(){for(let u=t,f=n.length;u<f;u++){const d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function m1(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new wh,n.set(i,[o])):s>=r.length?(o=new wh,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function g1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new St};break;case"SpotLight":e={position:new I,direction:new I,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new St,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new St,groundColor:new St};break;case"RectAreaLight":e={color:new St,position:new I,halfWidth:new I,halfHeight:new I};break}return n[t.id]=e,e}}}function x1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let v1=0;function _1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function y1(n){const t=new g1,e=x1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);const s=new I,r=new ge,o=new ge;function a(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,_=0,y=0,v=0,w=0,T=0,A=0;c.sort(_1);for(let b=0,M=c.length;b<M;b++){const L=c[b],k=L.color,V=L.intensity,Z=L.distance,X=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=k.r*V,u+=k.g*V,f+=k.b*V;else if(L.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(L.sh.coefficients[Y],V);A++}else if(L.isDirectionalLight){const Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const st=L.shadow,F=e.get(L);F.shadowIntensity=st.intensity,F.shadowBias=st.bias,F.shadowNormalBias=st.normalBias,F.shadowRadius=st.radius,F.shadowMapSize=st.mapSize,i.directionalShadow[d]=F,i.directionalShadowMap[d]=X,i.directionalShadowMatrix[d]=L.shadow.matrix,_++}i.directional[d]=Y,d++}else if(L.isSpotLight){const Y=t.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(k).multiplyScalar(V),Y.distance=Z,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,i.spot[x]=Y;const st=L.shadow;if(L.map&&(i.spotLightMap[w]=L.map,w++,st.updateMatrices(L),L.castShadow&&T++),i.spotLightMatrix[x]=st.matrix,L.castShadow){const F=e.get(L);F.shadowIntensity=st.intensity,F.shadowBias=st.bias,F.shadowNormalBias=st.normalBias,F.shadowRadius=st.radius,F.shadowMapSize=st.mapSize,i.spotShadow[x]=F,i.spotShadowMap[x]=X,v++}x++}else if(L.isRectAreaLight){const Y=t.get(L);Y.color.copy(k).multiplyScalar(V),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),i.rectArea[g]=Y,g++}else if(L.isPointLight){const Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){const st=L.shadow,F=e.get(L);F.shadowIntensity=st.intensity,F.shadowBias=st.bias,F.shadowNormalBias=st.normalBias,F.shadowRadius=st.radius,F.shadowMapSize=st.mapSize,F.shadowCameraNear=st.camera.near,F.shadowCameraFar=st.camera.far,i.pointShadow[p]=F,i.pointShadowMap[p]=X,i.pointShadowMatrix[p]=L.shadow.matrix,y++}i.point[p]=Y,p++}else if(L.isHemisphereLight){const Y=t.get(L);Y.skyColor.copy(L.color).multiplyScalar(V),Y.groundColor.copy(L.groundColor).multiplyScalar(V),i.hemi[m]=Y,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const C=i.hash;(C.directionalLength!==d||C.pointLength!==p||C.spotLength!==x||C.rectAreaLength!==g||C.hemiLength!==m||C.numDirectionalShadows!==_||C.numPointShadows!==y||C.numSpotShadows!==v||C.numSpotMaps!==w||C.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+w-T,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,C.directionalLength=d,C.pointLength=p,C.spotLength=x,C.rectAreaLength=g,C.hemiLength=m,C.numDirectionalShadows=_,C.numPointShadows=y,C.numSpotShadows=v,C.numSpotMaps=w,C.numLightProbes=A,i.version=v1++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0;const g=h.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){const y=c[m];if(y.isDirectionalLight){const v=i.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(y.isSpotLight){const v=i.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(y.isRectAreaLight){const v=i.rectArea[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){const v=i.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){const v=i.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function Eh(n){const t=new y1(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function M1(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Eh(n),t.set(s,[a])):r>=o.length?(a=new Eh(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const S1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b1=`uniform sampler2D shadow_pass;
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
}`;function w1(n,t,e){let i=new jl;const s=new rt,r=new rt,o=new Le,a=new Xd({depthPacking:Sf}),l=new qd,c={},h=e.maxTextureSize,u={[yi]:hn,[hn]:yi,[Ue]:Ue},f=new Ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:S1,fragmentShader:b1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new ye;p.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new kt(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nl;let m=this.type;this.render=function(T,A,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const b=n.getRenderTarget(),M=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),k=n.state;k.setBlending(ai),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const V=m!==ii&&this.type===ii,Z=m===ii&&this.type!==ii;for(let X=0,Y=T.length;X<Y;X++){const st=T[X],F=st.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const tt=F.getFrameExtents();if(s.multiply(tt),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,F.mapSize.y=r.y)),F.map===null||V===!0||Z===!0){const ut=this.type!==ii?{minFilter:vn,magFilter:vn}:{};F.map!==null&&F.map.dispose(),F.map=new Rn(s.x,s.y,ut),F.map.texture.name=st.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();const ot=F.getViewportCount();for(let ut=0;ut<ot;ut++){const at=F.getViewport(ut);o.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),k.viewport(o),F.updateMatrices(st,ut),i=F.getFrustum(),v(A,C,F.camera,st,this.type)}F.isPointLightShadow!==!0&&this.type===ii&&_(F,C),F.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(b,M,L)};function _(T,A){const C=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Rn(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(A,null,C,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(A,null,C,d,x,null)}function y(T,A,C,b){let M=null;const L=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)M=L;else if(M=C.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const k=M.uuid,V=A.uuid;let Z=c[k];Z===void 0&&(Z={},c[k]=Z);let X=Z[V];X===void 0&&(X=M.clone(),Z[V]=X,A.addEventListener("dispose",w)),M=X}if(M.visible=A.visible,M.wireframe=A.wireframe,b===ii?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const k=n.properties.get(M);k.light=C}return M}function v(T,A,C,b,M){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===ii)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);const V=t.update(T),Z=T.material;if(Array.isArray(Z)){const X=V.groups;for(let Y=0,st=X.length;Y<st;Y++){const F=X[Y],tt=Z[F.materialIndex];if(tt&&tt.visible){const ot=y(T,tt,b,M);T.onBeforeShadow(n,T,A,C,V,ot,F),n.renderBufferDirect(C,null,V,ot,T,F),T.onAfterShadow(n,T,A,C,V,ot,F)}}}else if(Z.visible){const X=y(T,Z,b,M);T.onBeforeShadow(n,T,A,C,V,X,null),n.renderBufferDirect(C,null,V,X,T,null),T.onAfterShadow(n,T,A,C,V,X,null)}}const k=T.children;for(let V=0,Z=k.length;V<Z;V++)v(k[V],A,C,b,M)}function w(T){T.target.removeEventListener("dispose",w);for(const C in c){const b=c[C],M=T.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const E1={[Oa]:Fa,[ka]:Ha,[Ba]:Ga,[ys]:za,[Fa]:Oa,[Ha]:ka,[Ga]:Ba,[za]:ys};function T1(n,t){function e(){let O=!1;const _t=new Le;let Mt=null;const Dt=new Le(0,0,0,0);return{setMask:function(xt){Mt!==xt&&!O&&(n.colorMask(xt,xt,xt,xt),Mt=xt)},setLocked:function(xt){O=xt},setClear:function(xt,lt,zt,Qt,Me){Me===!0&&(xt*=Qt,lt*=Qt,zt*=Qt),_t.set(xt,lt,zt,Qt),Dt.equals(_t)===!1&&(n.clearColor(xt,lt,zt,Qt),Dt.copy(_t))},reset:function(){O=!1,Mt=null,Dt.set(-1,0,0,0)}}}function i(){let O=!1,_t=!1,Mt=null,Dt=null,xt=null;return{setReversed:function(lt){if(_t!==lt){const zt=t.get("EXT_clip_control");lt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),_t=lt;const Qt=xt;xt=null,this.setClear(Qt)}},getReversed:function(){return _t},setTest:function(lt){lt?U(n.DEPTH_TEST):W(n.DEPTH_TEST)},setMask:function(lt){Mt!==lt&&!O&&(n.depthMask(lt),Mt=lt)},setFunc:function(lt){if(_t&&(lt=E1[lt]),Dt!==lt){switch(lt){case Oa:n.depthFunc(n.NEVER);break;case Fa:n.depthFunc(n.ALWAYS);break;case ka:n.depthFunc(n.LESS);break;case ys:n.depthFunc(n.LEQUAL);break;case Ba:n.depthFunc(n.EQUAL);break;case za:n.depthFunc(n.GEQUAL);break;case Ha:n.depthFunc(n.GREATER);break;case Ga:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Dt=lt}},setLocked:function(lt){O=lt},setClear:function(lt){xt!==lt&&(_t&&(lt=1-lt),n.clearDepth(lt),xt=lt)},reset:function(){O=!1,Mt=null,Dt=null,xt=null,_t=!1}}}function s(){let O=!1,_t=null,Mt=null,Dt=null,xt=null,lt=null,zt=null,Qt=null,Me=null;return{setTest:function(ue){O||(ue?U(n.STENCIL_TEST):W(n.STENCIL_TEST))},setMask:function(ue){_t!==ue&&!O&&(n.stencilMask(ue),_t=ue)},setFunc:function(ue,jn,Nn){(Mt!==ue||Dt!==jn||xt!==Nn)&&(n.stencilFunc(ue,jn,Nn),Mt=ue,Dt=jn,xt=Nn)},setOp:function(ue,jn,Nn){(lt!==ue||zt!==jn||Qt!==Nn)&&(n.stencilOp(ue,jn,Nn),lt=ue,zt=jn,Qt=Nn)},setLocked:function(ue){O=ue},setClear:function(ue){Me!==ue&&(n.clearStencil(ue),Me=ue)},reset:function(){O=!1,_t=null,Mt=null,Dt=null,xt=null,lt=null,zt=null,Qt=null,Me=null}}}const r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,_=null,y=null,v=null,w=null,T=null,A=new St(0,0,0),C=0,b=!1,M=null,L=null,k=null,V=null,Z=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,st=0;const F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(F)[1]),Y=st>=1):F.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),Y=st>=2);let tt=null,ot={};const ut=n.getParameter(n.SCISSOR_BOX),at=n.getParameter(n.VIEWPORT),ft=new Le().fromArray(ut),At=new Le().fromArray(at);function bt(O,_t,Mt,Dt){const xt=new Uint8Array(4),lt=n.createTexture();n.bindTexture(O,lt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let zt=0;zt<Mt;zt++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(_t,0,n.RGBA,1,1,Dt,0,n.RGBA,n.UNSIGNED_BYTE,xt):n.texImage2D(_t+zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xt);return lt}const D={};D[n.TEXTURE_2D]=bt(n.TEXTURE_2D,n.TEXTURE_2D,1),D[n.TEXTURE_CUBE_MAP]=bt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),D[n.TEXTURE_2D_ARRAY]=bt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),D[n.TEXTURE_3D]=bt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),U(n.DEPTH_TEST),o.setFunc(ys),et(!1),G(gc),U(n.CULL_FACE),j(ai);function U(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function W(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function it(O,_t){return u[O]!==_t?(n.bindFramebuffer(O,_t),u[O]=_t,O===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=_t),O===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=_t),!0):!1}function ct(O,_t){let Mt=d,Dt=!1;if(O){Mt=f.get(_t),Mt===void 0&&(Mt=[],f.set(_t,Mt));const xt=O.textures;if(Mt.length!==xt.length||Mt[0]!==n.COLOR_ATTACHMENT0){for(let lt=0,zt=xt.length;lt<zt;lt++)Mt[lt]=n.COLOR_ATTACHMENT0+lt;Mt.length=xt.length,Dt=!0}}else Mt[0]!==n.BACK&&(Mt[0]=n.BACK,Dt=!0);Dt&&n.drawBuffers(Mt)}function Et(O){return p!==O?(n.useProgram(O),p=O,!0):!1}const Bt={[Ni]:n.FUNC_ADD,[tf]:n.FUNC_SUBTRACT,[ef]:n.FUNC_REVERSE_SUBTRACT};Bt[nf]=n.MIN,Bt[sf]=n.MAX;const P={[rf]:n.ZERO,[of]:n.ONE,[af]:n.SRC_COLOR,[Ua]:n.SRC_ALPHA,[df]:n.SRC_ALPHA_SATURATE,[uf]:n.DST_COLOR,[cf]:n.DST_ALPHA,[lf]:n.ONE_MINUS_SRC_COLOR,[Na]:n.ONE_MINUS_SRC_ALPHA,[ff]:n.ONE_MINUS_DST_COLOR,[hf]:n.ONE_MINUS_DST_ALPHA,[pf]:n.CONSTANT_COLOR,[mf]:n.ONE_MINUS_CONSTANT_COLOR,[gf]:n.CONSTANT_ALPHA,[xf]:n.ONE_MINUS_CONSTANT_ALPHA};function j(O,_t,Mt,Dt,xt,lt,zt,Qt,Me,ue){if(O===ai){x===!0&&(W(n.BLEND),x=!1);return}if(x===!1&&(U(n.BLEND),x=!0),O!==Qu){if(O!==g||ue!==b){if((m!==Ni||v!==Ni)&&(n.blendEquation(n.FUNC_ADD),m=Ni,v=Ni),ue)switch(O){case xs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case tn:n.blendFunc(n.ONE,n.ONE);break;case xc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case xs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case tn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case xc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}_=null,y=null,w=null,T=null,A.set(0,0,0),C=0,g=O,b=ue}return}xt=xt||_t,lt=lt||Mt,zt=zt||Dt,(_t!==m||xt!==v)&&(n.blendEquationSeparate(Bt[_t],Bt[xt]),m=_t,v=xt),(Mt!==_||Dt!==y||lt!==w||zt!==T)&&(n.blendFuncSeparate(P[Mt],P[Dt],P[lt],P[zt]),_=Mt,y=Dt,w=lt,T=zt),(Qt.equals(A)===!1||Me!==C)&&(n.blendColor(Qt.r,Qt.g,Qt.b,Me),A.copy(Qt),C=Me),g=O,b=!1}function Q(O,_t){O.side===Ue?W(n.CULL_FACE):U(n.CULL_FACE);let Mt=O.side===hn;_t&&(Mt=!Mt),et(Mt),O.blending===xs&&O.transparent===!1?j(ai):j(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);const Dt=O.stencilWrite;a.setTest(Dt),Dt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),dt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?U(n.SAMPLE_ALPHA_TO_COVERAGE):W(n.SAMPLE_ALPHA_TO_COVERAGE)}function et(O){M!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),M=O)}function G(O){O!==Zu?(U(n.CULL_FACE),O!==L&&(O===gc?n.cullFace(n.BACK):O===Ju?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):W(n.CULL_FACE),L=O}function gt(O){O!==k&&(Y&&n.lineWidth(O),k=O)}function dt(O,_t,Mt){O?(U(n.POLYGON_OFFSET_FILL),(V!==_t||Z!==Mt)&&(n.polygonOffset(_t,Mt),V=_t,Z=Mt)):W(n.POLYGON_OFFSET_FILL)}function pt(O){O?U(n.SCISSOR_TEST):W(n.SCISSOR_TEST)}function Wt(O){O===void 0&&(O=n.TEXTURE0+X-1),tt!==O&&(n.activeTexture(O),tt=O)}function Yt(O,_t,Mt){Mt===void 0&&(tt===null?Mt=n.TEXTURE0+X-1:Mt=tt);let Dt=ot[Mt];Dt===void 0&&(Dt={type:void 0,texture:void 0},ot[Mt]=Dt),(Dt.type!==O||Dt.texture!==_t)&&(tt!==Mt&&(n.activeTexture(Mt),tt=Mt),n.bindTexture(O,_t||D[O]),Dt.type=O,Dt.texture=_t)}function R(){const O=ot[tt];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{n.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ht(){try{n.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function J(){try{n.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ut(){try{n.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function yt(){try{n.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Nt(){try{n.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Lt(){try{n.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function mt(){try{n.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ct(O){ft.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),ft.copy(O))}function jt(O){At.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),At.copy(O))}function Gt(O,_t){let Mt=c.get(_t);Mt===void 0&&(Mt=new WeakMap,c.set(_t,Mt));let Dt=Mt.get(O);Dt===void 0&&(Dt=n.getUniformBlockIndex(_t,O.name),Mt.set(O,Dt))}function Tt(O,_t){const Dt=c.get(_t).get(O);l.get(_t)!==Dt&&(n.uniformBlockBinding(_t,Dt,O.__bindingPointIndex),l.set(_t,Dt))}function ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},tt=null,ot={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,_=null,y=null,v=null,w=null,T=null,A=new St(0,0,0),C=0,b=!1,M=null,L=null,k=null,V=null,Z=null,ft.set(0,0,n.canvas.width,n.canvas.height),At.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:U,disable:W,bindFramebuffer:it,drawBuffers:ct,useProgram:Et,setBlending:j,setMaterial:Q,setFlipSided:et,setCullFace:G,setLineWidth:gt,setPolygonOffset:dt,setScissorTest:pt,activeTexture:Wt,bindTexture:Yt,unbindTexture:R,compressedTexImage2D:S,compressedTexImage3D:H,texImage2D:Lt,texImage3D:mt,updateUBOMapping:Gt,uniformBlockBinding:Tt,texStorage2D:yt,texStorage3D:Nt,texSubImage2D:K,texSubImage3D:ht,compressedTexSubImage2D:J,compressedTexSubImage3D:Ut,scissor:Ct,viewport:jt,reset:ee}}function A1(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,S){return d?new OffscreenCanvas(R,S):Ao("canvas")}function x(R,S,H){let K=1;const ht=Yt(R);if((ht.width>H||ht.height>H)&&(K=H/Math.max(ht.width,ht.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const J=Math.floor(K*ht.width),Ut=Math.floor(K*ht.height);u===void 0&&(u=p(J,Ut));const yt=S?p(J,Ut):u;return yt.width=J,yt.height=Ut,yt.getContext("2d").drawImage(R,0,0,J,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+J+"x"+Ut+")."),yt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),R;return R}function g(R){return R.generateMipmaps}function m(R){n.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(R,S,H,K,ht=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let J=S;if(S===n.RED&&(H===n.FLOAT&&(J=n.R32F),H===n.HALF_FLOAT&&(J=n.R16F),H===n.UNSIGNED_BYTE&&(J=n.R8)),S===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.R8UI),H===n.UNSIGNED_SHORT&&(J=n.R16UI),H===n.UNSIGNED_INT&&(J=n.R32UI),H===n.BYTE&&(J=n.R8I),H===n.SHORT&&(J=n.R16I),H===n.INT&&(J=n.R32I)),S===n.RG&&(H===n.FLOAT&&(J=n.RG32F),H===n.HALF_FLOAT&&(J=n.RG16F),H===n.UNSIGNED_BYTE&&(J=n.RG8)),S===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RG8UI),H===n.UNSIGNED_SHORT&&(J=n.RG16UI),H===n.UNSIGNED_INT&&(J=n.RG32UI),H===n.BYTE&&(J=n.RG8I),H===n.SHORT&&(J=n.RG16I),H===n.INT&&(J=n.RG32I)),S===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGB8UI),H===n.UNSIGNED_SHORT&&(J=n.RGB16UI),H===n.UNSIGNED_INT&&(J=n.RGB32UI),H===n.BYTE&&(J=n.RGB8I),H===n.SHORT&&(J=n.RGB16I),H===n.INT&&(J=n.RGB32I)),S===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),H===n.UNSIGNED_INT&&(J=n.RGBA32UI),H===n.BYTE&&(J=n.RGBA8I),H===n.SHORT&&(J=n.RGBA16I),H===n.INT&&(J=n.RGBA32I)),S===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),S===n.RGBA){const Ut=ht?Eo:ce.getTransfer(K);H===n.FLOAT&&(J=n.RGBA32F),H===n.HALF_FLOAT&&(J=n.RGBA16F),H===n.UNSIGNED_BYTE&&(J=Ut===pe?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function v(R,S){let H;return R?S===null||S===Gi||S===ir?H=n.DEPTH24_STENCIL8:S===zn?H=n.DEPTH32F_STENCIL8:S===nr&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Gi||S===ir?H=n.DEPTH_COMPONENT24:S===zn?H=n.DEPTH_COMPONENT32F:S===nr&&(H=n.DEPTH_COMPONENT16),H}function w(R,S){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==vn&&R.minFilter!==Bn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function T(R){const S=R.target;S.removeEventListener("dispose",T),C(S),S.isVideoTexture&&h.delete(S)}function A(R){const S=R.target;S.removeEventListener("dispose",A),M(S)}function C(R){const S=i.get(R);if(S.__webglInit===void 0)return;const H=R.source,K=f.get(H);if(K){const ht=K[S.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&b(R),Object.keys(K).length===0&&f.delete(H)}i.remove(R)}function b(R){const S=i.get(R);n.deleteTexture(S.__webglTexture);const H=R.source,K=f.get(H);delete K[S.__cacheKey],o.memory.textures--}function M(R){const S=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let ht=0;ht<S.__webglFramebuffer[K].length;ht++)n.deleteFramebuffer(S.__webglFramebuffer[K][ht]);else n.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)n.deleteFramebuffer(S.__webglFramebuffer[K]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const H=R.textures;for(let K=0,ht=H.length;K<ht;K++){const J=i.get(H[K]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),o.memory.textures--),i.remove(H[K])}i.remove(R)}let L=0;function k(){L=0}function V(){const R=L;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),L+=1,R}function Z(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function X(R,S){const H=i.get(R);if(R.isVideoTexture&&pt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){const K=R.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{D(H,R,S);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+S)}function Y(R,S){const H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){D(H,R,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+S)}function st(R,S){const H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){D(H,R,S);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+S)}function F(R,S){const H=i.get(R);if(R.version>0&&H.__version!==R.version){U(H,R,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+S)}const tt={[wo]:n.REPEAT,[ki]:n.CLAMP_TO_EDGE,[Wa]:n.MIRRORED_REPEAT},ot={[vn]:n.NEAREST,[yf]:n.NEAREST_MIPMAP_NEAREST,[Mr]:n.NEAREST_MIPMAP_LINEAR,[Bn]:n.LINEAR,[Vo]:n.LINEAR_MIPMAP_NEAREST,[Bi]:n.LINEAR_MIPMAP_LINEAR},ut={[wf]:n.NEVER,[Pf]:n.ALWAYS,[Ef]:n.LESS,[eu]:n.LEQUAL,[Tf]:n.EQUAL,[Cf]:n.GEQUAL,[Af]:n.GREATER,[Rf]:n.NOTEQUAL};function at(R,S){if(S.type===zn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Bn||S.magFilter===Vo||S.magFilter===Mr||S.magFilter===Bi||S.minFilter===Bn||S.minFilter===Vo||S.minFilter===Mr||S.minFilter===Bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,tt[S.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,tt[S.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,tt[S.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ot[S.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ot[S.minFilter]),S.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,ut[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===vn||S.minFilter!==Mr&&S.minFilter!==Bi||S.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function ft(R,S){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",T));const K=S.source;let ht=f.get(K);ht===void 0&&(ht={},f.set(K,ht));const J=Z(S);if(J!==R.__cacheKey){ht[J]===void 0&&(ht[J]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ht[J].usedTimes++;const Ut=ht[R.__cacheKey];Ut!==void 0&&(ht[R.__cacheKey].usedTimes--,Ut.usedTimes===0&&b(S)),R.__cacheKey=J,R.__webglTexture=ht[J].texture}return H}function At(R,S,H){return Math.floor(Math.floor(R/H)/S)}function bt(R,S,H,K){const J=R.updateRanges;if(J.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,H,K,S.data);else{J.sort((mt,Ct)=>mt.start-Ct.start);let Ut=0;for(let mt=1;mt<J.length;mt++){const Ct=J[Ut],jt=J[mt],Gt=Ct.start+Ct.count,Tt=At(jt.start,S.width,4),ee=At(Ct.start,S.width,4);jt.start<=Gt+1&&Tt===ee&&At(jt.start+jt.count-1,S.width,4)===Tt?Ct.count=Math.max(Ct.count,jt.start+jt.count-Ct.start):(++Ut,J[Ut]=jt)}J.length=Ut+1;const yt=n.getParameter(n.UNPACK_ROW_LENGTH),Nt=n.getParameter(n.UNPACK_SKIP_PIXELS),Lt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let mt=0,Ct=J.length;mt<Ct;mt++){const jt=J[mt],Gt=Math.floor(jt.start/4),Tt=Math.ceil(jt.count/4),ee=Gt%S.width,O=Math.floor(Gt/S.width),_t=Tt,Mt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),n.pixelStorei(n.UNPACK_SKIP_ROWS,O),e.texSubImage2D(n.TEXTURE_2D,0,ee,O,_t,Mt,H,K,S.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,yt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Nt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Lt)}}function D(R,S,H){let K=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=n.TEXTURE_3D);const ht=ft(R,S),J=S.source;e.bindTexture(K,R.__webglTexture,n.TEXTURE0+H);const Ut=i.get(J);if(J.version!==Ut.__version||ht===!0){e.activeTexture(n.TEXTURE0+H);const yt=ce.getPrimaries(ce.workingColorSpace),Nt=S.colorSpace===si?null:ce.getPrimaries(S.colorSpace),Lt=S.colorSpace===si||yt===Nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let mt=x(S.image,!1,s.maxTextureSize);mt=Wt(S,mt);const Ct=r.convert(S.format,S.colorSpace),jt=r.convert(S.type);let Gt=y(S.internalFormat,Ct,jt,S.colorSpace,S.isVideoTexture);at(K,S);let Tt;const ee=S.mipmaps,O=S.isVideoTexture!==!0,_t=Ut.__version===void 0||ht===!0,Mt=J.dataReady,Dt=w(S,mt);if(S.isDepthTexture)Gt=v(S.format===rr,S.type),_t&&(O?e.texStorage2D(n.TEXTURE_2D,1,Gt,mt.width,mt.height):e.texImage2D(n.TEXTURE_2D,0,Gt,mt.width,mt.height,0,Ct,jt,null));else if(S.isDataTexture)if(ee.length>0){O&&_t&&e.texStorage2D(n.TEXTURE_2D,Dt,Gt,ee[0].width,ee[0].height);for(let xt=0,lt=ee.length;xt<lt;xt++)Tt=ee[xt],O?Mt&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,Tt.width,Tt.height,Ct,jt,Tt.data):e.texImage2D(n.TEXTURE_2D,xt,Gt,Tt.width,Tt.height,0,Ct,jt,Tt.data);S.generateMipmaps=!1}else O?(_t&&e.texStorage2D(n.TEXTURE_2D,Dt,Gt,mt.width,mt.height),Mt&&bt(S,mt,Ct,jt)):e.texImage2D(n.TEXTURE_2D,0,Gt,mt.width,mt.height,0,Ct,jt,mt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){O&&_t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Dt,Gt,ee[0].width,ee[0].height,mt.depth);for(let xt=0,lt=ee.length;xt<lt;xt++)if(Tt=ee[xt],S.format!==Dn)if(Ct!==null)if(O){if(Mt)if(S.layerUpdates.size>0){const zt=nh(Tt.width,Tt.height,S.format,S.type);for(const Qt of S.layerUpdates){const Me=Tt.data.subarray(Qt*zt/Tt.data.BYTES_PER_ELEMENT,(Qt+1)*zt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,Qt,Tt.width,Tt.height,1,Ct,Me)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,Tt.width,Tt.height,mt.depth,Ct,Tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,xt,Gt,Tt.width,Tt.height,mt.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?Mt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,Tt.width,Tt.height,mt.depth,Ct,jt,Tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,xt,Gt,Tt.width,Tt.height,mt.depth,0,Ct,jt,Tt.data)}else{O&&_t&&e.texStorage2D(n.TEXTURE_2D,Dt,Gt,ee[0].width,ee[0].height);for(let xt=0,lt=ee.length;xt<lt;xt++)Tt=ee[xt],S.format!==Dn?Ct!==null?O?Mt&&e.compressedTexSubImage2D(n.TEXTURE_2D,xt,0,0,Tt.width,Tt.height,Ct,Tt.data):e.compressedTexImage2D(n.TEXTURE_2D,xt,Gt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?Mt&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,Tt.width,Tt.height,Ct,jt,Tt.data):e.texImage2D(n.TEXTURE_2D,xt,Gt,Tt.width,Tt.height,0,Ct,jt,Tt.data)}else if(S.isDataArrayTexture)if(O){if(_t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Dt,Gt,mt.width,mt.height,mt.depth),Mt)if(S.layerUpdates.size>0){const xt=nh(mt.width,mt.height,S.format,S.type);for(const lt of S.layerUpdates){const zt=mt.data.subarray(lt*xt/mt.data.BYTES_PER_ELEMENT,(lt+1)*xt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,lt,mt.width,mt.height,1,Ct,jt,zt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Ct,jt,mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Gt,mt.width,mt.height,mt.depth,0,Ct,jt,mt.data);else if(S.isData3DTexture)O?(_t&&e.texStorage3D(n.TEXTURE_3D,Dt,Gt,mt.width,mt.height,mt.depth),Mt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Ct,jt,mt.data)):e.texImage3D(n.TEXTURE_3D,0,Gt,mt.width,mt.height,mt.depth,0,Ct,jt,mt.data);else if(S.isFramebufferTexture){if(_t)if(O)e.texStorage2D(n.TEXTURE_2D,Dt,Gt,mt.width,mt.height);else{let xt=mt.width,lt=mt.height;for(let zt=0;zt<Dt;zt++)e.texImage2D(n.TEXTURE_2D,zt,Gt,xt,lt,0,Ct,jt,null),xt>>=1,lt>>=1}}else if(ee.length>0){if(O&&_t){const xt=Yt(ee[0]);e.texStorage2D(n.TEXTURE_2D,Dt,Gt,xt.width,xt.height)}for(let xt=0,lt=ee.length;xt<lt;xt++)Tt=ee[xt],O?Mt&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,Ct,jt,Tt):e.texImage2D(n.TEXTURE_2D,xt,Gt,Ct,jt,Tt);S.generateMipmaps=!1}else if(O){if(_t){const xt=Yt(mt);e.texStorage2D(n.TEXTURE_2D,Dt,Gt,xt.width,xt.height)}Mt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ct,jt,mt)}else e.texImage2D(n.TEXTURE_2D,0,Gt,Ct,jt,mt);g(S)&&m(K),Ut.__version=J.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function U(R,S,H){if(S.image.length!==6)return;const K=ft(R,S),ht=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+H);const J=i.get(ht);if(ht.version!==J.__version||K===!0){e.activeTexture(n.TEXTURE0+H);const Ut=ce.getPrimaries(ce.workingColorSpace),yt=S.colorSpace===si?null:ce.getPrimaries(S.colorSpace),Nt=S.colorSpace===si||Ut===yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);const Lt=S.isCompressedTexture||S.image[0].isCompressedTexture,mt=S.image[0]&&S.image[0].isDataTexture,Ct=[];for(let lt=0;lt<6;lt++)!Lt&&!mt?Ct[lt]=x(S.image[lt],!0,s.maxCubemapSize):Ct[lt]=mt?S.image[lt].image:S.image[lt],Ct[lt]=Wt(S,Ct[lt]);const jt=Ct[0],Gt=r.convert(S.format,S.colorSpace),Tt=r.convert(S.type),ee=y(S.internalFormat,Gt,Tt,S.colorSpace),O=S.isVideoTexture!==!0,_t=J.__version===void 0||K===!0,Mt=ht.dataReady;let Dt=w(S,jt);at(n.TEXTURE_CUBE_MAP,S);let xt;if(Lt){O&&_t&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,ee,jt.width,jt.height);for(let lt=0;lt<6;lt++){xt=Ct[lt].mipmaps;for(let zt=0;zt<xt.length;zt++){const Qt=xt[zt];S.format!==Dn?Gt!==null?O?Mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt,0,0,Qt.width,Qt.height,Gt,Qt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt,ee,Qt.width,Qt.height,0,Qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt,0,0,Qt.width,Qt.height,Gt,Tt,Qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt,ee,Qt.width,Qt.height,0,Gt,Tt,Qt.data)}}}else{if(xt=S.mipmaps,O&&_t){xt.length>0&&Dt++;const lt=Yt(Ct[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,ee,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(mt){O?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Ct[lt].width,Ct[lt].height,Gt,Tt,Ct[lt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,ee,Ct[lt].width,Ct[lt].height,0,Gt,Tt,Ct[lt].data);for(let zt=0;zt<xt.length;zt++){const Me=xt[zt].image[lt].image;O?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt+1,0,0,Me.width,Me.height,Gt,Tt,Me.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt+1,ee,Me.width,Me.height,0,Gt,Tt,Me.data)}}else{O?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Gt,Tt,Ct[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,ee,Gt,Tt,Ct[lt]);for(let zt=0;zt<xt.length;zt++){const Qt=xt[zt];O?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt+1,0,0,Gt,Tt,Qt.image[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt+1,ee,Gt,Tt,Qt.image[lt])}}}g(S)&&m(n.TEXTURE_CUBE_MAP),J.__version=ht.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function W(R,S,H,K,ht,J){const Ut=r.convert(H.format,H.colorSpace),yt=r.convert(H.type),Nt=y(H.internalFormat,Ut,yt,H.colorSpace),Lt=i.get(S),mt=i.get(H);if(mt.__renderTarget=S,!Lt.__hasExternalTextures){const Ct=Math.max(1,S.width>>J),jt=Math.max(1,S.height>>J);ht===n.TEXTURE_3D||ht===n.TEXTURE_2D_ARRAY?e.texImage3D(ht,J,Nt,Ct,jt,S.depth,0,Ut,yt,null):e.texImage2D(ht,J,Nt,Ct,jt,0,Ut,yt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),dt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,ht,mt.__webglTexture,0,gt(S)):(ht===n.TEXTURE_2D||ht>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,ht,mt.__webglTexture,J),e.bindFramebuffer(n.FRAMEBUFFER,null)}function it(R,S,H){if(n.bindRenderbuffer(n.RENDERBUFFER,R),S.depthBuffer){const K=S.depthTexture,ht=K&&K.isDepthTexture?K.type:null,J=v(S.stencilBuffer,ht),Ut=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=gt(S);dt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt,J,S.width,S.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt,J,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,J,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ut,n.RENDERBUFFER,R)}else{const K=S.textures;for(let ht=0;ht<K.length;ht++){const J=K[ht],Ut=r.convert(J.format,J.colorSpace),yt=r.convert(J.type),Nt=y(J.internalFormat,Ut,yt,J.colorSpace),Lt=gt(S);H&&dt(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt,Nt,S.width,S.height):dt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt,Nt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Nt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ct(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(S.depthTexture);K.__renderTarget=S,(!K.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),X(S.depthTexture,0);const ht=K.__webglTexture,J=gt(S);if(S.depthTexture.format===sr)dt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ht,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ht,0);else if(S.depthTexture.format===rr)dt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ht,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function Et(R){const S=i.get(R),H=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){const K=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){const ht=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",ht)};K.addEventListener("dispose",ht),S.__depthDisposeCallback=ht}S.__boundDepthTexture=K}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");const K=R.texture.mipmaps;K&&K.length>0?ct(S.__webglFramebuffer[0],R):ct(S.__webglFramebuffer,R)}else if(H){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=n.createRenderbuffer(),it(S.__webglDepthbuffer[K],R,!1);else{const ht=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,J)}}else{const K=R.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),it(S.__webglDepthbuffer,R,!1);else{const ht=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,J)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Bt(R,S,H){const K=i.get(R);S!==void 0&&W(K.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Et(R)}function P(R){const S=R.texture,H=i.get(R),K=i.get(S);R.addEventListener("dispose",A);const ht=R.textures,J=R.isWebGLCubeRenderTarget===!0,Ut=ht.length>1;if(Ut||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=S.version,o.memory.textures++),J){H.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[yt]=[];for(let Nt=0;Nt<S.mipmaps.length;Nt++)H.__webglFramebuffer[yt][Nt]=n.createFramebuffer()}else H.__webglFramebuffer[yt]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let yt=0;yt<S.mipmaps.length;yt++)H.__webglFramebuffer[yt]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Ut)for(let yt=0,Nt=ht.length;yt<Nt;yt++){const Lt=i.get(ht[yt]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&dt(R)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let yt=0;yt<ht.length;yt++){const Nt=ht[yt];H.__webglColorRenderbuffer[yt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[yt]);const Lt=r.convert(Nt.format,Nt.colorSpace),mt=r.convert(Nt.type),Ct=y(Nt.internalFormat,Lt,mt,Nt.colorSpace,R.isXRRenderTarget===!0),jt=gt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,jt,Ct,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,H.__webglColorRenderbuffer[yt])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),it(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),at(n.TEXTURE_CUBE_MAP,S);for(let yt=0;yt<6;yt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Nt=0;Nt<S.mipmaps.length;Nt++)W(H.__webglFramebuffer[yt][Nt],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Nt);else W(H.__webglFramebuffer[yt],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);g(S)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let yt=0,Nt=ht.length;yt<Nt;yt++){const Lt=ht[yt],mt=i.get(Lt);let Ct=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Ct=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Ct,mt.__webglTexture),at(Ct,Lt),W(H.__webglFramebuffer,R,Lt,n.COLOR_ATTACHMENT0+yt,Ct,0),g(Lt)&&m(Ct)}e.unbindTexture()}else{let yt=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(yt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(yt,K.__webglTexture),at(yt,S),S.mipmaps&&S.mipmaps.length>0)for(let Nt=0;Nt<S.mipmaps.length;Nt++)W(H.__webglFramebuffer[Nt],R,S,n.COLOR_ATTACHMENT0,yt,Nt);else W(H.__webglFramebuffer,R,S,n.COLOR_ATTACHMENT0,yt,0);g(S)&&m(yt),e.unbindTexture()}R.depthBuffer&&Et(R)}function j(R){const S=R.textures;for(let H=0,K=S.length;H<K;H++){const ht=S[H];if(g(ht)){const J=_(R),Ut=i.get(ht).__webglTexture;e.bindTexture(J,Ut),m(J),e.unbindTexture()}}}const Q=[],et=[];function G(R){if(R.samples>0){if(dt(R)===!1){const S=R.textures,H=R.width,K=R.height;let ht=n.COLOR_BUFFER_BIT;const J=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ut=i.get(R),yt=S.length>1;if(yt)for(let Lt=0;Lt<S.length;Lt++)e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer);const Nt=R.texture.mipmaps;Nt&&Nt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Lt=0;Lt<S.length;Lt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ht|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ht|=n.STENCIL_BUFFER_BIT)),yt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[Lt]);const mt=i.get(S[Lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,mt,0)}n.blitFramebuffer(0,0,H,K,0,0,H,K,ht,n.NEAREST),l===!0&&(Q.length=0,et.length=0,Q.push(n.COLOR_ATTACHMENT0+Lt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Q.push(J),et.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,et)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Q))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),yt)for(let Lt=0;Lt<S.length;Lt++){e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[Lt]);const mt=i.get(S[Lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,mt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const S=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function gt(R){return Math.min(s.maxSamples,R.samples)}function dt(R){const S=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function pt(R){const S=o.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Wt(R,S){const H=R.colorSpace,K=R.format,ht=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==bs&&H!==si&&(ce.getTransfer(H)===pe?(K!==Dn||ht!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),S}function Yt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=k,this.setTexture2D=X,this.setTexture2DArray=Y,this.setTexture3D=st,this.setTextureCube=F,this.rebindTextures=Bt,this.setupRenderTarget=P,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=G,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=W,this.useMultisampledRTT=dt}function R1(n,t){function e(i,s=si){let r;const o=ce.getTransfer(s);if(i===Wn)return n.UNSIGNED_BYTE;if(i===Bl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===zl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===jh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Kh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===$h)return n.BYTE;if(i===Yh)return n.SHORT;if(i===nr)return n.UNSIGNED_SHORT;if(i===kl)return n.INT;if(i===Gi)return n.UNSIGNED_INT;if(i===zn)return n.FLOAT;if(i===Vn)return n.HALF_FLOAT;if(i===Zh)return n.ALPHA;if(i===Jh)return n.RGB;if(i===Dn)return n.RGBA;if(i===sr)return n.DEPTH_COMPONENT;if(i===rr)return n.DEPTH_STENCIL;if(i===Hl)return n.RED;if(i===Gl)return n.RED_INTEGER;if(i===Qh)return n.RG;if(i===Vl)return n.RG_INTEGER;if(i===Wl)return n.RGBA_INTEGER;if(i===po||i===mo||i===go||i===xo)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xa||i===qa||i===$a||i===Ya)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Xa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$a)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ya)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ja||i===Ka||i===Za)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ja||i===Ka)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Za)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ja||i===Qa||i===tl||i===el||i===nl||i===il||i===sl||i===rl||i===ol||i===al||i===ll||i===cl||i===hl||i===ul)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ja)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===tl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===el)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===il)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===sl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===rl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ol)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===al)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ll)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===cl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ul)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fl||i===dl||i===pl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===fl)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ml||i===gl||i===xl||i===vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ml)return r.COMPRESSED_RED_RGTC1_EXT;if(i===gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ir?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const C1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P1=`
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

}`;class I1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new du(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ve({vertexShader:C1,fragmentShader:P1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new kt(new $i(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class L1 extends Cs{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null;const x=typeof XRWebGLBinding<"u",g=new I1,m={},_=e.getContextAttributes();let y=null,v=null;const w=[],T=[],A=new rt;let C=null;const b=new En;b.viewport=new Le;const M=new En;M.viewport=new Le;const L=[b,M],k=new Zd;let V=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let U=w[D];return U===void 0&&(U=new fa,w[D]=U),U.getTargetRaySpace()},this.getControllerGrip=function(D){let U=w[D];return U===void 0&&(U=new fa,w[D]=U),U.getGripSpace()},this.getHand=function(D){let U=w[D];return U===void 0&&(U=new fa,w[D]=U),U.getHandSpace()};function X(D){const U=T.indexOf(D.inputSource);if(U===-1)return;const W=w[U];W!==void 0&&(W.update(D.inputSource,D.frame,c||o),W.dispatchEvent({type:D.type,data:D.inputSource}))}function Y(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",st);for(let D=0;D<w.length;D++){const U=T[D];U!==null&&(T[D]=null,w[D].disconnect(U))}V=null,Z=null,g.reset();for(const D in m)delete m[D];t.setRenderTarget(y),d=null,f=null,u=null,s=null,v=null,bt.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){a=D,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(D){c=D},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(D){if(s=D,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",st),_.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let W=null,it=null,ct=null;_.depth&&(ct=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,W=_.stencil?rr:sr,it=_.stencil?ir:Gi);const Et={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Et),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Rn(f.textureWidth,f.textureHeight,{format:Dn,type:Wn,depthTexture:new fu(f.textureWidth,f.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const W={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,W),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Rn(d.framebufferWidth,d.framebufferHeight,{format:Dn,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),bt.setContext(s),bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function st(D){for(let U=0;U<D.removed.length;U++){const W=D.removed[U],it=T.indexOf(W);it>=0&&(T[it]=null,w[it].disconnect(W))}for(let U=0;U<D.added.length;U++){const W=D.added[U];let it=T.indexOf(W);if(it===-1){for(let Et=0;Et<w.length;Et++)if(Et>=T.length){T.push(W),it=Et;break}else if(T[Et]===null){T[Et]=W,it=Et;break}if(it===-1)break}const ct=w[it];ct&&ct.connect(W)}}const F=new I,tt=new I;function ot(D,U,W){F.setFromMatrixPosition(U.matrixWorld),tt.setFromMatrixPosition(W.matrixWorld);const it=F.distanceTo(tt),ct=U.projectionMatrix.elements,Et=W.projectionMatrix.elements,Bt=ct[14]/(ct[10]-1),P=ct[14]/(ct[10]+1),j=(ct[9]+1)/ct[5],Q=(ct[9]-1)/ct[5],et=(ct[8]-1)/ct[0],G=(Et[8]+1)/Et[0],gt=Bt*et,dt=Bt*G,pt=it/(-et+G),Wt=pt*-et;if(U.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(Wt),D.translateZ(pt),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert(),ct[10]===-1)D.projectionMatrix.copy(U.projectionMatrix),D.projectionMatrixInverse.copy(U.projectionMatrixInverse);else{const Yt=Bt+pt,R=P+pt,S=gt-Wt,H=dt+(it-Wt),K=j*P/R*Yt,ht=Q*P/R*Yt;D.projectionMatrix.makePerspective(S,H,K,ht,Yt,R),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}}function ut(D,U){U===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(U.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(s===null)return;let U=D.near,W=D.far;g.texture!==null&&(g.depthNear>0&&(U=g.depthNear),g.depthFar>0&&(W=g.depthFar)),k.near=M.near=b.near=U,k.far=M.far=b.far=W,(V!==k.near||Z!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),V=k.near,Z=k.far),k.layers.mask=D.layers.mask|6,b.layers.mask=k.layers.mask&3,M.layers.mask=k.layers.mask&5;const it=D.parent,ct=k.cameras;ut(k,it);for(let Et=0;Et<ct.length;Et++)ut(ct[Et],it);ct.length===2?ot(k,b,M):k.projectionMatrix.copy(b.projectionMatrix),at(D,k,it)};function at(D,U,W){W===null?D.matrix.copy(U.matrixWorld):(D.matrix.copy(W.matrixWorld),D.matrix.invert(),D.matrix.multiply(U.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(U.projectionMatrix),D.projectionMatrixInverse.copy(U.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=yl*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(D){l=D,f!==null&&(f.fixedFoveation=D),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=D)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(D){return m[D]};let ft=null;function At(D,U){if(h=U.getViewerPose(c||o),p=U,h!==null){const W=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let it=!1;W.length!==k.cameras.length&&(k.cameras.length=0,it=!0);for(let P=0;P<W.length;P++){const j=W[P];let Q=null;if(d!==null)Q=d.getViewport(j);else{const G=u.getViewSubImage(f,j);Q=G.viewport,P===0&&(t.setRenderTargetTextures(v,G.colorTexture,G.depthStencilTexture),t.setRenderTarget(v))}let et=L[P];et===void 0&&(et=new En,et.layers.enable(P),et.viewport=new Le,L[P]=et),et.matrix.fromArray(j.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(j.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(Q.x,Q.y,Q.width,Q.height),P===0&&(k.matrix.copy(et.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),it===!0&&k.cameras.push(et)}const ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();const P=u.getDepthInformation(W[0]);P&&P.isValid&&P.texture&&g.init(P,s.renderState)}if(ct&&ct.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let P=0;P<W.length;P++){const j=W[P].camera;if(j){let Q=m[j];Q||(Q=new du,m[j]=Q);const et=u.getCameraImage(j);Q.sourceTexture=et}}}}for(let W=0;W<w.length;W++){const it=T[W],ct=w[W];it!==null&&ct!==void 0&&ct.update(it,U,c||o)}ft&&ft(D,U),U.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:U}),p=null}const bt=new wu;bt.setAnimationLoop(At),this.setAnimationLoop=function(D){ft=D},this.dispose=function(){}}}const Pi=new Xn,D1=new ge;function U1(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,au(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,y,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,_,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===hn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===hn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const _=t.get(m),y=_.envMap,v=_.envMapRotation;y&&(g.envMap.value=y,Pi.copy(v),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),g.envMapRotation.value.setFromMatrix4(D1.makeRotationFromEuler(Pi)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===hn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){const _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function N1(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){const v=y.program;i.uniformBlockBinding(_,v)}function c(_,y){let v=s[_.id];v===void 0&&(p(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",g));const w=y.program;i.updateUBOMapping(_,w);const T=t.render.frame;r[_.id]!==T&&(f(_),r[_.id]=T)}function h(_){const y=u();_.__bindingPointIndex=y;const v=n.createBuffer(),w=_.__size,T=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,w,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const y=s[_.id],v=_.uniforms,w=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let T=0,A=v.length;T<A;T++){const C=Array.isArray(v[T])?v[T]:[v[T]];for(let b=0,M=C.length;b<M;b++){const L=C[b];if(d(L,T,b,w)===!0){const k=L.__offset,V=Array.isArray(L.value)?L.value:[L.value];let Z=0;for(let X=0;X<V.length;X++){const Y=V[X],st=x(Y);typeof Y=="number"||typeof Y=="boolean"?(L.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,k+Z,L.__data)):Y.isMatrix3?(L.__data[0]=Y.elements[0],L.__data[1]=Y.elements[1],L.__data[2]=Y.elements[2],L.__data[3]=0,L.__data[4]=Y.elements[3],L.__data[5]=Y.elements[4],L.__data[6]=Y.elements[5],L.__data[7]=0,L.__data[8]=Y.elements[6],L.__data[9]=Y.elements[7],L.__data[10]=Y.elements[8],L.__data[11]=0):(Y.toArray(L.__data,Z),Z+=st.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,y,v,w){const T=_.value,A=y+"_"+v;if(w[A]===void 0)return typeof T=="number"||typeof T=="boolean"?w[A]=T:w[A]=T.clone(),!0;{const C=w[A];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return w[A]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function p(_){const y=_.uniforms;let v=0;const w=16;for(let A=0,C=y.length;A<C;A++){const b=Array.isArray(y[A])?y[A]:[y[A]];for(let M=0,L=b.length;M<L;M++){const k=b[M],V=Array.isArray(k.value)?k.value:[k.value];for(let Z=0,X=V.length;Z<X;Z++){const Y=V[Z],st=x(Y),F=v%w,tt=F%st.boundary,ot=F+tt;v+=tt,ot!==0&&w-ot<st.storage&&(v+=w-ot),k.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=st.storage}}}const T=v%w;return T>0&&(v+=w-T),_.__size=v,_.__cache={},this}function x(_){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){const y=_.target;y.removeEventListener("dispose",g);const v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(const _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}class O1{constructor(t={}){const{canvas:e=Lf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),x=new Int32Array(4);let g=null,m=null;const _=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let w=!1;this._outputColorSpace=Ye;let T=0,A=0,C=null,b=-1,M=null;const L=new Le,k=new Le;let V=null;const Z=new St(0);let X=0,Y=e.width,st=e.height,F=1,tt=null,ot=null;const ut=new Le(0,0,Y,st),at=new Le(0,0,Y,st);let ft=!1;const At=new jl;let bt=!1,D=!1;const U=new ge,W=new I,it=new Le,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Et=!1;function Bt(){return C===null?F:1}let P=i;function j(E,B){return e.getContext(E,B)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ul}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),P===null){const B="webgl2";if(P=j(B,E),P===null)throw j(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Q,et,G,gt,dt,pt,Wt,Yt,R,S,H,K,ht,J,Ut,yt,Nt,Lt,mt,Ct,jt,Gt,Tt,ee;function O(){Q=new qm(P),Q.init(),Gt=new R1(P,Q),et=new Bm(P,Q,t,Gt),G=new T1(P,Q),et.reversedDepthBuffer&&f&&G.buffers.depth.setReversed(!0),gt=new jm(P),dt=new d1,pt=new A1(P,Q,G,dt,et,Gt,gt),Wt=new Hm(v),Yt=new Xm(v),R=new ep(P),Tt=new Fm(P,R),S=new $m(P,R,gt,Tt),H=new Zm(P,S,R,gt),mt=new Km(P,et,pt),yt=new zm(dt),K=new f1(v,Wt,Yt,Q,et,Tt,yt),ht=new U1(v,dt),J=new m1,Ut=new M1(Q),Lt=new Om(v,Wt,Yt,G,H,d,l),Nt=new w1(v,H,et),ee=new N1(P,gt,et,G),Ct=new km(P,Q,gt),jt=new Ym(P,Q,gt),gt.programs=K.programs,v.capabilities=et,v.extensions=Q,v.properties=dt,v.renderLists=J,v.shadowMap=Nt,v.state=G,v.info=gt}O();const _t=new L1(v,P);this.xr=_t,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const E=Q.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Q.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(E){E!==void 0&&(F=E,this.setSize(Y,st,!1))},this.getSize=function(E){return E.set(Y,st)},this.setSize=function(E,B,q=!0){if(_t.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=E,st=B,e.width=Math.floor(E*F),e.height=Math.floor(B*F),q===!0&&(e.style.width=E+"px",e.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(Y*F,st*F).floor()},this.setDrawingBufferSize=function(E,B,q){Y=E,st=B,F=q,e.width=Math.floor(E*q),e.height=Math.floor(B*q),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(ut)},this.setViewport=function(E,B,q,$){E.isVector4?ut.set(E.x,E.y,E.z,E.w):ut.set(E,B,q,$),G.viewport(L.copy(ut).multiplyScalar(F).round())},this.getScissor=function(E){return E.copy(at)},this.setScissor=function(E,B,q,$){E.isVector4?at.set(E.x,E.y,E.z,E.w):at.set(E,B,q,$),G.scissor(k.copy(at).multiplyScalar(F).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(E){G.setScissorTest(ft=E)},this.setOpaqueSort=function(E){tt=E},this.setTransparentSort=function(E){ot=E},this.getClearColor=function(E){return E.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,q=!0){let $=0;if(E){let z=!1;if(C!==null){const vt=C.texture.format;z=vt===Wl||vt===Vl||vt===Gl}if(z){const vt=C.texture.type,Rt=vt===Wn||vt===Gi||vt===nr||vt===ir||vt===Bl||vt===zl,Ot=Lt.getClearColor(),It=Lt.getClearAlpha(),$t=Ot.r,Zt=Ot.g,Xt=Ot.b;Rt?(p[0]=$t,p[1]=Zt,p[2]=Xt,p[3]=It,P.clearBufferuiv(P.COLOR,0,p)):(x[0]=$t,x[1]=Zt,x[2]=Xt,x[3]=It,P.clearBufferiv(P.COLOR,0,x))}else $|=P.COLOR_BUFFER_BIT}B&&($|=P.DEPTH_BUFFER_BIT),q&&($|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Lt.dispose(),J.dispose(),Ut.dispose(),dt.dispose(),Wt.dispose(),Yt.dispose(),H.dispose(),Tt.dispose(),ee.dispose(),K.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",Nn),_t.removeEventListener("sessionend",hc),Si.stop()};function Mt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const E=gt.autoReset,B=Nt.enabled,q=Nt.autoUpdate,$=Nt.needsUpdate,z=Nt.type;O(),gt.autoReset=E,Nt.enabled=B,Nt.autoUpdate=q,Nt.needsUpdate=$,Nt.type=z}function xt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function lt(E){const B=E.target;B.removeEventListener("dispose",lt),zt(B)}function zt(E){Qt(E),dt.remove(E)}function Qt(E){const B=dt.get(E).programs;B!==void 0&&(B.forEach(function(q){K.releaseProgram(q)}),E.isShaderMaterial&&K.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,q,$,z,vt){B===null&&(B=ct);const Rt=z.isMesh&&z.matrixWorld.determinant()<0,Ot=Xu(E,B,q,$,z);G.setMaterial($,Rt);let It=q.index,$t=1;if($.wireframe===!0){if(It=S.getWireframeAttribute(q),It===void 0)return;$t=2}const Zt=q.drawRange,Xt=q.attributes.position;let oe=Zt.start*$t,xe=(Zt.start+Zt.count)*$t;vt!==null&&(oe=Math.max(oe,vt.start*$t),xe=Math.min(xe,(vt.start+vt.count)*$t)),It!==null?(oe=Math.max(oe,0),xe=Math.min(xe,It.count)):Xt!=null&&(oe=Math.max(oe,0),xe=Math.min(xe,Xt.count));const Ie=xe-oe;if(Ie<0||Ie===1/0)return;Tt.setup(z,$,Ot,q,It);let be,_e=Ct;if(It!==null&&(be=R.get(It),_e=jt,_e.setIndex(be)),z.isMesh)$.wireframe===!0?(G.setLineWidth($.wireframeLinewidth*Bt()),_e.setMode(P.LINES)):_e.setMode(P.TRIANGLES);else if(z.isLine){let qt=$.linewidth;qt===void 0&&(qt=1),G.setLineWidth(qt*Bt()),z.isLineSegments?_e.setMode(P.LINES):z.isLineLoop?_e.setMode(P.LINE_LOOP):_e.setMode(P.LINE_STRIP)}else z.isPoints?_e.setMode(P.POINTS):z.isSprite&&_e.setMode(P.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)or("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))_e.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const qt=z._multiDrawStarts,Ae=z._multiDrawCounts,he=z._multiDrawCount,pn=It?R.get(It).bytesPerElement:1,Yi=dt.get($).currentProgram.getUniforms();for(let mn=0;mn<he;mn++)Yi.setValue(P,"_gl_DrawID",mn),_e.render(qt[mn]/pn,Ae[mn])}else if(z.isInstancedMesh)_e.renderInstances(oe,Ie,z.count);else if(q.isInstancedBufferGeometry){const qt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ae=Math.min(q.instanceCount,qt);_e.renderInstances(oe,Ie,Ae)}else _e.render(oe,Ie)};function Me(E,B,q){E.transparent===!0&&E.side===Ue&&E.forceSinglePass===!1?(E.side=hn,E.needsUpdate=!0,yr(E,B,q),E.side=yi,E.needsUpdate=!0,yr(E,B,q),E.side=Ue):yr(E,B,q)}this.compile=function(E,B,q=null){q===null&&(q=E),m=Ut.get(q),m.init(B),y.push(m),q.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),E!==q&&E.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),m.setupLights();const $=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const vt=z.material;if(vt)if(Array.isArray(vt))for(let Rt=0;Rt<vt.length;Rt++){const Ot=vt[Rt];Me(Ot,q,z),$.add(Ot)}else Me(vt,q,z),$.add(vt)}),m=y.pop(),$},this.compileAsync=function(E,B,q=null){const $=this.compile(E,B,q);return new Promise(z=>{function vt(){if($.forEach(function(Rt){dt.get(Rt).currentProgram.isReady()&&$.delete(Rt)}),$.size===0){z(E);return}setTimeout(vt,10)}Q.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let ue=null;function jn(E){ue&&ue(E)}function Nn(){Si.stop()}function hc(){Si.start()}const Si=new wu;Si.setAnimationLoop(jn),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(E){ue=E,_t.setAnimationLoop(E),E===null?Si.stop():Si.start()},_t.addEventListener("sessionstart",Nn),_t.addEventListener("sessionend",hc),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(B),B=_t.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,B,C),m=Ut.get(E,y.length),m.init(B),y.push(m),U.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),At.setFromProjectionMatrix(U,Hn,B.reversedDepth),D=this.localClippingEnabled,bt=yt.init(this.clippingPlanes,D),g=J.get(E,_.length),g.init(),_.push(g),_t.enabled===!0&&_t.isPresenting===!0){const vt=v.xr.getDepthSensingMesh();vt!==null&&Ho(vt,B,-1/0,v.sortObjects)}Ho(E,B,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(tt,ot),Et=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,Et&&Lt.addToRenderList(g,E),this.info.render.frame++,bt===!0&&yt.beginShadows();const q=m.state.shadowsArray;Nt.render(q,E,B),bt===!0&&yt.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=g.opaque,z=g.transmissive;if(m.setupLights(),B.isArrayCamera){const vt=B.cameras;if(z.length>0)for(let Rt=0,Ot=vt.length;Rt<Ot;Rt++){const It=vt[Rt];fc($,z,E,It)}Et&&Lt.render(E);for(let Rt=0,Ot=vt.length;Rt<Ot;Rt++){const It=vt[Rt];uc(g,E,It,It.viewport)}}else z.length>0&&fc($,z,E,B),Et&&Lt.render(E),uc(g,E,B);C!==null&&A===0&&(pt.updateMultisampleRenderTarget(C),pt.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(v,E,B),Tt.resetDefaultState(),b=-1,M=null,y.pop(),y.length>0?(m=y[y.length-1],bt===!0&&yt.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Ho(E,B,q,$){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||At.intersectsSprite(E)){$&&it.setFromMatrixPosition(E.matrixWorld).applyMatrix4(U);const Rt=H.update(E),Ot=E.material;Ot.visible&&g.push(E,Rt,Ot,q,it.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||At.intersectsObject(E))){const Rt=H.update(E),Ot=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),it.copy(E.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),it.copy(Rt.boundingSphere.center)),it.applyMatrix4(E.matrixWorld).applyMatrix4(U)),Array.isArray(Ot)){const It=Rt.groups;for(let $t=0,Zt=It.length;$t<Zt;$t++){const Xt=It[$t],oe=Ot[Xt.materialIndex];oe&&oe.visible&&g.push(E,Rt,oe,q,it.z,Xt)}}else Ot.visible&&g.push(E,Rt,Ot,q,it.z,null)}}const vt=E.children;for(let Rt=0,Ot=vt.length;Rt<Ot;Rt++)Ho(vt[Rt],B,q,$)}function uc(E,B,q,$){const z=E.opaque,vt=E.transmissive,Rt=E.transparent;m.setupLightsView(q),bt===!0&&yt.setGlobalState(v.clippingPlanes,q),$&&G.viewport(L.copy($)),z.length>0&&_r(z,B,q),vt.length>0&&_r(vt,B,q),Rt.length>0&&_r(Rt,B,q),G.buffers.depth.setTest(!0),G.buffers.depth.setMask(!0),G.buffers.color.setMask(!0),G.setPolygonOffset(!1)}function fc(E,B,q,$){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[$.id]===void 0&&(m.state.transmissionRenderTarget[$.id]=new Rn(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?Vn:Wn,minFilter:Bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));const vt=m.state.transmissionRenderTarget[$.id],Rt=$.viewport||L;vt.setSize(Rt.z*v.transmissionResolutionScale,Rt.w*v.transmissionResolutionScale);const Ot=v.getRenderTarget(),It=v.getActiveCubeFace(),$t=v.getActiveMipmapLevel();v.setRenderTarget(vt),v.getClearColor(Z),X=v.getClearAlpha(),X<1&&v.setClearColor(16777215,.5),v.clear(),Et&&Lt.render(q);const Zt=v.toneMapping;v.toneMapping=vi;const Xt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),m.setupLightsView($),bt===!0&&yt.setGlobalState(v.clippingPlanes,$),_r(E,q,$),pt.updateMultisampleRenderTarget(vt),pt.updateRenderTargetMipmap(vt),Q.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let xe=0,Ie=B.length;xe<Ie;xe++){const be=B[xe],_e=be.object,qt=be.geometry,Ae=be.material,he=be.group;if(Ae.side===Ue&&_e.layers.test($.layers)){const pn=Ae.side;Ae.side=hn,Ae.needsUpdate=!0,dc(_e,q,$,qt,Ae,he),Ae.side=pn,Ae.needsUpdate=!0,oe=!0}}oe===!0&&(pt.updateMultisampleRenderTarget(vt),pt.updateRenderTargetMipmap(vt))}v.setRenderTarget(Ot,It,$t),v.setClearColor(Z,X),Xt!==void 0&&($.viewport=Xt),v.toneMapping=Zt}function _r(E,B,q){const $=B.isScene===!0?B.overrideMaterial:null;for(let z=0,vt=E.length;z<vt;z++){const Rt=E[z],Ot=Rt.object,It=Rt.geometry,$t=Rt.group;let Zt=Rt.material;Zt.allowOverride===!0&&$!==null&&(Zt=$),Ot.layers.test(q.layers)&&dc(Ot,B,q,It,Zt,$t)}}function dc(E,B,q,$,z,vt){E.onBeforeRender(v,B,q,$,z,vt),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(v,B,q,$,E,vt),z.transparent===!0&&z.side===Ue&&z.forceSinglePass===!1?(z.side=hn,z.needsUpdate=!0,v.renderBufferDirect(q,B,$,z,E,vt),z.side=yi,z.needsUpdate=!0,v.renderBufferDirect(q,B,$,z,E,vt),z.side=Ue):v.renderBufferDirect(q,B,$,z,E,vt),E.onAfterRender(v,B,q,$,z,vt)}function yr(E,B,q){B.isScene!==!0&&(B=ct);const $=dt.get(E),z=m.state.lights,vt=m.state.shadowsArray,Rt=z.state.version,Ot=K.getParameters(E,z.state,vt,B,q),It=K.getProgramCacheKey(Ot);let $t=$.programs;$.environment=E.isMeshStandardMaterial?B.environment:null,$.fog=B.fog,$.envMap=(E.isMeshStandardMaterial?Yt:Wt).get(E.envMap||$.environment),$.envMapRotation=$.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,$t===void 0&&(E.addEventListener("dispose",lt),$t=new Map,$.programs=$t);let Zt=$t.get(It);if(Zt!==void 0){if($.currentProgram===Zt&&$.lightsStateVersion===Rt)return mc(E,Ot),Zt}else Ot.uniforms=K.getUniforms(E),E.onBeforeCompile(Ot,v),Zt=K.acquireProgram(Ot,It),$t.set(It,Zt),$.uniforms=Ot.uniforms;const Xt=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Xt.clippingPlanes=yt.uniform),mc(E,Ot),$.needsLights=$u(E),$.lightsStateVersion=Rt,$.needsLights&&(Xt.ambientLightColor.value=z.state.ambient,Xt.lightProbe.value=z.state.probe,Xt.directionalLights.value=z.state.directional,Xt.directionalLightShadows.value=z.state.directionalShadow,Xt.spotLights.value=z.state.spot,Xt.spotLightShadows.value=z.state.spotShadow,Xt.rectAreaLights.value=z.state.rectArea,Xt.ltc_1.value=z.state.rectAreaLTC1,Xt.ltc_2.value=z.state.rectAreaLTC2,Xt.pointLights.value=z.state.point,Xt.pointLightShadows.value=z.state.pointShadow,Xt.hemisphereLights.value=z.state.hemi,Xt.directionalShadowMap.value=z.state.directionalShadowMap,Xt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Xt.spotShadowMap.value=z.state.spotShadowMap,Xt.spotLightMatrix.value=z.state.spotLightMatrix,Xt.spotLightMap.value=z.state.spotLightMap,Xt.pointShadowMap.value=z.state.pointShadowMap,Xt.pointShadowMatrix.value=z.state.pointShadowMatrix),$.currentProgram=Zt,$.uniformsList=null,Zt}function pc(E){if(E.uniformsList===null){const B=E.currentProgram.getUniforms();E.uniformsList=vo.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function mc(E,B){const q=dt.get(E);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function Xu(E,B,q,$,z){B.isScene!==!0&&(B=ct),pt.resetTextureUnits();const vt=B.fog,Rt=$.isMeshStandardMaterial?B.environment:null,Ot=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:bs,It=($.isMeshStandardMaterial?Yt:Wt).get($.envMap||Rt),$t=$.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Zt=!!q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Xt=!!q.morphAttributes.position,oe=!!q.morphAttributes.normal,xe=!!q.morphAttributes.color;let Ie=vi;$.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ie=v.toneMapping);const be=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,_e=be!==void 0?be.length:0,qt=dt.get($),Ae=m.state.lights;if(bt===!0&&(D===!0||E!==M)){const on=E===M&&$.id===b;yt.setState($,E,on)}let he=!1;$.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==Ae.state.version||qt.outputColorSpace!==Ot||z.isBatchedMesh&&qt.batching===!1||!z.isBatchedMesh&&qt.batching===!0||z.isBatchedMesh&&qt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&qt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&qt.instancing===!1||!z.isInstancedMesh&&qt.instancing===!0||z.isSkinnedMesh&&qt.skinning===!1||!z.isSkinnedMesh&&qt.skinning===!0||z.isInstancedMesh&&qt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&qt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&qt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&qt.instancingMorph===!1&&z.morphTexture!==null||qt.envMap!==It||$.fog===!0&&qt.fog!==vt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==yt.numPlanes||qt.numIntersection!==yt.numIntersection)||qt.vertexAlphas!==$t||qt.vertexTangents!==Zt||qt.morphTargets!==Xt||qt.morphNormals!==oe||qt.morphColors!==xe||qt.toneMapping!==Ie||qt.morphTargetsCount!==_e)&&(he=!0):(he=!0,qt.__version=$.version);let pn=qt.currentProgram;he===!0&&(pn=yr($,B,z));let Yi=!1,mn=!1,Fs=!1;const Re=pn.getUniforms(),yn=qt.uniforms;if(G.useProgram(pn.program)&&(Yi=!0,mn=!0,Fs=!0),$.id!==b&&(b=$.id,mn=!0),Yi||M!==E){G.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Re.setValue(P,"projectionMatrix",E.projectionMatrix),Re.setValue(P,"viewMatrix",E.matrixWorldInverse);const fn=Re.map.cameraPosition;fn!==void 0&&fn.setValue(P,W.setFromMatrixPosition(E.matrixWorld)),et.logarithmicDepthBuffer&&Re.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Re.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,mn=!0,Fs=!0)}if(z.isSkinnedMesh){Re.setOptional(P,z,"bindMatrix"),Re.setOptional(P,z,"bindMatrixInverse");const on=z.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Re.setValue(P,"boneTexture",on.boneTexture,pt))}z.isBatchedMesh&&(Re.setOptional(P,z,"batchingTexture"),Re.setValue(P,"batchingTexture",z._matricesTexture,pt),Re.setOptional(P,z,"batchingIdTexture"),Re.setValue(P,"batchingIdTexture",z._indirectTexture,pt),Re.setOptional(P,z,"batchingColorTexture"),z._colorsTexture!==null&&Re.setValue(P,"batchingColorTexture",z._colorsTexture,pt));const Mn=q.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&mt.update(z,q,pn),(mn||qt.receiveShadow!==z.receiveShadow)&&(qt.receiveShadow=z.receiveShadow,Re.setValue(P,"receiveShadow",z.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(yn.envMap.value=It,yn.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&B.environment!==null&&(yn.envMapIntensity.value=B.environmentIntensity),mn&&(Re.setValue(P,"toneMappingExposure",v.toneMappingExposure),qt.needsLights&&qu(yn,Fs),vt&&$.fog===!0&&ht.refreshFogUniforms(yn,vt),ht.refreshMaterialUniforms(yn,$,F,st,m.state.transmissionRenderTarget[E.id]),vo.upload(P,pc(qt),yn,pt)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(vo.upload(P,pc(qt),yn,pt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Re.setValue(P,"center",z.center),Re.setValue(P,"modelViewMatrix",z.modelViewMatrix),Re.setValue(P,"normalMatrix",z.normalMatrix),Re.setValue(P,"modelMatrix",z.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const on=$.uniformsGroups;for(let fn=0,Go=on.length;fn<Go;fn++){const bi=on[fn];ee.update(bi,pn),ee.bind(bi,pn)}}return pn}function qu(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function $u(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,B,q){const $=dt.get(E);$.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),dt.get(E.texture).__webglTexture=B,dt.get(E.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:q,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){const q=dt.get(E);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0};const Yu=P.createFramebuffer();this.setRenderTarget=function(E,B=0,q=0){C=E,T=B,A=q;let $=!0,z=null,vt=!1,Rt=!1;if(E){const It=dt.get(E);if(It.__useDefaultFramebuffer!==void 0)G.bindFramebuffer(P.FRAMEBUFFER,null),$=!1;else if(It.__webglFramebuffer===void 0)pt.setupRenderTarget(E);else if(It.__hasExternalTextures)pt.rebindTextures(E,dt.get(E.texture).__webglTexture,dt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Xt=E.depthTexture;if(It.__boundDepthTexture!==Xt){if(Xt!==null&&dt.has(Xt)&&(E.width!==Xt.image.width||E.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(E)}}const $t=E.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Rt=!0);const Zt=dt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Zt[B])?z=Zt[B][q]:z=Zt[B],vt=!0):E.samples>0&&pt.useMultisampledRTT(E)===!1?z=dt.get(E).__webglMultisampledFramebuffer:Array.isArray(Zt)?z=Zt[q]:z=Zt,L.copy(E.viewport),k.copy(E.scissor),V=E.scissorTest}else L.copy(ut).multiplyScalar(F).floor(),k.copy(at).multiplyScalar(F).floor(),V=ft;if(q!==0&&(z=Yu),G.bindFramebuffer(P.FRAMEBUFFER,z)&&$&&G.drawBuffers(E,z),G.viewport(L),G.scissor(k),G.setScissorTest(V),vt){const It=dt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,It.__webglTexture,q)}else if(Rt){const It=B;for(let $t=0;$t<E.textures.length;$t++){const Zt=dt.get(E.textures[$t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+$t,Zt.__webglTexture,q,It)}}else if(E!==null&&q!==0){const It=dt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,It.__webglTexture,q)}b=-1},this.readRenderTargetPixels=function(E,B,q,$,z,vt,Rt,Ot=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=dt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0&&(It=It[Rt]),It){G.bindFramebuffer(P.FRAMEBUFFER,It);try{const $t=E.textures[Ot],Zt=$t.format,Xt=$t.type;if(!et.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-$&&q>=0&&q<=E.height-z&&(E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ot),P.readPixels(B,q,$,z,Gt.convert(Zt),Gt.convert(Xt),vt))}finally{const $t=C!==null?dt.get(C).__webglFramebuffer:null;G.bindFramebuffer(P.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(E,B,q,$,z,vt,Rt,Ot=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=dt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0&&(It=It[Rt]),It)if(B>=0&&B<=E.width-$&&q>=0&&q<=E.height-z){G.bindFramebuffer(P.FRAMEBUFFER,It);const $t=E.textures[Ot],Zt=$t.format,Xt=$t.type;if(!et.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const oe=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,oe),P.bufferData(P.PIXEL_PACK_BUFFER,vt.byteLength,P.STREAM_READ),E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ot),P.readPixels(B,q,$,z,Gt.convert(Zt),Gt.convert(Xt),0);const xe=C!==null?dt.get(C).__webglFramebuffer:null;G.bindFramebuffer(P.FRAMEBUFFER,xe);const Ie=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Df(P,Ie,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,oe),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,vt),P.deleteBuffer(oe),P.deleteSync(Ie),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,q=0){const $=Math.pow(2,-q),z=Math.floor(E.image.width*$),vt=Math.floor(E.image.height*$),Rt=B!==null?B.x:0,Ot=B!==null?B.y:0;pt.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,q,0,0,Rt,Ot,z,vt),G.unbindTexture()};const ju=P.createFramebuffer(),Ku=P.createFramebuffer();this.copyTextureToTexture=function(E,B,q=null,$=null,z=0,vt=null){vt===null&&(z!==0?(or("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),vt=z,z=0):vt=0);let Rt,Ot,It,$t,Zt,Xt,oe,xe,Ie;const be=E.isCompressedTexture?E.mipmaps[vt]:E.image;if(q!==null)Rt=q.max.x-q.min.x,Ot=q.max.y-q.min.y,It=q.isBox3?q.max.z-q.min.z:1,$t=q.min.x,Zt=q.min.y,Xt=q.isBox3?q.min.z:0;else{const Mn=Math.pow(2,-z);Rt=Math.floor(be.width*Mn),Ot=Math.floor(be.height*Mn),E.isDataArrayTexture?It=be.depth:E.isData3DTexture?It=Math.floor(be.depth*Mn):It=1,$t=0,Zt=0,Xt=0}$!==null?(oe=$.x,xe=$.y,Ie=$.z):(oe=0,xe=0,Ie=0);const _e=Gt.convert(B.format),qt=Gt.convert(B.type);let Ae;B.isData3DTexture?(pt.setTexture3D(B,0),Ae=P.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(pt.setTexture2DArray(B,0),Ae=P.TEXTURE_2D_ARRAY):(pt.setTexture2D(B,0),Ae=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);const he=P.getParameter(P.UNPACK_ROW_LENGTH),pn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Yi=P.getParameter(P.UNPACK_SKIP_PIXELS),mn=P.getParameter(P.UNPACK_SKIP_ROWS),Fs=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,be.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,be.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,$t),P.pixelStorei(P.UNPACK_SKIP_ROWS,Zt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Xt);const Re=E.isDataArrayTexture||E.isData3DTexture,yn=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){const Mn=dt.get(E),on=dt.get(B),fn=dt.get(Mn.__renderTarget),Go=dt.get(on.__renderTarget);G.bindFramebuffer(P.READ_FRAMEBUFFER,fn.__webglFramebuffer),G.bindFramebuffer(P.DRAW_FRAMEBUFFER,Go.__webglFramebuffer);for(let bi=0;bi<It;bi++)Re&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,dt.get(E).__webglTexture,z,Xt+bi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,dt.get(B).__webglTexture,vt,Ie+bi)),P.blitFramebuffer($t,Zt,Rt,Ot,oe,xe,Rt,Ot,P.DEPTH_BUFFER_BIT,P.NEAREST);G.bindFramebuffer(P.READ_FRAMEBUFFER,null),G.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(z!==0||E.isRenderTargetTexture||dt.has(E)){const Mn=dt.get(E),on=dt.get(B);G.bindFramebuffer(P.READ_FRAMEBUFFER,ju),G.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ku);for(let fn=0;fn<It;fn++)Re?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Mn.__webglTexture,z,Xt+fn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Mn.__webglTexture,z),yn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,on.__webglTexture,vt,Ie+fn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,on.__webglTexture,vt),z!==0?P.blitFramebuffer($t,Zt,Rt,Ot,oe,xe,Rt,Ot,P.COLOR_BUFFER_BIT,P.NEAREST):yn?P.copyTexSubImage3D(Ae,vt,oe,xe,Ie+fn,$t,Zt,Rt,Ot):P.copyTexSubImage2D(Ae,vt,oe,xe,$t,Zt,Rt,Ot);G.bindFramebuffer(P.READ_FRAMEBUFFER,null),G.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else yn?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(Ae,vt,oe,xe,Ie,Rt,Ot,It,_e,qt,be.data):B.isCompressedArrayTexture?P.compressedTexSubImage3D(Ae,vt,oe,xe,Ie,Rt,Ot,It,_e,be.data):P.texSubImage3D(Ae,vt,oe,xe,Ie,Rt,Ot,It,_e,qt,be):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,vt,oe,xe,Rt,Ot,_e,qt,be.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,vt,oe,xe,be.width,be.height,_e,be.data):P.texSubImage2D(P.TEXTURE_2D,vt,oe,xe,Rt,Ot,_e,qt,be);P.pixelStorei(P.UNPACK_ROW_LENGTH,he),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,pn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Yi),P.pixelStorei(P.UNPACK_SKIP_ROWS,mn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Fs),vt===0&&B.generateMipmaps&&P.generateMipmap(Ae),G.unbindTexture()},this.initRenderTarget=function(E){dt.get(E).__webglFramebuffer===void 0&&pt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?pt.setTextureCube(E,0):E.isData3DTexture?pt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?pt.setTexture2DArray(E,0):pt.setTexture2D(E,0),G.unbindTexture()},this.resetState=function(){T=0,A=0,C=null,G.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}const _o={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ds{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const F1=new sc(-1,1,1,-1,0,1);class k1 extends ye{constructor(){super(),this.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new te([0,2,0,0,2,0],2))}}const B1=new k1;class oc{constructor(t){this._mesh=new kt(B1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,F1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class z1 extends Ds{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ve?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ar.clone(t.uniforms),this.material=new Ve({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new oc(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Th extends Ds{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class H1 extends Ds{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class G1{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new rt);this._width=i.width,this._height=i.height,e=new Rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Vn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new z1(_o),this.copyPass.material.blending=ai,this.clock=new Jd}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Th!==void 0&&(o instanceof Th?i=!0:o instanceof H1&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class V1 extends Ds{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new St}render(t,e,i){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const W1={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new St(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ts extends Ds{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new rt(t.x,t.y):new rt(256,256),this.clearColor=new St(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Rn(r,o,{type:Vn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new Rn(r,o,{type:Vn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new Rn(r,o,{type:Vn});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=W1;this.highPassUniforms=ar.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ve({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new rt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ar.clone(_o.uniforms),this.blendMaterial=new Ve({uniforms:this.copyUniforms,vertexShader:_o.vertexShader,fragmentShader:_o.fragmentShader,blending:tn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new St,this._oldClearAlpha=1,this._basic=new je,this._fsQuad=new oc(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new rt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ts.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ts.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Ve({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new rt(.5,.5)},direction:{value:new rt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(t){return new Ve({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ts.BlurDirectionX=new rt(1,0);Ts.BlurDirectionY=new rt(0,1);const Qr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class X1 extends Ds{constructor(){super(),this.uniforms=ar.clone(Qr.uniforms),this.material=new Vd({name:Qr.name,uniforms:this.uniforms,vertexShader:Qr.vertexShader,fragmentShader:Qr.fragmentShader}),this._fsQuad=new oc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ce.getTransfer(this._outputColorSpace)===pe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===zh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Hh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Gh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Fl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Wh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Xh?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Vh&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function ac(n,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count;let o=0;const a=Object.keys(n.attributes),l={},c={},h=[],u=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let _=0,y=a.length;_<y;_++){const v=a[_],w=n.attributes[v];l[v]=new w.constructor(new w.array.constructor(w.count*w.itemSize),w.itemSize,w.normalized);const T=n.morphAttributes[v];T&&(c[v]||(c[v]=[]),T.forEach((A,C)=>{const b=new A.array.constructor(A.count*A.itemSize);c[v][C]=new A.constructor(b,A.itemSize,A.normalized)}))}const d=t*.5,p=Math.log10(1/t),x=Math.pow(10,p),g=d*x;for(let _=0;_<r;_++){const y=i?i.getX(_):_;let v="";for(let w=0,T=a.length;w<T;w++){const A=a[w],C=n.getAttribute(A),b=C.itemSize;for(let M=0;M<b;M++)v+=`${~~(C[u[M]](y)*x+g)},`}if(v in e)h.push(e[v]);else{for(let w=0,T=a.length;w<T;w++){const A=a[w],C=n.getAttribute(A),b=n.morphAttributes[A],M=C.itemSize,L=l[A],k=c[A];for(let V=0;V<M;V++){const Z=u[V],X=f[V];if(L[X](o,C[Z](y)),b)for(let Y=0,st=b.length;Y<st;Y++)k[Y][X](o,b[Y][Z](y))}}e[v]=o,h.push(o),o++}}const m=n.clone();for(const _ in n.attributes){const y=l[_];if(m.setAttribute(_,new y.constructor(y.array.slice(0,o*y.itemSize),y.itemSize,y.normalized)),_ in c)for(let v=0;v<c[_].length;v++){const w=c[_][v];m.morphAttributes[_][v]=new w.constructor(w.array.slice(0,o*w.itemSize),w.itemSize,w.normalized)}}return m.setIndex(h),m}function q1(n,t,e){let i=Math.imul(n|0,374761393)+Math.imul(t|0,668265263)+Math.imul(e|0,1442695041);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967295}function me(n,t,e,i,s=.5,r=1,o=1){const a=new Float32Array(n*n);let l=1,c=0,h=t;for(let u=0;u<e;u++){const f=Math.max(2,Math.min(256,Math.round(h*r))),d=Math.max(2,Math.min(256,Math.round(h*o))),p=new Float32Array(f*d);for(let x=0;x<d;x++)for(let g=0;g<f;g++)p[x*f+g]=q1(g,x,i+u*977);for(let x=0;x<n;x++){const g=x/n*d,m=Math.floor(g),_=m%d,y=(_+1)%d,v=g-m,w=v*v*(3-2*v),T=_*f,A=y*f,C=x*n;for(let b=0;b<n;b++){const M=b/n*f,L=Math.floor(M),k=L%f,V=(k+1)%f,Z=M-L,X=Z*Z*(3-2*Z),Y=p[T+k],st=p[T+V],F=p[A+k],tt=p[A+V],ot=(Y+(st-Y)*X)*(1-w)+(F+(tt-F)*X)*w;a[C+b]+=ot*l}}c+=l,l*=s,h*=2}for(let u=0;u<a.length;u++)a[u]/=c;return a}const Oe=n=>n<0?0:n>1?1:n,un=(n,t,e)=>{const i=Oe((e-n)/(t-n));return i*i*(3-2*i)},re=n=>Math.max(0,Math.min(255,Math.round(n*255)));function rn(n,t){const e=document.createElement("canvas");return e.width=n,e.height=t,e}function de(n,{srgb:t=!1,repeat:e=1,aniso:i=8}={}){const s=new Ps(n);return s.wrapS=s.wrapT=wo,Array.isArray(e)?s.repeat.set(e[0],e[1]):s.repeat.set(e,e),t&&(s.colorSpace=Ye),s.anisotropy=i,s.needsUpdate=!0,s}function $n(n,t,e){const i=rn(t,t),s=i.getContext("2d"),r=s.createImageData(t,t);for(let o=0;o<t;o++){const a=(o-1+t)%t,l=(o+1)%t;for(let c=0;c<t;c++){const h=(c-1+t)%t,u=(c+1)%t,f=(n[o*t+u]-n[o*t+h])*e,d=(n[l*t+c]-n[a*t+c])*e,p=1/Math.sqrt(f*f+d*d+1),x=(o*t+c)*4;r.data[x]=re(-f*p*.5+.5),r.data[x+1]=re(d*p*.5+.5),r.data[x+2]=re(p*.5+.5),r.data[x+3]=255}}return s.putImageData(r,0,0),i}function Yn(n,t,e,i){const s=rn(t,t),r=s.getContext("2d"),o=r.createImageData(t,t);for(let a=0;a<n.length;a++){const l=re(e+(i-e)*Oe(n[a]));o.data[a*4]=l,o.data[a*4+1]=l,o.data[a*4+2]=l,o.data[a*4+3]=255}return r.putImageData(o,0,0),s}function $1(n,t,e,i,s,r,o,a){n.strokeStyle=o,n.lineWidth=a,n.lineCap="round";const l=[e],c=[i],h=20;e<h?l.push(e+t):e>t-h&&l.push(e-t),i<h?c.push(i+t):i>t-h&&c.push(i-t);for(const u of l)for(const f of c)n.beginPath(),n.moveTo(e+u,i+f),n.lineTo(s+u,r+f),n.stroke()}function Us(n){let t=n>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}let to=null;function Y1(){if(to)return to;const n=512,t=me(n,4,4,101),e=me(n,18,4,217),i=me(n,72,2,331),s=new Float32Array(n*n);for(let u=0;u<s.length;u++)s[u]=t[u]*.42+e[u]*.34+i[u]*.24;const r=rn(n,n),o=r.getContext("2d"),a=o.createImageData(n,n);for(let u=0;u<n;u++)for(let f=0;f<n;f++){const d=u*n+f,p=s[d],x=t[d],g=e[d],m=i[d];let _=.8+p*.17+(g-.5)*.07,y=.82+p*.15+(m-.5)*.05,v=.74+p*.15+(x-.5)*.05;if(x>.61){const T=un(.61,.92,x)*.35;_+=T*.1,y+=T*.04,v-=T*.08}if(g<.36){const T=un(.36,.12,g)*.4;_-=T*.26,y-=T*.24,v-=T*.2}const w=d*4;a.data[w]=re(_),a.data[w+1]=re(y),a.data[w+2]=re(v),a.data[w+3]=255}o.putImageData(a,0,0);const l=Us(9917);for(let u=0;u<11e3;u++){const f=l()*n,d=l()*n,p=3+l()*10,x=Math.PI*.5+(l()-.5)*1.15,g=165+l()*85,m=l();let _;m<.5?_=`rgba(${Math.round(g*.86)},${Math.round(g)},${Math.round(g*.7)},${.2+l()*.32})`:m<.8?_=`rgba(${Math.round(g*.95)},${Math.round(g*.98)},${Math.round(g*.78)},${.16+l()*.3})`:_=`rgba(${Math.round(g*.62)},${Math.round(g*.56)},${Math.round(g*.42)},${.2+l()*.28})`,$1(o,n,f,d,f+Math.cos(x)*p,d+Math.sin(x)*p,_,.65+l()*1.25)}for(let u=0;u<420;u++){const f=l()*n,d=l()*n,p=.8+l()*2.1,x=120+l()*80,g=l();o.fillStyle=`rgba(${Math.round(x+g*22)},${Math.round(x+g*12)},${Math.round(x*.86)},${.35+l()*.3})`;for(const m of[0,f<6?n:0,f>n-6?-n:0])for(const _ of[0,d<6?n:0,d>n-6?-n:0])(m||_)&&!(m===0||_===0)||(o.beginPath(),o.arc(f+m,d+_,p,0,Math.PI*2),o.fill())}const c=new Float32Array(n*n);for(let u=0;u<c.length;u++)c[u]=.78+t[u]*.1+i[u]*.12;const h=40;return to={map:de(r,{srgb:!0,repeat:h,aniso:8}),normalMap:de($n(s,n,34),{repeat:h,aniso:8}),roughnessMap:de(Yn(c,n,.7,1),{repeat:h,aniso:4})},to}let eo=null;function Cu(){if(eo)return eo;const n=256,t=me(n,4,4,71),e=me(n,20,3,83),i=me(n,80,1,97),s=new Float32Array(n*n),r=new Float32Array(n*n),o=rn(n,n),a=o.getContext("2d"),l=a.createImageData(n,n);for(let h=0;h<s.length;h++){const u=t[h]*.45+e[h]*.33+i[h]*.22;s[h]=u;let f=.84+t[h]*.1+(e[h]-.5)*.09+(i[h]-.5)*.05;e[h]<.3&&(f-=un(.3,.12,e[h])*.16),f=Oe(f);const d=h*4;l.data[d]=re(f),l.data[d+1]=re(f*.995),l.data[d+2]=re(f*.985),l.data[d+3]=255,r[h]=Oe(.34+(t[h]-.5)*.3+(e[h]-.5)*.24+(e[h]<.3?.18:0))}a.putImageData(l,0,0);const c=Us(773);for(let h=0;h<90;h++){const u=c()*n,f=c()*n,d=5+c()*26,p=c()*Math.PI*2;a.strokeStyle=`rgba(245,245,240,${.05+c()*.13})`,a.lineWidth=.5+c()*.8,a.beginPath(),a.moveTo(u,f),a.lineTo(u+Math.cos(p)*d,f+Math.sin(p)*d),a.stroke()}for(let h=0;h<160;h++){const u=c()*n,f=c()*n;a.fillStyle=`rgba(40,34,28,${.18+c()*.3})`,a.beginPath(),a.arc(u,f,.4+c()*1.3,0,Math.PI*2),a.fill()}for(let h=0;h<26;h++){const u=c()*n,f=c()*n,d=8+c()*34,p=a.createLinearGradient(u,f,u,f+d);p.addColorStop(0,"rgba(35,28,20,0.22)"),p.addColorStop(1,"rgba(35,28,20,0)"),a.fillStyle=p,a.fillRect(u,f,1.4+c()*2.4,d)}return eo={map:de(o,{srgb:!0,repeat:1,aniso:8}),normalMap:de($n(s,n,11),{repeat:1,aniso:8}),roughnessMap:de(Yn(r,n,0,1),{repeat:1,aniso:4})},eo}let no=null;function Pu(){if(no)return no;const n=256,t=me(n,5,3,137,.55,.28,2.6),e=me(n,40,2,149,.5,1.4,.7),i=new Float32Array(n*n),s=new Float32Array(n*n),r=rn(n,n),o=r.getContext("2d"),a=o.createImageData(n,n);for(let c=0;c<i.length;c++){const h=t[c]*.68+e[c]*.32;i[c]=h;let u=.79+t[c]*.19+(e[c]-.5)*.07;u=Oe(u);const f=c*4;a.data[f]=re(u),a.data[f+1]=re(u),a.data[f+2]=re(u*1.01),a.data[f+3]=255,s[c]=Oe(.23+t[c]*.24+(e[c]-.5)*.14)}o.putImageData(a,0,0);const l=Us(139);for(let c=0;c<140;c++){const h=l()*n,u=l()*n,f=10+l()*46,d=(l()-.5)*.35;o.strokeStyle=`rgba(${l()>.5?"255,255,250":"45,48,52"},${.06+l()*.15})`,o.lineWidth=.4+l()*.9,o.beginPath(),o.moveTo(h,u),o.lineTo(h+Math.cos(d)*f,u+Math.sin(d)*f),o.stroke()}return no={map:de(r,{srgb:!0,repeat:1,aniso:8}),normalMap:de($n(i,n,9),{repeat:1,aniso:8}),roughnessMap:de(Yn(s,n,0,1),{repeat:1,aniso:4})},no}let io=null;function j1(){if(io)return io;const n=256,t=me(n,4,4,281),e=me(n,18,3,293),i=me(n,70,2,307),s=new Float32Array(n*n),r=new Float32Array(n*n),o=rn(n,n),a=o.getContext("2d"),l=a.createImageData(n,n);for(let h=0;h<s.length;h++){const u=t[h]*.42+e[h]*.34+i[h]*.24;s[h]=u;let f=.6+t[h]*.26+(e[h]-.5)*.14+(i[h]-.5)*.1;i[h]<.28&&(f-=un(.28,.08,i[h])*.22),t[h]>.72&&(f+=un(.72,.95,t[h])*.1),f=Oe(f);const d=h*4;l.data[d]=re(f*1),l.data[d+1]=re(f*.99),l.data[d+2]=re(f*.96),l.data[d+3]=255,r[h]=Oe(.8+t[h]*.12+i[h]*.08)}a.putImageData(l,0,0);const c=Us(311);for(let h=0;h<16;h++){let u=c()*n,f=c()*n,d=c()*Math.PI*2;a.strokeStyle=`rgba(40,38,34,${.16+c()*.16})`,a.lineWidth=.5+c()*.7,a.beginPath(),a.moveTo(u,f);for(let p=0;p<9;p++)d+=(c()-.5)*.9,u+=Math.cos(d)*(5+c()*8),f+=Math.sin(d)*(5+c()*8),a.lineTo(u,f);a.stroke()}for(let h=0;h<40;h++){const u=c()*n,f=c()*n,d=6+c()*22,p=a.createRadialGradient(u,f,0,u,f,d);p.addColorStop(0,"rgba(45,42,36,0.16)"),p.addColorStop(1,"rgba(45,42,36,0)"),a.fillStyle=p,a.fillRect(u-d,f-d,d*2,d*2)}return io={map:de(o,{srgb:!0,repeat:1,aniso:8}),normalMap:de($n(s,n,22),{repeat:1,aniso:8}),roughnessMap:de(Yn(r,n,0,1),{repeat:1,aniso:4})},io}let so=null;function K1(){if(so)return so;const n=256,t=me(n,12,3,409),e=me(n,48,2,419),i=new Float32Array(n*n),s=new Float32Array(n*n),r=rn(n,n),o=r.getContext("2d"),a=o.createImageData(n,n);for(let l=0;l<n;l++)for(let c=0;c<n;c++){const h=l*n+c,u=(c+l)%64,f=u<32?1:0,d=Math.min(u%32,32-u%32)/2.5,p=Oe(Math.min(1,d)),x=un(.58,.86,t[h])*.6+un(.7,.92,e[h])*.36;let g=f?.075:.84,m=f?.08:.63,_=f?.09:.14;g=g*(1-x)+.38*x,m=m*(1-x)+.36*x,_=_*(1-x)+.32*x;const y=.86+(e[h]-.5)*.2+(t[h]-.5)*.1;g*=y,m*=y,_*=y,i[h]=.5+(f?-.22:.2)*p+(e[h]-.5)*.18,s[h]=Oe(.42+x*.32+(t[h]-.5)*.2);const v=h*4;a.data[v]=re(g),a.data[v+1]=re(m),a.data[v+2]=re(_),a.data[v+3]=255}return o.putImageData(a,0,0),so={map:de(r,{srgb:!0,repeat:1,aniso:8}),normalMap:de($n(i,n,18),{repeat:1,aniso:8}),roughnessMap:de(Yn(s,n,0,1),{repeat:1,aniso:4})},so}let ro=null;function Iu(){if(ro)return ro;const n=256,t=me(n,60,2,523),e=me(n,10,3,541),i=new Float32Array(n*n),s=new Float32Array(n*n),r=rn(n,n),o=r.getContext("2d"),a=o.createImageData(n,n);for(let l=0;l<n;l++)for(let c=0;c<n;c++){const h=l*n+c,u=(l+(1-Math.abs(c/n-.5)*2)*10)%32,f=u<14?un(0,2.5,u)*un(14,11.5,u):0,d=t[h]*.6+e[h]*.4;i[h]=f*.72+d*.28;let p=.085+f*.075+(d-.5)*.055;e[h]>.7&&(p+=un(.7,.92,e[h])*.07),p=Oe(p);const x=h*4;a.data[x]=re(p),a.data[x+1]=re(p*1.02),a.data[x+2]=re(p*1.06),a.data[x+3]=255,s[h]=Oe(.74+(1-f)*.08+(d-.5)*.16+(e[h]>.7?.08:0))}return o.putImageData(a,0,0),ro={map:de(r,{srgb:!0,repeat:[1,1],aniso:8}),normalMap:de($n(i,n,62),{repeat:[1,1],aniso:8}),roughnessMap:de(Yn(s,n,0,1),{repeat:[1,1],aniso:4})},ro}let oo=null;function Z1(){if(oo)return oo;const n=256,t=me(n,5,4,601,.55,2.7,.32),e=me(n,22,3,613,.5,2,.5),i=me(n,6,3,631),s=new Float32Array(n*n),r=new Float32Array(n*n),o=rn(n,n),a=o.getContext("2d"),l=a.createImageData(n,n);for(let c=0;c<s.length;c++){const u=1-Math.abs(t[c]-.5)*2*.72+(e[c]-.5)*.42;s[c]=Oe(u);const f=Oe(.5+u*.5);let d=.2+f*.36,p=.155+f*.29,x=.11+f*.2;if(i[c]>.68){const m=un(.68,.9,i[c])*.45;d=d*(1-m)+.44*m,p=p*(1-m)+.5*m,x=x*(1-m)+.36*m}const g=c*4;l.data[g]=re(d),l.data[g+1]=re(p),l.data[g+2]=re(x),l.data[g+3]=255,r[c]=Oe(.84+(1-u)*.12+(e[c]-.5)*.08)}return a.putImageData(l,0,0),oo={map:de(o,{srgb:!0,repeat:[1,2],aniso:8}),normalMap:de($n(s,n,46),{repeat:[1,2],aniso:8}),roughnessMap:de(Yn(r,n,0,1),{repeat:[1,2],aniso:4})},oo}let ao=null;function J1(){if(ao)return ao;const n=256,t=me(n,5,4,701),e=me(n,22,3,719),i=me(n,68,2,733),s=new Float32Array(n*n),r=new Float32Array(n*n),o=rn(n,n),a=o.getContext("2d"),l=a.createImageData(n,n);for(let h=0;h<s.length;h++){const f=un(.28,.72,e[h])*.68+i[h]*.32;s[h]=f;const d=.5+f*.5,p=h*4;l.data[p]=re(d*.9),l.data[p+1]=re(d),l.data[p+2]=re(d*.78),l.data[p+3]=255,r[h]=Oe(.72+(1-f)*.18+(t[h]-.5)*.1)}a.putImageData(l,0,0);const c=Us(751);for(let h=0;h<2400;h++){const u=c()*n,f=c()*n,d=1.2+c()*3.4,p=.8+c()*2,x=c()*Math.PI,g=c();a.fillStyle=g>.55?`rgba(235,255,215,${.1+c()*.18})`:`rgba(40,58,28,${.12+c()*.18})`,a.save(),a.translate(u,f),a.rotate(x),a.beginPath(),a.ellipse(0,0,d,p,0,0,Math.PI*2),a.fill(),a.restore()}return ao={map:de(o,{srgb:!0,repeat:[2,2],aniso:8}),normalMap:de($n(s,n,38),{repeat:[2,2],aniso:8}),roughnessMap:de(Yn(r,n,0,1),{repeat:[2,2],aniso:4})},ao}let lo=null;function Lu(){if(lo)return lo;const n=256,t=me(n,4,4,809),e=me(n,14,3,823),i=me(n,52,2,839),s=me(n,6,4,853),r=new Float32Array(n*n),o=new Float32Array(n*n),a=rn(n,n),l=a.getContext("2d"),c=l.createImageData(n,n);for(let h=0;h<r.length;h++){const f=(1-Math.abs(s[h]-.5)*2)*.45+e[h]*.33+i[h]*.22;r[h]=f;const d=Oe(.56+f*.44),p=h*4;c.data[p]=re(d*1),c.data[p+1]=re(d*.98),c.data[p+2]=re(d*.92),c.data[p+3]=255,o[h]=Oe(.82+(1-f)*.14+(t[h]-.5)*.08)}return l.putImageData(c,0,0),lo={map:de(a,{srgb:!0,repeat:1,aniso:8}),normalMap:de($n(r,n,42),{repeat:1,aniso:8}),roughnessMap:de(Yn(o,n,0,1),{repeat:1,aniso:4})},lo}let co=null;function Q1(){if(co)return co;const n=256,t=me(n,5,4,907,.55,.32,2.7),e=me(n,24,3,919),i=new Float32Array(n*n),s=new Float32Array(n*n),r=rn(n,n),o=r.getContext("2d"),a=o.createImageData(n,n);for(let l=0;l<i.length;l++){const c=Math.sin(t[l]*30)*.5+.5,h=t[l]*.45+e[l]*.3+c*.25;i[l]=h;const u=Oe(.56+h*.44),f=t[l],d=l*4;a.data[d]=re(u*(.92+f*.1)),a.data[d+1]=re(u*(.82+f*.05)),a.data[d+2]=re(u*(.68+f*.02)),a.data[d+3]=255,s[l]=Oe(.86+(1-h)*.1)}return o.putImageData(a,0,0),co={map:de(r,{srgb:!0,repeat:[2,2],aniso:8}),normalMap:de($n(i,n,30),{repeat:[2,2],aniso:8}),roughnessMap:de(Yn(s,n,0,1),{repeat:[2,2],aniso:4})},co}function Ta(n=1){const i=me(256,5,5,n*37+11),s=me(256,14,3,n*53+29),r=rn(512,256),o=r.getContext("2d"),a=o.createImageData(512,256);for(let c=0;c<256;c++)for(let h=0;h<512;h++){const u=Math.floor(h/512*255),f=Math.floor(c/256*255),d=i[f*256+u],p=s[f*256+u],x=(h/512-.5)/.47,g=(c/256-.58)/.34,m=1-un(.32,1.08,Math.hypot(x,g)),_=d*.72+p*.28,y=un(.43,.66,_)*m,v=un(.45,.78,_+(.5-c/256)*.5);let w=.63+v*.36,T=.69+v*.3,A=.79+v*.19;const C=Oe(y*.94),b=(c*512+h)*4;a.data[b]=re(w),a.data[b+1]=re(T),a.data[b+2]=re(A),a.data[b+3]=re(C)}o.putImageData(a,0,0);const l=new Ps(r);return l.colorSpace=Ye,l.anisotropy=4,l.needsUpdate=!0,l}let Aa=null;function tx(){if(Aa)return Aa;const n=256,t=256,e=rn(n,t),i=e.getContext("2d");i.clearRect(0,0,n,t);const s=Us(4711);for(let a=0;a<42;a++){const l=n*.5+(s()-.5)*n*.5,c=t*(.42+s()*.52),h=(s()-.5)*n*.62,u=3+s()*5.5,f=(s()-.5)*n*.35,d=l+h,p=t-c,x=l+h*.35+f,g=t-c*.62,m=78+s()*34,_=32+s()*26,y=30+s()*28,v=i.createLinearGradient(0,t,0,p);v.addColorStop(0,`hsl(${m-8}, ${_}%, ${y-12}%)`),v.addColorStop(.55,`hsl(${m}, ${_}%, ${y+4}%)`),v.addColorStop(1,`hsl(${m+14}, ${_+12}%, ${y+20}%)`),i.fillStyle=v,i.beginPath(),i.moveTo(l-u,t),i.quadraticCurveTo(x-u*.55,g,d,p),i.quadraticCurveTo(x+u*.55,g,l+u,t),i.closePath(),i.fill(),s()>.82&&(i.fillStyle=`hsla(${m+18}, ${_+15}%, ${y+34}%, 0.9)`,i.beginPath(),i.ellipse(d,p+4,2.2+s()*1.8,6+s()*5,h*.004,0,Math.PI*2),i.fill())}const r=i.createLinearGradient(0,t-30,0,t);r.addColorStop(0,"rgba(35,45,20,0)"),r.addColorStop(1,"rgba(30,38,18,0.55)"),i.fillStyle=r,i.fillRect(0,t-30,n,30);const o=new Ps(e);return o.colorSpace=Ye,o.anisotropy=4,o.premultiplyAlpha=!1,o.needsUpdate=!0,Aa=o,o}function ex(n){if(!n)return null;const t=512,e=256,i=rn(t,e),s=i.getContext("2d"),r=s.createLinearGradient(0,0,0,e);r.addColorStop(0,"#2a5c9e"),r.addColorStop(.28,"#5f96ca"),r.addColorStop(.46,"#b7d5e6"),r.addColorStop(.5,"#e8e2cd"),r.addColorStop(.53,"#8d9983"),r.addColorStop(.72,"#4d5d3f"),r.addColorStop(1,"#2c3628"),s.fillStyle=r,s.fillRect(0,0,t,e);const o=new I(-32,50,30).normalize(),a=(Math.atan2(o.z,o.x)/(Math.PI*2)+.5)*t,l=(.5-Math.asin(o.y)/Math.PI)*e,c=s.createRadialGradient(a,l,0,a,l,t*.42);c.addColorStop(0,"rgba(255,244,214,0.95)"),c.addColorStop(.08,"rgba(255,225,170,0.7)"),c.addColorStop(.3,"rgba(255,196,130,0.22)"),c.addColorStop(1,"rgba(255,196,130,0)"),s.fillStyle=c,s.fillRect(0,0,t,e);const h=s.createRadialGradient(a,l,0,a,l,t*.035);h.addColorStop(0,"rgba(255,255,248,1)"),h.addColorStop(.35,"rgba(255,246,224,0.95)"),h.addColorStop(1,"rgba(255,230,190,0)"),s.fillStyle=h,s.beginPath(),s.arc(a,l,t*.04,0,Math.PI*2),s.fill();const u=s.createLinearGradient(0,e*.54,t,e);u.addColorStop(0,"rgba(20,30,20,0.0)"),u.addColorStop(1,"rgba(20,30,20,0.35)"),s.fillStyle=u,s.fillRect(0,e*.54,t,e*.46);const f=(a+t*.5)%t,d=s.createRadialGradient(f,e*.3,0,f,e*.3,t*.3);d.addColorStop(0,"rgba(190,220,255,0.32)"),d.addColorStop(1,"rgba(190,220,255,0)"),s.fillStyle=d,s.fillRect(0,0,t,e);const p=new Ps(i);p.mapping=bo,p.colorSpace=Ye;const x=new Cl(n);x.compileEquirectangularShader();const g=x.fromEquirectangular(p);return p.dispose(),x.dispose(),g.texture}let Ys=null;function Du(){if(Ys)return Ys;const n=128,t=rn(n,n),e=t.getContext("2d"),i=e.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);return i.addColorStop(0,"rgba(0,0,0,0.62)"),i.addColorStop(.45,"rgba(0,0,0,0.34)"),i.addColorStop(.8,"rgba(0,0,0,0.08)"),i.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=i,e.fillRect(0,0,n,n),Ys=new Ps(t),Ys.colorSpace=si,Ys}function yo(n,t,e){return Math.max(t,Math.min(e,n))}function _s(n,t,e){return n+(t-n)*e}function Fn(n,t,e){const i=yo((e-n)/(t-n),0,1);return i*i*(3-2*i)}function lc(n){let t=n>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Qs(n,t){let e=Math.imul(n|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967295}function nx(n,t){const e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,o=s*s*(3-2*s),a=r*r*(3-2*r),l=Qs(e,i),c=Qs(e+1,i),h=Qs(e,i+1),u=Qs(e+1,i+1);return _s(_s(l,c,o),_s(h,u,o),a)}function zi(n,t,e=4){let i=.5,s=1,r=0,o=0;for(let a=0;a<e;a++)r+=i*nx(n*s+a*17.3,t*s-a*9.1),o+=i,i*=.5,s*=2.03;return r/o}function ze(n,t){const e=Math.hypot(n,t),i=Fn(16,44,e),s=(zi(n*.032+3.1,t*.032-1.7)-.5)*8.5+(zi(n*.085-9.2,t*.085+4.4,3)-.5)*1.8,r=Math.pow(Fn(48,120,e),1.5)*(16+zi(n*.018+9.2,t*.018-4.1)*11),o=(zi(n*.32+11,t*.32+7,2)-.5)*.2;return i*(s+r)+o}const Lo=new I(-32,50,30).normalize(),$e=(n,t=1.25)=>new St(n).multiplyScalar(t),ix=[{id:"iron-a",type:"iron_ore",x:7.2,z:-5.8,purity:"Pure"},{id:"copper-a",type:"copper_ore",x:11.6,z:5.4,purity:"Normal"},{id:"limestone-a",type:"limestone",x:-8.6,z:4.8,purity:"Pure"},{id:"iron-b",type:"iron_ore",x:-11.6,z:-8.6,purity:"Normal"},{id:"coal-a",type:"coal",x:2.4,z:-14.6,purity:"Normal"},{id:"copper-b",type:"copper_ore",x:17.4,z:-7.4,purity:"Impure"}],sx={iron_ore:{rock:5663618,rock2:8229799,gem:12967152,emissive:1793426,ring:8379647,glow:7261183},copper_ore:{rock:8150858,rock2:11174756,gem:16753239,emissive:8532231,ring:16753229,glow:16751182},limestone:{rock:10195842,rock2:13813933,gem:16182482,emissive:4866866,ring:16770726,glow:16773840},coal:{rock:3159356,rock2:5067870,gem:16742959,emissive:9054726,ring:16747066,glow:16742959}},rx=new je({map:Du(),color:0,transparent:!0,opacity:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,toneMapped:!1});function ox(n,t){const e=sx[n.type],i=lc(1337+t*71),s=new ae,r=ze(n.x,n.z);s.position.set(n.x,r,n.z);const o=Lu(),a=new He({color:$e(e.rock,1.28),map:o.map,normalMap:o.normalMap,roughnessMap:o.roughnessMap,normalScale:new rt(1.2,1.2),roughness:1,metalness:.08,envMapIntensity:.65}),l=new He({color:$e(e.rock2,1.22),map:o.map,normalMap:o.normalMap,roughnessMap:o.roughnessMap,normalScale:new rt(1,1),roughness:1,metalness:.1,envMapIntensity:.7}),c=new He({color:$e(e.gem,1.05),emissive:new St(e.emissive),emissiveIntensity:.62,roughness:.12,metalness:.42,envMapIntensity:1.9,flatShading:!1}),h=new Zl(1,1),u=new ur(1,1),f=new Is(.3,1,6),d=new kt(new $i(6.2,6.2),rx);d.rotation.x=-Math.PI/2,d.position.y=.03,d.renderOrder=1,s.add(d);const p=new kt(new Ne(2.1,2.48,.34,14),a);p.position.y=.02,p.rotation.y=i()*3,p.receiveShadow=!0,p.castShadow=!0,s.add(p);const x=[[-.9,.55,.3,1.15],[.9,.5,-.2,1],[.1,.75,-.85,1.05],[-.55,.42,-.95,.8],[.95,.38,.85,.8],[-1.15,.32,.95,.65],[.35,.3,1.15,.55]];for(const[C,b,M,L]of x){const k=new kt(i()>.5?h:u,i()>.45?a:l);k.position.set(C+(i()-.5)*.25,b*.72,M+(i()-.5)*.25),k.scale.set(L*(.95+i()*.3),b*(1.1+i()*.4),L*(.95+i()*.25)),k.rotation.set(i()*2,i()*3,i()*1.4),k.castShadow=!0,k.receiveShadow=!0,s.add(k)}for(let C=0;C<11;C++){const b=C/11*Math.PI*2+i()*.6,M=.3+i()*1.15,L=new kt(f,c),k=.5+i()*.95;L.scale.set(.55+i()*.45,k,.55+i()*.45),L.position.set(Math.cos(b)*M,.48+k*.3,Math.sin(b)*M),L.rotation.set((i()-.5)*.55,i()*3,(i()-.5)*.55),L.castShadow=!0,L.receiveShadow=!0,s.add(L)}const g=new je({color:e.ring,transparent:!0,opacity:.66,blending:tn,depthWrite:!1,side:Ue}),m=new kt(new oi(2.54,2.65,96),g);m.rotation.x=-Math.PI/2,m.position.y=.16,s.add(m);const _=g.clone();_.opacity=.3;const y=new kt(new oi(2.84,2.88,64,1,0,Math.PI*.6),_);y.rotation.x=-Math.PI/2,y.position.y=.17,s.add(y);const v=new je({color:e.glow,transparent:!0,opacity:.72,blending:tn,depthWrite:!1}),w=new kt(new Ne(.03,.045,1.5,8),v);w.position.set(1.65,2.15,-1.1),s.add(w);const T=new kt(new ur(.14,1),v);T.position.set(1.65,2.98,-1.1),s.add(T);const A={id:n.id,type:n.type,purity:n.purity,x:n.x,z:n.z,y:r,group:s,ring:m,ringMat:g,ring2:y,ringMat2:_,beaconTip:T,beaconMat:v,occupiedBy:null,radius:2.1};return s.traverse(C=>{C.userData.nodeRef=A}),A}function ax(){const n=new An(470,48,28),t=new Ve({side:hn,depthWrite:!1,fog:!1,toneMapped:!1,uniforms:{uZenith:{value:new St(2120350)},uMid:{value:new St(7252440)},uHorizon:{value:new St(15392714)},uGround:{value:new St(10135195)},uSun:{value:Lo.clone()},uSunColor:{value:new St(16773849)},uTime:{value:0}},vertexShader:`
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
      }`}),e=new kt(n,t);return e.renderOrder=-20,e.frustumCulled=!1,e}function lx(){const n=new ae,t=new An(24,64,44),e=new Ve({fog:!1,toneMapped:!1,transparent:!0,depthWrite:!1,uniforms:{uA:{value:new St(11062246)},uB:{value:new St(4157343)},uC:{value:new St(15324084)},uLight:{value:Lo.clone()}},vertexShader:`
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
      }`}),i=new kt(t,e);n.add(i);const s=new oi(31,47,96,1),r=new Ve({transparent:!0,side:Ue,depthWrite:!1,fog:!1,toneMapped:!1,uniforms:{uCol:{value:new St(14339304)}},vertexShader:"varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`varying vec2 vP; uniform vec3 uCol;
      void main(){ float r = length(vP); float t = (r - 31.0) / 16.0;
        float band = 0.35 + 0.45 * sin(t * 42.0) + 0.16 * sin(t * 88.0 + 1.3);
        float edge = smoothstep(0.0, 0.1, t) * smoothstep(1.0, 0.8, t);
        gl_FragColor = vec4(uCol, max(band, 0.0) * edge * 0.58); }`}),o=new kt(s,r);return o.rotation.set(-Math.PI/2+.42,.24,.32),n.add(o),n.userData.sphere=i,n.userData.ring=o,n}function Ah(n,t,e){let i=new ec(n,t);i=ac(i,1e-4);const s=i.attributes.position,r=new I;for(let o=0;o<s.count;o++){r.fromBufferAttribute(s,o);const a=r.clone().normalize(),l=1+.2*Math.sin(a.x*4.3+e)+.15*Math.sin(a.y*5.7+a.z*3.1+e*1.7)+.09*Math.sin(a.z*7.2+a.x*2.2+e*2.3);r.multiplyScalar(l),s.setXYZ(o,r.x,r.y,r.z)}return i.computeVertexNormals(),i.computeBoundingSphere(),i}function cx(n){let t=new Is(1,1,14,5,!1);t=ac(t,1e-4);const e=t.attributes.position,i=new I;for(let s=0;s<e.count;s++){i.fromBufferAttribute(e,s);const r=i.y+.5,o=Math.atan2(i.z,i.x),a=Math.hypot(i.x,i.z),l=1+.2*Math.sin(o*3+r*7+n)+.12*Math.sin(o*5-r*11+n*2.1);i.x*=l,i.z*=l,i.y-=a*.14+Math.sin(o*4+n)*.025,e.setXYZ(s,i.x,i.y,i.z)}return t.computeVertexNormals(),t.computeBoundingSphere(),t}function hx(n){const t=[];for(let o=0;o<=14;o++){const a=o/14,l=1-.52*Fn(0,.74,a)-.46*Fn(.74,1,a);t.push(new rt(Math.max(.015,l),a))}let i=new nc(t,16);i=ac(i,1e-4);const s=i.attributes.position,r=new I;for(let o=0;o<s.count;o++){r.fromBufferAttribute(s,o);const a=Math.atan2(r.z,r.x),l=r.y,c=1+.12*Math.sin(l*21+n)+.09*Math.sin(a*3+n)+.06*Math.sin(a*7+l*9+n*2);r.x*=c,r.z*=c,s.setXYZ(o,r.x,r.y,r.z)}return i.computeVertexNormals(),i.computeBoundingSphere(),i}function ux(){const e=[],i=[],s=[],r=[],o=(l,c)=>{const h=e.length/3;e.push(-l*.5,0,-c*.5,l*.5,0,c*.5,l*.5,.8,c*.5,-l*.5,.8,-c*.5),i.push(0,0,1,0,1,1,0,1),r.push(0,1,0,0,1,0,0,1,0,0,1,0),s.push(h,h+1,h+2,h,h+2,h+3)};o(1,0),o(0,1),o(.7071,.7071);const a=new ye;return a.setAttribute("position",new te(e,3)),a.setAttribute("normal",new te(r,3)),a.setAttribute("uv",new te(i,2)),a.setIndex(s),a}function fx(){const e=new $i(300,300,180,180);e.rotateX(-Math.PI/2);const i=e.attributes.position,s=new Float32Array(i.count*3),r=new St(6064709),o=new St(9808728),a=new St(12560220),l=new St(10128504),c=new St(4091984),h=new St(9073752),u=new St;for(let x=0;x<i.count;x++){const g=i.getX(x),m=i.getZ(x),_=ze(g,m);i.setY(x,_);const y=zi(g*.055+5.1,m*.055-2.4,3),v=zi(g*.14-8.2,m*.14+6.3,3);u.copy(r).lerp(o,Fn(.3,.72,y)),u.lerp(c,Fn(.55,.8,zi(g*.11+21,m*.11-14,2))*.5),u.lerp(a,Fn(.57,.78,v)*.55),u.lerp(h,Fn(9.5,5.2,Math.hypot(g,m))*.36);const w=ze(g+.9,m)-ze(g-.9,m),T=ze(g,m+.9)-ze(g,m-.9),A=Math.min(1,Math.hypot(w,T)*.75);u.lerp(l,Math.min(1,Fn(.35,.95,A)+Fn(4.5,16,_)*.85));const C=.9+(Qs(Math.floor(g*3.1),Math.floor(m*3.1))-.5)*.16;s[x*3]=u.r*C,s[x*3+1]=u.g*C,s[x*3+2]=u.b*C}e.setAttribute("color",new Ke(s,3)),e.computeVertexNormals();const f=Y1(),d=new He({vertexColors:!0,map:f.map,normalMap:f.normalMap,roughnessMap:f.roughnessMap,normalScale:new rt(1.15,1.15),roughness:1,metalness:0,envMapIntensity:.35}),p=new kt(e,d);return p.receiveShadow=!0,p.name="terrain",p}function dx(n){const t=[],e=new An(.2,12,8);e.scale(1.5,.8,1);const i=new Kl(.34,10);i.rotateX(-Math.PI/2);const s=new He({color:16761418,emissive:16747034,emissiveIntensity:.35,roughness:.45}),r=new je({color:16771535,transparent:!0,opacity:.45,side:Ue,depthWrite:!1}),o=lc(4242);for(let a=0;a<11;a++){const l=new ae;l.add(new kt(e,s));const c=new kt(i,r);c.position.x=-.24,c.rotation.z=.25,l.add(c);const h=new kt(i,r);h.position.x=.24,h.rotation.z=-.25,l.add(h),l.scale.setScalar(.7+o()*.5);const u=13+o()*21,f=o()*Math.PI*2;l.userData={radius:u,ang:f,speed:(.07+o()*.1)*(o()>.5?1:-1),phase:o()*6,height:2.2+o()*4.2,cx:(o()-.5)*14,cz:(o()-.5)*14,wl:c,wr:h},n.add(l),t.push(l)}return t}function px(n,t,e={}){const i=lc(20261228),s=!!e.lowPower,r=ax();n.add(r);const o=lx();o.position.set(64,72,-330),o.scale.setScalar(1.45),n.add(o);const a=new ye,l=[];for(let F=0;F<180;F++){const tt=i()*Math.PI*2,ot=.25+i()*.72,ut=430;l.push(Math.cos(tt)*Math.cos(ot)*ut,Math.sin(ot)*ut,Math.sin(tt)*Math.cos(ot)*ut)}a.setAttribute("position",new te(l,3));const c=new bl(a,new Io({color:14674431,size:1,sizeAttenuation:!1,transparent:!0,opacity:.4,depthWrite:!1,fog:!1}));c.renderOrder=-19,n.add(c);const h=new $d(12442111,6972744,.82);n.add(h);const u=new Kd(16771538,.16);n.add(u);const f=new Qc(16773330,3.45);f.position.copy(Lo).multiplyScalar(90),f.target.position.set(0,0,0),f.castShadow=!0,s?f.shadow.mapSize.set(1024,1024):f.shadow.mapSize.set(2048,2048),f.shadow.camera.left=-38,f.shadow.camera.right=38,f.shadow.camera.top=38,f.shadow.camera.bottom=-38,f.shadow.camera.near=20,f.shadow.camera.far=180,f.shadow.bias=-28e-5,f.shadow.normalBias=.035,n.add(f),n.add(f.target);const d=new Qc(9354495,.42);d.position.set(38,20,-36),n.add(d),n.fog=new $l(12834266,.0046),n.background=new St(10274274);let p=null;t&&(p=ex(t),n.environment=p,n.environmentIntensity=.95);const x=[Ta(1),Ta(2),Ta(3)],g=[],m=[[-150,92,-280,160,58,0],[86,108,-330,190,66,1],[235,82,-200,118,40,2],[-58,124,-400,200,72,2],[-265,98,-175,140,48,1],[175,100,-148,98,34,0],[22,136,-470,190,62,1],[-210,124,-350,160,54,0],[285,90,-84,128,44,2],[-132,88,85,112,36,2],[64,92,118,120,40,0]];for(const[F,tt,ot,ut,at,ft]of m){const At=new Yl({map:x[ft],transparent:!0,opacity:.86,depthWrite:!1,fog:!1,color:ft===1?16774890:16775922}),bt=new uu(At);bt.position.set(F,tt,ot),bt.scale.set(ut,at,1),bt.renderOrder=-15,g.push(bt),n.add(bt)}const _=fx();n.add(_);const y=ix.map((F,tt)=>ox(F,tt));for(const F of y)n.add(F.group);const v=y.map(F=>({x:F.x,z:F.z,r:3.1})),w=(F,tt,ot=0)=>{if(Math.hypot(F,tt)<6.4+ot)return!1;for(const ut of v)if(Math.hypot(F-ut.x,tt-ut.z)<ut.r+ot)return!1;return!0};{const ut=ux(),at=new He({map:tx(),alphaTest:.34,side:Ue,roughness:.92,metalness:0,color:16777215,envMapIntensity:.45}),ft=new Ai(ut,at,3720),At=new Te,bt=[new St(16056281),new St(16777215),new St(14872772),new St(16774351),new St(14215360)],D=[new St(12113572),new St(10930586),new St(13229218),new St(10469538)];let U=0,W=0;for(;U<3720&&W++<3e4;){const it=U>=3300,ct=3.6+Math.pow(i(),.7)*(it?38:44),Et=i()*Math.PI*2,Bt=Math.cos(Et)*ct,P=Math.sin(Et)*ct;if(!w(Bt,P,it?.4:ct<12?.6:-.4)||Math.abs(Bt)<2.6&&P>0&&P<14)continue;const j=it?1.25+i()*.9:.62+i()*.82;At.position.set(Bt,ze(Bt,P)-.02,P),At.rotation.set(0,i()*6.28,0),At.scale.set(j*(it?1.45:1),j*(it?.72:.8+i()*.65),j*(it?1.45:1)),At.updateMatrix(),ft.setMatrixAt(U,At.matrix);const Q=it?D:bt;ft.setColorAt(U,Q[Math.floor(i()*Q.length)]),U++}ft.count=U,ft.instanceMatrix.needsUpdate=!0,ft.instanceColor&&(ft.instanceColor.needsUpdate=!0),ft.receiveShadow=!0,ft.castShadow=!1,ft.frustumCulled=!1,n.add(ft)}{const F=new An(.2,10,8);F.scale(.85,1.15,.85);const tt=new He({color:12255216,emissive:3137736,emissiveIntensity:1.15,roughness:.28,metalness:.05,envMapIntensity:1.2}),ot=new Ai(F,tt,65),ut=new Te;let at=0,ft=0;for(;at<65&&ft++<5e3;){const At=7+Math.pow(i(),.8)*34,bt=i()*Math.PI*2,D=Math.cos(bt)*At,U=Math.sin(bt)*At;if(!w(D,U,.9))continue;const W=ze(D,U),it=.65+i()*.75;ut.position.set(D,W+.26*it,U),ut.rotation.set(i()*.3,i()*6,i()*.3),ut.scale.setScalar(it),ut.updateMatrix(),ot.setMatrixAt(at,ut.matrix),at++}ot.count=at,ot.instanceMatrix.needsUpdate=!0,ot.castShadow=!1,ot.receiveShadow=!0,ot.frustumCulled=!1,n.add(ot)}{const tt=Ah(1,1,3.7),ot=Lu(),ut=new He({color:16777215,map:ot.map,normalMap:ot.normalMap,roughnessMap:ot.roughnessMap,normalScale:new rt(1.1,1.1),roughness:1,metalness:.04,envMapIntensity:.55}),at=new Ai(tt,ut,115),ft=[$e(8354928,1.15),$e(10130051,1.15),$e(6714488,1.2),$e(10851453,1.1),$e(7897713,1.15)],At=new Te;let bt=0,D=0;for(;bt<115&&D++<7e3;){const U=8.5+Math.pow(i(),.8)*42,W=i()*Math.PI*2,it=Math.cos(W)*U,ct=Math.sin(W)*U;if(!w(it,ct,1.2))continue;const Et=.35+Math.pow(i(),1.7)*1.9;At.position.set(it,ze(it,ct)+Et*.24,ct),At.rotation.set(i()*3,i()*6,i()*3),At.scale.set(Et*(.8+i()*.6),Et*(.55+i()*.48),Et*(.8+i()*.6)),At.updateMatrix(),at.setMatrixAt(bt,At.matrix),at.setColorAt(bt,ft[Math.floor(i()*ft.length)]),bt++}at.count=bt,at.castShadow=!0,at.receiveShadow=!0,at.frustumCulled=!1,at.instanceMatrix.needsUpdate=!0,at.instanceColor&&(at.instanceColor.needsUpdate=!0),n.add(at)}{const F=[],tt=[[22.5,-8.5,1.15,0],[26,8,1,1],[-21.5,-11.5,1.2,0],[-25,10,1.05,1],[17.5,20,.95,0],[-18,22,1.1,0],[28,-22,1.25,1],[-30,-20,1.1,0],[12,-29,1.15,0],[-10,-30,1.25,1],[31,2,1.15,0],[-33,-2,1.3,1],[40,19,1.2,0],[-40,18,1.15,0],[38,-12,1.3,1],[-39,-15,1.2,1]];for(const[W,it,ct,Et]of tt)F.push({x:W,z:it,s:ct,kind:Et,hue:i()});let ot=0;for(;F.length<62&&ot++<1200;){const W=28+i()*42,it=i()*Math.PI*2,ct=Math.cos(it)*W,Et=Math.sin(it)*W;w(ct,Et,2)&&F.push({x:ct,z:Et,s:.85+i()*.7,kind:i()<.48?0:1,hue:i()})}const ut=F.filter(W=>W.kind===0),at=F.filter(W=>W.kind===1),ft=new Te,At=Z1(),bt=J1(),D=new He({color:$e(9072213,1.35),map:At.map,normalMap:At.normalMap,roughnessMap:At.roughnessMap,normalScale:new rt(1.15,1.15),roughness:1,metalness:0,envMapIntensity:.45}),U=new He({color:16777215,map:bt.map,normalMap:bt.normalMap,roughnessMap:bt.roughnessMap,normalScale:new rt(1.15,1.15),roughness:1,metalness:0,envMapIntensity:.5});if(ut.length){const W=new Ne(.14,.34,3.9,12,3);W.translate(0,1.95,0);const it=new Ai(W,D,ut.length),ct=5,Et=Ah(1.28,2,11.3),Bt=new Ai(Et,U,ut.length*ct),P=[$e(3116149,1.35),$e(3906391,1.3),$e(8018096,1.35),$e(4881842,1.35),$e(11818650,1.25)],j=[.3,.28,.17,.15,.1],Q=G=>{let gt=0;for(let dt=0;dt<j.length;dt++)if(gt+=j[dt],G<gt)return P[dt];return P[0]},et=[[0,3.55,0,1.12,1.02],[.96,3.02,.3,.86,.78],[-.92,3.12,-.34,.9,.82],[.22,3.08,-.98,.82,.76],[-.24,2.86,.98,.82,.74]];ut.forEach((G,gt)=>{const dt=ze(G.x,G.z);ft.position.set(G.x,dt,G.z),ft.rotation.set(0,G.hue*6.28,0),ft.scale.set(G.s,G.s,G.s),ft.updateMatrix(),it.setMatrixAt(gt,ft.matrix);const pt=Q(G.hue);for(let Wt=0;Wt<ct;Wt++){const[Yt,R,S,H,K]=et[Wt],ht=G.hue*6.28+Wt*2.2,J=Math.cos(ht),Ut=Math.sin(ht),yt=G.x+(Yt*J-S*Ut)*G.s,Nt=G.z+(Yt*Ut+S*J)*G.s;ft.position.set(yt,dt+(R+(Wt-1)*.16)*G.s,Nt),ft.rotation.set(G.hue*2+Wt,ht,.1*Wt),ft.scale.set(G.s*H,G.s*K,G.s*H),ft.updateMatrix();const Lt=gt*ct+Wt;Bt.setMatrixAt(Lt,ft.matrix);const mt=pt.clone().multiplyScalar(Wt===0?1.1:.92);Bt.setColorAt(Lt,mt)}}),it.castShadow=!0,it.receiveShadow=!0,Bt.castShadow=!0,Bt.receiveShadow=!0,it.frustumCulled=!1,Bt.frustumCulled=!1,it.instanceMatrix.needsUpdate=!0,Bt.instanceMatrix.needsUpdate=!0,Bt.instanceColor.needsUpdate=!0,n.add(it,Bt)}if(at.length){const W=new Ne(.11,.27,5.2,10,3);W.translate(0,2.6,0);const it=new Ai(W,D,at.length),ct=5,Et=cx(2.4),Bt=[];for(let G=0;G<ct;G++)Bt.push(new Ai(Et,U,at.length));const P=[$e(2977362,1.32),$e(3504992,1.3),$e(5147220,1.28),$e(2842736,1.35)],j=[2.7,3.75,4.75,5.65,6.45],Q=[1.95,1.8,1.6,1.38,1.05],et=[1.38,1.15,.94,.72,.48];at.forEach((G,gt)=>{const dt=ze(G.x,G.z);ft.position.set(G.x,dt,G.z),ft.rotation.set(0,G.hue*6.28,0),ft.scale.set(G.s,G.s,G.s),ft.updateMatrix(),it.setMatrixAt(gt,ft.matrix);for(let pt=0;pt<ct;pt++)ft.position.set(G.x,dt+(j[pt]+Q[pt]*.5)*G.s,G.z),ft.rotation.set(0,G.hue*5+pt*.7,0),ft.scale.set(G.s*et[pt],G.s*Q[pt],G.s*et[pt]),ft.updateMatrix(),Bt[pt].setMatrixAt(gt,ft.matrix),Bt[pt].setColorAt(gt,P[(gt+pt)%P.length].clone().multiplyScalar(1-pt*.035))});for(const G of[it,...Bt])G.castShadow=!0,G.receiveShadow=!0,G.frustumCulled=!1,G.instanceMatrix.needsUpdate=!0,G.instanceColor&&(G.instanceColor.needsUpdate=!0),n.add(G)}}{const F=Q1(),tt=[16777215,15919318,14210760].map(ut=>new He({color:ut,map:F.map,normalMap:F.normalMap,roughnessMap:F.roughnessMap,normalScale:new rt(1.2,1.2),roughness:1,metalness:0,envMapIntensity:.3}));[[-58,-74,7,30],[-38,-92,9,24],[-78,-50,6,25],[58,-84,8,34],[80,-50,6,27],[22,-104,10,26],[-12,-112,8,23],[102,8,8,31],[-103,6,10,36],[88,52,7,25],[-86,60,9,29],[18,104,9,26],[54,98,8,23],[-52,96,11,27]].forEach(([ut,at,ft,At],bt)=>{const D=hx(bt*1.9),U=new kt(D,tt[bt%3]);U.scale.set(ft,At,ft*(.8+i()*.3)),U.position.set(ut,ze(ut,at)-3,at),U.rotation.y=i()*6,n.add(U)})}const T=85,A=new ye,C=new Float32Array(T*3),b=new Float32Array(T*3),M=[],L=new St(11075567),k=new St(16769946);for(let F=0;F<T;F++){const tt=3+i()*26,ot=i()*Math.PI*2,ut=Math.cos(ot)*tt,at=Math.sin(ot)*tt*.85,ft=ze(ut,at)+1.2+i()*6;M.push([ut,ft,at,i()*6.28,.4+i()*.8]),C.set([ut,ft,at],F*3);const At=i()<.72?L:k;b.set([At.r,At.g,At.b],F*3)}A.setAttribute("position",new Ke(C,3)),A.setAttribute("color",new Ke(b,3));const V=new bl(A,new Io({size:.12,vertexColors:!0,transparent:!0,opacity:.62,blending:tn,depthWrite:!1,sizeAttenuation:!0}));n.add(V);const Z=dx(n),X=g.map(F=>({obj:F,baseX:F.position.x}));function Y(F){const tt=F==="high",ot=F==="low";f.castShadow=!ot,f.shadow.mapSize.set(tt?2048:1024,tt?2048:1024),f.shadow.map&&(f.shadow.map.dispose(),f.shadow.map=null),f.shadow.needsUpdate=!0,n.fog.density=tt?.0046:F==="medium"?.0049:.0054,n.environmentIntensity=tt?.95:.82}function st(F,tt,ot){r.position.copy(ot.position),r.material.uniforms.uTime.value=tt,f.target.position.set(ot.position.x,ze(ot.position.x,ot.position.z),ot.position.z),f.position.copy(f.target.position).addScaledVector(Lo,90),f.target.updateMatrixWorld(),f.updateMatrixWorld(),c.position.copy(ot.position),o.rotation.y+=F*.006,o.userData.ring.rotation.z+=F*.012;for(const at of X)at.obj.position.x=at.baseX+Math.sin(tt*.012+at.baseX*.05)*14+tt*.22;for(const at of y){const ft=.52+Math.sin(tt*2.2+at.x)*.2;at.ringMat.opacity=at.occupiedBy?.24:ft,at.ringMat2.opacity=at.occupiedBy?.1:ft*.5,at.ring.rotation.z=tt*.25,at.ring2.rotation.z=-tt*.35,at.beaconTip.position.y=2.98+Math.sin(tt*2.6+at.z)*.07,at.beaconTip.rotation.y=tt*1.4,at.beaconMat.opacity=at.occupiedBy?.26:.62+Math.sin(tt*2.2+at.x)*.16}const ut=A.attributes.position.array;for(let at=0;at<T;at++){const[ft,At,bt,D,U]=M[at];ut[at*3]=ft+Math.sin(tt*.22*U+D)*.9,ut[at*3+1]=At+Math.sin(tt*.5*U+D*2)*.55,ut[at*3+2]=bt+Math.cos(tt*.18*U+D)*.9}A.attributes.position.needsUpdate=!0;for(const at of Z){const ft=at.userData;ft.ang+=F*ft.speed;const At=ft.cx+Math.cos(ft.ang)*ft.radius,bt=ft.cz+Math.sin(ft.ang)*ft.radius,D=ze(At,bt)+ft.height+Math.sin(tt*1.3+ft.phase)*.6;at.position.set(At,D,bt),at.rotation.y=-ft.ang+(ft.speed>0?0:Math.PI);const U=Math.sin(tt*9+ft.phase)*.55;ft.wl.rotation.z=.25+U,ft.wr.rotation.z=-.25-U}}return{sky:r,planet:o,stars:c,sun:f,hemi:h,terrain:_,nodes:y,spires:[],critters:Z,environment:p,update:st,setQuality:Y}}const js=new I;function bn(n,t,e,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;js.copy(t),js[i]=0,js.normalize();const c=.5*o/(o+a),h=1-js.angleTo(n)/l;return Math.sign(js[e])===1?h*c:a/(o+a)+c+c*(1-h)}class ko extends hi{constructor(t=1,e=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new I,c=new I,h=new I(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,x=new I,g=.5/o;for(let m=0,_=0;m<u.length;m+=3,_+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/p)){case 0:x.set(1,0,0),d[_+0]=bn(x,c,"z","y",r,i),d[_+1]=1-bn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),d[_+0]=1-bn(x,c,"z","y",r,i),d[_+1]=1-bn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),d[_+0]=1-bn(x,c,"x","z",r,t),d[_+1]=bn(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),d[_+0]=1-bn(x,c,"x","z",r,t),d[_+1]=1-bn(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),d[_+0]=1-bn(x,c,"x","y",r,t),d[_+1]=1-bn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),d[_+0]=bn(x,c,"x","y",r,t),d[_+1]=1-bn(x,c,"y","x",r,e);break}}static fromJSON(t){return new ko(t.width,t.height,t.depth,t.segments,t.radius)}}const Jt={miner:{name:"MINER MK.1",short:"MINER",power:5,radius:1.6,grid:2,cost:{iron_plate:4,concrete:6},desc:"Extracts the resource below it. Must sit on a resource node.",inputs:[],output:{x:0,y:1.42,z:1.78}},smelter:{name:"SMELTER",short:"SMELTER",power:4,radius:1.8,grid:2,cost:{iron_plate:3,concrete:4},desc:"Auto-smelts ore into ingots, or limestone into concrete.",inputs:[{x:0,y:1.05,z:-1.66}],output:{x:0,y:1.05,z:1.66}},constructor:{name:"CONSTRUCTOR",short:"CONSTRUCTOR",power:4,radius:1.8,grid:2,cost:{iron_plate:4,iron_rod:4},desc:"Crafts basic parts. Pick a recipe in the build bar.",inputs:[{x:0,y:1.05,z:-1.7}],output:{x:0,y:1.05,z:1.7}},assembler:{name:"ASSEMBLER",short:"ASSEMBLER",power:10,radius:2.15,grid:2,cost:{iron_plate:6,iron_rod:6,wire:4},desc:"Combines two components into advanced parts.",inputs:[{x:-.85,y:1.1,z:-1.92},{x:.85,y:1.1,z:-1.92}],output:{x:0,y:1.1,z:1.92}},storage:{name:"STORAGE",short:"STORAGE",power:0,radius:1.65,grid:2,cost:{concrete:6,iron_rod:2},desc:"Buffers up to 120 items. Works as a pass-through container.",inputs:[{x:0,y:1.15,z:-1.4}],output:{x:0,y:1.15,z:1.4}},pole:{name:"POWER POLE",short:"POLE",power:0,radius:.7,grid:2,cost:{iron_rod:2,concrete:1},desc:"Extends the HUB power field by 13 m. Chain poles together.",inputs:[],output:null},hub:{name:"HUB",short:"HUB",power:0,radius:4.8,grid:0,cost:{},desc:"Orbital delivery point and 120 MW power source.",inputs:[{x:0,y:1.38,z:4.22}],output:null},conveyor:{name:"CONVEYOR BELT",short:"CONVEYOR",power:0,radius:0,grid:0,cost:{iron_plate:2},desc:"Tap a source machine, then a target machine to link them."}},mx=["miner","smelter","constructor","assembler","storage","pole","conveyor","demolish"],Ht={orange:15890970,orangeHi:16749368,orangeDark:11883534,orangeDeep:8141324,dark:2304046,darker:1382685,steel:8885152,steelDark:5068899,light:13884128,concrete:10065550,concreteDark:7171175,belt:1843236,rail:15901215},Ra=new Map,gx=new Set([Ht.orange,Ht.orangeHi,Ht.orangeDark,Ht.orangeDeep,Ht.dark,Ht.darker,Ht.light,15002093,1843495,4608606,3357765]),xx=new Set([Ht.steel,Ht.steelDark]),vx=new Set([Ht.concrete,Ht.concreteDark,10723738,7697518]);function _x(n){return gx.has(n)?"paint":xx.has(n)?"metal":vx.has(n)?"concrete":n===Ht.rail?"hazard":n===Ht.belt?"rubber":null}function Vt(n,t={}){const e=n+"|"+JSON.stringify(t);if(Ra.has(e))return Ra.get(e);const{roughness:i=.55,metalness:s=.25,smooth:r=!1,...o}=t,l=r||o.map||o.emissive!==void 0?null:_x(n),c=l==="paint"?Cu():l==="metal"?Pu():l==="concrete"?j1():l==="hazard"?K1():l==="rubber"?Iu():null,h={color:l==="hazard"?16777215:n,roughness:c?1:i,metalness:s,...o};if(c){const f=l==="metal"?.58:l==="rubber"?1.25:l==="concrete"?1.05:.36;h.map=c.map,h.normalMap=c.normalMap,h.roughnessMap=c.roughnessMap,h.normalScale=new rt(f,f),h.envMapIntensity=o.envMapIntensity??(l==="metal"?1.25:.95)}const u=new He(h);return Ra.set(e,u),u}function Ee(n,t=2.2,e=1118481){return Vt(e,{emissive:n,emissiveIntensity:t,roughness:.3,metalness:.2})}function N(n,t,e,i,s,r=0,o=0,a=0,l=0,c=0,h=0){const u=Math.min(.045,Math.min(t,e,i)*.22),f=u>.003?new ko(t,e,i,3,u):new hi(t,e,i),d=new kt(f,s);return d.position.set(r,o,a),d.rotation.set(c,l,h),d.castShadow=!0,d.receiveShadow=!0,n.add(d),d}function Pt(n,t,e,i,s,r,o=0,a=0,l=0,c=0,h=0,u=0){const f=s<=6?s:s<=8?20:Math.max(20,Math.round(s*1.8)),d=new kt(new Ne(t,e,i,f),r);return d.position.set(o,a,l),d.rotation.set(c,h,u),d.castShadow=!0,d.receiveShadow=!0,n.add(d),d}function Ge(n,t,e,i=0,s=0,r=0,o=1,a=1,l=1,c=20){const h=new kt(new An(t,Math.max(c,16),Math.max(12,c-4)),e);return h.position.set(i,s,r),h.scale.set(o,a,l),h.castShadow=!0,h.receiveShadow=!0,n.add(h),h}function nn(n,t,e,i,s=0,r=0,o=0,a=0,l=0,c=0,h=10,u=40){const f=new kt(new ke(t,e,Math.max(h,8),Math.max(u,27)),i);return f.position.set(s,r,o),f.rotation.set(a,l,c),f.castShadow=!0,f.receiveShadow=!0,n.add(f),f}function Kt(n,t,e,i,s,r=10){const o=new I(...t),l=new I(...e).clone().sub(o),c=l.length(),h=new kt(new Ne(i,i,c,Math.max(r,10)),s);return h.position.copy(o).addScaledVector(l,.5),h.quaternion.setFromUnitVectors(new I(0,1,0),l.normalize()),h.castShadow=!0,h.receiveShadow=!0,n.add(h),h}function Do(n,t,e,i,s,r,o,a,l=0,c=0,h=0){const u=new _u,f=i*4;for(let g=0;g<f;g++){const m=g/f*Math.PI*2,_=g%4===0||g%4===1?1:.78,y=t*_,v=Math.cos(m)*y,w=Math.sin(m)*y;g===0?u.moveTo(v,w):u.lineTo(v,w)}u.closePath();const d=new El;d.absarc(0,0,t*.34,0,Math.PI*2,!0),u.holes.push(d);const p=new tc(u,{depth:e,bevelEnabled:!0,bevelSegments:2,bevelSize:Math.min(.018,e*.25),bevelThickness:.015,curveSegments:6});p.translate(0,0,-e/2);const x=new kt(p,s);return x.position.set(r,o,a),x.rotation.set(l,c,h),x.castShadow=!0,x.receiveShadow=!0,n.add(x),x}function dn(n,t,e,i,s,r,o,a=.045,l=.06,c=0,h=0,u=0){const f=new ae;f.position.set(s,r,o),f.rotation.set(c,h,u);for(let d=0;d<e;d++){const p=d/e*Math.PI*2,x=new kt(new Ne(a,a,l,6),i);x.position.set(Math.cos(p)*t,0,Math.sin(p)*t),x.castShadow=!0,f.add(x)}return n.add(f),f}function Uu(n,t,e,i,s,r,o,a,l=7){N(n,t,e,.07,o,i,s,r);for(let c=0;c<l;c++){const h=s-e*.38+c/Math.max(1,l-1)*e*.76;N(n,t*.8,Math.max(.025,e/l*.42),.05,a,i,h,r+.045,0,.35)}}function _i(n,t,e,i,s=1.1,r=.9){const o=t[0],a=t[1],l=e[0],c=e[1],h=t[2],u=Math.hypot(l-o,c-a),f=Math.max(1,Math.round(u/s));for(let d=0;d<=f;d++){const p=d/f,x=o+(l-o)*p,g=a+(c-a)*p;Kt(n,[x,h,g],[x,h+r,g],.025,i,8)}Kt(n,[o,h+r,a],[l,h+r,c],.032,i,10),Kt(n,[o,h+r*.52,a],[l,h+r*.52,c],.022,i,8)}function pr(n,t,e,i,s,r,o=.4,a=8){for(const l of[-o/2,o/2])Kt(n,[t+l,i,e],[t+l,s,e],.025,r,8);for(let l=1;l<a;l++){const c=i+l/a*(s-i);Kt(n,[t-o/2,c,e],[t+o/2,c,e],.022,r,8)}}function _n(n,t,e,i,s,r){Kt(n,t,e,i,s,12);const o=new I(...t),l=new I(...e).clone().sub(o),c=l.length();if(c<.25)return;l.normalize();const h=new Wi().setFromUnitVectors(new I(0,1,0),l);for(const u of[.12,.5,.88]){const f=new kt(new Ne(i*1.45,i*1.45,i*1.1,12),r||s);f.position.copy(o).addScaledVector(l,c*u),f.quaternion.copy(h),f.castShadow=!0,n.add(f)}}const yx=new je({map:Du(),color:0,transparent:!0,opacity:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,toneMapped:!1});function Nu(n,t,e=1){const i=new $i(t*2.05,t*2.05*e),s=new kt(i,yx);return s.rotation.x=-Math.PI/2,s.position.y=.028,s.renderOrder=1,s.userData.isDecal=!0,s.name="contactShadow",n.add(s),s}function Un(n,t,e,i,s,r){const o=Vt(Ht.darker,{roughness:.45,metalness:.7}),a=Vt(Ht.steelDark,{roughness:.4,metalness:.75});N(n,.66,.54,.3,a,t,e,i-s*.04);const c=Ee(r?16747308:4184319,2,1184274);nn(n,.19,.055,c,t,e,i+s*.12,0,0,0,7,16),Pt(n,.16,.16,.16,12,o,t,e,i+s*.045,Math.PI/2);const h=new kt(new Is(.075,.13,4),c);h.position.set(t,e,i+s*.2),h.rotation.x=s>0?Math.PI/2:-Math.PI/2,n.add(h);const u=Vt(Ht.rail,{roughness:.6,metalness:.2});N(n,.12,.08,.12,u,t-.24,e+.23,i-s*.12),N(n,.12,.08,.12,u,t+.24,e+.23,i-s*.12)}function Ns(n,t,e,i,s,r){const o=Vt(Ht.rail,{roughness:.6,metalness:.2});N(n,t,.06,e,o,i,s,r)}function Mx(){const n=new ae,t=Vt(Ht.orange,{roughness:.44,metalness:.35}),e=Vt(Ht.orangeDark,{roughness:.5,metalness:.35}),i=Vt(Ht.dark,{roughness:.5,metalness:.65}),s=Vt(Ht.steel,{roughness:.35,metalness:.78}),r=Vt(Ht.light,{roughness:.45,metalness:.4});N(n,2.5,.36,2.9,i,0,.34,0),N(n,.42,.46,3.1,s,-1.02,.26,0),N(n,.42,.46,3.1,s,1.02,.26,0),N(n,2.9,.16,.4,t,0,.42,1.38),N(n,1.72,1.32,1.72,t,0,1.2,-.42),N(n,1.86,.2,1.86,i,0,1.9,-.42),N(n,1.5,.14,.1,r,0,1.52,.46),N(n,.08,.7,.9,Vt(Ht.orangeDark),-.9,1.15,-.35),N(n,.08,.7,.9,Vt(Ht.orangeDark),.9,1.15,-.35);for(let h=0;h<4;h++)N(n,.52,.05,.06,i,.25,1.05+h*.14,.46);N(n,.24,1.8,.24,i,-.62,1.55,.72),N(n,.24,1.8,.24,i,.62,1.55,.72),N(n,1.6,.24,.34,s,0,2.42,.72),N(n,1.2,.16,.28,t,0,2.6,.72);const o=new ae;o.position.set(0,1.55,.92),n.add(o),Pt(o,.3,.42,.95,8,s,0,.35,0);const a=new kt(new Is(.4,.9,24),s);a.position.y=-.55,a.rotation.x=Math.PI,a.castShadow=!0,o.add(a);for(let h=0;h<5;h++)nn(o,.33-h*.058,.028,i,0,-.2-h*.145,0,Math.PI/2,0,0,8,28);nn(o,.46,.07,t,0,.42,0,Math.PI/2,0,0,8,36),Pt(n,.62,.68,.2,16,i,0,1.16,.92,Math.PI/2,0,0),dn(n,.5,10,s,0,1.16,1.03,.035,.05,Math.PI/2,0,0);const l=Ee(6479103,2.2,793122);Pt(n,.08,.1,.22,16,i,.5,2.12,-.9),Ge(n,.095,l,.5,2.28,-.9,1,1,1,16),Un(n,0,1.42,1.6,1,!0),N(n,.72,.36,.7,i,0,1.25,1.42,0,.35),Ns(n,.62,.2,0,1.46,1.33);for(const h of[-1.02,1.02])for(const u of[-1.35,1.35])Pt(n,.3,.36,.18,20,i,h,.13,u),dn(n,.2,6,s,h,.235,u);N(n,2.45,.12,.22,i,0,.26,-.95),N(n,2.45,.12,.22,i,0,.26,.95);for(const h of[-1,1]){N(n,.05,.85,1.25,e,h*.89,1.22,-.38);for(let u=0;u<3;u++)N(n,.05,.04,1.1,s,h*.925,.98+u*.22,-.38);Kt(n,[h*.96,1.78,-.86],[h*.96,1.78,-.42],.025,s,8),Kt(n,[h*.96,1.78,-.42],[h*.9,1.78,-.42],.02,s,8)}dn(n,.36,8,s,0,1.92,-.42,.042,.05),Uu(n,.74,.5,.42,1.28,.455,i,i,6);for(const h of[-.78,.78])for(const u of[.66,1.78])Pt(n,.045,.045,.06,12,s,h,u,.77,Math.PI/2);Kt(n,[-.62,1.75,.72],[.62,2.32,.72],.035,s,10),Kt(n,[.62,1.75,.72],[-.62,2.32,.72],.035,s,10),Kt(n,[-.62,1.55,.52],[-.62,2.42,.72],.032,i,10),Kt(n,[.62,1.55,.52],[.62,2.42,.72],.032,i,10);for(const h of[-1,1])Pt(n,.09,.09,.95,18,s,h*.42,1.72,.72),Pt(n,.13,.13,.16,18,i,h*.42,2.2,.72),Pt(n,.13,.13,.16,18,i,h*.42,1.26,.72);_n(n,[-.82,1.5,.3],[-.82,2.32,.58],.028,s,i),_n(n,[.82,1.5,.3],[.82,2.32,.58],.028,s,i),Pt(n,.2,.2,.1,24,i,0,2.78,.72,0,0,Math.PI/2),dn(n,.12,6,s,.06,2.78,.72,.022,.05,0,0,Math.PI/2),Do(n,.34,.12,10,s,-.42,1.22,.52,0,0,0),_i(n,[-.78,-1.18,1.92],[.78,-1.18,1.92],s,.9,.62),_i(n,[-.78,.22,1.92],[-.78,-1.18,1.92],s,.8,.62),_i(n,[.78,.22,1.92],[.78,-1.18,1.92],s,.8,.62),pr(n,-.87,-1.16,.4,1.86,s,.34,6),Pt(n,.1,.12,.16,16,i,-.55,2,.38,Math.PI/2,0,0);const c=Ee(16773320,2,2828832);return Ge(n,.08,c,-.55,2,.47,1,1,.7,14),Kt(n,[.72,2,-1.1],[.72,2.9,-1.1],.012,s,8),Ge(n,.04,l,.72,2.92,-1.1,1,1,1,12),n.userData.anim=(h,u,f)=>{u&&(o.rotation.y+=h*7,o.position.y=1.55+Math.sin(f*11)*.045),l.emissiveIntensity=1.5+Math.sin(f*(u?8:2))*.8},n}function Sx(){const n=new ae,t=Vt(Ht.orange,{roughness:.44,metalness:.35}),e=Vt(Ht.orangeDark,{roughness:.5,metalness:.35}),i=Vt(Ht.dark,{roughness:.5,metalness:.65}),s=Vt(Ht.steel,{roughness:.38,metalness:.78}),r=Vt(Ht.concreteDark,{roughness:.9,metalness:.05});N(n,2.9,.42,2.9,r,0,.21,0),N(n,2.24,1.95,2.24,i,0,1.42,0),N(n,.16,1.5,1.8,t,-1.18,1.45,0),N(n,.16,1.5,1.8,t,1.18,1.45,0),N(n,2.5,.26,2.5,e,0,2.5,0),N(n,2.6,.1,2.6,s,0,2.32,0);for(const h of[-1.1,1.1])for(const u of[-1.1,1.1])N(n,.2,2,.2,s,h,1.42,u);N(n,1.42,.82,.14,Vt(Ht.darker),0,1.72,1.15);const o=Ee(16738840,2.8,3805188);N(n,1.12,.56,.08,o,0,1.72,1.23),N(n,.08,.58,.1,i,-.3,1.72,1.26),N(n,.08,.58,.1,i,.3,1.72,1.26),Ns(n,2.1,.14,0,2.66,1.14),Pt(n,.42,.52,1.5,10,i,-.58,3.24,-.48),nn(n,.44,.08,t,-.58,3.98,-.48,Math.PI/2,0,0,6,16),Pt(n,.48,.48,.14,10,s,-.58,3.45,-.48),Pt(n,.18,.2,.9,8,s,.65,3.02,-.45),Pt(n,.26,.2,.18,8,t,.65,3.5,-.45);const a=[],l=new An(.36,16,12);for(let h=0;h<5;h++){const u=new kt(l,new je({color:14673379,transparent:!0,opacity:0,depthWrite:!1}));u.position.set(-.58,4.1,-.48),n.add(u),a.push(u)}Un(n,0,1.05,1.6,1,!0),Un(n,0,1.05,-1.6,-1,!1),Pt(n,.09,.09,1.6,20,s,1.3,1.8,0,Math.PI/2,0,0),Pt(n,.09,.09,.55,20,s,1.3,1.52,.55),N(n,2.62,.14,2.62,r,0,.07,0);for(const h of[-1.28,1.28])for(const u of[-1.28,1.28])Pt(n,.11,.13,.12,16,s,h,.48,u),dn(n,.07,4,i,h,.56,u,.02,.03);for(const h of[.86,1.72,2.14]){N(n,2.42,.1,2.42,s,0,h,0);for(const u of[-1.16,1.16])for(const f of[-.85,-.3,.3,.85])Pt(n,.035,.035,.06,10,i,u,h,f,0,0,Math.PI/2)}for(const h of[-1,1]){for(let u=0;u<8;u++)N(n,.12,1.15,.08,s,h*1.46,1.45,-.72+u*.2);N(n,.16,.12,1.78,i,h*1.46,2.04,0),N(n,.16,.12,1.78,i,h*1.46,.86,0),_n(n,[h*1.46,2.04,-.86],[h*1.46,2.04,.86],.07,i,s),_n(n,[h*1.46,.86,-.86],[h*1.46,.86,.86],.07,i,s),Kt(n,[h*1.46,.86,.86],[h*1.32,1.55,1.22],.06,s,12)}for(const h of[-.66,.66])for(const u of[1.4,2.04])Pt(n,.05,.05,.07,12,s,h,u,1.24,Math.PI/2);N(n,1.62,.1,.12,s,0,2.19,1.2),N(n,1.62,.1,.12,s,0,1.25,1.2);const c=Ee(16751164,1.8,3806724);for(const h of[-1,1])Pt(n,.16,.2,.14,20,i,h*1.22,1.7,.65,0,0,Math.PI/2),Pt(n,.1,.1,.05,18,c,h*1.31,1.7,.65,0,0,Math.PI/2);for(const h of[2.95,3.35,3.75,4.05])nn(n,.5-(h-2.95)*.03,.035,s,-.58,h,-.48,Math.PI/2,0,0,8,32);for(let h=0;h<4;h++){const u=h/4*Math.PI*2+.4;Kt(n,[-.58+Math.cos(u)*.44,3.95,-.48+Math.sin(u)*.44],[-.58+Math.cos(u)*.58,4.26,-.48+Math.sin(u)*.58],.035,i,8)}return Pt(n,.62,.16,.2,28,i,-.58,4.32,-.48),pr(n,-.02,-.48,2.62,4.05,s,.26,6),Pt(n,.16,.16,.08,20,s,-.62,.92,1.15,Math.PI/2),Pt(n,.12,.12,.03,20,Ee(16770736,.7,2763296),-.62,.92,1.2,Math.PI/2),_i(n,[-1.18,1.16,2.66],[1.18,1.16,2.66],s,.95,.5),Pt(n,.3,.3,.26,24,i,.65,3.58,-.45),nn(n,.3,.035,s,.65,3.72,-.45,Math.PI/2,0,0,8,32),n.userData.anim=(h,u,f)=>{o.emissiveIntensity=u?2.4+Math.sin(f*9)*.5:.35;for(let d=0;d<a.length;d++){let p=(f*.3+d/a.length)%1;const x=a[d];x.position.set(-.58+Math.sin(p*5+d)*.22+p*.5,4.15+p*2.2,-.48+Math.cos(p*4+d)*.15-p*.35),x.scale.setScalar(.35+p*1.3),x.material.opacity=u?(1-p)*.46:Math.max(0,x.material.opacity-h*.5)}},n}function bx(){const n=new ae,t=Vt(Ht.orange,{roughness:.44,metalness:.35}),e=Vt(Ht.orangeDark,{roughness:.5,metalness:.35}),i=Vt(Ht.dark,{roughness:.5,metalness:.65}),s=Vt(Ht.steel,{roughness:.36,metalness:.8}),r=Vt(Ht.darker,{roughness:.55,metalness:.6}),o=Vt(Ht.rail,{roughness:.6,metalness:.2}),a=Ee(4775167,1.6,728615);N(n,2.8,.36,2.9,i,0,.18,0);for(const f of[-1.08,1.08])for(const d of[-1.15,1.15])N(n,.24,2.05,.24,s,f,1.38,d),N(n,.28,.42,.28,t,f,.62,d);N(n,.14,1.34,1.95,t,-1.2,1.28,0),N(n,.14,1.34,1.95,e,1.2,1.28,0),N(n,.05,.8,1.1,i,-1.28,1.32,-.25);for(let f=0;f<5;f++)N(n,.06,.07,.9,s,-1.32,1.02+f*.15,-.25);N(n,.06,.62,.86,Vt(Ht.darker),1.29,1.48,-.15),N(n,.03,.4,.62,a,1.33,1.48,-.15),N(n,2.72,.34,2.86,i,0,2.54,0),N(n,2.86,.16,3,t,0,2.76,0),N(n,1.5,.18,.26,e,0,2.92,-.9),N(n,.36,.16,.5,Ee(6479103,2,990498),0,2.92,.94),Ns(n,1.9,.1,0,2.86,1.43);const l=new ae;l.position.set(0,1.62,.15),n.add(l),Pt(n,.16,.16,.9,8,s,0,2.08,.15),N(l,.72,.34,.72,t,0,0,0),N(l,.5,.12,.5,s,0,-.22,0),N(l,.86,.26,.86,i,0,-.36,0),N(n,1.05,.28,.95,s,0,.5,.15),N(n,.8,.2,.74,e,0,.7,.15);const c=Do(n,.4,.14,12,s,-.62,1.15,1.27),h=Do(n,.28,.12,9,t,.62,1.15,1.27);Pt(n,.11,.11,.12,16,i,-.62,1.15,1.32,Math.PI/2,0,0),Pt(n,.08,.08,.12,16,i,.62,1.15,1.32,Math.PI/2,0,0),dn(n,.08,4,i,-.62,1.15,1.39,.022,.04,Math.PI/2),N(n,2.2,.18,.16,o,0,.36,1.3),Un(n,0,1.05,1.62,1,!0),Un(n,0,1.05,-1.62,-1,!1);for(const f of[-1.2,1.2])for(const d of[-1.25,1.25])Pt(n,.24,.3,.18,20,s,f,.09,d),dn(n,.16,6,i,f,.19,d,.03,.04);Kt(n,[-1.08,.36,-1.15],[1.08,.36,1.15],.05,i,10),Kt(n,[1.08,.36,-1.15],[-1.08,.36,1.15],.05,i,10);for(const f of[-1.08,1.08])for(const d of[-1.15,1.15])N(n,.34,.34,.34,i,f,.5,d),dn(n,.16,4,s,f,.69,d,.024,.04);for(const f of[-1.34,1.34])N(n,2.72,.1,.12,s,0,2.78,f);for(const f of[-1.36,1.36])N(n,.12,.1,2.92,s,f,2.78,0);for(const f of[-1.15,1.15])Kt(n,[f,2.46,-1.1],[f,2.86,1.1],.035,s,10),Kt(n,[f,2.86,-1.1],[f,2.46,1.1],.035,s,10);for(const f of[-.3,.3])Pt(n,.055,.055,1.35,24,s,f,1.55,.38),Pt(n,.09,.09,.14,20,i,f,2.25,.38),Pt(n,.09,.09,.14,20,i,f,.85,.38);_n(n,[.6,2.66,.3],[.4,1.98,.15],.03,s,i),_n(n,[-.6,2.66,.3],[-.4,1.98,.15],.03,s,i),dn(n,.3,8,s,0,2.28,.15,.04,.05),N(n,.95,.85,.26,i,0,1.35,-1.24);for(let f=0;f<6;f++)N(n,.08,.7,.12,s,-.36+f*.145,1.35,-1.39);nn(n,.24,.05,s,0,1.35,-1.4,0,0,0,10,32),Pt(n,.2,.2,.06,24,r,0,1.35,-1.4,Math.PI/2,0,0);for(let f=0;f<4;f++){const d=f===0?Ee(7208850,1.6,859922):s;Pt(n,.045,.045,.05,12,d,1.35,1.33+(f>1?.1:0),-.4+f%2*.16+(f>1?.08:0),0,0,Math.PI/2)}Kt(n,[1.34,1.16,.12],[1.55,1.02,.16],.025,s,10),Ge(n,.07,i,1.57,1,.16,1,1,1,16),_n(n,[1.16,2.2,-1.2],[1.16,2.2,-.15],.035,i,s),_i(n,[-1.35,-1.4,2.9],[-1.35,1.4,2.9],s,1,.55),_i(n,[1.35,-1.4,2.9],[1.35,1.4,2.9],s,1,.55),pr(n,1.34,.55,.4,2.5,s,.34,7);const u=Ee(16773583,2,2828832);for(const f of[-.85,.85])Pt(n,.12,.16,.14,20,i,f,2.44,.75,.35,0,0),Ge(n,.1,u,f,2.39,.81,1,.7,1,16);return n.userData.anim=(f,d,p)=>{d?(l.position.y=1.62+Math.sin(p*6.5)*.2,c.rotation.z+=f*2.8,h.rotation.z-=f*4.2,a.emissiveIntensity=1.7+Math.sin(p*5)*.5):(l.position.y+=(1.62-l.position.y)*Math.min(1,f*4),a.emissiveIntensity=.45)},n}function wx(){const n=new ae,t=Vt(Ht.orange,{roughness:.44,metalness:.35}),e=Vt(Ht.orangeDark,{roughness:.5,metalness:.35}),i=Vt(Ht.dark,{roughness:.5,metalness:.65}),s=Vt(Ht.steel,{roughness:.36,metalness:.8}),r=Vt(Ht.light,{roughness:.45,metalness:.4}),o=Ee(4775167,1.8,728615);N(n,3.7,.38,3.5,i,0,.19,0),N(n,3.45,.12,3.25,s,0,.43,0);for(const p of[-1.58,1.58]){N(n,.48,1.5,2.5,t,p,1.24,.05),N(n,.52,.22,2.6,e,p,.62,.05),N(n,.2,.85,1.15,i,p*1.1,1.35,.05);for(let x=0;x<4;x++)N(n,.06,.08,.9,s,p*1.19,1+x*.18,.05);N(n,.52,.2,2.6,e,p,2,.05)}N(n,2.9,2,.42,i,0,1.45,-1.42),N(n,2.5,.5,.14,t,0,2.06,-1.65),N(n,1.8,.3,.12,e,0,.8,1.55);for(const p of[-1.2,1.2])for(const x of[-1.25,1.25])N(n,.2,2.22,.2,s,p,1.52,x);N(n,3.5,.34,3.1,s,0,2.72,0),N(n,3.25,.16,2.5,t,0,2.95,0),N(n,2.2,.18,1.5,i,0,3.06,0),N(n,.7,.2,.7,r,0,3.22,0),N(n,.48,.16,.48,o,0,3.35,0),N(n,.06,.08,2,o,-1.86,1.6,.05),N(n,.06,.08,2,o,1.86,1.6,.05),Pt(n,.95,1.05,.24,12,i,0,.72,.12),Pt(n,.78,.82,.1,12,s,0,.89,.12);const a=new ae;a.position.set(0,1.2,.12),n.add(a),Pt(a,.42,.48,.38,8,t,0,0,0),nn(a,.5,.09,s,0,0,0,Math.PI/2,0,0,6,12),nn(a,.28,.07,o,0,.24,0,Math.PI/2,0,0,6,12),N(a,.22,.24,.22,r,0,.32,0);const l=p=>{const x=new ae;x.position.set(p*1.05,1.72,-.55),n.add(x),Ge(x,.26,s,0,0,0,1,1,1,10),Pt(x,.2,.28,.36,8,t,0,-.5,0);const g=new ae;g.position.y=-.18,x.add(g),N(g,.24,1.15,.3,r,0,-.48,.1,0,.45),N(g,.28,.3,.4,i,0,-.88,.44,0,.45);const m=new ae;return m.position.set(0,-.96,.55),g.add(m),Ge(m,.2,t,0,0,0,1,1,1,8),N(m,.2,.86,.22,t,0,0,.4,0,Math.PI/2),N(m,.34,.2,.26,i,0,0,.88),N(m,.12,.26,.12,s,-.14,-.16,.96),N(m,.12,.26,.12,s,.14,-.16,.96),{base:x,upper:g,fore:m}},c=l(-1),h=l(1),u=Ee(6479103,2,728615);Pt(n,.06,.08,.5,8,i,-1.35,3.25,-1.1),Ge(n,.12,u,-1.35,3.56,-1.1,1,1,1,8),Un(n,-.85,1.1,-1.86,-1,!1),Un(n,.85,1.1,-1.86,-1,!1),Un(n,0,1.1,1.86,1,!0),Ns(n,1.5,.12,0,.45,1.68);for(const p of[-1.6,1.6])for(const x of[-1.44,1.44])Pt(n,.26,.32,.18,20,s,p,.09,x),dn(n,.17,6,i,p,.19,x,.03,.04);for(const p of[-1,0,1])N(n,3.5,.12,.18,i,0,.3,p);for(const p of[-1.15,0,1.15])N(n,.18,.12,3.3,i,p,.3,0);for(const p of[-1,1]){for(let x=0;x<5;x++)N(n,.06,1.3,.09,e,p*1.83,1.22,-.9+x*.45);for(let x=0;x<5;x++)N(n,.05,.06,.78,s,p*1.86,.86+x*.1,.4);Kt(n,[p*1.9,1.55,-1.18],[p*1.9,1.55,-.92],.025,s,8),Kt(n,[p*1.9,1.55,-.92],[p*1.83,1.55,-.92],.02,s,8),Pt(n,.035,.035,.16,14,s,p*1.9,1.6,-.86,0,0,0),Pt(n,.035,.035,.16,14,s,p*1.9,1.6,.9,0,0,0)}for(const p of[-1.72,1.72])Kt(n,[p,1.85,-1.3],[p,2.68,1.3],.035,s,10),Kt(n,[p,2.68,-1.3],[p,1.85,1.3],.035,s,10);for(const p of[-1.3,1.3])N(n,.1,.1,2.9,s,p,2.5,0);N(n,2.8,.16,.22,i,0,2.42,-.62),N(n,.5,.3,.44,e,.35,2.32,-.62),Pt(n,.1,.1,.12,20,s,.35,2.12,-.62,0,0,Math.PI/2),Kt(n,[.35,2.12,-.62],[.35,1.8,-.62],.018,s,8),Ge(n,.07,s,.35,1.76,-.62,1,1,1,14),Do(n,1.16,.1,28,s,0,.53,.12,Math.PI/2,0,0),Pt(n,1.04,1.04,.08,32,i,0,.58,.12);for(let p=0;p<8;p++){const x=p/8*Math.PI*2;N(a,.08,.28,.2,s,Math.sin(x)*.5,0,Math.cos(x)*.5,x)}dn(a,.34,8,s,0,.2,0,.035,.05),nn(a,.36,.045,e,0,-.17,0,Math.PI/2,0,0,8,32);for(const p of[c,h])dn(p.base,.2,6,i,0,.12,0,.03,.04),Pt(p.base,.14,.14,.12,20,i,0,.25,0),Kt(p.base,[.16,-.05,0],[.16,-.6,.3],.03,s,10),Ge(p.fore,.14,s,0,0,.02,1,1,1,16),Pt(p.fore,.06,.06,.95,20,i,0,0,.42,Math.PI/2,0,0),N(p.fore,.1,.24,.12,e,-.18,-.16,.96),N(p.fore,.1,.24,.12,e,0,-.16,.96),N(p.fore,.1,.24,.12,e,.18,-.16,.96);N(n,1.6,.8,.14,i,-.35,1.35,-1.68);const f=Ee(6479103,1.6,728615);for(let p=0;p<3;p++)Pt(n,.14,.14,.06,20,s,-.85+p*.45,1.48,-1.76,Math.PI/2),Pt(n,.1,.1,.03,20,p===1?Ee(7208850,1.6,859922):f,-.85+p*.45,1.48,-1.8,Math.PI/2);_n(n,[1.05,1.55,-1.64],[1.45,2.5,-1.25],.045,i,s),_n(n,[-1.05,1.55,-1.64],[-1.45,2.5,-1.25],.045,i,s),_i(n,[-1.7,-1.5,3],[-1.7,1.5,3],s,1,.55),_i(n,[1.7,-1.5,3],[1.7,1.5,3],s,1,.55),pr(n,-1.86,1.18,.4,2,s,.32,7);const d=Ee(16773584,1.9,3025696);for(const p of[-.95,.95])Pt(n,.11,.14,.16,20,i,p,2.5,1.4,.5,0,0),Ge(n,.085,d,p,2.44,1.46,1,.7,1,16);return n.userData.anim=(p,x,g)=>{x?(a.rotation.y+=p*2.2,a.position.y=1.2+Math.sin(g*5)*.06,c.base.rotation.x=-.12+Math.sin(g*3.4)*.34,c.base.rotation.z=.18+Math.sin(g*2.3)*.15,h.base.rotation.x=-.12+Math.sin(g*3.4+2.2)*.34,h.base.rotation.z=-.18-Math.sin(g*2.6+1.1)*.15,c.fore.rotation.x=.2+Math.sin(g*4.2)*.25,h.fore.rotation.x=.2+Math.sin(g*4.2+1.8)*.25,u.emissiveIntensity=2+Math.sin(g*7)*.9):(c.base.rotation.x+=(-.35-c.base.rotation.x)*Math.min(1,p*3),h.base.rotation.x+=(-.35-h.base.rotation.x)*Math.min(1,p*3),u.emissiveIntensity=.5)},n}function Ex(){const n=new ae,t=Vt(Ht.orange,{roughness:.44,metalness:.35}),e=Vt(Ht.dark,{roughness:.5,metalness:.65}),i=Vt(Ht.steel,{roughness:.38,metalness:.78}),s=Vt(4608606,{roughness:.62,metalness:.35}),r=Vt(3357765,{roughness:.7,metalness:.3}),o=Vt(Ht.light,{roughness:.45,metalness:.4});N(n,2.55,.32,2.55,e,0,.16,0),N(n,2.15,1.65,2.15,s,0,1.15,0);for(let l=-2;l<=2;l++)N(n,.12,1.6,.08,r,l*.38,1.15,1.09),N(n,.08,1.6,.12,r,1.09,1.15,l*.38);for(const l of[-1,1])for(const c of[-1,1])N(n,.2,1.82,.2,t,l*1.05,1.2,c*1.05);N(n,2.35,.2,2.35,t,0,2.08,0),N(n,1.75,.26,1.75,i,0,2.3,0),N(n,1.2,.12,1.2,e,0,2.48,0),Ns(n,1.5,.14,0,1.58,1.14),N(n,.8,.5,.08,Vt(Ht.light),0,1.18,1.14),N(n,.55,.12,.09,t,0,1.28,1.17),N(n,.55,.09,.09,e,0,1.1,1.17);const a=Ee(6479103,1.6,728615);N(n,.16,.1,.08,a,.86,2.3,.86),Un(n,0,1.15,1.34,1,!0),Un(n,0,1.15,-1.34,-1,!1);for(const l of[-1,1])for(const c of[-1,1])Pt(n,.22,.28,.16,20,i,l*1.06,.08,c*1.06),N(n,.3,.28,.3,e,l*1.1,.55,c*1.1),N(n,.32,.08,.32,t,l*1.1,2.16,c*1.1);for(const l of[-.62,.62])N(n,.62,.2,.16,e,l,.14,1.3),N(n,.62,.2,.16,e,l,.14,-1.3);for(let l=-2;l<=2;l++)N(n,.12,1.6,.08,r,l*.38,1.15,-1.09),N(n,.08,1.6,.12,r,-1.09,1.15,l*.38);for(const l of[-.72,.72])Pt(n,.035,.035,1.35,16,i,l,1.2,1.17),Kt(n,[l,1.1,1.17],[l+(l>0?-.14:.14),1.1,1.24],.028,i,8);for(const l of[.62,1.78])for(const c of[-1.06,1.06])N(n,.1,.24,.14,i,c,l,1.1);N(n,.55,.34,.05,o,-.55,1.88,1.14);for(let l=0;l<3;l++)N(n,.38,.035,.03,e,-.55,1.96-l*.08,1.18);Uu(n,.8,.5,0,1.88,-1.14,e,r,6),_n(n,[1.16,1.78,.3],[1.38,1.25,.3],.045,i,e),N(n,.32,.44,.18,e,1.14,1.86,.5),Pt(n,.06,.06,.06,16,a,1.14,1.92,.6,Math.PI/2);for(let l=-2;l<=2;l++)N(n,.12,.1,1.72,r,l*.36,2.48,0);for(const l of[-.85,.85])for(const c of[-.6,.6])nn(n,.12,.035,i,l,2.58,c,Math.PI/2,0,0,8,24);return Pt(n,.1,.12,.24,20,i,0,2.62,0),Pt(n,.16,.16,.08,20,e,0,2.76,0),pr(n,.62,-1.16,.36,1.98,i,.32,6),n.userData.anim=(l,c,h)=>{a.emissiveIntensity=1.2+Math.sin(h*2.4)*.6},n}function Tx(){const n=new ae,t=Vt(Ht.dark,{roughness:.5,metalness:.65}),e=Vt(Ht.steel,{roughness:.38,metalness:.78}),i=Vt(Ht.orange,{roughness:.44,metalness:.35}),s=Vt(Ht.concrete,{roughness:.9,metalness:.05}),r=Vt(15002093,{roughness:.28,metalness:.05,smooth:!0,envMapIntensity:1.2}),o=Ee(6479103,2.2,793122);Pt(n,.52,.62,.28,28,s,0,.14,0),Pt(n,.42,.48,.12,28,s,0,.34,0),N(n,.78,.08,.78,t,0,.42,0),dn(n,.32,8,e,0,.48,0,.04,.05),Pt(n,.075,.13,4.95,28,e,0,2.88,0);for(const a of[.95,1.7,2.55,3.4,4.2])nn(n,.14-(a-.95)*.012,.04,a===1.7||a===3.4?i:t,0,a,0,Math.PI/2,0,0,8,36);for(let a=0;a<8;a++){const l=a*Math.PI/4;Kt(n,[Math.cos(l)*.3,.46,Math.sin(l)*.3],[Math.cos(l)*.09,.98,Math.sin(l)*.09],.028,t,8)}for(let a=0;a<13;a++){const l=.72+a*.3,c=a%2?1:-1;Kt(n,[c*.07,l,0],[c*.28,l,0],.018,e,8),Ge(n,.03,e,c*.29,l,0,1,1,1,12)}N(n,1.9,.13,.16,t,0,4.86,0),Kt(n,[-.86,4.79,0],[0,4.42,0],.035,e,10),Kt(n,[.86,4.79,0],[0,4.42,0],.035,e,10),Kt(n,[-.62,4.82,.05],[.62,4.82,-.05],.028,i,10);for(const a of[-.72,0,.72]){Pt(n,.035,.035,.3,16,e,a,5.04,0);for(let l=0;l<4;l++)Pt(n,.115-l*.012,.125-l*.012,.05,24,r,a,4.96+l*.075,0);Pt(n,.05,.05,.12,16,e,a,5.22,0)}N(n,1.32,.11,.14,e,0,5.56,0),Kt(n,[-.58,5.52,0],[0,5.26,0],.028,e,10),Kt(n,[.58,5.52,0],[0,5.26,0],.028,e,10);for(const a of[-.52,.52])Pt(n,.14,.1,.2,20,t,a,5.62,0),nn(n,.15,.03,e,a,5.53,0,Math.PI/2,0,0,8,32),Ge(n,.16,o,a,5.76,0,1,.78,1,18),Pt(n,.04,.06,.28,16,t,a,5.44,0);Pt(n,.028,.04,.8,16,e,0,6.12,0),Ge(n,.065,o,0,6.54,0,1,1,1,16),N(n,.42,.56,.32,t,0,1.96,.16),N(n,.32,.44,.04,e,0,1.96,.33),dn(n,.17,4,e,0,1.86,.34,.025,.03,Math.PI/2),N(n,.26,.18,.05,o,0,2.12,.35);for(let a=0;a<3;a++)Pt(n,.038,.038,.06,14,e,-.1+a*.1,1.82,.36,Math.PI/2);return _n(n,[.16,2.2,.26],[.11,2.86,.12],.032,e,t),_n(n,[-.16,2.2,.26],[-.11,1.5,.2],.032,t,e),N(n,.32,.36,.04,i,0,2.48,.17),N(n,.2,.06,.028,t,0,2.5,.19),N(n,.12,.06,.028,t,0,2.4,.19),n.userData.anim=(a,l,c)=>{o.emissiveIntensity=1.8+Math.sin(c*3)*.6},n}const Rh={miner:1.95,smelter:2.15,constructor:2.15,assembler:2.65,storage:1.95,pole:.85};function Ou(n){let t;switch(n){case"miner":t=Mx();break;case"smelter":t=Sx();break;case"constructor":t=bx();break;case"assembler":t=wx();break;case"storage":t=Ex();break;case"pole":t=Tx();break;default:t=new ae}return Rh[n]&&Nu(t,Rh[n]),t.userData.type=n,t}function Ax(n){const t=Ou(n),e=[];t.traverse(s=>{s.userData.isDecal&&e.push(s)});for(const s of e)s.parent?.remove(s);const i=new He({color:7208864,emissive:2873706,emissiveIntensity:.9,transparent:!0,opacity:.58,depthWrite:!1,roughness:.35,metalness:.1});return t.traverse(s=>{s.isMesh&&(s.material=i,s.castShadow=!1,s.receiveShadow=!1,s.renderOrder=6)}),t.userData.anim=null,t.userData.ghostMat=i,t}function Rx(n,t){const e=n.userData.ghostMat;e&&(e.color.setHex(t?7208864:16735050),e.emissive.setHex(t?2873706:16722714))}function Cx(n,t){const e=document.createElement("canvas");e.width=512,e.height=128;const i=e.getContext("2d");i.fillStyle="rgba(8,12,16,0.82)";const s=14,r=8,o=10,a=496,l=108;i.beginPath(),i.moveTo(r+s,o),i.lineTo(r+a-26,o),i.lineTo(r+a,o+26),i.lineTo(r+a,o+l-s),i.lineTo(r+a-s,o+l),i.lineTo(r+s,o+l),i.lineTo(r,o+l-s),i.lineTo(r,o+s),i.closePath(),i.fill(),i.strokeStyle="rgba(255,140,50,0.9)",i.lineWidth=3,i.stroke(),i.fillStyle="#ff8c36",i.fillRect(24,32,8,64),i.fillStyle="#ffffff",i.font='900 62px "Arial Black", Impact, sans-serif',i.textBaseline="middle",i.fillText("HUB",48,54),i.fillStyle="#ff9a45",i.font="700 22px Arial, sans-serif",i.fillText(t,50,96);const c=new Ps(e);c.colorSpace=Ye,c.anisotropy=4;const h=new Yl({map:c,transparent:!0,depthWrite:!1,depthTest:!1,fog:!1}),u=new uu(h);return u.scale.set(5.6,1.4,1),u.renderOrder=20,u}function Px(){const n=new ae;Nu(n,6.25);const t=(D,U={})=>new Wd({color:D,roughness:.34,metalness:.2,clearcoat:.72,clearcoatRoughness:.24,envMapIntensity:1.25,...U}),e=t(Ht.orange,{roughness:.38,metalness:.26}),i=t(Ht.orangeDark,{roughness:.42,metalness:.3}),s=t(16098122,{roughness:.36,metalness:.38}),r=t(15525852,{roughness:.3,metalness:.15}),o=t(14275268,{roughness:.38,metalness:.18}),a=Vt(2304561,{roughness:.45,metalness:.68}),l=Vt(3818574,{roughness:.4,metalness:.78}),c=Vt(Ht.steel,{roughness:.32,metalness:.86}),h=t(13672538,{roughness:.3,metalness:.82}),u=Vt(10723738),f=Vt(7697518),d=Vt(599347,{roughness:.12,metalness:.62,emissive:3787248,emissiveIntensity:1.2,smooth:!0}),p=Vt(662566,{roughness:.18,metalness:.6,emissive:1936304,emissiveIntensity:.65,smooth:!0}),x=Ee(16757340,2.2,2757636),g=Ee(16765594,1.4,2759178),m=Ee(7595007,1.7,730674),_=Ee(16738882,2.2,2754564),y=Ee(16756832,2.6,2757124),v=(D,U,W=0,it=0,ct=0,Et=0,Bt=0,P=0)=>{const j=new kt(D,U);return j.position.set(W,it,ct),j.rotation.set(Et,Bt,P),j.castShadow=!0,j.receiveShadow=!0,n.add(j),j},w=(D,U,W,it,ct=0,Et=0,Bt=0,P=56,j=0,Q=0,et=0)=>v(new Ne(D,U,W,P),it,ct,Et,Bt,j,Q,et),T=(D,U,W,it,ct=0,Et=0,Bt=0,P=8,j=Math.PI/8)=>{const Q=new Ne(D,U,W,P).toNonIndexed();return Q.computeVertexNormals(),v(Q,it,ct,Et,Bt,0,j,0)},A=(D,U,W,it,ct,Et,Bt,P,j=0,Q=0,et=0)=>v(new ko(D,U,W,4,Math.min(it,Math.min(D,U,W)*.48)),ct,Et,Bt,P,Q,j,et),C=.62;w(5.06,5.22,.12,a,0,.06,0,72),w(4.92,5.06,.24,f,0,.24,0,72),w(4.58,4.76,.26,u,0,.49,0,72),v(new ke(4.72,.06,8,96),l,0,C,0,Math.PI/2),v(new ke(4.46,.028,8,96),e,0,C+.012,0,Math.PI/2),v(new ke(3.16,.032,8,96),h,0,C+.012,0,Math.PI/2),v(new ke(2.98,.05,8,96),f,0,C+.008,0,Math.PI/2);for(let D=0;D<16;D++){const U=D/16*Math.PI*2+Math.PI/16;Math.abs(Math.atan2(Math.sin(U),Math.cos(U)))<.32||N(n,.034,.014,1.22,h,Math.sin(U)*3.84,C+.012,Math.cos(U)*3.84,U)}for(let D=0;D<32;D++){const U=D/32*Math.PI*2;w(.07,.085,.05,l,Math.sin(U)*4.57,C+.02,Math.cos(U)*4.57,10)}for(let D=0;D<12;D++){const U=D/12*Math.PI*2+Math.PI/12;if(Math.abs(Math.atan2(Math.sin(U),Math.cos(U)))<.36)continue;const W=Math.sin(U)*4.28,it=Math.cos(U)*4.28;w(.1,.14,.2,a,W,C+.1,it,16),v(new ke(.115,.024,8,20),h,W,C+.2,it,Math.PI/2),w(.07,.085,.09,g,W,C+.25,it,16)}{const D=l,U=22,W=.68,it=4.36,ct=C+.48;let Et=null;for(let Bt=0;Bt<=U;Bt++){const P=W+Bt/U*(Math.PI*2-W*2),j=[Math.sin(P)*it,Math.cos(P)*it];Kt(n,[j[0],C,j[1]],[j[0],ct,j[1]],.024,D,8),Et&&(Kt(n,[Et[0],ct,Et[1]],[j[0],ct,j[1]],.03,h,10),Kt(n,[Et[0],C+.24,Et[1]],[j[0],C+.24,j[1]],.018,D,8)),Et=j}}T(3.02,3.18,.16,l,0,.7,0),T(2.62,2.84,.2,i,0,.88,0),T(2.24,2.42,.16,o,0,1.06,0),v(new ke(2.22,.045,8,80),h,0,1.13,0,Math.PI/2),v(new ke(3,.035,8,96),e,0,.79,0,Math.PI/2);for(let D=0;D<8;D++){const U=D/8*Math.PI*2+Math.PI/8,W=2.58;A(.28,.36,.34,.07,a,Math.sin(U)*W,.84,Math.cos(U)*W,U),w(.13,.16,.12,h,Math.sin(U)*W,1.03,Math.cos(U)*W,14)}T(1.92,2.04,.26,e,0,1.27,0),T(1.6,1.86,2,r,0,2.39,0),T(1.7,1.76,.12,h,0,1.46,0),T(1.57,1.67,.16,i,0,3.35,0);for(let D=0;D<8;D++){const U=D/8*Math.PI*2+Math.PI/8,W=1.78;A(.13,1.86,.17,.045,i,Math.sin(U)*W,2.43,Math.cos(U)*W,U),A(.16,.1,.2,.04,h,Math.sin(U)*W,3.28,Math.cos(U)*W,U);const it=Math.sin(U),ct=Math.cos(U);Kt(n,[it*2.6,1.02,ct*2.6],[it*1.86,2.12,ct*1.86],.062,l,12),w(.17,.21,.13,a,it*2.6,1.02,ct*2.6,18),v(new An(.1,16,12),h,it*1.86,2.12,ct*2.12)}for(let D=0;D<8;D++){const U=D/8*Math.PI*2,W=Math.sin(U),it=Math.cos(U);D===0?(A(.86,1.42,.12,.045,a,0,2.38,1.55),A(.66,1.24,.1,.05,i,0,2.35,1.61),A(.27,.88,.07,.03,d,0,2.42,1.665),N(n,.04,.86,.05,h,-.17,2.42,1.69),N(n,.04,.86,.05,h,.17,2.42,1.69),N(n,.62,.06,.1,o,0,3.04,1.64)):(A(.7+.14,1.05+.14,.1,.04,a,W*1.55,2.42,it*1.55,U),A(.7,1.05,.08,.035,D%2?d:p,W*1.6,2.42,it*1.6,U),N(n,.045,1.05-.04,.06,l,W*1.635,2.42,it*1.635,U),N(n,.7-.04,.045,.06,l,W*1.64,2.42,it*1.64,U),A(.7+.2,.06,.12,.025,h,W*1.6,1.86,it*1.6,U))}for(const D of[Math.PI*.72,-Math.PI*.72]){const U=Math.sin(D),W=Math.cos(D);_n(n,[U*1.83,1.45,W*1.83],[U*2,3.39,W*2],.052,h,l),N(n,.24,.16,.26,l,U*1.92,3.36,W*1.92,D)}T(1.9,2.04,.2,r,0,3.53,0),v(new ke(1.92,.04,8,96),e,0,3.64,0,Math.PI/2),T(1.5,1.62,.64,d,0,3.95,0,16,Math.PI/16);for(let D=0;D<16;D++){const U=D/16*Math.PI*2+Math.PI/16;N(n,.05,.68,.06,a,Math.sin(U)*1.65,3.95,Math.cos(U)*1.65,U)}v(new ke(1.8,.036,8,96),g,0,3.66,0,Math.PI/2),T(1.94,1.74,.2,r,0,4.37,0),v(new ke(1.84,.034,8,96),h,0,4.29,0,Math.PI/2);for(let D=0;D<8;D++){const U=D/8*Math.PI*2+Math.PI/8;Kt(n,[Math.sin(U)*1.76,4.45,Math.cos(U)*1.76],[Math.sin(U)*1.76,4.62,Math.cos(U)*1.76],.022,l,8)}v(new ke(1.76,.03,8,96),l,0,4.62,0,Math.PI/2),T(.6,1.86,1.02,r,0,4.98,0),v(new ke(1.87,.028,8,96),e,0,4.5,0,Math.PI/2);for(let D=0;D<8;D++){const U=D/8*Math.PI*2+Math.PI/8,W=Math.sin(U),it=Math.cos(U);Kt(n,[W*1.84,4.5,it*1.84],[W*.62,5.46,it*.62],.035,h,10)}T(.74,.84,.17,i,0,5.56,0),v(new ke(.78,.035,8,64),h,0,5.64,0,Math.PI/2),T(.4,.5,.38,d,0,5.84,0);for(let D=0;D<8;D++){const U=D/8*Math.PI*2+Math.PI/8;N(n,.04,.4,.05,a,Math.sin(U)*.51,5.84,Math.cos(U)*.51,U)}T(.12,.56,.36,r,0,6.21,0),v(new ke(.57,.028,8,48),e,0,6.05,0,Math.PI/2),w(.1,.15,.22,s,0,6.49,0,24),w(.035,.085,1.34,c,0,7.2,0,20),v(new ke(.34,.032,8,40),h,0,6.8,0,Math.PI/2),v(new ke(.24,.026,8,40),h,0,7.25,0,Math.PI/2);const b=new An(.17,20,16);v(b,y,0,7.92,0),w(0,.075,.42,s,0,8.26,0,16),A(2.05,.72,1.58,.13,a,0,.94,3.66),A(.16,.54,1.28,.045,e,-.97,.98,3.64),A(.16,.54,1.28,.045,e,.97,.98,3.64),A(1.92,.12,1.42,.045,l,0,1.36,3.66);for(let D=0;D<6;D++)Pt(n,.085,.085,1.4,20,D%2?c:l,0,1.45,3.14+D*.2,0,0,Math.PI/2);for(const D of[-.79,.79])A(.09,.2,1.44,.035,o,D,1.48,3.69),A(.045,.05,1.22,.02,e,D,1.6,3.69);Ns(n,1.64,.12,0,1.575,4.36),Un(n,0,1.44,4.34,1,!0);for(const D of[-1.12,1.12])Kt(n,[D,1.3,4.24],[D,2.46,4.24],.055,l,12),Kt(n,[D,2.36,4.24],[D*1.05,2.36,2.96],.045,l,12),Kt(n,[D,1.92,4.24],[D,2.36,3.48],.032,c,10),N(n,.16,.14,.2,h,D,2.47,4.24);A(2.7,.1,1.72,.07,i,0,2.5,3.54),A(2.44,.07,1.48,.045,r,0,2.575,3.54),A(.86,.035,.18,.02,g,0,2.42,3.5),A(2.72,.05,.08,.02,h,0,2.43,4.4),A(.4,.94,.36,.08,a,1.62,1,3.42,-.3),A(.32,.26,.07,.035,m,1.7,1.34,3.54,-.3,-.35),w(.1,.13,.08,h,1.5,1.48,3.36,16),A(1.14,.76,1.58,.2,e,2.88,1.04,-2.02,-.42),A(.18,.78,1.58,.08,a,2.88,1.04,-2.02,-.42),A(.86,.46,1.12,.16,r,2.82,1.63,-2.06,-.42),A(.88,.08,1.14,.035,i,2.82,1.63,-2.06,-.42),A(.14,.34,.2,.04,h,2.56,1.88,-2.3,-.42),A(.78,.68,1.3,.18,l,-2.82,.98,1.9,.56),A(.8,.12,1.32,.04,e,-2.82,1.16,1.9,.56),A(.68,.1,1.2,.035,o,-2.82,1.34,1.9,.56),w(.11,.11,.16,h,-2.44,1.48,2.14,18);const M=-2.74,L=-2.86;w(.32,.4,.2,a,M,C+.1,L,24),w(.27,.3,.08,e,M,C+.24,L,24),w(.045,.075,5.35,l,M,C+2.9,L,18),w(.075,.09,.32,i,M,C+3.55,L,18);for(const[D,U]of[[3.55,.62],[4.35,.46],[5.05,.34]])N(n,U,.055,.075,c,M,C+D,L),N(n,.075,.055,U,c,M,C+D,L);Kt(n,[M,C+3,L],[M+.46,C+3.65,L],.028,c,10),Kt(n,[M,C+3.15,L],[M-.44,C+3.78,L],.028,c,10);{const D=new kt(new An(.46,28,18,0,Math.PI*2,0,Math.PI*.38),o);D.position.set(M+.42,C+4.62,L+.18),D.rotation.set(.9,-.7,.25),D.castShadow=!0,D.receiveShadow=!0,n.add(D),Ge(n,.065,l,M+.56,C+4.84,L+.34,1,1,1,14),Kt(n,[M,C+4.35,L],[M+.4,C+4.58,L+.16],.035,l,10)}Ge(n,.12,_,M,C+5.7,L,1,1,1,16),w(0,.055,.36,s,M,C+6,L,14);const k=[],V=[],Z=(D,U,W,it,ct,Et,Bt)=>{const P=new ae;P.position.y=it,n.add(P);const j=new je({color:Et,transparent:!0,opacity:Bt,blending:tn,depthWrite:!1,side:Ue}),Q=new kt(new ke(D,U,8,128,W),j);Q.rotation.x=Math.PI/2,P.add(Q);const et=new kt(new An(U*2.4,12,8),j);et.position.set(D,0,0),P.add(et),P.userData.speed=ct,P.userData.ring=Q,P.userData.baseOpacity=Bt,k.push(j),V.push(P)};Z(2.5,.022,Math.PI*1.72,5.18,.34,16757084,.52),Z(2.12,.019,Math.PI*1.35,5.72,-.46,8381183,.42),Z(1.5,.018,Math.PI*1.52,6.42,.62,16762238,.44),Z(2.72,.013,Math.PI*.56,4.86,-.28,16751954,.34);const X=7.95,Y=new Ve({transparent:!0,depthWrite:!1,blending:tn,side:Ue,fog:!1,toneMapped:!1,uniforms:{uTime:{value:0},uColor:{value:new St(16756832)},uStrength:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`varying vec2 vUv; uniform float uTime; uniform vec3 uColor; uniform float uStrength;
      void main(){
        float fade = pow(1.0 - vUv.y, 1.8) * smoothstep(0.0, 0.015, vUv.y);
        float bands = 0.62 + 0.38 * sin(vUv.y * 110.0 - uTime * 5.0);
        float edge = 0.55 + 0.45 * sin(vUv.x * 6.2831 * 2.0 + uTime * 0.7);
        gl_FragColor = vec4(uColor * (0.8 + edge * 0.5), fade * bands * 0.72 * uStrength);
      }`}),st=new kt(new Ne(.1,.1,110,28,1,!0),Y);st.position.set(0,X+55,0),n.add(st);const F=Y.clone();F.uniforms.uColor.value=new St(16742954),F.uniforms.uStrength.value=.35;const tt=new kt(new Ne(.5,.38,110,36,1,!0),F);tt.position.copy(st.position),n.add(tt);const ot=new je({color:16748346,transparent:!0,opacity:.19,blending:tn,depthWrite:!1}),ut=new kt(new Ne(1.08,.6,18,36,1,!0),ot);ut.position.set(0,X+9,0),n.add(ut);const at=Cx("HUB","ORBITAL ELEVATOR // DELIVERY POINT"),ft=10.45;at.position.set(0,ft,0),n.add(at);let At=0;const bt={pulse:0};return n.userData.anim=(D,U,W)=>{for(const ct of V)ct.rotation.y=W*ct.userData.speed;k.forEach((ct,Et)=>{ct.opacity=V[Et].userData.baseOpacity+Math.sin(W*2.1+Et*1.3)*.11}),Y.uniforms.uTime.value=W,F.uniforms.uTime.value=W*.7,Y.uniforms.uStrength.value=1+bt.pulse*3+At*4,F.uniforms.uStrength.value=.35+bt.pulse*1.5+At*2,ot.opacity=.17+Math.sin(W*1.7)*.04+bt.pulse*.25+At*.3,d.emissiveIntensity=1.12+Math.sin(W*1.5)*.1+bt.pulse*.8+At*1,p.emissiveIntensity=.62+Math.sin(W*1.2+1)*.07+bt.pulse*.5,x.emissiveIntensity=1.9+Math.sin(W*2.4)*.28+bt.pulse*1.6,g.emissiveIntensity=1.32+Math.sin(W*2.8+.6)*.2+bt.pulse*1.2+At*1.6,m.emissiveIntensity=1.55+Math.sin(W*3.1)*.3,y.emissiveIntensity=2+Math.sin(W*4.2)*.9+bt.pulse*1.5+At*2,_.emissiveIntensity=1.6+Math.sin(W*3.4+1.2)*.9,bt.pulse=Math.max(0,bt.pulse-D*2.2),At=Math.max(0,At-D*.25),at.position.y=ft+Math.sin(W*1.2)*.11;const it=1+bt.pulse*.045+At*.08;at.scale.set(5.4*it,1.35*it,1)},n.userData.pulse=()=>{bt.pulse=1},n.userData.launch=()=>{At=1},n.userData.state=bt,n.userData.beam=st,n}function Ix(){const n=new ae,t=Vt(Ht.orange,{roughness:.5,metalness:.25}),e=Vt(Ht.orangeDark,{roughness:.55,metalness:.3}),i=Vt(1843495,{roughness:.6,metalness:.45}),s=Vt(15002093,{roughness:.4,metalness:.35,smooth:!0,envMapIntensity:1.15}),r=Vt(Ht.steel,{roughness:.35,metalness:.8}),o=Ee(3134719,1.1,465959),a=Ee(16742938,2.2,1903106),l=new ae;n.add(l),N(l,.66,.2,.42,i,0,.9,0),N(l,.16,.22,.46,e,-.35,.9,0),N(l,.16,.22,.46,e,.35,.9,0);const c=v=>{const w=new ae;return w.position.set(v*.22,.9,0),l.add(w),N(w,.26,.48,.3,i,0,-.25,0),N(w,.28,.16,.34,t,0,-.1,.02),N(w,.22,.44,.26,t,0,-.66,.02),N(w,.24,.16,.28,s,0,-.45,.04),N(w,.27,.16,.44,i,0,-.9,.07),N(w,.27,.1,.16,s,0,-.83,.18),w},h=c(-1),u=c(1),f=new ae;f.position.y=.98,l.add(f),N(f,.7,.62,.44,t,0,.32,0),N(f,.76,.14,.48,i,0,.03,0),N(f,.48,.28,.08,s,0,.4,.24),N(f,.34,.1,.09,e,0,.28,.26),nn(f,.24,.075,i,0,.64,0,Math.PI/2,0,0,6,14),N(f,.56,.62,.26,i,0,.33,-.33),N(f,.48,.14,.3,r,0,.66,-.33),N(f,.12,.3,.05,a,-.16,.38,-.48),N(f,.12,.3,.05,a,.16,.38,-.48),N(f,.36,.08,.05,a,0,.15,-.48),Pt(f,.025,.025,.55,5,r,.25,.85,-.38),N(f,.26,.2,.42,s,-.49,.57,0),N(f,.26,.2,.42,s,.49,.57,0),N(f,.08,.22,.34,t,-.62,.55,0),N(f,.08,.22,.34,t,.62,.55,0);const d=v=>{const w=new ae;return w.position.set(v*.5,.54,0),f.add(w),N(w,.2,.4,.24,t,0,-.18,0),N(w,.17,.12,.26,i,0,-.38,0),N(w,.18,.34,.22,i,0,-.56,.02),N(w,.22,.14,.28,s,0,-.78,.04),w},p=d(-1),x=d(1),g=new ae;g.position.set(0,.86,0),f.add(g),Ge(g,.27,s,0,0,0,1,1.02,1.02,16),N(g,.36,.15,.12,o,0,.02,.2),N(g,.4,.07,.14,i,0,.11,.2),N(g,.12,.1,.1,t,0,-.12,.23),N(g,.06,.1,.2,t,.25,.08,0),N(g,.06,.1,.2,t,-.25,.08,0),Ge(f,.07,a,-.49,.68,.1,1,1,1,8);let m=0,_=0,y=0;return n.userData.update=(v,{moving:w,speedNorm:T,grounded:A,verticalVel:C,time:b})=>{_+=((w&&A?1:0)-_)*Math.min(1,v*10),y+=((A?0:1)-y)*Math.min(1,v*9),m+=v*(5.2+T*5.5)*(w?1:.25);const M=Math.sin(m)*.68*_,L=Math.cos(m)*.4*_;h.rotation.x=M+y*.35,u.rotation.x=-M-y*.15,p.rotation.x=-M*.75-y*.65,x.rotation.x=M*.75-y*.45,p.rotation.z=.08+y*.35,x.rotation.z=-.08-y*.35,l.position.y=Math.abs(Math.sin(m))*.045*_+Math.sin(b*1.8)*.012*(1-_),f.rotation.x=.07*_+(C<-1?.1:0)-(C>1?.06:0),f.rotation.y=L*.45,g.rotation.x=-.04*_,o.emissiveIntensity=.95+Math.sin(b*3.2)*.18,a.emissiveIntensity=1.8+Math.sin(b*5.1)*.5},n}function Ch(n,t,e,i,s=40){const r=[],o=[],a=[],l=[],c=new I(0,1,0),h=new I,u=new I,f=new I;for(let p=0;p<=s;p++){const x=p/s;n.getPointAt(x,u),n.getTangentAt(x,f),h.crossVectors(f,c),h.lengthSq()<1e-5?h.set(1,0,0):h.normalize();const g=u.x+h.x*e,m=u.y+i,_=u.z+h.z*e;if(r.push(g-h.x*t,m,_-h.z*t,g+h.x*t,m,_+h.z*t),o.push(0,1,0,0,1,0),a.push(0,x*8,1,x*8),p<s){const y=p*2;l.push(y,y+2,y+1,y+1,y+2,y+3)}}const d=new ye;return d.setAttribute("position",new te(r,3)),d.setAttribute("normal",new te(o,3)),d.setAttribute("uv",new te(a,2)),d.setIndex(l),d}const Ca=Iu(),Lx=new He({color:2764339,map:Ca.map,normalMap:Ca.normalMap,roughnessMap:Ca.roughnessMap,roughness:1,metalness:.08,normalScale:new rt(1.3,1.3),envMapIntensity:.7,side:Ue}),Pa=Cu(),Ph=new He({color:Ht.rail,map:Pa.map,normalMap:Pa.normalMap,roughnessMap:Pa.roughnessMap,roughness:1,metalness:.3,normalScale:new rt(.6,.6),envMapIntensity:1,side:Ue}),Ia=Pu(),Ii=new He({color:5397865,map:Ia.map,normalMap:Ia.normalMap,roughnessMap:Ia.roughnessMap,roughness:1,metalness:.72,normalScale:new rt(.8,.8),envMapIntensity:1.2});function Dx(n,t,e,i,s){const r=[],o=[],a=[],l=[],c=new I(0,1,0),h=new I,u=new I,f=new I;for(let p=0;p<=s;p++){const x=p/s;n.getPointAt(x,u),n.getTangentAt(x,f),h.crossVectors(f,c),h.lengthSq()<1e-5?h.set(1,0,0):h.normalize();const g=u.x+h.x*t,m=u.z+h.z*t;r.push(g,u.y+e,m,g,u.y+i,m);const _=h.x*Math.sign(t),y=h.z*Math.sign(t);if(o.push(_,0,y,_,0,y),a.push(x*8,0,x*8,1),p<s){const v=p*2;l.push(v,v+2,v+1,v+1,v+2,v+3)}}const d=new ye;return d.setAttribute("position",new te(r,3)),d.setAttribute("normal",new te(o,3)),d.setAttribute("uv",new te(a,2)),d.setIndex(l),d.computeVertexNormals(),d}function Ux(n,t){const e=new ae,i=Math.max(24,Math.min(96,Math.round(t*6))),s=new kt(Ch(n,.44,0,0,i),Lx);s.receiveShadow=!0,e.add(s);for(const p of[-1,1]){const x=new kt(Ch(n,.065,p*.5,.07,i),Ph);x.castShadow=!1,e.add(x);const g=new kt(Dx(n,p*.53,-.07,.1,i),Ii);g.castShadow=!0,g.receiveShadow=!0,e.add(g)}const r=new I(0,1,0),o=new I,a=new I,l=new I,c=new Wi,h=new I(0,1,0),u=new Ne(.075,.075,.84,18),f=Math.max(4,Math.round(t/1.15));for(let p=1;p<f;p++){const x=p/f;n.getPointAt(x,a),n.getTangentAt(x,l),o.crossVectors(l,r),o.lengthSq()<1e-5?o.set(1,0,0):o.normalize();const g=new kt(u,Ii);g.position.set(a.x,a.y-.085,a.z),c.setFromUnitVectors(h,o),g.quaternion.copy(c),e.add(g)}for(const p of[.015,.985]){n.getPointAt(p,a),n.getTangentAt(p,l),o.crossVectors(l,r),o.lengthSq()<1e-5?o.set(1,0,0):o.normalize();const x=new kt(new Ne(.13,.13,.92,24),Ii);x.position.set(a.x,a.y-.09,a.z),x.quaternion.setFromUnitVectors(h,o),x.castShadow=!0,e.add(x)}const d=Math.max(1,Math.floor(t/3));for(let p=1;p<=d;p++){const x=p/(d+1);n.getPointAt(x,a),n.getTangentAt(x,l),o.crossVectors(l,r),o.lengthSq()<1e-5?o.set(1,0,0):o.normalize();const g=Math.max(.35,a.y+.34),m=a.y-g;for(const y of[-1,1]){const v=a.x+o.x*y*.36,w=a.z+o.z*y*.36;Kt(e,[a.x+o.x*y*.18,a.y-.06,a.z+o.z*y*.18],[v,m+.03,w],.05,Ii,12);const T=new kt(new Ne(.17,.2,.07,20),Ii);T.position.set(v,m+.035,w),T.castShadow=!0,T.receiveShadow=!0,e.add(T);const A=new kt(new Ne(.06,.06,.09,12),Ph);A.position.set(v,m+.075,w),e.add(A)}const _=a.y-g*.52;Kt(e,[a.x+o.x*.26,_,a.z+o.z*.26],[a.x-o.x*.26,_,a.z-o.z*.26],.035,Ii,12),N(e,.12,.1,.12,Ii,a.x,a.y-.16,a.z,Math.atan2(o.x,o.z))}return e}function Nx(){const n=new ae;n.name="hand-tool";const t=d=>new He(d),e=t({color:Ht.orange,roughness:.42,metalness:.35}),i=t({color:Ht.orangeDark,roughness:.5,metalness:.4}),s=t({color:1843495,roughness:.55,metalness:.5}),r=t({color:10135476,roughness:.3,metalness:.85}),o=t({color:5068899,roughness:.4,metalness:.75}),a=t({color:661536,emissive:3593983,emissiveIntensity:1.2,roughness:.3,metalness:.2}),l=t({color:660504,emissive:7333631,emissiveIntensity:2,roughness:.25,metalness:.1});N(n,.15,.15,.4,e,0,0,-.08),N(n,.16,.07,.3,s,0,-.065,-.06),N(n,.12,.05,.2,i,0,.085,-.1),N(n,.05,.035,.24,a,0,.115,-.1),N(n,.13,.13,.12,o,0,0,.16),N(n,.1,.02,.02,e,0,.045,.225),N(n,.1,.02,.02,e,0,0,.225),Pt(n,.062,.072,.34,14,o,0,0,-.4,Math.PI/2,0,0);for(let d=0;d<4;d++)nn(n,.074,.015,d===0?e:r,0,0,-.27-d*.085,0,0,0,8,22);nn(n,.068,.016,l,0,0,-.575,0,0,0,8,24);const c=new ae;c.position.set(0,0,-.585),n.add(c),Pt(c,.03,.058,.2,10,r,0,0,-.1,Math.PI/2,0,0),Pt(c,.006,.03,.08,8,r,0,0,-.23,Math.PI/2,0,0);for(let d=0;d<3;d++){const p=d/3*Math.PI*2;N(c,.022,.02,.16,o,Math.cos(p)*.035,Math.sin(p)*.035,-.1,0,0,p)}Ge(c,.028,l,0,0,-.275,1,1,1,12);const h=new ae;h.position.set(0,-.11,.02),h.rotation.x=-.28,n.add(h),N(h,.09,.2,.11,s,0,-.08,0),N(h,.1,.035,.12,e,0,-.005,0),N(h,.07,.03,.08,r,0,-.185,0),N(n,.14,.13,.19,i,.015,-.15,.17,0,.22,0),N(n,.15,.045,.2,r,.015,-.085,.17,0,.22,0),N(n,.155,.05,.06,s,.015,-.15,.09,0,.22,0),n.traverse(d=>{d.isMesh&&(d.castShadow=!1,d.receiveShadow=!1,d.frustumCulled=!1,d.renderOrder=1e3,d.material.depthTest=!1,d.material.depthWrite=!1,d.material.toneMapped=!0)}),n.renderOrder=1e3;let u=0,f=0;return n.userData.update=(d,{mining:p=!1,time:x=0,speed:g=0}={})=>{u+=((p?1:0)-u)*Math.min(1,d*14),f+=d*(2+g*9);const m=Math.cos(f)*.012*g,_=Math.abs(Math.sin(f))*.015*g+Math.sin(x*1.6)*.006,y=u*Math.sin(x*58)*.006,v=u*Math.cos(x*47)*.005;n.position.set(.33+m+y-u*.035,-.3+_+v-u*.012,-.56+u*.035),n.rotation.set(-.05+Math.sin(x*1.2)*.014+u*.05+v,-.14+Math.cos(f*.5)*.02*g+u*.04,.08+Math.sin(f)*.015*g-u*.055+y),c.rotation.z+=d*(1.2+u*34),l.emissiveIntensity=1.9+u*(2.6+Math.sin(x*42)*.9),a.emissiveIntensity=1+u*2},n.userData.update(0,{mining:!1,time:0,speed:0}),n}function Ih(n){return new pu(n,!1,"centripetal",.5)}const le={iron_ore:{name:"Iron Ore",short:"Fe",color:"#71869b",raw:!0,desc:"Raw ferrous ore. Smelt into iron ingots."},copper_ore:{name:"Copper Ore",short:"Cu",color:"#d9793f",raw:!0,desc:"Raw copper ore. Smelt into copper ingots."},limestone:{name:"Limestone",short:"Ls",color:"#d8cda9",raw:!0,desc:"Crush or smelt into concrete."},coal:{name:"Coal",short:"C",color:"#2b3036",raw:!0,desc:"Carbon-rich fuel. Reserved for future power."},iron_ingot:{name:"Iron Ingot",short:"Ing",color:"#cbd5df",raw:!1,desc:"Smelted iron. Used for plates, rods and more."},copper_ingot:{name:"Copper Ingot",short:"Cui",color:"#f59a52",raw:!1,desc:"Smelted copper. Used for wire."},concrete:{name:"Concrete",short:"Con",color:"#b3b0a4",raw:!1,desc:"Building material for foundations and machines."},iron_plate:{name:"Iron Plate",short:"Plt",color:"#aab6c3",raw:!1,desc:"Core building part. Used in almost everything."},iron_rod:{name:"Iron Rod",short:"Rod",color:"#dde3e9",raw:!1,desc:"Structural part for poles, frames and rotors."},screw:{name:"Screws",short:"Scr",color:"#98a3ae",raw:!1,desc:"Fasteners for reinforced plates and rotors."},wire:{name:"Copper Wire",short:"Wir",color:"#e3a25c",raw:!1,desc:"Drawn copper wire. Used in advanced components."},reinforced_plate:{name:"Reinforced Plate",short:"RPl",color:"#7e8fa1",raw:!1,desc:"Pressed plate with screw reinforcement."},rotor:{name:"Rotor",short:"Rot",color:"#b9c5d3",raw:!1,desc:"Spinning component for smart plating."},smart_plating:{name:"Smart Plating",short:"Smt",color:"#3f8cff",raw:!1,desc:"Adaptive orbital coating. Phase I delivery part."},modular_frame:{name:"Modular Frame",short:"Frm",color:"#d8a03d",raw:!1,desc:"Heavy structural frame."}},Gn=[{id:"iron_ingot",name:"Iron Ingot",in:{iron_ore:1},out:{iron_ingot:1},time:2.2},{id:"copper_ingot",name:"Copper Ingot",in:{copper_ore:1},out:{copper_ingot:1},time:2},{id:"concrete",name:"Concrete",in:{limestone:1},out:{concrete:1},time:2.4}],Mo=[{id:"iron_plate",name:"Iron Plate",in:{iron_ingot:1},out:{iron_plate:1},time:1.6,blurb:"1 Ingot → 1 Plate"},{id:"iron_rod",name:"Iron Rod",in:{iron_ingot:1},out:{iron_rod:1},time:1.4,blurb:"1 Ingot → 1 Rod"},{id:"screw",name:"Screws",in:{iron_rod:1},out:{screw:4},time:1.2,blurb:"1 Rod → 4 Screws"},{id:"wire",name:"Copper Wire",in:{copper_ingot:1},out:{wire:2},time:1.2,blurb:"1 Ingot → 2 Wire"}],So=[{id:"reinforced_plate",name:"Reinforced Plate",in:{iron_plate:2,screw:4},out:{reinforced_plate:1},time:5,blurb:"2 Plates + 4 Screws"},{id:"rotor",name:"Rotor",in:{iron_rod:2,screw:4},out:{rotor:1},time:4.4,blurb:"2 Rods + 4 Screws"},{id:"smart_plating",name:"Smart Plating",in:{reinforced_plate:1,rotor:1},out:{smart_plating:1},time:5.6,blurb:"1 Reinforced Plate + 1 Rotor"},{id:"modular_frame",name:"Modular Frame",in:{reinforced_plate:3,iron_rod:6},out:{modular_frame:1},time:8,blurb:"3 Reinforced Plates + 6 Rods"}],Bo={smelter:Gn,constructor:Mo,assembler:So};function cn(n,t){return(Bo[n]||[]).find(e=>e.id===t)||null}function Ox(n){if(!n)return null;if(n.type==="smelter"){if(n.crafting&&n.recipeId)return cn("smelter",n.recipeId);for(const t of Gn)if(Object.keys(t.in).every(e=>(n.inputs[e]||0)>=t.in[e]))return t;return null}return n.type==="constructor"||n.type==="assembler"?cn(n.type,n.recipeId)||Bo[n.type][0]:null}function Fu(n){if(!n)return null;if(n.type==="smelter"){const t=Ox(n);if(t)return t;for(const e of Gn)if(Object.keys(e.in).some(i=>(n.inputs[i]||0)>0))return e;return Gn[0]}return n.type==="constructor"||n.type==="assembler"?cn(n.type,n.recipeId)||Bo[n.type][0]:null}const cc=12,Uo=24,Il=16,Ll=120,As=[{id:"drill",name:"PIONEER DRILL",kind:"hand",unlocks:[],desc:"Hand-held mining drill. Doubles hand-mining speed and pops bonus ore.",cost:{iron_ore:2,concrete:4}},{id:"miner_rig",name:"MINER RIG",unlocks:["miner"],desc:"Automated mining rig. Unlocks the MINER building for hands-free extraction.",cost:{iron_ore:4,concrete:2}},{id:"smelter_kit",name:"SMELTER KIT",unlocks:["smelter"],desc:"Unlocks the SMELTER building, which turns raw ore into ingots and concrete.",cost:{iron_ore:2,concrete:4}},{id:"belt_kit",name:"CONVEYOR KIT",unlocks:["conveyor"],desc:"Unlocks CONVEYOR BELTS for linking machines and shipping to the HUB.",cost:{iron_ore:2,concrete:2}},{id:"constructor_kit",name:"CONSTRUCTOR KIT",unlocks:["constructor"],desc:"Unlocks the CONSTRUCTOR building for pressing plates, rods, screws and wire.",cost:{iron_ore:4,iron_rod:2}},{id:"power_kit",name:"POWER + STORAGE KIT",unlocks:["pole","storage"],desc:"Unlocks POWER POLES and STORAGE containers for a bigger factory grid.",cost:{iron_ore:2,concrete:2}},{id:"assembler_kit",name:"ASSEMBLER KIT",unlocks:["assembler"],desc:"Unlocks the ASSEMBLER building for advanced components like Smart Plating.",cost:{iron_plate:4,iron_rod:2,concrete:4}}];function ku(n){return As.find(t=>t.id===n)||null}function ho(n){return As.find(t=>t.unlocks?.includes(n))||null}const De=[{tag:"SURVIVOR START",title:"Mine 4 Iron Ore by Hand",desc:"You only have the HUB and your salvage cutter. Walk to the glowing blue iron node and tap MINE (or tap the node) to harvest 4 Iron Ore.",target:4,reward:{iron_plate:4,concrete:4},progress:n=>Math.min(4,n.stats.mined?.iron_ore||0)},{tag:"TOOL UP",title:"Craft the Pioneer Drill",desc:"Tap the HUB to open its FABRICATOR and craft the Pioneer Drill. It doubles hand-mining speed.",target:1,reward:{iron_plate:4},progress:n=>n.crafted?.drill?1:0},{tag:"AUTOMATION TECH",title:"Craft the Miner Rig",desc:"Mine enough Iron Ore, then craft the Miner Rig at the HUB FABRICATOR to unlock automated MINERs.",target:1,reward:{iron_plate:4,iron_rod:4},progress:n=>n.crafted?.miner_rig?1:0},{tag:"FIRST MACHINE",title:"Deploy an Automated Miner",desc:"Tap BUILD, pick MINER and place it on a glowing iron node. Hands-free extraction begins!",target:1,reward:{iron_plate:2,concrete:4},progress:n=>Math.min(1,n.buildings.filter(t=>t.type==="miner").length)},{tag:"SMELTING TECH",title:"Craft the Smelter Kit",desc:"Mine 2 Iron Ore and craft the Smelter Kit at the HUB to unlock the SMELTER.",target:1,reward:{iron_plate:4,concrete:4},progress:n=>n.crafted?.smelter_kit?1:0},{tag:"LOGISTICS TECH",title:"Craft the Conveyor Kit",desc:"Mine 2 Iron Ore and craft the Conveyor Kit at the HUB to unlock conveyor belts.",target:1,reward:{iron_plate:4},progress:n=>n.crafted?.belt_kit?1:0},{tag:"FIRST SMELT",title:"Link Miner → Smelter",desc:"Place a Smelter, then choose BELT and tap the Miner, then the Smelter.",target:1,reward:{iron_rod:4,concrete:4},progress:n=>n.belts.some(t=>Lh(n,t.sourceId)?.type==="miner"&&Lh(n,t.targetId)?.type==="smelter")?1:0},{tag:"LINE ROLLING",title:"Produce 10 Iron Ingots",desc:"Keep the Smelter powered and fed. It turns Iron Ore into Iron Ingots automatically.",target:10,reward:{iron_plate:6,concrete:6,wire:4},progress:n=>Math.min(10,n.stats.produced.iron_ingot||0)},{tag:"CONSTRUCTION TECH",title:"Craft the Constructor Kit",desc:"Mine 4 Iron Ore and craft the Constructor Kit at the HUB to unlock the CONSTRUCTOR.",target:1,reward:{iron_plate:6,iron_rod:4},progress:n=>n.crafted?.constructor_kit?1:0},{tag:"PLATE PRESS",title:"Build a Constructor",desc:"Place a CONSTRUCTOR and set its recipe to IRON PLATE. Link the Smelter to it.",target:1,reward:{concrete:8,iron_rod:4},progress:n=>Math.min(1,n.buildings.filter(t=>t.type==="constructor").length)},{tag:"STOCKPILE",title:"Produce 8 Iron Plates",desc:"A Constructor turns Iron Ingots into Iron Plates. Feed it ingots by belt or by hand.",target:8,reward:{iron_plate:4,wire:4,concrete:4,reinforced_plate:2,rotor:2},progress:n=>Math.min(8,n.stats.produced.iron_plate||0)},{tag:"POWER TECH",title:"Craft the Power Kit",desc:"Mine 2 Iron Ore and craft the Power + Storage Kit at the HUB to unlock POWER POLES and STORAGE.",target:1,reward:{iron_plate:4,iron_rod:4},progress:n=>n.crafted?.power_kit?1:0},{tag:"ASSEMBLY TECH",title:"Craft the Assembler Kit",desc:"Craft the Assembler Kit at the HUB FABRICATOR to unlock the ASSEMBLER.",target:1,reward:{concrete:6,wire:4},progress:n=>n.crafted?.assembler_kit?1:0},{tag:"AUTOMATE THE HUB",title:"Build an Assembler",desc:"Place the ASSEMBLER. It combines two components into advanced parts.",target:1,reward:{iron_plate:6,iron_rod:4,reinforced_plate:2,rotor:4},progress:n=>Math.min(1,n.buildings.filter(t=>t.type==="assembler").length)},{tag:"ORBITAL SHIPMENT",title:"Ship 2 Smart Plating",desc:"Set the Assembler to SMART PLATING. Feed it 1 Reinforced Plate + 1 Rotor per cycle, then link its output to the HUB.",target:2,reward:{},progress:n=>Math.min(2,n.hubDelivered.smart_plating||0)}];function Lh(n,t){return t==="hub"?{type:"hub"}:n.buildings.find(e=>e.id===t)}const uo="satisfy-mobile-save-v1",Fx=3.4,Bu=.95,Dh=17,Uh=13,Li=22,kx=4.95,La=6.2,Bx=.4,zx=2.2,Fi=64;function Qe(n){let t=0;for(const e in n)t+=n[e]||0;return t}function zu(n){for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return n}function Hx(n,t,e){return n+zu(t-n)*e}const Gx=new hi(.34,.3,.34);new hi(.25,.24,.25);const Da=new Map;function Vx(n){if(!Da.has(n)){const t=new St(le[n]?.color||"#cccccc"),e=n==="smart_plating"?new St(1857023):t.clone().multiplyScalar(.18);Da.set(n,new He({color:t,emissive:e,emissiveIntensity:n==="smart_plating"?.9:.35,roughness:.45,metalness:.35}))}return Da.get(n)}class Hu{constructor({scene:t,world:e,camera:i,domElement:s}){this.scene=t,this.world=e,this.camera=i,this.domElement=s,this.heightAt=ze,this.ui=null,this.audio=null,this.mode="explore",this.started=!1,this.simTime=0,this.raycaster=new Qd,this.raycaster.far=300,this.state=this.freshState(),this.player={x:.4,z:11.3,y:ze(.4,11.3),vx:0,vz:0,vy:0,grounded:!0,facing:Math.PI,moving:!1,speed:0},this.cursor=new I(.4,0,11.3),this.ghostRot=0,this.ghost=null,this.ghostPlan=null,this.linkSource=null,this.inspected=null,this.hub={id:"hub",type:"hub",x:0,z:0,y:ze(0,0),rot:0,inputs:{},output:{},powered:!0,power:0,status:"hub",inputsTotal:0,outputTotal:0},this.hub.group=Px(),this.hub.group.position.set(0,this.hub.y,0),this.hub.group.traverse(p=>{p.userData.owner=this.hub}),t.add(this.hub.group),this.hub.group.updateMatrixWorld(!0),this.playerModel=Ix(),this.playerModel.visible=!1,t.add(this.playerModel),this.playerModel.position.set(this.player.x,this.player.y,this.player.z),this.playerModel.rotation.y=this.player.facing,i.parent||t.add(i),this.viewTool=Nx(),this.viewTool.visible=!1,i.add(this.viewTool),this.mine={target:null,progress:0,active:!1,autoUntil:0,holdStart:0,sparkTimer:0,hitTimer:0,pulse:0,lastYield:0},this.aimNode=null,this.mineHeld=!1,this._tapNode=null,this._dir=new I,this._v1=new I,this._v2=new I,this._v3=new I,this._beamStart=new I,this._beamDir=new I,this._up=new I(0,1,0);{const p=new ye,x=new Float32Array(Fi*3);for(let _=0;_<Fi;_++)x[_*3+1]=-999;p.setAttribute("position",new Ke(x,3));const g=new Io({color:16766090,size:.17,transparent:!0,opacity:.95,depthWrite:!1,blending:tn,sizeAttenuation:!0}),m=new bl(p,g);m.frustumCulled=!1,m.visible=!1,t.add(m),this.mineSparks={points:m,pos:x,mat:g,vel:Array.from({length:Fi},()=>({x:0,y:0,z:0})),life:new Float32Array(Fi),maxLife:new Float32Array(Fi),head:0}}{new ye().setAttribute("position",new Ke(new Float32Array(6),3));const x=new je({color:9431551,transparent:!0,opacity:.8,blending:tn,depthWrite:!1});this.mineBeam=new kt(new Ne(.022,.022,1,6),x),this.mineBeam.frustumCulled=!1,this.mineBeam.visible=!1,this.mineBeam.renderOrder=4,t.add(this.mineBeam)}this.powerLines=new ae,this.powerLines.name="power-lines",t.add(this.powerLines);const r=new oi(.92,1,64),o=new je({color:16751173,transparent:!0,opacity:.9,side:Ue,blending:tn,depthWrite:!1});this.selectRing=new kt(r,o),this.selectRing.rotation.x=-Math.PI/2,this.selectRing.visible=!1,this.selectRing.renderOrder=3,t.add(this.selectRing),this.guide=new ae,this.guide.visible=!1;const a=new je({color:16753231,transparent:!0,opacity:.55,side:Ue,blending:tn,depthWrite:!1}),l=new kt(new oi(.9,.98,72),a);l.rotation.x=-Math.PI/2,l.position.y=.1,this.guide.add(l);const c=new je({color:16753231,transparent:!0,opacity:.28,side:Ue,blending:tn,depthWrite:!1}),h=new kt(new oi(1.16,1.2,72),c);h.rotation.x=-Math.PI/2,h.position.y=.1,this.guide.add(h);const u=new je({color:16762238,transparent:!0,opacity:.9,blending:tn,depthWrite:!1}),f=new kt(new ur(.24,0),u);f.position.y=3.1,this.guide.add(f),this.guide.userData={ring:l,outer:h,gem:f,ringMat:a,outerMat:c,gemMat:u},this.guide.renderOrder=2,t.add(this.guide);const d=new je({color:7208864,transparent:!0,opacity:.5,side:Ue,depthWrite:!1,blending:tn});this.ghostPad=new kt(new oi(.86,1,48),d),this.ghostPad.rotation.x=-Math.PI/2,this.ghostPad.visible=!1,this.ghostPad.renderOrder=3,t.add(this.ghostPad),this.padPulse=0,this.dirty=!1,this.saveTimer=0,this.objTimer=0,this.hudTimer=0,this.victoryTimer=-1,this.victoryShown=!1,this.lastHubToast=-10,this.phaseFlash=0,this.loadSave(),this.recomputePower(),this.started&&this.enterExplore(!0)}freshState(){const t={};for(const e of Object.keys(le))t[e]=0;return Object.assign(t,{iron_plate:16,iron_rod:12,concrete:24,wire:8}),{version:4,stage:0,freeplay:!1,nextId:1,inventory:t,tools:[],crafted:{},buildings:[],belts:[],hubDelivered:{},stats:{produced:{},delivered:{},mined:{},links:0,placed:0,demolished:0},player:{x:.4,z:11.3,facing:Math.PI},tool:"demolish",recipeSel:{constructor:"iron_plate",assembler:"reinforced_plate"},ghostRot:0}}serialize(){const t=this.state;return{version:4,stage:t.stage,freeplay:t.freeplay,nextId:t.nextId,inventory:{...t.inventory},hubDelivered:{...t.hubDelivered},tools:[...t.tools||[]],crafted:{...t.crafted||{}},stats:{produced:{...t.stats.produced},delivered:{...t.stats.delivered},mined:{...t.stats.mined||{}},links:t.stats.links,placed:t.stats.placed,demolished:t.stats.demolished},player:{x:this.player.x,z:this.player.z,facing:this.player.facing},tool:t.tool,recipeSel:{...t.recipeSel},ghostRot:this.ghostRot,buildings:t.buildings.map(e=>({id:e.id,type:e.type,x:e.x,z:e.z,rot:e.rot,recipeId:e.recipeId||null,nodeId:e.nodeId||null,inputs:{...e.inputs},output:{...e.output},crafting:!!e.crafting,progress:e.progress||0})),belts:t.belts.map(e=>({id:e.id,sourceId:e.sourceId,targetId:e.targetId,inputIndex:e.inputIndex||0}))}}save(){if(this.started)try{localStorage.setItem(uo,JSON.stringify(this.serialize())),this.dirty=!1}catch{}}markDirty(){this.dirty=!0,this.saveTimer=.8}hasSave(){try{return!!localStorage.getItem(uo)}catch{return!1}}loadSave(){let t=null;try{const e=localStorage.getItem(uo);e&&(t=JSON.parse(e))}catch{t=null}if(!t||t.version!==3&&t.version!==4)return this.applyPlayerFromState(),!1;try{const e=this.freshState(),i={...e.inventory};for(const l of Object.keys(i))i[l]=Number(t.inventory?.[l])||0;const s=t.version===3,r=yo(Number(t.stage)||0,0,7),o=s?[]:[...new Set((t.tools||[]).filter(l=>Jt[l]))],a={...e,version:4,stage:s?0:yo(Number(t.stage)||0,0,De.length),freeplay:!!t.freeplay,nextId:Number(t.nextId)||1,inventory:i,tools:o,crafted:s?{}:{...t.crafted||{}},hubDelivered:{...t.hubDelivered||{}},stats:{produced:{...t.stats?.produced||{}},delivered:{...t.stats?.delivered||{}},mined:{...t.stats?.mined||{}},links:Number(t.stats?.links)||0,placed:Number(t.stats?.placed)||0,demolished:Number(t.stats?.demolished)||0},recipeSel:{...e.recipeSel,...t.recipeSel||{}},tool:t.tool||"demolish",buildings:[],belts:[]};this.state=a,this.ghostRot=Number(t.ghostRot)||0;for(const l of this.world.nodes)l.occupiedBy=null;for(const l of t.buildings||[])!Jt[l.type]||l.type==="hub"||!this.spawnBuilding({id:l.id,type:l.type,x:l.x,z:l.z,rot:l.rot,recipeId:l.recipeId,nodeId:l.nodeId,inputs:l.inputs,output:l.output,crafting:l.crafting,progress:l.progress},{silent:!0})||(a.nextId=Math.max(a.nextId,(Number(l.id)||0)+1));for(const l of t.belts||[]){const c=this.machineById(l.sourceId),h=this.machineById(l.targetId);!c||!h||!Jt[c.type]?.output||!Jt[h.type]?.inputs?.length||(this.createBelt(c,h,{id:l.id,inputIndex:l.inputIndex||0}),a.nextId=Math.max(a.nextId,(Number(l.id)||0)+1))}return s&&this.migrateLegacySave(r,!!t.freeplay),a.player=t.player||e.player,this.applyPlayerFromState(),!0}catch(e){return console.warn("Failed to load save, starting fresh.",e),this.state=this.freshState(),this.applyPlayerFromState(),!1}}migrateLegacySave(t,e){const i=this.state,s=l=>{i.tools.includes(l)||i.tools.push(l)},r=l=>{i.crafted[l]=!0};if((t>=1||i.buildings.length)&&(r("drill"),r("miner_rig"),s("miner")),(t>=2||i.belts.length)&&(r("smelter_kit"),r("belt_kit"),s("smelter"),s("conveyor")),t>=3&&(r("constructor_kit"),s("constructor")),t>=4&&(r("power_kit"),s("pole"),s("storage")),t>=5&&(r("assembler_kit"),s("assembler")),e||t>=6)for(const l of As){r(l.id);for(const c of l.unlocks||[])s(c)}if(i.freeplay||e){i.stage=De.length,i.freeplay=!0;return}if(t<=0){i.stage=i.buildings.length?3:0;return}const o={1:6,2:7,3:8,4:10,5:13,6:14};i.stage=o[t]??0;let a=0;for(;i.stage<De.length&&a++<De.length&&De[i.stage].progress(i)>=De[i.stage].target;)i.stage++;i.stage>=De.length&&(i.freeplay=!0)}applyPlayerFromState(){const t=this.state.player||{x:.4,z:11.3,facing:Math.PI};this.player.x=Number(t.x)||0,this.player.z=Number(t.z)||11.3,this.player.y=this.heightAt(this.player.x,this.player.z),this.player.facing=Number(t.facing)||Math.PI,this.player.vx=this.player.vz=this.player.vy=0,this.player.grounded=!0,this.cursor.set(this.player.x,0,this.player.z),this.playerModel.position.set(this.player.x,this.player.y,this.player.z),this.playerModel.rotation.y=this.player.facing}start(){this.started||(this.started=!0,this.mode="explore",this.ensureToolState(),this.recomputePower(),this.checkObjectives(!0),this.refreshUi(),this.save())}resetGame(){try{localStorage.removeItem(uo)}catch{}window.location.reload()}count(t){return this.state.inventory[t]||0}canAfford(t){return Object.entries(t).every(([e,i])=>this.count(e)>=i)}pay(t){for(const[e,i]of Object.entries(t))this.state.inventory[e]=this.count(e)-i}refund(t,e=!0){for(const[i,s]of Object.entries(t)){const r=e?s:Math.max(1,Math.floor(s*.5));this.state.inventory[i]=this.count(i)+r}}addItems(t){for(const[e,i]of Object.entries(t))this.state.inventory[e]=this.count(e)+i}costText(t){return Object.entries(t).map(([e,i])=>`${i} ${le[e]?.name||e}`).join(", ")}machineById(t){return t==="hub"?this.hub:this.state.buildings.find(e=>e.id===t)||null}specOf(t){return Jt[t?.type]||null}forwardOf(t){return{x:Math.sin(t.rot||0),z:Math.cos(t.rot||0)}}portWorld(t,e){const i=Math.cos(t.rot||0),s=Math.sin(t.rot||0);return new I(t.x+e.x*i+e.z*s,t.y+e.y,t.z-e.x*s+e.z*i)}nodeById(t){return this.world.nodes.find(e=>e.id===t)||null}nodeOccupied(t){return t?this.state.buildings.some(e=>e.type==="miner"&&e.nodeId===t.id):!0}starterNode(t,e,i=26){const s=this.world.nodes.filter(h=>!this.nodeOccupied(h)&&Math.hypot(h.x-t,h.z-e)<=i);if(!s.length)return null;const o=this.state.buildings.some(h=>h.type==="miner"&&this.nodeById(h.nodeId)?.type==="iron_ore")?s:s.filter(h=>h.type==="iron_ore"),a=o.length?o:s;let l=null,c=1/0;for(const h of a){const u=(h.x-t)**2+(h.z-e)**2;u<c&&(c=u,l=h)}return l}nearestNode(t,e,i=1/0,s=!1){let r=null,o=i*i;for(const a of this.world.nodes){if(s&&this.nodeOccupied(a))continue;const l=(a.x-t)**2+(a.z-e)**2;l<o&&(o=l,r=a)}return r}spawnBuilding(t,e={}){const i=Jt[t.type];if(!i||!i.grid)return null;const s={id:Number(t.id)||this.state.nextId++,type:t.type,x:Number(t.x)||0,z:Number(t.z)||0,rot:Number(t.rot)||0,y:this.heightAt(Number(t.x)||0,Number(t.z)||0),nodeId:t.nodeId||null,recipeId:t.type==="constructor"?t.recipeId||this.state.recipeSel.constructor||"iron_plate":t.type==="assembler"?t.recipeId||this.state.recipeSel.assembler||"reinforced_plate":t.type==="smelter"&&t.recipeId||null,inputs:{...t.inputs||{}},output:{...t.output||{}},crafting:!!t.crafting,progress:Number(t.progress)||0,power:i.power,powered:!1,overloaded:!1,working:!1,status:"idle",inputsTotal:0,outputTotal:0};if(s.type==="miner"&&s.nodeId){const r=this.nodeById(s.nodeId);r&&(r.occupiedBy=s.id)}return s.group=Ou(s.type),s.group.position.set(s.x,s.y,s.z),s.group.rotation.y=s.rot,s.group.traverse(r=>{r.userData.owner=s}),this.scene.add(s.group),s.group.updateMatrixWorld(!0),s.inputsTotal=Qe(s.inputs),s.outputTotal=Qe(s.output),this.state.buildings.push(s),s}computePlacement(t,e,i){const s=Jt[t.type];return i==="output"?this.portWorld(t,s.output):this.portWorld(t,s.inputs[e]||s.inputs[0])}computeBeltPath(t,e,i){const s=this.computePlacement(t,0,"output"),r=this.computePlacement(e,i||0,"input"),o=this.forwardOf(t),a=this.forwardOf(e),l=(v,w,T)=>new I(v,w,T),c=s.clone(),h=l(c.x+o.x*.95,c.y-.12,c.z+o.z*.95),u=l(c.x+o.x*2.1,0,c.z+o.z*2.1);u.y=Math.max(c.y-.35,this.heightAt(u.x,u.z)+.44);const f=l(r.x-a.x*2.2,0,r.z-a.z*2.2);f.y=Math.max(r.y-.35,this.heightAt(f.x,f.z)+.44);const d=l(r.x-a.x*.95,r.y-.12,r.z-a.z*.95),p=r.clone(),x=[c,h,u];u.distanceTo(f)>.7&&x.push(u.clone().lerp(f,.34),u.clone().lerp(f,.67)),x.push(f,d,p);const m=Ih(x),_=[],y=34;for(let v=0;v<=y;v++){const w=m.getPointAt(v/y);v>0&&v<y&&(w.y=Math.max(w.y,this.heightAt(w.x,w.z)+.36)),_.push(w)}return Ih(_)}createBelt(t,e,i={}){let s=i.inputIndex;if(s==null){const l=Jt[e.type].inputs.length;if(l>1){const c=new Set(this.state.belts.filter(u=>u.targetId===e.id).map(u=>u.inputIndex||0));let h=-1;for(let u=0;u<l;u++)if(!c.has(u)){h=u;break}if(h>=0)s=h;else{let u=1/0;s=0;for(let f=0;f<l;f++){const d=this.computePlacement(e,f,"input"),p=(d.x-t.x)**2+(d.z-t.z)**2;p<u&&(u=p,s=f)}}}else s=0}const r=this.computeBeltPath(t,e,s),o=Math.max(1.2,r.getLength()),a={id:i.id||this.state.nextId++,sourceId:t.id,targetId:e.id,inputIndex:s,items:[],curve:r,length:o,group:null};return a.group=Ux(r,o),a.group.userData.beltId=a.id,a.group.traverse(l=>{l.userData.beltId=a.id}),this.scene.add(a.group),a.group.updateMatrixWorld(!0),this.state.belts.push(a),a}removeBelt(t,e=!1){this.scene.remove(t.group),t.group.traverse(s=>{s.isMesh&&s.geometry&&s.geometry.dispose()});const i=this.state.belts.indexOf(t);i>=0&&this.state.belts.splice(i,1),e&&(this.refund(Jt.conveyor.cost,!0),this.audio?.play("refund")),this.markDirty()}removeBuilding(t){if(t.type==="hub")return!1;for(const i of[...this.state.belts])(i.sourceId===t.id||i.targetId===t.id)&&this.removeBelt(i,!1);if(t.nodeId){const i=this.nodeById(t.nodeId);i&&i.occupiedBy===t.id&&(i.occupiedBy=null)}this.scene.remove(t.group),t.group.traverse(i=>{i.isMesh&&i.geometry&&i.geometry.dispose()});const e=this.state.buildings.indexOf(t);return e>=0&&this.state.buildings.splice(e,1),this.refund(Jt[t.type].cost,!0),this.state.stats.demolished++,this.linkSource===t&&(this.linkSource=null),this.inspected===t&&this.closeInspector(),this.recomputePower(),this.markDirty(),!0}recomputePower(){const t=this.hub,e=this.state.buildings.filter(u=>u.type==="pole");for(const u of e)u.powered=!1,u._powerParent=null;const i=[];let s=!0,r=0;for(;s&&r++<100;){s=!1;for(const u of e){if(u.powered)continue;if(Math.hypot(u.x-t.x,u.z-t.z)<=Dh-.01){u.powered=!0,u._powerParent=t,i.push(u),s=!0;continue}let f=null,d=Uh+.01;for(const p of i){const x=Math.hypot(u.x-p.x,u.z-p.z);x<=d&&(d=x,f=p)}f&&(u.powered=!0,u._powerParent=f,i.push(u),s=!0)}}const o=[{id:"hub",device:t,x:t.x,z:t.z,range:Dh}].concat(i.map(u=>({id:u.id,device:u,x:u.x,z:u.z,range:Uh})));let a=0;const l=this.state.buildings.filter(u=>u.type!=="pole"&&u.type!=="storage");for(const u of l)u._powerSource=null;for(const u of o)u.load=0;for(const u of l){let f=null,d=1/0;for(const p of o){const x=Math.hypot(u.x-p.x,u.z-p.z);x<=p.range&&x<d&&(d=x,f=p)}u._powerSource=f,f?(u.powered=!0,u.overloaded=!1,a+=u.power,f.load+=u.power):(u.powered=!1,u.overloaded=!1)}const c=120,h=a>c;if(h)for(const u of l)u.overloaded=!!u._powerSource,u.powered=!1;for(const u of this.state.buildings)u.type==="storage"&&(u.powered=!0,u.overloaded=!1);this.power={capacity:c,requested:a,draw:h?0:a,overloaded:h,sources:o,poweredPoles:i,consumers:l,connectedCount:l.filter(u=>u._powerSource).length},this.rebuildPowerLines()}rebuildPowerLines(){for(;this.powerLines.children.length;){const r=this.powerLines.children.pop();r.geometry&&r.geometry.dispose()}const t=new Ml({color:7003391,transparent:!0,opacity:.65}),e=new Ml({color:7003391,transparent:!0,opacity:.32}),i=(r,o,a,l)=>{const c=[];for(let f=0;f<=10;f++){const d=f/10;c.push(new I(_s(r.x,o.x,d),_s(r.y,o.y,d)-Math.sin(d*Math.PI)*l,_s(r.z,o.z,d)))}const h=new ye().setFromPoints(c),u=new hd(h,a);u.frustumCulled=!1,this.powerLines.add(u)},s=r=>{const o=r.x-this.hub.x,a=r.z-this.hub.z,l=Math.hypot(o,a)||1;return new I(this.hub.x+o/l*1.8,this.hub.y+4.9,this.hub.z+a/l*1.8)};for(const r of this.power?.poweredPoles||[]){const o=r._powerParent;o&&(o.type==="hub"?i(new I(r.x,r.y+5.2,r.z),s(r),t,.7):i(new I(r.x,r.y+5.2,r.z),new I(o.x,o.y+5.2,o.z),t,.55))}for(const r of this.power?.consumers||[]){const o=r._powerSource;if(!o)continue;const a=o.id==="hub"?s(r):new I(o.x,o.y+5,o.z),l=r.type==="assembler"?3.35:r.type==="smelter"?3.9:(r.type==="miner",2.45);i(new I(r.x,r.y+l,r.z),a,e,.35)}}allowFeedTypes(t){if(!t)return[];if(t.type==="smelter")return["iron_ore","copper_ore","limestone"];if(t.type==="constructor"||t.type==="assembler"){const e=Fu(t);return e?Object.keys(e.in):[]}return[]}recipeAccepts(t,e){if(!t)return!1;if(t.type==="hub"||t.type==="storage")return!0;if(t.type==="smelter")return Gn.some(i=>e in i.in);if(t.type==="constructor"||t.type==="assembler"){const i=cn(t.type,t.recipeId);return!!i&&e in i.in}return!1}canAcceptType(t,e){return t?t.type==="hub"||t.type==="storage"?!0:!(!this.recipeAccepts(t,e)||(t.inputs[e]||0)>=cc||Qe(t.inputs)>=Uo):!1}acceptItem(t,e){return t?t.type==="hub"?(this.state.hubDelivered[e]=(this.state.hubDelivered[e]||0)+1,this.state.stats.delivered[e]=(this.state.stats.delivered[e]||0)+1,this.onHubDelivery(e),!0):t.type==="storage"?Qe(t.output)>=Ll?!1:(t.output[e]=(t.output[e]||0)+1,t.outputTotal=Qe(t.output),!0):this.canAcceptType(t,e)?(t.inputs[e]=(t.inputs[e]||0)+1,t.inputsTotal=Qe(t.inputs),!0):!1:!1}outputTypesFor(t){if(t.type==="hub"||t.type==="pole")return[];if(t.type==="storage"){const i=Object.keys(t.output).filter(s=>t.output[s]>0);return i.length?i:Object.keys(le)}if(t.type==="miner"){const i=this.nodeById(t.nodeId);return i?[i.type]:[]}if(t.type==="smelter")return Gn.map(i=>Object.keys(i.out)[0]);const e=cn(t.type,t.recipeId);return e?Object.keys(e.out):[]}hasInputs(t,e){return Object.entries(t.in).every(([i,s])=>(e.inputs[i]||0)>=s)}outputRoom(t,e){let i=0;for(const s of Object.values(t.out))i+=s;return Qe(e.output)+i<=Il}updateMachine(t,e,i){if(t.type==="pole"){t.working=!1,t.status=t.powered?"online":"no_power";return}if(t.type==="storage"){t.working=!1,t.status="storage",t.powered=!0;return}if(!t.powered){t.working=!1,t.status=t.overloaded?"low_power":"no_power";return}const s=t.type;if(s==="miner"){const o=this.nodeById(t.nodeId);if(Xx(t)>=Il){t.working=!1,t.status="output_full";return}t.working=!0,t.status="working",t.progress+=e,Wx(t,o,this);return}if(!t.crafting){let o=null;if(s==="smelter"){for(const a of Gn)if(this.hasInputs(a,t)&&this.outputRoom(a,t)){o=a;break}}else{const a=cn(s,t.recipeId);a&&this.hasInputs(a,t)&&this.outputRoom(a,t)&&(o=a)}if(o){for(const[a,l]of Object.entries(o.in))t.inputs[a]-=l;t.inputsTotal=Qe(t.inputs),t.crafting=!0,t.recipeId=o.id,t.progress=0}else{if(t.working=!1,Qe(t.inputs)===0)t.status="no_input";else if(s==="smelter")t.status="wrong_input";else{const a=cn(s,t.recipeId);a&&!this.hasInputs(a,t)?t.status="wrong_input":a&&!this.outputRoom(a,t)?t.status="output_full":t.status="blocked"}return}}const r=cn(s,t.recipeId)||(s==="smelter"?Gn[0]:null);if(!r){t.crafting=!1,t.working=!1,t.status="idle";return}if(t.working=!0,t.status="working",t.progress<r.time&&(t.progress=Math.min(r.time,t.progress+e)),t.progress>=r.time){if(!this.outputRoom(r,t)){t.working=!1,t.status="output_full";return}for(const[o,a]of Object.entries(r.out))t.output[o]=(t.output[o]||0)+a,this.state.stats.produced[o]=(this.state.stats.produced[o]||0)+a,this.onProduced(t,o,a);t.outputTotal=Qe(t.output),t.crafting=!1,t.progress=0,s==="smelter"&&(t.recipeId=null)}}pushOutputs(){for(const t of this.state.buildings){if(!t.powered&&t.type!=="storage"||t.type==="pole")continue;const e=this.state.belts.filter(i=>i.sourceId===t.id);if(e.length)for(const i of e){if(!qx(i))continue;const s=this.machineById(i.targetId);if(!s)continue;const r=Object.keys(t.output);let o=null;for(const a of r)if(!((t.output[a]||0)<=0)&&this.acceptCandidate(s,a)){o=a;break}o&&(t.output[o]--,t.type==="storage"&&(t.outputTotal=Qe(t.output)),this.addBeltItem(i,o))}}}acceptCandidate(t,e){return t?t.type==="hub"?!0:t.type==="storage"?Qe(t.output)<Ll:this.canAcceptType(t,e):!1}addBeltItem(t,e){const i=new kt(Gx,Vx(e));i.castShadow=!1,i.userData.beltId=t.id,t.group.add(i);const s={item:e,dist:0,mesh:i,spin:Math.random()*6};t.items.push(s),this.positionBeltItem(t,s,0)}positionBeltItem(t,e,i){const s=yo(e.dist/t.length,0,1),r=t.curve.getPointAt(s);e.mesh.position.set(r.x,r.y+.17,r.z),e.mesh.rotation.y+=i*.9+0,e.mesh.rotation.x=.15}updateBelts(t){for(const e of this.state.belts){const i=this.machineById(e.targetId);if(!i)continue;e.items.length>1&&e.items.sort((o,a)=>a.dist-o.dist);const s=[];let r=1/0;for(const o of e.items){let a=o.dist+Fx*t;if(a>=e.length-.001){if(this.acceptItem(i,o.item)){e.group.remove(o.mesh);continue}a=e.length}const l=r-Bu;a>l&&(a=l),a<0&&(a=0),o.dist=a,r=a,s.push(o),this.positionBeltItem(e,o,t)}e.items=s}}}function Wx(n,t,e){if(!t){n.working=!1,n.status="wrong_input";return}if(n.progress>=1.9){if(Qe(n.output)>=Il){n.working=!1,n.status="output_full";return}n.output[t.type]=(n.output[t.type]||0)+1,n.outputTotal=Qe(n.output),e.state.stats.produced[t.type]=(e.state.stats.produced[t.type]||0)+1,e.onProduced(n,t.type,1),n.progress=0}}function Xx(n){let t=0;for(const e in n.output)t+=n.output[e]||0;return t}function qx(n){if(!n.items.length)return!0;let t=1/0;for(const e of n.items)e.dist<t&&(t=e.dist);return t>=Bu}Object.assign(Hu.prototype,{hasDrill(){return!!this.state.crafted?.drill},placementToolOrder(){return["miner","smelter","constructor","assembler","storage","pole"]},isToolUnlocked(n){return n==="demolish"?!0:Jt[n]?n==="conveyor"?!!(this.state.crafted?.belt_kit||this.state.tools?.includes("conveyor")):!!(this.state.tools?.includes(n)||ho(n)&&this.state.crafted?.[ho(n).id]):!1},firstPlacementTool(){return this.placementToolOrder().find(n=>this.isToolUnlocked(n))||null},hasUnlockedPlacement(){return!!this.firstPlacementTool()},ensureToolState(){Array.isArray(this.state.tools)||(this.state.tools=[]),this.state.crafted||(this.state.crafted={});for(const n of As)if(this.state.crafted[n.id])for(const t of n.unlocks||[])this.state.tools.includes(t)||this.state.tools.push(t);this.state.recipeSel||(this.state.recipeSel={});for(const n of["constructor","assembler"])cn(n,this.state.recipeSel[n])||(this.state.recipeSel[n]=Bo[n][0].id);this.isToolUnlocked(this.state.tool)||(this.state.tool=this.firstPlacementTool()||(this.isToolUnlocked("conveyor")?"conveyor":"demolish"))},craftTool(n){const t=ku(n);if(!t)return!1;if(this.ensureToolState(),this.state.crafted[n])return this.ui?.toast("ALREADY FABRICATED",`${t.name} is already online.`,"info",1700),!1;if(!this.canAfford(t.cost))return this.audio?.play("error"),this.ui?.toast("NOT ENOUGH MATERIALS",`Need ${this.costText(t.cost)}.`,"warn",2400),!1;this.pay(t.cost),this.state.crafted[n]=!0;const e=[];for(const i of t.unlocks||[])this.state.tools.includes(i)||this.state.tools.push(i),e.push(Jt[i]?.name||i);return(this.state.tool==="demolish"||!this.isToolUnlocked(this.state.tool))&&(this.state.tool=this.firstPlacementTool()||(this.isToolUnlocked("conveyor")?"conveyor":"demolish")),this.hub.group.userData.pulse?.(),this.audio?.play("craft"),this.ui?.toast(`FABRICATED · ${t.name}`,e.length?`Unlocked: ${e.join(", ")}`:t.desc,"success",3200),this.checkObjectives(),this.refreshUi(),this.markDirty(),!0},miningDuration(n){const t=n?.purity==="Pure"?.86:n?.purity==="Impure"?1.14:1;return zx*t*(this.hasDrill()?.5:1)},nodeCenter(n,t=this._v2){return t.set(n.x,n.y+1.25,n.z)},findAimNode(){const n=this.camera;n.getWorldDirection(this._dir);const t=this.mineHeld||this.simTime<this.mine.autoUntil;let e=null,i=-1/0;for(const s of this.world.nodes){if(this.nodeOccupied(s))continue;const r=Math.hypot(s.x-this.player.x,s.z-this.player.z);if(r>La+.6)continue;this._v1.set(s.x,s.y+1.25,s.z).sub(n.position);const o=this._v1.length();if(o<.25)continue;const a=this._v1.dot(this._dir)/o,l=t&&r<=3.7;if(!l&&a<(t?.08:Bx))continue;const c=a-r*.012+(l?.16:0)+(s===this.mine.target?.08:0);c>i&&(i=c,e=s)}return e},beginMiningHold(){if(!this.started||this.mode==="build"||this.ui?.isBlocked()||this.mineHeld)return;this.mineHeld=!0,this.mine.holdStart=this.simTime,this.mine.autoUntil=0;const n=this.findAimNode();n&&(this.mine.target!==n&&(this.mine.progress=0),this.mine.target=n,this.aimNode=n),this.audio?.unlock(),this.audio?.play("select")},endMiningHold(){if(!this.mineHeld)return;this.mineHeld=!1;const n=this.mine;if(n.target&&this.simTime-n.holdStart<.22){const t=Math.max(.15,this.miningDuration(n.target)-n.progress+.05);n.autoUntil=this.simTime+t}},startMiningNode(n){if(!n||!this.started||this.mode==="build")return!1;if(this.nodeOccupied(n))return this.ui?.toast("NODE OCCUPIED","This resource node already has an automated Miner.","warn",1900),!1;if(Math.hypot(n.x-this.player.x,n.z-this.player.z)>La+.8)return this.audio?.play("error"),this.ui?.toast("TOO FAR",`Move closer to the ${le[n.type]?.name||"resource"} node, then tap MINE.`,"warn",2100),!1;const e=this.mine;return e.target!==n&&(e.progress=0),e.target=n,e.autoUntil=this.simTime+this.miningDuration(n)+.12,this.aimNode=n,this.audio?.unlock(),this.audio?.play("select"),!0},cancelMining(){this.mineHeld=!1;const n=this.mine;n.autoUntil=0,n.active=!1,n.progress=0,n.target=null,this.aimNode=null,this._tapNode=null},harvestNode(n){const t=n.type,e=this.hasDrill()&&Math.random()<.28,i=1+(e?1:0);this.state.inventory[t]=this.count(t)+i,this.state.stats.mined=this.state.stats.mined||{},this.state.stats.mined[t]=(this.state.stats.mined[t]||0)+i,this.mine.lastYield=i,this.mine.pulse=1,this.mine.hitTimer=.38,this.spawnMineSparks(this.nodeCenter(n,this._v2),e?22:12),this.audio?.play("mineHit"),this.ui?.pulseResource?.(t),this.ui?.miningGain?.(t,i,e),this.checkObjectives(),this.refreshUi(),this.markDirty()},spawnMineSparks(n,t=6){const e=this.mineSparks;e.points.visible=!0;for(let i=0;i<t;i++){const s=e.head;e.head=(e.head+1)%Fi;const r=Math.random()*Math.PI*2,o=Math.random()*.55;e.pos[s*3]=n.x+Math.cos(r)*o,e.pos[s*3+1]=n.y+(Math.random()-.35)*.7,e.pos[s*3+2]=n.z+Math.sin(r)*o,e.vel[s].x=Math.cos(r)*(.6+Math.random()*1.8),e.vel[s].y=1+Math.random()*2.8,e.vel[s].z=Math.sin(r)*(.6+Math.random()*1.8),e.life[s]=.35+Math.random()*.55,e.maxLife[s]=e.life[s]}e.points.geometry.attributes.position.needsUpdate=!0},updateMiningFx(n){const t=this.mineSparks;if(!t)return;let e=!1;for(let s=0;s<Fi;s++)if(!(t.life[s]<=0)){if(e=!0,t.life[s]-=n,t.life[s]<=0){t.pos[s*3+1]=-999;continue}t.vel[s].y-=8.5*n,t.pos[s*3]+=t.vel[s].x*n,t.pos[s*3+1]+=t.vel[s].y*n,t.pos[s*3+2]+=t.vel[s].z*n}t.points.visible=e,e&&(t.points.geometry.attributes.position.needsUpdate=!0);const i=this.mine;if(i.active&&i.target){const s=this.nodeCenter(i.target,this._v2);this.camera.getWorldDirection(this._dir);const r=this._v3.crossVectors(this._dir,this._up).normalize(),o=this._beamStart.copy(this.camera.position).addScaledVector(this._dir,.62).addScaledVector(r,.17).addScaledVector(this._up,-.18),a=this._beamDir.copy(s).sub(o),l=Math.max(.2,a.length());a.normalize(),this.mineBeam.visible=!0,this.mineBeam.position.copy(o).addScaledVector(a,l*.5),this.mineBeam.quaternion.setFromUnitVectors(this._up,a),this.mineBeam.scale.set(1,l,1),this.mineBeam.material.opacity=.5+Math.sin(this.simTime*46)*.18+i.progress*.12}else this.mineBeam.visible=!1},updateMining(n){const t=this.mine;if(!(this.started&&this.mode!=="build")){this.mineHeld=!1,t.active=!1,t.progress=0,t.autoUntil=0,this.aimNode=null,this.viewTool.visible=!1,this.mineBeam.visible=!1,this.updateMiningFx(n),this.ui?.updateMiningHUD?.(t,null,this);return}this.viewTool.visible=!0,this.viewTool.userData.update?.(n,{mining:t.active,time:this.simTime,speed:Math.min(1,(this.player.speed||0)/5.5)});const i=this.simTime,s=this.mineHeld||i<t.autoUntil;let r=this.findAimNode();if(t.target){const o=Math.hypot(t.target.x-this.player.x,t.target.z-this.player.z);(this.nodeOccupied(t.target)||o>La+1.2)&&(r===t.target&&(r=null),t.target=null,t.progress=0,t.autoUntil=0)}if(!s)t.target!==r&&(t.target=r,t.progress=0),t.active=!1,t.progress>0&&(t.progress=Math.max(0,t.progress-n*1.8)),this.aimNode=r;else if(!t.target&&r&&(t.target=r),this.aimNode=t.target||r,t.target){t.active||(t.active=!0,t.sparkTimer=0,t.hitTimer=0);const o=this.miningDuration(t.target);if(t.progress+=n,t.sparkTimer-=n,t.sparkTimer<=0&&(t.sparkTimer=.23,this.spawnMineSparks(this.nodeCenter(t.target,this._v2),2)),t.hitTimer-=n,t.hitTimer<=0&&(t.hitTimer=.38,this.audio?.play("mine")),t.progress>=o){const a=Math.min(.18,t.progress-o);t.progress=0,this.harvestNode(t.target),this.mineHeld?t.progress=a:(t.autoUntil=0,t.active=!1,t.progress=0)}}else t.active=!1;t.pulse>0&&(t.pulse=Math.max(0,t.pulse-n*3.2)),this.updateMiningFx(n),this.ui?.updateMiningHUD?.(t,this.aimNode,this)},enterBuild(n){if(!this.started)return;if(!this.hasUnlockedPlacement()){this.audio?.play("error"),this.ui?.toast("FABRICATOR LOCKED","Mine Iron Ore and craft the Miner Rig at the HUB to unlock your first machine.","warn",3200);return}this.cancelMining(),this.mode="build",this.cursor.set(this.player.x,0,this.player.z),this.ensureToolState();let t=null;n&&this.isToolUnlocked(n)&&(t=n),t||(this.placementToolOrder().includes(this.state.tool)&&this.isToolUnlocked(this.state.tool)?t=this.state.tool:t=this.firstPlacementTool()||(this.isToolUnlocked("conveyor")?"conveyor":"demolish")),this.selectTool(t,{fromEnter:!0}),this.ghost&&(this.ghost.visible=!0),this.ui?.buildUi&&this.ui.buildUi.classList.add("active"),this.ui?.onModeChange?.("build"),this.audio?.play("open"),this.inspected&&this.closeInspector()},enterExplore(n=!1){this.mode="explore",this.linkSource=null,this.cancelMining(),this.clearGhost(),this.ghostPad.visible=!1,this.closeInspector(),this.ui?.buildUi&&this.ui.buildUi.classList.remove("active"),this.ui?.onModeChange?.("explore"),n||this.audio?.play("close"),this.markDirty(),this.refreshUi()},selectTool(n,t={}){if(this.mode==="build"&&!(!Jt[n]&&n!=="demolish")){if(this.ensureToolState(),!this.isToolUnlocked(n)){const e=ho(n),i=Jt[n];this.audio?.play("error"),this.ui?.toast("TOOL LOCKED",e?`Craft ${e.name} at the HUB Fabricator to unlock ${i?.name||n}.`:"Craft this tool at the HUB Fabricator first.","warn",2400);return}if(this.state.tool=n,this.linkSource=null,this.inspected&&this.closeInspector(),n==="conveyor"||n==="demolish")this.clearGhost();else if((!this.ghost||this.ghost.userData.type!==n)&&(this.clearGhost(),this.ghost=Ax(n),this.scene.add(this.ghost)),this.ghost.visible=!0,n==="miner"){const e=this.starterNode(this.player.x,this.player.z,26)||this.starterNode(this.cursor.x,this.cursor.z,26);e&&(this.cursor.set(e.x,0,e.z),this.ghostRot=Math.atan2(this.hub.x-e.x,this.hub.z-e.z))}this.updateGhost(),this.refreshUi(),this.markDirty()}},clearGhost(){this.ghost&&(this.scene.remove(this.ghost),this.ghost.traverse(n=>{n.isMesh&&n.geometry&&n.geometry.dispose()}),this.ghost=null),this.ghostPlan=null,this.ghostPad&&(this.ghostPad.visible=!1)},setBuildRecipe(n,t){n!=="constructor"&&n!=="assembler"||cn(n,t)&&(this.state.recipeSel[n]=t,this.audio?.play("click"),this.refreshUi(),this.markDirty())},rotateGhost(){this.mode!=="build"||!this.ghost||(this.ghostRot=zu(this.ghostRot+Math.PI/2),this.state.ghostRot=this.ghostRot,this.updateGhost(),this.audio?.play("rotate"),this.ui?.pulseGhostButton?.("rotate"))},updateBuildCursor(n,t,e,i){if(!this.started||this.mode!=="build")return;const s=Math.hypot(t,e);if(s>.02){const r=Math.min(1,s)/s;t*=r,e*=r;const o=Math.sin(i),a=-Math.cos(i),l=Math.cos(i),c=Math.sin(i),h=l*t+o*e,u=c*t+a*e,f=9.2;this.cursor.x+=h*f*n,this.cursor.z+=u*f*n;const d=this.cursor.x-this.player.x,p=this.cursor.z-this.player.z,x=Math.hypot(d,p);x>Li-.2&&(this.cursor.x=this.player.x+d/x*(Li-.2),this.cursor.z=this.player.z+p/x*(Li-.2))}this.updateGhost()},updateGhost(){if(this.mode!=="build"||!this.ghost||this.inspected){this.ghost&&(this.ghost.visible=!1),this.ghostPad&&(this.ghostPad.visible=!1),this.ghostPlan=null,this.ui?.onGhostUpdate?.(null);return}const n=this.ghost.userData.type,t=Jt[n];let e,i,s=!0,r="",o=null;const a=this.cursor;n==="miner"?(o=this.nearestNode(a.x,a.z,4.4),o?(e=o.x,i=o.z):(e=Math.round(a.x/2)*2,i=Math.round(a.z/2)*2)):(e=Math.round(a.x/2)*2,i=Math.round(a.z/2)*2);const l=Math.hypot(e-this.player.x,i-this.player.z);if(n==="miner"&&!o)s=!1,r="Place on a glowing resource node";else if(n==="miner"&&this.nodeOccupied(o))s=!1,r="This node already has a Miner";else if(l>Li)s=!1,r="Out of build range — move closer";else if(Math.hypot(e,i)>48)s=!1,r="Outside the landing zone";else if(n!=="miner"){if(Math.hypot(e-this.hub.x,i-this.hub.z)<kx+t.radius&&(s=!1,r="Too close to the HUB"),s){for(const f of this.world.nodes)if(Math.hypot(e-f.x,i-f.z)<t.radius+2.15){s=!1,r="Clear the resource node first";break}}if(s)for(const f of this.state.buildings){const d=Jt[f.type];if(f.type==="miner"&&f.nodeId){const p=this.nodeById(f.nodeId);if(p&&Math.hypot(e-p.x,i-p.z)<t.radius+2.15){s=!1,r="Clear the resource node first";break}}else if(Math.hypot(e-f.x,i-f.z)<(t.radius+d.radius)*.88){s=!1,r="Space is occupied";break}}}if(s){for(const[f,d]of Object.entries(t.cost||{}))if(this.count(f)<d){s=!1,r=`Not enough ${le[f]?.name||f}`;break}}const c=this.heightAt(e,i),h=this.ghostRot;this.ghost.visible=!0,this.ghost.position.set(e,c,i),this.ghost.rotation.y=h,Rx(this.ghost,s);const u=n==="pole"?.55:n==="miner"?2.05:t.radius*.95;this.ghostPad.visible=!0,this.ghostPad.position.set(e,c+.07,i),this.ghostPad.scale.setScalar(u),this.ghostPad.material.color.setHex(s?7208864:16735050),this.ghostPad.material.opacity=.42+.16*Math.sin(this.simTime*4.2)+this.padPulse*.45,this.ghostPad.rotation.z=this.simTime*.35,this.ghostPlan={type:n,x:e,y:c,z:i,rot:h,node:o,valid:s,reason:r},this.ui?.onGhostUpdate?.(this.ghostPlan)},placeGhost(){if(this.mode!=="build"||!this.ghost)return this.ui?.toast("NO TOOL SELECTED","Pick a machine from the build bar first.","info",1800),!1;this.inspected&&this.closeInspector(),this.updateGhost();const n=this.ghostPlan;if(!n)return!1;if(!n.valid)return this.audio?.play("error"),this.ui?.toast("CANNOT PLACE",n.reason||"Invalid position","warn",1800),this.ui?.shakePlaceButton?.(),!1;const t=Jt[n.type],e=t.cost;this.pay(e);const i=this.spawnBuilding({type:n.type,x:n.x,z:n.z,rot:n.rot,nodeId:n.node?.id||null,recipeId:n.type==="constructor"?this.state.recipeSel.constructor:n.type==="assembler"?this.state.recipeSel.assembler:null});return i.y=n.y,i.group.position.y=n.y,this.state.stats.placed++,this.recomputePower(),this.padPulse=1,this.audio?.play("place"),this.ui?.pulseBuild?.(),this.ui?.toast(`${t.name} ONLINE`,`−${this.costText(e)}`,"success",1900),n.type!=="storage"&&!i.powered&&window.setTimeout(()=>{this.state.buildings.includes(i)&&!i.powered&&!this.power.overloaded&&this.ui?.toast("NO POWER","Place a POWER POLE within 13 m to connect this machine.","warn",3400)},900),n.type!=="miner"&&(this.state.ghostRot=this.ghostRot),this.updateGhost(),this.checkObjectives(),this.refreshUi(),this.markDirty(),!0},pickAt(n,t){const e=this.domElement.getBoundingClientRect();if(!e.width||!e.height)return{};const i=new rt((n-e.left)/e.width*2-1,-((t-e.top)/e.height)*2+1);this.raycaster.setFromCamera(i,this.camera);const s=[this.hub.group,...this.state.buildings.map(a=>a.group),...this.state.belts.map(a=>a.group),...this.world.nodes.map(a=>a.group)],r=this.raycaster.intersectObjects(s,!0);for(const a of r){if(!a.object.visible)continue;let l=a.object;for(;l;){if(l.userData.owner)return{device:l.userData.owner,point:a.point};if(l.userData.beltId!=null){const c=this.state.belts.find(h=>h.id===l.userData.beltId);if(c)return{belt:c,point:a.point}}if(l.userData.nodeRef)return{node:l.userData.nodeRef,point:a.point};l=l.parent}}const o=this.raycaster.intersectObject(this.world.terrain,!1)[0];return o?{terrain:!0,point:o.point}:{}},handleTap(n,t){if(!this.started)return;const e=this.pickAt(n,t);if(this.mode!=="build"){if(e.device){this.openInspector(e.device);return}if(e.node)if(this.nodeOccupied(e.node)){const i=this.state.buildings.find(s=>s.type==="miner"&&s.nodeId===e.node.id);i?this.openInspector(i):this.ui?.toast("NODE OCCUPIED","This node already has an automated Miner.","info",1700)}else this.startMiningNode(e.node);return}if(this.state.tool==="demolish"){e.device?e.device.id==="hub"?this.ui?.toast("HUB LOCKED","Orbital infrastructure cannot be demolished.","warn",1800):this.demolishDevice(e.device):e.belt&&(this.removeBelt(e.belt,!0),this.ui?.toast("CONVEYOR RECYCLED","+2 Iron Plates refunded","info",1600),this.refreshUi());return}if(this.state.tool==="conveyor"){e.device?this.handleLinkTap(e.device):e.terrain&&this.linkSource&&(this.linkSource=null,this.audio?.play("close"),this.ui?.toast("LINK CANCELLED","Tap a source machine to start a new conveyor.","info",1500),this.refreshUi());return}if(e.device){this.openInspector(e.device);return}if(e.terrain){this.cursor.x=e.point.x,this.cursor.z=e.point.z;const i=this.cursor.x-this.player.x,s=this.cursor.z-this.player.z,r=Math.hypot(i,s);r>Li-.2&&(this.cursor.x=this.player.x+i/r*(Li-.2),this.cursor.z=this.player.z+s/r*(Li-.2)),this.updateGhost()}},openInspector(n){n&&(this.inspected=n,this.ui?.openInspector?.(n),this.audio?.play("click"),this.mode==="build"&&this.updateGhost())},closeInspector(){this.inspected&&(this.inspected=null,this.ui?.closeInspector?.(),this.mode==="build"&&this.ghost&&this.updateGhost())},beginLinkFrom(n){if(!n||!Jt[n.type]?.output){this.ui?.toast("NO OUTPUT PORT","This structure cannot start a conveyor.","warn",2e3);return}if(!this.isToolUnlocked("conveyor")){const e=ho("conveyor");this.audio?.play("error"),this.ui?.toast("CONVEYOR KIT REQUIRED",`Craft ${e?.name||"the Conveyor Kit"} at the HUB Fabricator to link machines.`,"warn",2600);return}this.mode!=="build"?this.enterBuild("conveyor"):this.selectTool("conveyor"),this.linkSource=n,this.closeInspector();const t=this.outputTypesFor(n).slice(0,3).map(e=>le[e]?.name||e).join(" / ");this.ui?.toast("SELECT DESTINATION",`Tap a machine that accepts ${t}.`,"info",2600),this.refreshUi()},linkMachines(n,t){if(!n||!t)return{ok:!1,msg:"Pick two machines"};if(n===t)return{ok:!1,msg:"Pick a different destination"};const e=Jt[n.type],i=Jt[t.type];if(!e?.output)return{ok:!1,msg:`${e?.short||"Source"} has no output port`};if(!i?.inputs?.length)return{ok:!1,msg:`${i?.short||"Target"} has no input port`};if(this.state.belts.some(a=>a.sourceId===n.id&&a.targetId===t.id))return{ok:!1,msg:"These machines are already linked"};const s=this.outputTypesFor(n);if(!s.filter(a=>this.recipeAccepts(t,a)).length)return{ok:!1,msg:`${i.short} does not accept ${le[s[0]]?.name||"that item"}`};if(!this.canAfford(Jt.conveyor.cost))return{ok:!1,msg:"Need 2 Iron Plates to build a conveyor"};this.pay(Jt.conveyor.cost),this.state.stats.links++;const o=this.createBelt(n,t);return this.audio?.play("belt"),this.markDirty(),this.refreshUi(),{ok:!0,belt:o}},handleLinkTap(n){if(!n)return;if(!this.linkSource){if(n.type==="pole"){this.ui?.toast("NO ITEM PORTS","Power poles only carry electricity.","warn",1800);return}if(!Jt[n.type]?.output){this.ui?.toast("NO OUTPUT PORT",`${Jt[n.type]?.short||"This structure"} has no output.`,"warn",1800);return}this.linkSource=n,this.audio?.play("select");const i=this.outputTypesFor(n).slice(0,3).map(s=>le[s]?.name||s).join(" / ");this.ui?.toast("SOURCE SELECTED",`Now tap a destination for ${i} — or the HUB to ship.`,"info",2400),this.refreshUi();return}if(this.linkSource===n){this.linkSource=null,this.audio?.play("close"),this.ui?.toast("LINK CANCELLED","Tap a source machine to start again.","info",1400),this.refreshUi();return}const t=this.linkSource,e=this.linkMachines(t,n);if(!e.ok){this.audio?.play("error"),this.ui?.toast("LINK FAILED",e.msg,"warn",2200),Jt[n.type]?.output&&!this.state.belts.some(i=>i.sourceId===t.id&&i.targetId===n.id)&&(!Jt[n.type]?.inputs?.length||n.type==="pole")&&(this.linkSource=null),this.refreshUi();return}this.audio?.play("link"),this.ui?.toast("CONVEYOR LINKED",`${Jt[t.type].short} → ${Jt[n.type].short} · −2 Iron Plates`,"success",2e3),this.linkSource=Jt[n.type]?.output?n:null,this.checkObjectives(),this.refreshUi(),this.markDirty()},setRecipe(n,t){if(!n||n.type!=="constructor"&&n.type!=="assembler")return!1;const e=cn(n.type,t);if(!e)return!1;if(n.recipeId===t)return!0;if(n.crafting){const s=cn(n.type,n.recipeId);if(s)for(const[r,o]of Object.entries(s.in))n.inputs[r]=(n.inputs[r]||0)+o;n.crafting=!1,n.progress=0}let i=0;for(const[s,r]of Object.entries(n.inputs))r>0&&(this.state.inventory[s]=this.count(s)+r,i+=r);return n.inputs={},n.inputsTotal=0,n.recipeId=t,n.status="no_input",this.audio?.play("recipe"),this.ui?.toast(`${Jt[n.type].short} RECIPE SET`,`${e.name} — ${e.blurb}${i?" · inputs returned":""}`,"info",2400),this.refreshUi(),this.markDirty(),!0},feedMachine(n,t,e=1){if(!n||!this.allowFeedTypes(n).includes(t))return 0;let i=0;for(let s=0;s<e&&!(this.count(t)<=0||(n.inputs[t]||0)>=cc||Qe(n.inputs)>=Uo);s++)this.state.inventory[t]--,n.inputs[t]=(n.inputs[t]||0)+1,i++;return i>0?(n.inputsTotal=Qe(n.inputs),this.audio?.play("feed"),this.markDirty(),this.refreshUi()):this.audio?.play("error"),i},demolishDevice(n){if(!n||n.id==="hub")return;const t=Jt[n.type],e=t.name,i=this.costText(t.cost);this.removeBuilding(n),this.audio?.play("demolish"),this.ui?.toast(`${e} RECYCLED`,`Refunded ${i}`,"info",2e3),this.refreshUi()},onProduced(n,t,e){this.ui?.pulseResource?.(t)},onHubDelivery(n){if(this.hub.group.userData.pulse?.(),this.audio?.play("delivery"),n==="smart_plating"&&!this.state.freeplay){const t=this.state.hubDelivered.smart_plating||0,e=De[De.length-1].target;this.ui?.toast("HUB RECEIVED SMART PLATING",`${Math.min(t,e)} / ${e} delivered to orbit`,"hub",2600)}else this.simTime-this.lastHubToast>1.5&&(this.lastHubToast=this.simTime,this.ui?.toast("HUB RECEIVED",`+1 ${le[n]?.name||n} shipped`,"info",1400));this.checkObjectives()},checkObjectives(n=!1){if(!this.started)return!1;let t=!1,e=0;for(;!this.state.freeplay&&this.state.stage<De.length&&e++<4;){const i=De[this.state.stage];if(i.progress(this.state)<i.target)break;const s=Object.entries(i.reward||{}).map(([r,o])=>`+${o} ${le[r]?.name||r}`).join(", ");this.addItems(i.reward||{}),this.state.stage++,t=!0,this.ui?.flashObjective?.(),this.audio?.play("objective"),this.state.stage>=De.length?this.completePhase():this.ui?.toast("OBJECTIVE COMPLETE",`${i.tag} ✓${s?`  Reward: ${s}`:""}`,"success",4200)}return t&&(this.refreshUi(),this.markDirty()),t},completePhase(){this.state.freeplay=!0,this.padPulse=1,this.victoryTimer=2.7,this.victoryShown=!1,this.hub.group.userData.launch?.(),this.audio?.play("victory"),this.ui?.celebrate?.(),this.ui?.toast("ORBITAL SHIPMENT AWAY","Phase I complete. Smart Plating is climbing the elevator beam!","success",5200),this.save()},refreshUi(){this.ui?.refreshHud?.(),this.ui?.refreshInspector?.(),this.ui?.syncBuildUi?.()},jumpPlayer(){!this.started||this.mode!=="explore"||this.player.grounded&&(this.player.vy=6.4,this.player.grounded=!1,this.audio?.play("jump"))},updatePlayer(n,t,e,i,s){const r=this.player;if(this.mode!=="explore"){r.vx+=(0-r.vx)*Math.min(1,n*12),r.vz+=(0-r.vz)*Math.min(1,n*12),r.speed=Math.hypot(r.vx,r.vz),r.moving=r.speed>.4,this.playerModel.position.set(r.x,r.y,r.z),this.playerModel.userData.update(n,{moving:r.moving,speedNorm:r.speed/5.4,grounded:r.grounded,verticalVel:r.vy,time:s});return}let o=Math.hypot(t,e);o>1&&(t/=o,e/=o,o=1);const a=Math.sin(i),l=-Math.cos(i),c=Math.cos(i),h=Math.sin(i),u=c*t+a*e,f=h*t+l*e,d=5.5,p=1-Math.exp(-n*(o>.05?13:16));r.vx+=(u*d-r.vx)*p,r.vz+=(f*d-r.vz)*p;let x=r.x+r.vx*n,g=r.z+r.vz*n;const m=Math.hypot(x,g);m>72&&(x=x/m*72,g=g/m*72);const _=this.resolveCollisions(x,g);r.x=_.x,r.z=_.z;const y=this.heightAt(r.x,r.z);if(r.grounded?(r.y+=(y-r.y)*Math.min(1,n*16),Math.abs(y-r.y)>1.2&&(r.y=y)):(r.vy-=19*n,r.y+=r.vy*n,r.y<=y&&(r.y=y,r.vy=0,r.grounded=!0,this.audio?.play("land"))),r.speed=Math.hypot(r.vx,r.vz),r.moving=r.speed>.45,r.moving){const v=Math.atan2(r.vx,r.vz);r.facing=Hx(r.facing,v,1-Math.exp(-n*12))}this.playerModel.position.set(r.x,r.y,r.z),this.playerModel.rotation.y=r.facing,this.playerModel.userData.update(n,{moving:r.moving,speedNorm:Math.min(1,r.speed/d),grounded:r.grounded,verticalVel:r.vy,time:s})},resolveCollisions(n,t){const e=[{x:this.hub.x,z:this.hub.z,r:5.15}];for(const r of this.world.nodes)e.push({x:r.x,z:r.z,r:2.05});for(const r of this.state.buildings){let a=Jt[r.type].radius*.82;if(r.type==="pole"&&(a=.3),r.type==="miner"&&r.nodeId){const l=this.nodeById(r.nodeId);if(l){e.push({x:l.x,z:l.z,r:2.05});continue}}e.push({x:r.x,z:r.z,r:a+.35})}let i=n,s=t;for(let r=0;r<3;r++)for(const o of e){const a=i-o.x,l=s-o.z,c=Math.hypot(a,l);if(c<o.r){const h=o.r-c;c>1e-4?(i+=a/c*h,s+=l/c*h):i+=o.r}}return{x:i,z:s}},updateSelectionRing(n){let t=null,e=1.8;this.mode==="build"&&this.linkSource?(t=this.linkSource,e=t.id==="hub"?5.2:Jt[t.type].radius):this.inspected&&(t=this.inspected,e=t.id==="hub"?5.3:Jt[t.type].radius+.25),t?(this.selectRing.visible=!0,this.selectRing.position.set(t.x,this.heightAt(t.x,t.z)+.1,t.z),this.selectRing.scale.setScalar(e*1.2),this.selectRing.material.opacity=.6+.25*Math.sin(n*5),this.selectRing.rotation.z=n*.25):this.selectRing.visible=!1},guideTarget(){if(!this.started||this.state.freeplay)return null;const n=this.state.stage;if(n===0){const e=this.aimNode&&!this.nodeOccupied(this.aimNode)?this.aimNode:this.nearestNode(this.player.x,this.player.z,32,!0);return e?{x:e.x,y:e.y,z:e.z,radius:1.75,color:6675711,gem:10217727}:null}if(n===3){const e=this.nearestNode(this.player.x,this.player.z,26,!0);return e?{x:e.x,y:e.y,z:e.z,radius:2,color:8123034,gem:11861960}:null}return[1,2,4,5,8,11,12,14].includes(n)?{x:this.hub.x,y:this.hub.y,z:this.hub.z,radius:5.5,color:n===14?6675711:16751173,gem:n===14?10217727:16762238,gemY:8.9}:null},updateGuide(n){if(!this.guide)return;const t=n>=0&&this.mode!=="build"?this.guideTarget():null;if(!t){this.guide.visible=!1;return}const e=this.guide.userData;this.guide.visible=!0,this.guide.position.set(t.x,t.y+.04,t.z);const i=.5+.5*Math.sin(n*2.2),s=t.radius;e.ring.scale.setScalar(s*(.96+i*.05)),e.outer.scale.setScalar(s*(1.02+i*.08)),e.outer.rotation.z=n*.25,e.ringMat.color.setHex(t.color),e.outerMat.color.setHex(t.color),e.ringMat.opacity=.4+i*.26,e.outerMat.opacity=.16+i*.18,e.gemMat.color.setHex(t.gem||t.color),e.gemMat.opacity=.65+i*.3,e.gem.rotation.y=n*1.25,e.gem.position.y=(t.gemY||3.15)+Math.sin(n*1.8)*.22,e.gem.scale.setScalar(.9+i*.12)},updateAmbient(n,t){this.viewTool&&(this.viewTool.visible=!1),this.mineBeam&&(this.mineBeam.visible=!1),this.hub.group.userData.anim?.(n,!0,t);for(const e of this.state.buildings)e.group.userData.anim?.(n,!1,t);this.playerModel.userData.update(n,{moving:!1,speedNorm:0,grounded:!0,verticalVel:0,time:t}),this.updateSelectionRing(t)},update(n){this.simTime+=n,this.victoryTimer>0&&(this.victoryTimer-=n,this.victoryTimer<=0&&!this.victoryShown&&(this.victoryShown=!0,this.ui?.showVictory?.(this.victoryStats()))),this.padPulse>0&&(this.padPulse=Math.max(0,this.padPulse-n*2.6)),this.hub.group.userData.anim?.(n,!0,this.simTime);for(const t of this.state.buildings)this.updateMachine(t,n,this.simTime),t.group.userData.anim?.(n,t.working,this.simTime);this.pushOutputs(),this.updateBelts(n),this.updateSelectionRing(this.simTime),this.mode==="build"&&this.ghost&&this.updateGhost(),this.updateMining(n),this.objTimer-=n,this.objTimer<=0&&(this.objTimer=.25,this.checkObjectives()),this.hudTimer-=n,this.hudTimer<=0&&(this.hudTimer=.2,this.ui?.refreshHud?.(),this.inspected&&this.ui?.refreshInspector?.(),this.mode==="build"&&this.ui?.syncBuildUi?.()),this.dirty&&(this.saveTimer-=n,this.saveTimer<=0&&this.save()),this.ui?.updateWorldLabels&&this.ui.updateWorldLabels()},victoryStats(){const n=this.state,t=n.stats.produced;return{placed:n.buildings.length,links:n.belts.length,produced:Object.values(t).reduce((e,i)=>e+i,0),delivered:Object.values(n.hubDelivered).reduce((e,i)=>e+i,0),smart:n.hubDelivered.smart_plating||0}}});const nt=(n,t=document)=>t.querySelector(n),Nh=["iron_ore","iron_plate","concrete","iron_rod","reinforced_plate","smart_plating"],$x={low:"Fastest · shadows and bloom off, reduced resolution for smooth touch play.",medium:"Balanced · crisp shadows, light bloom and adaptive resolution.",high:"Best visuals · high-resolution soft shadows, full bloom and native resolution."},ei=[{tab:"HUB",kicker:"ARRIVAL · THE HUB",title:"SOLO ON THE FRONTIER",copy:"Planetfall is complete, Pioneer. Your HUB is the only lifeline on Sector 4546-B — it powers nearby machines, fabricates new kit and lifts cargo into orbit.",points:["The HUB is permanent and powers a 17 m radius.","Starter parts are already in your pack.","Every objective appears in the card at the top-left."],art:`<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="b1-beam" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffb05e" stop-opacity=".9"/><stop offset="1" stop-color="#ffb05e" stop-opacity="0"/></linearGradient>
        <radialGradient id="b1-halo"><stop offset="0" stop-color="#ffae5c" stop-opacity=".55"/><stop offset="1" stop-color="#ffae5c" stop-opacity="0"/></radialGradient>
        <linearGradient id="b1-ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#173247"/><stop offset="1" stop-color="#071018"/></linearGradient>
        <linearGradient id="b1-tower" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f0ebe0"/><stop offset=".55" stop-color="#d7d1c4"/><stop offset="1" stop-color="#a8a297"/></linearGradient>
      </defs>
      <rect width="360" height="240" fill="#071018"/>
      <g fill="#cfe4f5" opacity=".72"><circle cx="34" cy="34" r="1.2"/><circle cx="78" cy="20" r="1"/><circle cx="118" cy="44" r="1.4"/><circle cx="286" cy="28" r="1.2"/><circle cx="322" cy="58" r="1"/><circle cx="250" cy="18" r=".9"/><circle cx="160" cy="22" r="1"/><circle cx="52" cy="72" r=".8"/></g>
      <circle cx="292" cy="48" r="15" fill="#ffd9a8" opacity=".85"/>
      <circle cx="298" cy="43" r="15" fill="#071018"/>
      <path d="M0 188 Q90 160 180 176 T360 170 V240 H0 Z" fill="url(#b1-ground)"/>
      <path d="M0 204 Q120 190 240 202 T360 196 V240 H0 Z" fill="#0c1d29" opacity=".8"/>
      <ellipse cx="180" cy="182" rx="122" ry="24" fill="url(#b1-halo)"/>
      <polygon points="173,132 187,132 202,0 158,0" fill="url(#b1-beam)"/>
      <g fill="none" stroke-linecap="round">
        <ellipse cx="180" cy="150" rx="62" ry="14" stroke="#ffb05e" stroke-opacity=".6" stroke-width="1.6" stroke-dasharray="70 22"/>
        <ellipse cx="180" cy="127" rx="44" ry="10" stroke="#65dcff" stroke-opacity=".5" stroke-width="1.4" stroke-dasharray="46 18"/>
        <ellipse cx="180" cy="164" rx="80" ry="18" stroke="#ffb05e" stroke-opacity=".22" stroke-width="1.2"/>
      </g>
      <!-- hub base -->
      <ellipse cx="180" cy="182" rx="70" ry="12" fill="#131e27" stroke="#ff8f3a" stroke-opacity=".55" stroke-width="1.2"/>
      <ellipse cx="180" cy="176" rx="54" ry="8.5" fill="#1d2a34" stroke="#d0a05a" stroke-opacity=".55" stroke-width="1"/>
      <!-- tower -->
      <polygon points="155,174 165,136 195,136 205,174" fill="url(#b1-tower)"/>
      <polygon points="180,174 195,136 205,174" fill="#9c968c" opacity=".55"/>
      <rect x="163" y="140" width="34" height="10" rx="2" fill="#65dcff" opacity=".9"/>
      <rect x="163" y="140" width="34" height="10" rx="2" fill="none" stroke="#ff8f3a" stroke-width="1.4"/>
      <path d="M168 141v8M176 141v8M184 141v8M192 141v8" stroke="#0a202c" stroke-width="1.2"/>
      <rect x="160" y="150" width="40" height="4" fill="#ff8f3a"/>
      <polygon points="165,136 180,116 195,136" fill="#f0ebe0"/>
      <polygon points="180,136 195,136 180,116" fill="#b9b3a6"/>
      <path d="M165 136 180 116 195 136" fill="none" stroke="#d0a05a" stroke-width="1.2"/>
      <rect x="171" y="122" width="18" height="8" rx="2" fill="#65dcff" opacity=".85"/>
      <line x1="180" y1="116" x2="180" y2="82" stroke="#cfd6dc" stroke-width="3" stroke-linecap="round"/>
      <circle cx="180" cy="78" r="8" fill="#ffb060" opacity=".25"/>
      <circle cx="180" cy="78" r="3.6" fill="#ffd08a"/>
      <line x1="180" y1="106" x2="191" y2="106" stroke="#cfd6dc" stroke-width="1.6"/>
      <circle cx="192" cy="106" r="1.8" fill="#ff8f3a"/>
      <!-- side pods -->
      <rect x="128" y="163" width="20" height="12" rx="3" fill="#ff8a35"/>
      <rect x="212" y="163" width="20" height="12" rx="3" fill="#28353f" stroke="#d0a05a" stroke-width="1"/>
      <rect x="215" y="166" width="14" height="5" rx="1.5" fill="#ff8f3a" opacity=".8"/>
      <!-- pioneer silhouette -->
      <g transform="translate(86 186)">
        <ellipse cx="0" cy="3" rx="13" ry="4" fill="#000" opacity=".35"/>
        <rect x="-4" y="-12" width="4.5" height="12" rx="2" fill="#26333d"/>
        <rect x="0.5" y="-12" width="4.5" height="12" rx="2" fill="#26333d"/>
        <rect x="-6" y="-28" width="13" height="17" rx="4" fill="#ff8a35"/>
        <rect x="-7" y="-31" width="15" height="5" rx="2.5" fill="#f3ede2"/>
        <circle cx="0" cy="-36" r="6" fill="#e8e3d8"/>
        <rect x="-4.5" y="-38" width="9" height="4" rx="2" fill="#65dcff"/>
        <path d="M6 -22 17 -16" stroke="#ffb05e" stroke-width="3.2" stroke-linecap="round"/>
      </g>
      <g transform="translate(38 160)">
        <rect x="0" y="0" width="36" height="13" rx="6.5" fill="#0c151c" stroke="#ff8f3a" stroke-opacity=".5"/>
        <circle cx="9" cy="6.5" r="2" fill="#7bf29a"/>
        <text x="15" y="10" font-family="Inter, Arial, sans-serif" font-size="7.5" font-weight="700" fill="#e9f1f6" letter-spacing="1">HUB</text>
      </g>
    </svg>`},{tab:"MINE",kicker:"FIRST SHIFT · HAND MINING",title:"FOLLOW THE BLUE GLOW",copy:"Walk up to a glowing resource node and hold MINE. A nearby blue iron node is your first target — keep the crosshair on it for faster yields.",points:["Hold MINE, or tap the node directly, to harvest.","The Pioneer Drill halves mining time and adds bonus ore.","MINE snaps to a nearby node when you are standing close."],art:`<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="b2-glow"><stop offset="0" stop-color="#65dcff" stop-opacity=".55"/><stop offset="1" stop-color="#65dcff" stop-opacity="0"/></radialGradient>
        <linearGradient id="b2-ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#123041"/><stop offset="1" stop-color="#071018"/></linearGradient>
        <linearGradient id="b2-ore" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a9efff"/><stop offset=".5" stop-color="#3aa7d8"/><stop offset="1" stop-color="#12405b"/></linearGradient>
      </defs>
      <rect width="360" height="240" fill="#071018"/>
      <path d="M0 150 Q80 126 170 142 T360 132 V240 H0 Z" fill="url(#b2-ground)"/>
      <path d="M0 178 Q120 160 230 176 T360 170 V240 H0 Z" fill="#0b1c27" opacity=".85"/>
      <g fill="#cfe4f5" opacity=".6"><circle cx="42" cy="36" r="1.1"/><circle cx="112" cy="26" r="1.3"/><circle cx="300" cy="40" r="1"/><circle cx="326" cy="72" r=".9"/></g>
      <ellipse cx="246" cy="176" rx="86" ry="28" fill="url(#b2-glow)"/>
      <!-- smaller node -->
      <g opacity=".85">
        <polygon points="302,150 322,162 314,188 290,184 286,160" fill="url(#b2-ore)" opacity=".75"/>
        <polygon points="302,150 322,162 314,188 304,170" fill="#0e3b52" opacity=".55"/>
      </g>
      <!-- big iron node -->
      <polygon points="242,108 282,146 258,190 210,184 198,142" fill="url(#b2-ore)"/>
      <polygon points="242,108 282,146 250,158 226,136" fill="#d5f6ff" opacity=".5"/>
      <polygon points="250,158 282,146 258,190 236,176" fill="#0f3448" opacity=".55"/>
      <polygon points="226,136 250,158 236,176 210,184 198,142" fill="#1b5a7c" opacity=".6"/>
      <path d="m242 108 8 32-10 14 16 36M250 158l32-12M226 136l-28 6" fill="none" stroke="#bff1ff" stroke-opacity=".45" stroke-width="1.2"/>
      <!-- aim beam + ring -->
      <line x1="148" y1="138" x2="240" y2="148" stroke="#9be8ff" stroke-width="2" stroke-dasharray="5 5" stroke-linecap="round"/>
      <circle cx="242" cy="150" r="36" fill="none" stroke="#ffb05e" stroke-opacity=".3" stroke-width="4"/>
      <circle cx="242" cy="150" r="36" fill="none" stroke="#ffb05e" stroke-width="4" stroke-linecap="round" stroke-dasharray="150 80" transform="rotate(-90 242 150)"/>
      <circle cx="242" cy="150" r="4" fill="#ffe1b8"/>
      <path d="M242 100v10M242 190v10M192 150h10M282 150h10" stroke="#ffd9a8" stroke-width="2" stroke-linecap="round"/>
      <!-- flying chips -->
      <g fill="#8fe6ff"><polygon points="274,120 282,114 284,124 276,128"/><polygon points="290,132 297,128 298,136 292,139" opacity=".8"/><polygon points="262,104 268,99 271,107 265,111" opacity=".7"/></g>
      <!-- pioneer with cutter -->
      <g transform="translate(96 180)">
        <ellipse cx="4" cy="6" rx="30" ry="8" fill="#000" opacity=".35"/>
        <rect x="-12" y="-30" width="12" height="30" rx="5" fill="#26333d"/>
        <rect x="0" y="-30" width="12" height="30" rx="5" fill="#26333d"/>
        <rect x="-10" y="-3" width="14" height="7" rx="3" fill="#101a21"/>
        <rect x="2" y="-3" width="14" height="7" rx="3" fill="#101a21"/>
        <rect x="-17" y="-66" width="34" height="40" rx="9" fill="#ff8a35"/>
        <rect x="-15" y="-58" width="13" height="20" rx="4" fill="#f3ede2" opacity=".9"/>
        <rect x="-21" y="-70" width="42" height="11" rx="5" fill="#f3ede2"/>
        <circle cx="0" cy="-83" r="14" fill="#e8e3d8"/>
        <rect x="-10" y="-89" width="23" height="10" rx="5" fill="#65dcff"/>
        <path d="M16 -48 46 -62" stroke="#ffb05e" stroke-width="8" stroke-linecap="round"/>
        <rect x="43" y="-69" width="22" height="11" rx="4" fill="#dfe7ec" transform="rotate(-22 54 -63)"/>
        <circle cx="66" cy="-69" r="5" fill="#65dcff"/>
      </g>
      <g transform="translate(216 38)">
        <rect width="112" height="20" rx="5" fill="#0a141b" stroke="#ffb05e" stroke-opacity=".5"/>
        <circle cx="12" cy="10" r="3" fill="#ff9a45"/>
        <text x="21" y="13.5" font-family="Inter, Arial, sans-serif" font-size="8" font-weight="700" fill="#f5f9fb" letter-spacing="1.1">IRON ORE · HOLD MINE</text>
      </g>
    </svg>`},{tab:"CRAFT",kicker:"WORKSHOP · THE HUB FABRICATOR",title:"TAP THE HUB TO CRAFT",copy:"Gather ore, then tap the HUB to open its Fabricator. Fabricate tool kits in order to unlock Miners, Smelters, Conveyors and more.",points:["Each kit unlocks one building family for BUILD mode.","Mining stays useful all game — kits stay HUB-first.","Craft rewards and objective progress advance automatically."],art:`<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="b3-hub" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f0ebe0"/><stop offset="1" stop-color="#aaa498"/></linearGradient>
        <linearGradient id="b3-card" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2832"/><stop offset="1" stop-color="#0d161d"/></linearGradient>
      </defs>
      <rect width="360" height="240" fill="#071018"/>
      <g fill="#cfe4f5" opacity=".5"><circle cx="30" cy="30" r="1"/><circle cx="300" cy="20" r="1.2"/><circle cx="330" cy="70" r=".9"/></g>
      <ellipse cx="74" cy="200" rx="62" ry="18" fill="#ff9a45" opacity=".14"/>
      <!-- mini hub -->
      <g transform="translate(74 100)">
        <ellipse cx="0" cy="88" rx="56" ry="12" fill="#121d26" stroke="#ff8f3a" stroke-opacity=".5"/>
        <polygon points="-26,82 -18,26 18,26 26,82" fill="url(#b3-hub)"/>
        <polygon points="0,82 18,26 26,82" fill="#989287" opacity=".5"/>
        <rect x="-20" y="32" width="40" height="12" rx="2" fill="#65dcff" opacity=".9"/>
        <path d="M-12 33v10M0 33v10M12 33v10" stroke="#0a202c" stroke-width="1.4"/>
        <rect x="-25" y="48" width="50" height="5" fill="#ff8f3a"/>
        <polygon points="-18,26 0,2 18,26" fill="#f0ebe0"/>
        <polygon points="0,26 18,26 0,2" fill="#b9b3a6"/>
        <line x1="0" y1="2" x2="0" y2="-34" stroke="#cfd6dc" stroke-width="3.4" stroke-linecap="round"/>
        <circle cx="0" cy="-38" r="9" fill="#ffb060" opacity=".25"/>
        <circle cx="0" cy="-38" r="4" fill="#ffd08a"/>
        <polygon points="-44,66 -30,68 -30,82 -44,80" fill="#ff8a35"/>
        <rect x="30" y="58" width="22" height="24" rx="4" fill="#26343f" stroke="#d0a05a"/>
        <rect x="34" y="63" width="14" height="6" rx="2" fill="#65dcff"/>
        <g stroke="#ffb05e" stroke-width="1.6" fill="none" opacity=".8">
          <path d="M32 118l6 6-6 6M46 118l6 6-6 6"/>
        </g>
      </g>
      <!-- fabricator cards -->
      <g transform="translate(142 22)">
        <rect width="198" height="58" rx="6" fill="url(#b3-card)" stroke="#ffb05e" stroke-opacity=".75"/>
        <rect x="10" y="11" width="36" height="36" rx="6" fill="#ff8a35" opacity=".18" stroke="#ffb05e" stroke-opacity=".45"/>
        <path d="M31 21c4 1 7 3.5 8.5 7.5l-4.5 2a8 8 0 0 0-5-5l1-4.5ZM29.5 28l4.5 2-11.5 18-6.5-4 11.5-18 2 2Z" fill="#ffb05e"/>
        <text x="56" y="21" font-family="Inter, Arial, sans-serif" font-size="10.5" font-weight="800" fill="#ffffff" letter-spacing=".8">PIONEER DRILL</text>
        <text x="56" y="35" font-family="Inter, Arial, sans-serif" font-size="7.5" font-weight="500" fill="#9fb0bd">Doubles mining speed · bonus ore</text>
        <g transform="translate(56 40)">
          <rect width="42" height="13" rx="3" fill="#071018" stroke="#ffffff" stroke-opacity=".12"/>
          <circle cx="9" cy="6.5" r="3.5" fill="#71869b"/>
          <text x="15" y="9.5" font-family="Inter, Arial, sans-serif" font-size="7.5" font-weight="700" fill="#dfe8ee">×2</text>
        </g>
        <rect x="130" y="16" width="58" height="26" rx="4" fill="#ff8a35"/>
        <text x="159" y="32" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="7.5" font-weight="800" fill="#220d02" letter-spacing=".7">FABRICATE</text>
      </g>
      <g transform="translate(142 88)">
        <rect width="198" height="58" rx="6" fill="url(#b3-card)" stroke="#7bf29a" stroke-opacity=".45"/>
        <rect x="10" y="11" width="36" height="36" rx="6" fill="#7bf29a" opacity=".12" stroke="#7bf29a" stroke-opacity=".35"/>
        <path d="M20 38h16M23 38V25l5-4 5 4v13M26 28h4M27 32l-2 2 2 2 2-2-2-2Z" fill="none" stroke="#7bf29a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="56" y="21" font-family="Inter, Arial, sans-serif" font-size="10.5" font-weight="800" fill="#ffffff" letter-spacing=".8">MINER RIG</text>
        <text x="56" y="35" font-family="Inter, Arial, sans-serif" font-size="7.5" font-weight="500" fill="#9fb0bd">Unlocks the MINER building</text>
        <rect x="56" y="40" width="40" height="13" rx="3" fill="#071018" stroke="#ffffff" stroke-opacity=".12"/>
        <circle cx="64" cy="46.5" r="3.5" fill="#71869b"/><text x="70" y="49.5" font-family="Inter, Arial, sans-serif" font-size="7.5" font-weight="700" fill="#dfe8ee">×4</text>
        <rect x="102" y="40" width="40" height="13" rx="3" fill="#071018" stroke="#ffffff" stroke-opacity=".12"/>
        <circle cx="110" cy="46.5" r="3.5" fill="#b3b0a4"/><text x="116" y="49.5" font-family="Inter, Arial, sans-serif" font-size="7.5" font-weight="700" fill="#dfe8ee">×2</text>
        <rect x="146" y="26" width="42" height="22" rx="4" fill="#15212a" stroke="#7bf29a" stroke-opacity=".5"/>
        <path d="m160 37 4 4 7-8" fill="none" stroke="#7bf29a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
      <g transform="translate(142 154)">
        <rect width="198" height="58" rx="6" fill="url(#b3-card)" stroke="#ffffff" stroke-opacity=".12"/>
        <rect x="10" y="11" width="36" height="36" rx="6" fill="#65dcff" opacity=".1" stroke="#65dcff" stroke-opacity=".32"/>
        <path d="M20 40h16M22 40V26l6-4 6 4v14M25 31h6M22 36h16" fill="none" stroke="#65dcff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="56" y="21" font-family="Inter, Arial, sans-serif" font-size="10.5" font-weight="800" fill="#ffffff" letter-spacing=".8">SMELTER KIT</text>
        <text x="56" y="35" font-family="Inter, Arial, sans-serif" font-size="7.5" font-weight="500" fill="#9fb0bd">Unlocks the SMELTER building</text>
        <rect x="56" y="40" width="40" height="13" rx="3" fill="#071018" stroke="#ffffff" stroke-opacity=".12"/>
        <circle cx="64" cy="46.5" r="3.5" fill="#71869b"/><text x="70" y="49.5" font-family="Inter, Arial, sans-serif" font-size="7.5" font-weight="700" fill="#dfe8ee">×2</text>
        <rect x="102" y="40" width="40" height="13" rx="3" fill="#071018" stroke="#ffffff" stroke-opacity=".12"/>
        <circle cx="110" cy="46.5" r="3.5" fill="#b3b0a4"/><text x="116" y="49.5" font-family="Inter, Arial, sans-serif" font-size="7.5" font-weight="700" fill="#dfe8ee">×4</text>
        <rect x="146" y="26" width="42" height="22" rx="4" fill="#15212a" stroke="#ffffff" stroke-opacity=".14"/>
        <text x="167" y="40" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="7" font-weight="700" fill="#9fb0bd" letter-spacing=".5">NEED PARTS</text>
      </g>
    </svg>`},{tab:"AUTOMATE",kicker:"FACTORY FLOOR · AUTOMATION",title:"BUILD THE LINE. SHIP TO ORBIT.",copy:"Spend crafted parts in BUILD mode. Set machines down, choose BELT and tap source → destination, then feed the line to ship Smart Plating into orbit.",points:["Tap BUILD, pick a tool, steer the ghost and tap PLACE.","Drag the world to orbit, use the stick to pan.","POWER POLES extend the 17 m HUB grid by 13 m each.","Win: deliver 2 Smart Plating to the HUB."],art:`<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="b4-card" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2a34"/><stop offset="1" stop-color="#0b141b"/></linearGradient>
        <linearGradient id="b4-beam" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#65dcff" stop-opacity=".85"/><stop offset="1" stop-color="#65dcff" stop-opacity="0"/></linearGradient>
        <linearGradient id="b4-belt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff8a35"/><stop offset="1" stop-color="#65dcff"/></linearGradient>
      </defs>
      <rect width="360" height="240" fill="#071018"/>
      <g fill="#cfe4f5" opacity=".55"><circle cx="26" cy="24" r="1"/><circle cx="96" cy="16" r="1.2"/><circle cx="176" cy="22" r="1"/><circle cx="232" cy="14" r=".9"/></g>
      <!-- orbit ring + cargo -->
      <g transform="translate(304 46)" fill="none">
        <ellipse cx="0" cy="0" rx="34" ry="11" stroke="#65dcff" stroke-opacity=".45" stroke-width="1.4" stroke-dasharray="40 14"/>
        <ellipse cx="0" cy="0" rx="20" ry="6" stroke="#ffb05e" stroke-opacity=".5" stroke-width="1.2"/>
        <circle cx="0" cy="0" r="9" fill="url(#b4-beam)" stroke="none"/>
        <polygon points="0,-12 5,-2 0,8 -5,-2" fill="#ff8a35"/>
      </g>
      <line x1="304" y1="56" x2="304" y2="104" stroke="#65dcff" stroke-opacity=".4" stroke-width="2" stroke-dasharray="4 4"/>
      <!-- machine cards -->
      <g font-family="Inter, Arial, sans-serif">
        <g transform="translate(14 112)">
          <rect width="76" height="50" rx="5" fill="url(#b4-card)" stroke="#ffb05e" stroke-opacity=".65"/>
          <path d="M20 40h12V26l4-3v17M26 23v3M38 40V28M32 40h12" stroke="#ffb05e" stroke-width="2" stroke-linecap="round" fill="none" transform="translate(4 -2)"/>
          <text x="38" y="45" text-anchor="middle" font-size="7" font-weight="800" fill="#f2f6f9" letter-spacing=".7">MINER</text>
        </g>
        <g transform="translate(100 112)">
          <rect width="76" height="50" rx="5" fill="url(#b4-card)" stroke="#ffb05e" stroke-opacity=".65"/>
          <path d="M28 40h20V23l-5-3h-10l-5 3v17ZM33 40V29h10v11M42 29h-3v4h3" stroke="#ffb05e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
          <text x="38" y="45" text-anchor="middle" font-size="7" font-weight="800" fill="#f2f6f9" letter-spacing=".7">SMELTER</text>
        </g>
        <g transform="translate(186 112)">
          <rect width="76" height="50" rx="5" fill="url(#b4-card)" stroke="#ffb05e" stroke-opacity=".65"/>
          <path d="M24 22h24v7H24zM28 29v7h16v-7M26 40h20M32 36h8" stroke="#ffb05e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
          <text x="38" y="45" text-anchor="middle" font-size="7" font-weight="800" fill="#f2f6f9" letter-spacing=".7">CONSTRUCTOR</text>
        </g>
        <g transform="translate(272 112)">
          <rect width="76" height="50" rx="5" fill="url(#b4-card)" stroke="#65dcff" stroke-opacity=".8"/>
          <g stroke="#65dcff" stroke-width="2" fill="none" stroke-linecap="round">
            <circle cx="38" cy="23" r="4"/><path d="M38 27v7M38 30l-6 4M38 30l6 4M29 36l2 2M47 36l-2 2"/>
          </g>
          <text x="38" y="45" text-anchor="middle" font-size="7" font-weight="800" fill="#f2f6f9" letter-spacing=".7">ASSEMBLER</text>
        </g>
      </g>
      <!-- conveyor path with moving parts -->
      <path d="M52 168h224q12 0 20-10l8-10" fill="none" stroke="#0d1720" stroke-width="12" stroke-linecap="round"/>
      <path d="M52 168h224q12 0 20-10l8-10" fill="none" stroke="url(#b4-belt)" stroke-width="3" stroke-linecap="round" stroke-dasharray="8 6"/>
      <g fill="#ffd08a">
        <rect x="66" y="161" width="9" height="9" rx="2"/><rect x="148" y="161" width="9" height="9" rx="2"/>
        <rect x="234" y="161" width="9" height="9" rx="2" fill="#65dcff"/>
        <polygon points="304,140 310,132 316,140 310,148" fill="#65dcff"/>
      </g>
      <g transform="translate(18 184)">
        <rect width="92" height="20" rx="5" fill="#0a141b" stroke="#ffffff" stroke-opacity=".12"/>
        <circle cx="11" cy="10" r="3" fill="#ff9a45"/><circle cx="21" cy="10" r="3" fill="#65dcff" opacity=".7"/>
        <text x="30" y="13.2" font-family="Inter, Arial, sans-serif" font-size="7.5" font-weight="700" fill="#dfe8ee" letter-spacing=".8">CONVEYOR BELT</text>
      </g>
      <g transform="translate(222 184)">
        <rect width="124" height="20" rx="5" fill="#0a141b" stroke="#65dcff" stroke-opacity=".45"/>
        <circle cx="11" cy="10" r="3" fill="#65dcff"/>
        <text x="20" y="13.2" font-family="Inter, Arial, sans-serif" font-size="7.5" font-weight="700" fill="#e9f6fc" letter-spacing=".8">SMART PLATING → ORBIT</text>
      </g>
      <!-- hub mini at top-right destination -->
      <g transform="translate(304 104)">
        <polygon points="-12,0 -8,-30 8,-30 12,0" fill="#d7d1c4"/>
        <polygon points="0,0 8,-30 12,0" fill="#a8a297"/>
        <rect x="-9" y="-25" width="18" height="6" rx="1.5" fill="#65dcff"/>
        <polygon points="-8,-30 0,-42 8,-30" fill="#f0ebe0"/>
        <line x1="0" y1="-42" x2="0" y2="-52" stroke="#cfd6dc" stroke-width="2"/>
        <circle cx="0" cy="-53" r="2.6" fill="#ffd08a"/>
      </g>
    </svg>`}],xi={miner:'<path d="M4 21h16M7 21V9l5-4 5 4v12"/><path d="M9 9h6M12 5v6"/><path d="m12 11-2.2 2.2L12 17l2.2-3.8L12 11Z"/><path d="M5.5 13h1.2M17.3 13h1.2"/>',smelter:'<path d="M5 21V8l4-3h6l4 3v13"/><path d="M5 21h14M8 11h8v6H8z"/><path d="M12 16.8c-1.5-1.1-1.5-2.7 0-4 1.5 1.3 1.5 2.9 0 4Z"/><path d="M15.5 5V2.8M18 5.6V3.5"/>',constructor:'<path d="M4 21h16M5 4h14v3.5H5zM7.5 7.5v4M16.5 7.5v4M9.5 8.5v3.5h5V8.5"/><path d="M8 14h8l1.4 4.5H6.6L8 14Z"/><path d="M12 14v4.5"/>',assembler:'<circle cx="12" cy="4.6" r="2.1"/><path d="M12 6.8v6.2M12 13 7 16M12 13l5 3"/><circle cx="6.4" cy="17.2" r="1.7"/><circle cx="17.6" cy="17.2" r="1.7"/><path d="M3 21h18M8 21v-2.2M16 21v-2.2"/>',storage:'<path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5v-9Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9M8 5.2l8 4.6M16 5.2 8 9.8"/>',pole:'<path d="M12 21V7M6 9.5h12M8 13h8M4 21h16"/><path d="M6 9.5V6M12 9.5V4.5M18 9.5V6"/><circle cx="6" cy="5" r="1"/><circle cx="12" cy="3.6" r="1"/><circle cx="18" cy="5" r="1"/>',conveyor:'<rect x="2.5" y="9.5" width="19" height="7" rx="3.5"/><circle cx="6.5" cy="13" r="1.5"/><circle cx="17.5" cy="13" r="1.5"/><path d="M9 6.5h6M12 3.5v3M9.5 13h5M12.5 11l2 2-2 2"/>',demolish:'<path d="M4 7h16M9.5 7V4h5v3M6 7l1 13h10l1-13M10 11v5.5M14 11v5.5"/><path d="m17 3 3 3M20 3l-3 3"/>'},Yx={ore:'<path d="M12 3 20 8l-2 9-9 2-5-7 3-6 5-3Z" fill="var(--c)" stroke="rgba(255,255,255,.32)" stroke-width="1.2" stroke-linejoin="round"/><path d="m7 6 5 4 6-2M12 10l1 8" stroke="rgba(0,0,0,.3)" stroke-width="1.2" fill="none"/><path d="m10.5 5.5-1.8 4.3" stroke="rgba(255,255,255,.35)" stroke-width="1"/>',limestone:'<path d="M4 10 10 5l8 2 2 8-7 5-7-3-2-7Z" fill="var(--c)" stroke="rgba(255,255,255,.4)" stroke-width="1.2" stroke-linejoin="round"/><path d="m4 10 7 3 9-6M11 13l2 7M11 13l4-4" stroke="rgba(0,0,0,.24)" stroke-width="1.2" fill="none"/>',coal:'<path d="m5 16 1-7 5-4 6 2 3 7-4 6-7-1-4-3Z" fill="var(--c)" stroke="rgba(255,255,255,.32)" stroke-width="1.2" stroke-linejoin="round"/><path d="m7 11 4 3 6-2M11 14l1 5" stroke="rgba(255,255,255,.22)" stroke-width="1.2" fill="none"/>',ingot:'<path d="M5 14.5h13l2-5.5H7l-2 5.5Z" fill="var(--c)" stroke="rgba(255,255,255,.45)" stroke-width="1.2"/><path d="M5 14.5V18h13l2-3.5H5Z" fill="rgba(0,0,0,.28)"/><path d="M8 11.8h7" stroke="rgba(255,255,255,.45)" stroke-width="1.1"/>',plate:'<path d="m4 8.5 12-4.5 4 3L8 11.5l-4-3Z" fill="var(--c)" stroke="rgba(255,255,255,.4)" stroke-width="1.2"/><path d="m4 11.5 12-4.5 4 3-12 4.5-4-3Z" fill="rgba(0,0,0,.32)"/><path d="m4 14.5 12-4.5 4 3-12 4.5-4-3Z" fill="var(--c)" stroke="rgba(255,255,255,.34)" stroke-width="1.2"/>',rod:'<path d="M6.5 19 18 6.5" stroke="rgba(0,0,0,.4)" stroke-width="5.5" stroke-linecap="round"/><path d="M6 18.5 17.5 6" stroke="var(--c)" stroke-width="4.6" stroke-linecap="round"/><path d="M7 17.5 17.5 6.5" stroke="rgba(255,255,255,.45)" stroke-width="1.3" stroke-linecap="round"/><circle cx="18" cy="5.5" r="2.4" fill="var(--c)" stroke="rgba(255,255,255,.4)" stroke-width="1"/>',screw:'<circle cx="12" cy="12" r="8" fill="var(--c)" stroke="rgba(255,255,255,.4)" stroke-width="1.2"/><path d="M8 12a4 4 0 1 1 4 4M7.5 9.7h9M7.5 12h9M8.5 14.3h7" stroke="rgba(0,0,0,.45)" stroke-width="1.3" fill="none"/><circle cx="12" cy="12" r="1.2" fill="rgba(0,0,0,.45)"/>',wire:'<circle cx="8.5" cy="12" r="5" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="3.2"/><circle cx="8.2" cy="12" r="5" fill="none" stroke="var(--c)" stroke-width="2.7"/><circle cx="14" cy="12" r="5" fill="none" stroke="var(--c)" stroke-width="2.4"/><circle cx="14" cy="12" r="5" fill="none" stroke="rgba(255,255,255,.38)" stroke-width="1.1"/><path d="m18 8.2 3-2.2M18 15.8l3 2.2" stroke="var(--c)" stroke-width="2.2" stroke-linecap="round"/>',block:'<path d="M4 8 12 4l8 4v8l-8 4-8-4V8Z" fill="var(--c)" stroke="rgba(255,255,255,.35)" stroke-width="1.2" stroke-linejoin="round"/><path d="m4 8 8 4 8-4M12 12v8" stroke="rgba(0,0,0,.3)" stroke-width="1.2" fill="none"/><path d="M8 6v4M16 6v4" stroke="rgba(255,255,255,.34)" stroke-width="1.2"/><circle cx="8" cy="8" r=".7" fill="rgba(0,0,0,.3)"/>',reinforced:'<path d="m3 8 11-4 7 4v7l-11 5-7-5V8Z" fill="var(--c)" stroke="rgba(255,255,255,.4)" stroke-width="1.2" stroke-linejoin="round"/><path d="m6 9 8-3 4 3v5l-8 3-4-3V9Z" fill="rgba(0,0,0,.16)" stroke="rgba(0,0,0,.4)" stroke-width="1.3"/><circle cx="8.2" cy="10" r="1" fill="#fff" opacity=".9"/><circle cx="14.8" cy="8.6" r="1" fill="#fff" opacity=".9"/><circle cx="14.8" cy="13.4" r="1" fill="#fff" opacity=".9"/><circle cx="8.2" cy="14" r="1" fill="#fff" opacity=".9"/>',rotor:'<path d="M12 2.5v4.5M12 17v4.5M2.5 12H7M17 12h4.5M5.2 5.2l3.2 3.2M15.6 15.6l3.2 3.2M18.8 5.2l-3.2 3.2M8.4 15.6l-3.2 3.2" stroke="var(--c)" stroke-width="3.2" stroke-linecap="round"/><circle cx="12" cy="12" r="4.4" fill="var(--c)" stroke="rgba(0,0,0,.4)" stroke-width="1.3"/><circle cx="12" cy="12" r="1.8" fill="rgba(0,0,0,.4)"/>',smart:'<path d="M12 2 21 7v10l-9 5-9-5V7l9-5Z" fill="var(--c)" stroke="rgba(255,255,255,.55)" stroke-width="1.3"/><path d="M12 6 17 9v6l-5 3-5-3V9l5-3Z" fill="rgba(255,255,255,.2)" stroke="#b9e0ff" stroke-width="1.1"/><circle cx="12" cy="12" r="1.8" fill="#e5f5ff"/>',frame:'<rect x="4" y="4" width="16" height="16" rx="1.5" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="4"/><rect x="4" y="4" width="16" height="16" rx="1.5" fill="none" stroke="var(--c)" stroke-width="3"/><path d="M4 9h16M4 15h16M9 4v16M15 4v16" stroke="var(--c)" stroke-width="1.2" opacity=".6"/><rect x="8.5" y="8.5" width="7" height="7" fill="rgba(0,0,0,.3)"/>'},jx={iron_ore:"ore",copper_ore:"ore",limestone:"limestone",coal:"coal",iron_ingot:"ingot",copper_ingot:"ingot",concrete:"block",iron_plate:"plate",iron_rod:"rod",screw:"screw",wire:"wire",reinforced_plate:"reinforced",rotor:"rotor",smart_plating:"smart",modular_frame:"frame"},Kx={drill:'<path d="M14.5 4.2c2.3.5 4.1 2.1 4.9 4.3l-2.4 1.1a4.6 4.6 0 0 0-3-3l.5-2.4Z"/><path d="m13.6 7.8 2.6 1.1-6.9 10.8-3.7-2.1L12.5 7l1.1.8Z"/><path d="m5.6 17.6 3.7 2.1M17 8.5l2.2-.5"/>',miner_rig:xi.miner,smelter_kit:xi.smelter,belt_kit:xi.conveyor,constructor_kit:xi.constructor,power_kit:xi.pole,assembler_kit:xi.assembler};function Ks(n){return`<svg viewBox="0 0 24 24" aria-hidden="true" style="--c:${le[n]?.color||"#aaa"}">${Yx[jx[n]||"ore"]}</svg>`}function Zx(n){return Object.entries(n).map(([t,e])=>`<span class="cost-chip" title="${e} ${le[t].name}"><i class="cost-dot" style="--c:${le[t].color}"></i>${e}</span>`).join("")}const Jx={working:["PROCESSING","working"],no_power:["NO POWER","warn"],low_power:["GRID OVERLOAD","warn"],no_input:["WAITING FOR INPUT",""],wrong_input:["WRONG INGREDIENT","warn"],output_full:["OUTPUT FULL","warn"],blocked:["STALLED","warn"],idle:["IDLE",""],storage:["BUFFERING","powered"],online:["GRID ONLINE","powered"],hub:["ORBITAL LINK ONLINE","powered"],no_recipe:["NO RECIPE","warn"]},Qx={no_power:"NO POWER",low_power:"OVERLOAD",no_input:"NO INPUT",wrong_input:"WRONG ITEM",output_full:"OUTPUT FULL",blocked:"STALLED",working:"",idle:"",storage:"",online:""},tv={miner:3.5,smelter:4.95,constructor:3.7,assembler:4.2,storage:3.35,pole:6.45};function fo(n,t,e){return Math.max(t,Math.min(e,n))}function ev(n){let t=0;for(const e in n)t+=n[e]||0;return t}const Oh={iron_ore:"#7fdcff",copper_ore:"#ffa24d",limestone:"#ffe6a6",coal:"#ff8a3a"},nv=new Set(["no_power","low_power","wrong_input","output_full","blocked"]);class iv{constructor({game:t,audio:e}){this.game=t,this.audio=e,this.started=!1,this.joy={x:0,y:0,active:!1,pointerId:null,cx:0,cy:0,r:40},this.sheet=null,this.victoryOpen=!1,this.briefingOpen=!1,this.briefingIndex=0,this.deckIndex=0,this.deckTimer=null,this._hadSave=!1,this._arrivalTimer=null,this.resetArmed=!1,this.resetTimer=null,this.buildUi=nt("#build-ui"),this.toolDock=nt("#tool-dock"),this.recipeRow=nt("#recipe-row"),this.inspector=nt("#inspector"),this.inspBody=nt("#insp-body"),this.inspActions=nt("#insp-actions"),this.strip=nt("#resource-strip"),this.toasts=nt("#toasts"),this.labelLayer=nt("#world-labels"),this.selectedDevice=null,this.labelEls=new Map,this._ghostSig="",this._recipeKey="",this._bannerKey="",this._inspSig="",this._objKey="",this._powerKey="",this._worldText=new Map,this._stripPrev={},this._bumpTimers=new Map,this._v=new I,this._inspSig="",this._inspFlows=null,this.onQualityChange=null,this.quality="high",this._mineHudKey="",this._mineHudPct=-1,this._minePulseTimer=null}init(){this.game.ui=this,this.buildStrip(),this.buildToolDock(),this.bind(),this.refreshHud(!0),this.syncBuildUi(),this.updateWorldLabels();try{if(this.game.hasSave()){this._hadSave=!0;const t=nt("#start-foot");t.textContent="SAVE DETECTED · CONTINUING YOUR FACTORY",t.classList.add("saved")}}catch{}this.setupDeck(),window.addEventListener("resize",()=>this.onResize()),this.onResize()}setupDeck(){const t=nt("#deck-dots");t&&(t.innerHTML=ei.map((e,i)=>`<button class="deck-dot" type="button" role="tab" data-deck-slide="${i}" aria-label="${e.tab}"><span>${String(i+1).padStart(2,"0")}</span>${e.tab}</button>`).join(""),t.addEventListener("click",e=>{const i=e.target.closest("[data-deck-slide]");i&&(this.audio.unlock(),this.audio.play("click"),this.setDeckSlide(Number(i.dataset.deckSlide),!0))}),this.setDeckSlide(0),clearInterval(this.deckTimer),this.deckTimer=window.setInterval(()=>{this.started||this.briefingOpen||this.setDeckSlide((this.deckIndex+1)%ei.length)},5200))}setDeckSlide(t,e=!1){const i=ei.length;this.deckIndex=(t%i+i)%i,e&&(clearInterval(this.deckTimer),this.deckTimer=window.setInterval(()=>{this.started||this.briefingOpen||this.setDeckSlide((this.deckIndex+1)%i)},6200));const s=ei[this.deckIndex],r=nt("#deck-art");r&&(r.innerHTML=s.art);const o=nt("#deck-kicker");o&&(o.textContent=`FIELD BRIEFING · ${String(this.deckIndex+1).padStart(2,"0")} / ${String(i).padStart(2,"0")}`);const a=nt("#deck-title");a&&(a.textContent=s.title);const l=nt("#deck-copy");l&&(l.textContent=s.copy);const c=nt("#deck-dots");c&&c.querySelectorAll("[data-deck-slide]").forEach((h,u)=>{const f=u===this.deckIndex;h.classList.toggle("active",f),h.setAttribute("aria-selected",f?"true":"false")})}openBriefing(t=0){this.started&&(this.closeVictory(!0),this.sheet&&this.closeSheet()),this.briefingOpen=!0,this.briefingIndex=Math.max(0,Math.min(ei.length-1,t)),this.audio.unlock(),this.audio.play("open"),this.renderBriefing();const e=nt("#briefing-modal");e&&(e.classList.add("open"),e.setAttribute("aria-hidden","false")),document.exitPointerLock?.()}closeBriefing(){if(!this.briefingOpen)return;this.briefingOpen=!1;const t=nt("#briefing-modal");t&&(t.classList.remove("open"),t.setAttribute("aria-hidden","true")),this.audio.play("close")}renderBriefing(){const t=ei.length,e=this.briefingIndex,i=ei[e],s=nt("#briefing-art");s&&(s.innerHTML=i.art);const r=nt("#briefing-kicker");r&&(r.textContent=`${i.kicker} · ${String(e+1).padStart(2,"0")} / ${String(t).padStart(2,"0")}`);const o=nt("#briefing-title");o&&(o.textContent=i.title);const a=nt("#briefing-copy");a&&(a.textContent=i.copy);const l=nt("#briefing-points");l&&(l.innerHTML=i.points.map(f=>`<div class="briefing-point"><i></i><span>${f}</span></div>`).join(""));const c=nt("#briefing-dots");c&&(c.innerHTML=ei.map((f,d)=>`<button class="briefing-dot ${d===e?"active":""}" type="button" data-briefing-dot="${d}" aria-label="${f.tab}"></button>`).join(""));const h=nt("#briefing-prev"),u=nt("#briefing-next");h&&(h.disabled=e===0),u&&(u.textContent=e===t-1?"BEGIN SHIFT":"NEXT")}stepBriefing(t){const e=ei.length;if(t>0&&this.briefingIndex>=e-1){this.closeBriefing();return}this.briefingIndex=Math.max(0,Math.min(e-1,this.briefingIndex+t)),this.audio.play("click"),this.renderBriefing()}playArrival(){const t=nt("#arrival");t&&(clearTimeout(this._arrivalTimer),t.classList.remove("show"),t.offsetWidth,t.classList.add("show"),this._arrivalTimer=window.setTimeout(()=>t.classList.remove("show"),3600))}onResize(){const t=nt("#joystick");this.joy.r=Math.max(32,(t?.clientWidth||112)*.35)}bind(){nt("#start-btn").addEventListener("click",()=>this.startGame()),nt("#build-btn").addEventListener("click",()=>{this.audio.unlock(),this.game.enterBuild()}),nt("#jump-btn").addEventListener("click",()=>{this.audio.unlock(),this.game.jumpPlayer()});const t=nt("#mine-btn"),e=c=>{if(!(!this.started||this.isBlocked())){this.audio.unlock(),c.preventDefault();try{t.setPointerCapture?.(c.pointerId)}catch{}t.classList.add("active"),this.game.beginMiningHold()}},i=c=>{if(t.classList.remove("active"),this.game.endMiningHold(),c&&c.pointerId!=null)try{t.releasePointerCapture?.(c.pointerId)}catch{}};t.addEventListener("pointerdown",e),t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("lostpointercapture",()=>i()),t.addEventListener("contextmenu",c=>c.preventDefault()),nt("#place-btn").addEventListener("click",()=>{this.audio.unlock(),this.game.placeGhost()}),nt("#rotate-btn").addEventListener("click",()=>{this.audio.unlock(),this.game.rotateGhost()}),nt("#build-exit-btn").addEventListener("click",()=>{this.audio.unlock(),this.game.enterExplore()}),nt("#inventory-btn").addEventListener("click",()=>{this.audio.unlock(),this.audio.play("click"),this.openSheet("inventory")}),nt("#menu-btn").addEventListener("click",()=>{this.audio.unlock(),this.audio.play("click"),this.openSheet("menu")});const s=nt("#joystick"),r=nt("#joy-knob"),o=c=>{if(c.pointerId!==this.joy.pointerId)return;let h=c.clientX-this.joy.cx,u=c.clientY-this.joy.cy;const f=Math.hypot(h,u);f>this.joy.r&&(h=h/f*this.joy.r,u=u/f*this.joy.r),r.style.transition="none",r.style.transform=`translate(${h}px, ${u}px)`,this.joy.x=h/this.joy.r,this.joy.y=-u/this.joy.r,c.preventDefault()},a=c=>{c.pointerId===this.joy.pointerId&&(this.joy.pointerId=null,this.joy.x=0,this.joy.y=0,this.joy.active=!1,s.classList.remove("active"),r.style.transition="transform .14s cubic-bezier(.2,.8,.2,1)",r.style.transform="translate(0px, 0px)")};s.addEventListener("pointerdown",c=>{if(!this.started||this.isBlocked()||this.joy.pointerId!==null)return;const h=s.getBoundingClientRect();this.joy.pointerId=c.pointerId,this.joy.cx=h.left+h.width/2,this.joy.cy=h.top+h.height/2,this.joy.r=Math.max(30,h.width*.35),this.joy.active=!0,s.classList.add("active");try{s.setPointerCapture(c.pointerId)}catch{}this.audio.unlock(),o(c),c.preventDefault()}),s.addEventListener("pointermove",o),s.addEventListener("pointerup",a),s.addEventListener("pointercancel",a),s.addEventListener("lostpointercapture",c=>{c.pointerId===this.joy.pointerId&&a(c)}),this.toolDock.addEventListener("click",c=>{const h=c.target.closest(".tool-card");h&&(this.audio.unlock(),this.audio.play("click"),this.game.selectTool(h.dataset.tool))}),this.recipeRow.addEventListener("click",c=>{const h=c.target.closest("[data-build-recipe]");h&&(this.audio.unlock(),this.game.setBuildRecipe(h.dataset.type,h.dataset.buildRecipe))}),this.inspector.addEventListener("click",c=>{const h=c.target.closest("[data-action]");if(!h)return;const u=this.selectedDevice,f=h.dataset.action;if(this.audio.unlock(),f==="close"){this.game.closeInspector();return}if(u){if(f==="link")this.audio.play("click"),this.game.beginLinkFrom(u);else if(f==="demolish")this.game.demolishDevice(u);else if(f==="craft")this.audio.play("click"),this.game.craftTool(h.dataset.craft),this.refreshInspector(!0);else if(f==="recipe")this.game.setRecipe(u,h.dataset.recipe),this.refreshInspector(!0);else if(f==="feed"){const d=Number(h.dataset.amount)||1;this.game.feedMachine(u,h.dataset.item,d),this.refreshInspector(!0)}}}),document.querySelectorAll(".sheet-close").forEach(c=>c.addEventListener("click",()=>{this.audio.play("click"),this.closeSheet()}));for(const c of["inventory-modal","menu-modal"]){const h=nt("#"+c);h.addEventListener("pointerdown",u=>{u.target===h&&this.closeSheet()})}nt("#menu-resume").addEventListener("click",()=>{this.audio.play("click"),this.closeSheet()}),nt("#menu-save").addEventListener("click",()=>{this.game.save(),this.audio.play("objective");const c=nt("#menu-save-note");c.textContent="SAVED ✓",window.setTimeout(()=>{c.textContent="AUTOSAVE ON"},1500)}),nt("#menu-sound").addEventListener("click",()=>{this.audio.unlock();const c=this.audio.toggleMute();nt("#menu-sound-state").textContent=c?"OFF":"ON",c||this.audio.play("click")}),nt("#quality-row")?.addEventListener("click",c=>{const h=c.target.closest("[data-quality]");h&&(this.audio.unlock(),this.audio.play("click"),this.onQualityChange?.(h.dataset.quality))}),nt("#menu-reset").addEventListener("click",()=>{if(!this.resetArmed){this.resetArmed=!0,nt("#menu-reset").classList.add("armed"),nt("#menu-reset-note").textContent="TAP AGAIN TO WIPE",this.audio.play("warn")||this.audio.play("error"),clearTimeout(this.resetTimer),this.resetTimer=window.setTimeout(()=>{this.resetArmed=!1,nt("#menu-reset").classList.remove("armed"),nt("#menu-reset-note").textContent="TAP TWICE"},4e3);return}clearTimeout(this.resetTimer),this.game.resetGame()}),nt("#victory-continue").addEventListener("click",()=>{this.audio.play("click"),this.closeVictory()}),nt("#start-briefing-btn")?.addEventListener("click",()=>{clearInterval(this.deckTimer),this.openBriefing(this.deckIndex)}),nt("#menu-briefing")?.addEventListener("click",()=>{this.audio.play("click"),this.openBriefing(0)}),nt("#briefing-close")?.addEventListener("click",()=>{this.closeBriefing()}),nt("#briefing-prev")?.addEventListener("click",()=>{this.briefingIndex>0&&this.stepBriefing(-1)}),nt("#briefing-next")?.addEventListener("click",()=>{this.stepBriefing(1)}),nt("#briefing-dots")?.addEventListener("click",c=>{const h=c.target.closest("[data-briefing-dot]");h&&(this.briefingIndex=Number(h.dataset.briefingDot)||0,this.audio.play("click"),this.renderBriefing())}),nt("#briefing-modal")?.addEventListener("pointerdown",c=>{c.target===c.currentTarget&&this.closeBriefing()}),window.addEventListener("keydown",c=>{this.briefingOpen&&(c.code==="ArrowRight"?(c.preventDefault(),this.stepBriefing(1)):c.code==="ArrowLeft"&&(c.preventDefault(),this.briefingIndex>0&&this.stepBriefing(-1)))})}startGame(){if(this.started)return;this.audio.unlock(),this.audio.play("open");const t=!this._hadSave&&this.game.state.buildings.length===0&&Object.keys(this.game.state.crafted||{}).length===0;clearInterval(this.deckTimer),this.deckTimer=null,this.started=!0,this._mineHudKey="",this._mineHudPct=-1,nt("#app").classList.add("started");const i=nt("#start-screen");i.classList.add("leaving"),window.setTimeout(()=>{i.style.display="none"},560),this.game.start(),this.audio.startAmbient?.(),this.onModeChange("explore"),this.refreshHud(!0),this.syncBuildUi(),this.updateWorldLabels();try{document.activeElement?.blur?.()}catch{}t&&window.setTimeout(()=>{this.game.started&&this.playArrival()},120),window.setTimeout(()=>{this.game.started&&(this.game.state.buildings.length===0?this.toast("WELCOME, PIONEER","Follow the blue glow. Hold MINE at an iron node, then tap the HUB to fabricate tools.","info",5400):this.toast("WELCOME BACK, PIONEER","Your factory is running. Tap BUILD to expand it — or open FIELD BRIEFING in the menu.","info",3600))},750)}onModeChange(t){const e=nt("#app");e.classList.toggle("build-mode",t==="build"),e.classList.toggle("explore-mode",t!=="build"),nt("#joy-label").textContent=t==="build"?"PAN":"MOVE",nt("#hint-bar").textContent=t==="build"?"STICK PAN · DRAG ORBIT · R ROTATE · F PLACE · ESC EXIT":"WASD MOVE · DRAG TO LOOK · SPACE JUMP · B BUILD",this.joy.active&&(this.joy.x=0,this.joy.y=0,this.joy.active=!1,this.joy.pointerId=null,nt("#joystick").classList.remove("active"),nt("#joy-knob").style.transform="translate(0px,0px)"),this._ghostSig="",this._bannerKey="",this.syncBuildUi()}isBlocked(){return this.sheet!==null||this.victoryOpen||this.briefingOpen}openSheet(t){this.briefingOpen&&this.closeBriefing(),this.closeVictory(!0),this.sheet=t;const e=nt("#"+t+"-modal");e&&(nt("#app").classList.add("sheet-open"),e.classList.add("open"),e.setAttribute("aria-hidden","false"),t==="inventory"&&this.renderInventory(),t==="menu"&&(nt("#menu-sound-state").textContent=this.audio.muted?"OFF":"ON",this.resetArmed=!1,nt("#menu-reset").classList.remove("armed"),nt("#menu-reset-note").textContent="TAP TWICE",nt("#menu-save-note").textContent="AUTOSAVE ON"),document.exitPointerLock?.())}closeSheet(){if(!this.sheet)return;const t=nt("#"+this.sheet+"-modal");t&&(t.classList.remove("open"),t.setAttribute("aria-hidden","true")),this.sheet=null,nt("#app").classList.remove("sheet-open"),clearTimeout(this.resetTimer),this.resetArmed=!1}handleEscape(){return this.briefingOpen?(this.closeBriefing(),!0):this.victoryOpen?(this.closeVictory(),!0):this.sheet?(this.closeSheet(),!0):this.game.inspected?(this.game.closeInspector(),!0):!1}showVictory(t){this.closeSheet(),this.victoryOpen=!0,nt("#victory-stats").innerHTML=`
      <div class="victory-stat"><b>${t.placed}</b><span>Machines</span></div>
      <div class="victory-stat"><b>${t.links}</b><span>Conveyors</span></div>
      <div class="victory-stat"><b>${t.produced}</b><span>Parts made</span></div>
      <div class="victory-stat"><b>${t.smart}</b><span>Smart Plating</span></div>`;const e=nt("#victory-modal");e.classList.add("open"),e.setAttribute("aria-hidden","false"),nt("#app").classList.add("modal-open"),this.audio.play("delivery"),window.setTimeout(()=>{try{nt("#victory-continue").focus({preventScroll:!0})}catch{}},80)}closeVictory(t=!1){if(!this.victoryOpen)return;this.victoryOpen=!1;const e=nt("#victory-modal");e.classList.remove("open"),e.setAttribute("aria-hidden","true"),nt("#app").classList.remove("modal-open")}celebrate(){const t=nt("#app");t.classList.remove("celebrate"),t.offsetWidth,t.classList.add("celebrate"),window.setTimeout(()=>t.classList.remove("celebrate"),2400),this.spawnSparks(34)}spawnSparks(t=24){const e=["#ffb05e","#ff7a1a","#65dcff","#7bf29a","#fff2d6","#ffc857"];for(let i=0;i<t;i++){const s=document.createElement("i");s.className="fx-spark";const r=50+(Math.random()-.5)*46;s.style.setProperty("--x",`${r}vw`),s.style.setProperty("--y",`${4+Math.random()*16}vh`),s.style.setProperty("--dx",`${(Math.random()-.5)*180}px`),s.style.setProperty("--dy",`${180+Math.random()*380}px`),s.style.setProperty("--d",`${1.5+Math.random()*1.4}s`),s.style.setProperty("--c",e[i%e.length]),s.style.animationDelay=`${Math.random()*.4}s`,app.appendChild(s),window.setTimeout(()=>s.remove(),3400)}}toast(t,e="",i="info",s=2600){if(!this.toasts)return;for(;this.toasts.children.length>=4;)this.toasts.firstElementChild.remove();const r=document.createElement("div");r.className=`toast ${i}`,r.innerHTML='<span class="toast-mark"></span><div class="toast-body"><div class="toast-title"></div><div class="toast-text"></div></div>',r.querySelector(".toast-title").textContent=t;const o=r.querySelector(".toast-text");e?o.textContent=e:o.remove(),this.toasts.appendChild(r),window.setTimeout(()=>{r.classList.add("out"),window.setTimeout(()=>r.remove(),320)},s)}renderInventory(){const t=this.game,e=t.state,i=nt("#inv-grid");i.innerHTML=Object.keys(le).map(h=>{const u=t.count(h);return`<div class="inv-item ${u===0?"zero":""}" title="${le[h].desc}">
        ${Ks(h)}
        <div><b>${le[h].name}</b><small>${le[h].desc}</small></div>
        <strong>${u}</strong>
      </div>`}).join("");const s=Object.values(e.stats.produced).reduce((h,u)=>h+u,0),r=Object.values(e.hubDelivered).reduce((h,u)=>h+u,0),o=t.power?.draw||0,a=t.power?.capacity||120;nt("#inv-stats").innerHTML=`
      <div class="stat-box"><b>${e.buildings.length}</b><span>Machines built</span></div>
      <div class="stat-box"><b>${e.belts.length}</b><span>Conveyor links</span></div>
      <div class="stat-box"><b>${o}<small style="font-size:13px;color:var(--muted)"> / ${a} MW</small></b><span>Power grid draw</span></div>
      <div class="stat-box"><b>${s}</b><span>Parts produced</span></div>
      <div class="stat-box"><b>${r}</b><span>Items shipped to HUB</span></div>
      <div class="stat-box"><b>${e.stats.link||e.stats.links||0}</b><span>Conveyors installed</span></div>`;const l=nt("#inv-hub"),c=Object.entries(e.hubDelivered).filter(([,h])=>h>0);l.innerHTML=c.length?c.map(([h,u])=>`<span class="res-chip" style="--c:${le[h].color}">${Ks(h)}${le[h].name} <b>×${u}</b></span>`).join(""):"<span>No shipments yet. Link a machine to the HUB input dock to ship its output into orbit.</span>"}setQuality(t){this.quality=t,document.querySelectorAll("#quality-row [data-quality]").forEach(i=>{const s=i.dataset.quality===t;i.classList.toggle("active",s),i.setAttribute("aria-pressed",s?"true":"false")});const e=nt("#quality-desc");e&&(e.textContent=$x[t]||"")}updateMiningHUD(t,e,i){const s=nt("#crosshair");if(!s||!i)return;const r=i.mode!=="build"&&!i.ui?.isBlocked(),o=r&&(e||t?.target)||null,a=!!(r&&(i.mineHeld||t?.active)),l=!!(t?.active&&o),c=l?fo((t.progress||0)/Math.max(.01,i.miningDuration(o)),0,1):0,h=Math.round(c*100),u=`${o?o.id:""}|${l?1:0}|${a?1:0}`,f=nt("#mine-btn");if(u!==this._mineHudKey){this._mineHudKey=u,s.classList.toggle("target",!!o),s.classList.toggle("mining",l),f&&(f.classList.toggle("target",!!o),f.classList.toggle("active",a),f.classList.toggle("ready",!!o&&!l));const p=nt("#mine-btn-sub");p&&(p.textContent=o?(le[o.type]?.short||"ORE").toUpperCase():"NEAR NODE")}if(h!==this._mineHudPct){this._mineHudPct=h;const p=c.toFixed(3),x=nt("#crosshair-ring");x&&x.style.setProperty("--p",p),f?.style.setProperty("--p",p)}const d=nt("#crosshair-label");if(d){const p=o?l?`MINING ${h}%`:`${le[o.type]?.name?.toUpperCase()||"ORE"} · ${(o.purity||"").toUpperCase()}`:"";d._txt!==p&&(d._txt=p,d.textContent=p,d.classList.toggle("show",!!p))}}miningGain(t,e,i=!1){const s=nt("#app")||document.body,r=document.createElement("div");r.className=`mine-gain${i?" bonus":""}`,r.style.setProperty("--dx",`${(Math.random()-.5)*64}px`),r.innerHTML=`<b>+${e}</b> ${le[t]?.name||t}${i?" <em>BONUS</em>":""}`,s.appendChild(r),window.setTimeout(()=>r.remove(),1250);const o=nt("#mine-btn");o&&(o.classList.remove("yield"),o.offsetWidth,o.classList.add("yield"))}buildStrip(){this.strip.innerHTML=Nh.map(t=>`
      <div class="res-chip" data-item="${t}" title="${le[t].name}">
        ${Ks(t)}<span class="res-name">${le[t].name}</span><span class="res-count">0</span>
      </div>`).join("")}buildToolDock(){const t={name:"DEMOLISH",short:"DEMOLISH",desc:"Recycle a machine, belt or pole for a full material refund.",cost:{}};this.toolDock.innerHTML=mx.map(e=>{const i=Jt[e]||t;let s;return e==="demolish"?s='<span class="free">REFUND</span>':s=Zx(i.cost),`<button class="tool-card" type="button" data-tool="${e}" aria-label="${i.name}" title="${i.desc}">
        <svg class="tool-ico" viewBox="0 0 24 24" aria-hidden="true">${xi[e]}</svg>
        <span class="tool-name">${e==="constructor"?"CONSTR":e==="conveyor"?"BELT":e==="demolish"?"DEMOLISH":i.short}</span>
        <span class="tool-cost">${s}</span>
      </button>`}).join("")}syncRecipeRow(t){const e=this.game.state;let i=t,s="";const r=(o,a,l)=>(i+=":"+l,'<span class="recipe-label">RECIPE</span>'+a.map(c=>`<button class="recipe-pill ${c.id===l?"active":""}" type="button" data-build-recipe="${c.id}" data-type="${o}">${c.name} <small>${c.blurb}</small></button>`).join(""));if(t==="constructor"?s=r("constructor",Mo,e.recipeSel.constructor):t==="assembler"?s=r("assembler",So,e.recipeSel.assembler):t==="smelter"&&(s='<span class="recipe-auto"><b>AUTO RECIPE</b> Iron Ore → Iron Ingot · Copper Ore → Copper Ingot · Limestone → Concrete</span>'),i!==this._recipeKey){this._recipeKey=i,this.recipeRow.innerHTML=s;const o=this.recipeRow.scrollLeft;this.recipeRow.classList.toggle("hidden",!s);const a=this.recipeRow.querySelector(".recipe-pill.active");if(a&&this.game.mode==="build"){const l=a.getBoundingClientRect(),c=this.recipeRow.getBoundingClientRect();(l.left<c.left+8||l.right>c.right-8)&&a.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"})}this.recipeRow.scrollLeft=o}}syncBuildUi(){if(!this.game)return;const t=this.game,e=t.state,i=nt("#app"),s=e.tool||"miner";i.dataset.tool=s;for(const d of this.toolDock.querySelectorAll(".tool-card")){const p=d.dataset.tool,x=t.isToolUnlocked(p);d.classList.toggle("selected",t.mode==="build"&&p===s),d.classList.toggle("locked",!x),d.classList.toggle("unaffordable",x&&p!=="demolish"&&!t.canAfford(Jt[p].cost)),d.dataset.locked=x?"0":"1"}if(t.mode==="build"){if(this._shownTool!==s){this._shownTool=s;const d=this.toolDock.querySelector(".tool-card.selected");if(d){const p=this.toolDock.getBoundingClientRect(),x=d.getBoundingClientRect();if(x.left<p.left+8||x.right>p.right-8){const g=this.toolDock.scrollLeft+(x.left-p.left)-(p.width-x.width)/2;this.toolDock.scrollTo({left:Math.max(0,g),behavior:"smooth"})}}}}else this._shownTool=null;t.mode==="build"&&this.syncRecipeRow(s);const r=s!=="conveyor"&&s!=="demolish";nt("#build-actions").classList.toggle("only-exit",!r);const a=Jt[s];let l="BUILD MODE",c=a?.name||"",h=a?.desc||"";if(s==="conveyor")if(l="CONVEYOR BELT · 2 IRON PLATES / LINK",t.linkSource){const d=t.linkSource;c=`LINK FROM ${Jt[d.type].short}`,h=`Tap the destination for ${t.outputTypesFor(d).slice(0,3).map(p=>le[p].name).join(" / ")} — or tap HUB to ship. Tap ${Jt[d.type].short} again to cancel.`}else c="SELECT A SOURCE MACHINE",h="Tap the machine that produces the item you want to move. Then tap the destination.";else s==="demolish"&&(l="DEMOLISH TOOL",c="RECYCLE STRUCTURES",h="Tap a machine, conveyor or pole to remove it. Full material refund. The HUB is locked.");const u=`${s}|${l}|${c}|${h}`;u!==this._bannerKey&&(this._bannerKey=u,nt("#build-tag").textContent=l,nt("#build-title").textContent=c,nt("#build-hint").textContent=h),t.mode==="build"&&r?this.syncGhostFeedback():nt("#reticle-reason").classList.remove("show");const f=nt("#build-btn");if(f&&t.started){const d=!t.hasUnlockedPlacement(),p=e.buildings.length===0||[3,6,9,13].includes(e.stage);f.classList.toggle("locked",d),f.classList.toggle("pulse",!d&&p&&!e.freeplay)}}syncGhostFeedback(){const e=this.game.ghostPlan,i=nt("#build-reticle"),s=nt("#reticle-reason"),r=nt("#place-btn");if(!e){i.className="",s.classList.remove("show"),r.classList.remove("invalid");return}i.className=e.valid?"valid":"invalid",r.classList.toggle("invalid",!e.valid),!e.valid&&e.reason?(s.textContent!==e.reason&&(s.textContent=e.reason),s.classList.add("show")):s.classList.remove("show");const o=Jt[e.type],a=nt("#build-hint"),l=e.valid?o.desc:e.reason;a.textContent!==l&&(a.textContent=l)}onGhostUpdate(t){if(!t){this._ghostSig!==""&&(this._ghostSig="",this.syncGhostFeedback());return}const e=`${t.type}|${t.valid}|${t.reason}`;e!==this._ghostSig&&(this._ghostSig=e,this.syncGhostFeedback())}pulseGhostButton(t){const i=nt(t==="rotate"?"#rotate-btn":"#place-btn");i&&(i.classList.remove("bump"),i.offsetWidth,i.classList.add("bump"))}shakePlaceButton(){const t=nt("#place-btn");t&&(t.classList.remove("shake"),t.offsetWidth,t.classList.add("shake"))}pulseBuild(){const t=nt("#build-btn");t&&(t.classList.remove("bump"),t.offsetWidth,t.classList.add("bump"))}refreshHud(t=!1){const e=this.game;if(!e.state)return;this.refreshStrip(t),this.refreshObjective(),this.refreshPower();for(const r of this.toolDock.querySelectorAll(".tool-card")){const o=r.dataset.tool,a=e.isToolUnlocked(o);r.classList.toggle("locked",!a),r.classList.toggle("unaffordable",a&&o!=="demolish"&&!e.canAfford(Jt[o].cost)),r.classList.toggle("selected",e.mode==="build"&&o===e.state.tool)}const i=nt("#build-btn");if(i&&e.started){const r=!e.hasUnlockedPlacement(),o=e.state.buildings.length===0||[3,6,9,13].includes(e.state.stage);i.classList.toggle("locked",r),i.classList.toggle("pulse",!r&&o&&!e.state.freeplay)}const s=nt("#inventory-btn");s&&s.classList.toggle("bump",!1)}refreshStrip(t=!1){const e=this.game;for(const i of this.strip.querySelectorAll(".res-chip")){const s=i.dataset.item,r=e.count(s),o=i.querySelector(".res-count");o.textContent!==String(r)&&(o.textContent=r),i.classList.toggle("zero",r===0),!t&&this._stripPrev[s]!==void 0&&this._stripPrev[s]!==r&&this.bumpChip(s),this._stripPrev[s]=r}}bumpChip(t){const e=this.strip.querySelector(`.res-chip[data-item="${t}"]`);e&&(e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump"),clearTimeout(this._bumpTimers.get(t)),this._bumpTimers.set(t,window.setTimeout(()=>e.classList.remove("bump"),420)))}pulseResource(t){if(!Nh.includes(t))return;const e=this.strip.querySelector(`.res-chip[data-item="${t}"]`);if(!e)return;const i=this.game.count(t),s=e.querySelector(".res-count");s.textContent!==String(i)&&(s.textContent=i),e.classList.toggle("zero",i===0),this._stripPrev[t]=i,this.bumpChip(t)}refreshObjective(){const t=this.game,e=t.state,i=nt("#obj-step"),s=nt("#obj-tag"),r=nt("#obj-title"),o=nt("#obj-desc"),a=nt("#obj-bar-fill"),l=nt("#obj-count");let c,h,u,f,d,p,x;if(e.freeplay||e.stage>=De.length)c="freeplay",h="FREE PLAY MODE",u="PHASE I DONE",f="FACTORY ONLINE",d="Orbital shipment launched. Keep expanding your factory — build, link and optimize at your own pace.",p="DONE",x=100;else{const g=De[e.stage],m=g.progress(e);c=`s${e.stage}:${Math.min(m,g.target)}:${g.target}`,h=`OBJECTIVE ${e.stage+1}/${De.length}`,u=e.stage===De.length-1?"FINAL STEP":`PHASE I · ${e.stage+1}/${De.length}`,f=g.title,d=g.desc,p=`${Math.min(m,g.target)} / ${g.target}`,x=Math.round(fo(m/g.target,0,1)*100)}c!==this._objKey&&(this._objKey=c,i.textContent=h,s.textContent=u,r.textContent=f,o.textContent=d,l.textContent=p,a.style.width=x+"%")}flashObjective(){const t=nt("#objective-card");t&&(t.classList.remove("flash"),t.offsetWidth,t.classList.add("flash"))}refreshPower(){const t=this.game,e=t.power;if(!e)return;const i=nt("#power-chip"),s=nt("#power-text"),r=Math.round(e.draw),o=Math.round(e.requested||e.draw),a=e.capacity;let l=`${r}:${o}:${a}:${e.overloaded}:${e.consumers.filter(h=>!h._powerSource).length}`;if(l===this._powerKey)return;this._powerKey=l;const c=e.consumers.filter(h=>!h._powerSource).length;s.textContent=`${r}/${a} MW`,i.classList.toggle("low",e.overloaded||o>a),i.classList.toggle("unpowered",!e.overloaded&&c>0),i.title=`Power grid: ${r} MW used of ${a} MW · ${c?c+" machine(s) out of range — place Power Poles":"All machines connected"}`}openInspector(t){t&&(this.selectedDevice=t,this._inspSig="",this._inspFlows=null,nt("#app").classList.add("inspector-open"),this.refreshInspector(!0))}closeInspector(){this.selectedDevice=null,this._inspSig="",this._inspFlows=null,nt("#app").classList.remove("inspector-open"),this.inspBody&&(this.inspBody.innerHTML=""),this.inspActions&&(this.inspActions.innerHTML="")}_bufferRow(t,e,i=!1){const s=this.game;let r="";if(i){const o=s.count(t)<=0?" disabled":"";r=`<button class="feed-btn" type="button" data-action="feed" data-item="${t}" data-amount="1"${o}>+1</button><button class="feed-btn more" type="button" data-action="feed" data-item="${t}" data-amount="5"${o}>+5</button>`}return`<div class="buffer-row" data-buffer-item="${t}">${Ks(t)}<span class="buffer-name">${le[t].name}</span><span class="buffer-count">${e}</span>${r}</div>`}_inspSignature(t){const e=this.game,i=e.state;let s=`${t.id}|${t.type}`;return(t.type==="constructor"||t.type==="assembler")&&(s+=`|${t.recipeId||""}`),t.type==="storage"&&(s+=`|${Object.keys(t.output||{}).filter(r=>t.output[r]>0).sort().join(",")}`),t.type==="hub"&&(s+=`|${Object.keys(i.hubDelivered).filter(r=>i.hubDelivered[r]>0).sort().join(",")}|${i.freeplay?1:0}`),s}_buildInspectorBody(t){const e=this.game,i=e.state,s=t.type;if(s==="hub"){const l=i.hubDelivered.smart_plating||0,c=Object.entries(i.hubDelivered).filter(([,u])=>u>0).map(([u,f])=>this._bufferRow(u,f)).join("");return`
        <div class="insp-section-title">HUB FABRICATOR</div>
        <div class="fab-list">${As.map(u=>{const f=!!i.crafted?.[u.id],d=e.canAfford(u.cost),p=Object.entries(u.cost).map(([x,g])=>`<span class="fab-cost ${e.count(x)<g?"short":""}" data-fab-cost="${x}" data-need="${g}">${Ks(x)}${g}</span>`).join("");return`<div class="fab-card ${f?"done":""} ${!f&&!d?"unaffordable":""}" data-fab="${u.id}">
          <span class="fab-ico"><svg viewBox="0 0 24 24" aria-hidden="true">${Kx[u.id]||xi.miner}</svg></span>
          <div class="fab-main">
            <div class="fab-name">${u.name}${f?'<span class="fab-done">✓ ONLINE</span>':""}</div>
            <div class="fab-desc">${u.desc}</div>
            <div class="fab-costs">${p}</div>
          </div>
          ${f?"":`<button class="fab-btn ${d?"":"unaffordable"}" type="button" data-action="craft" data-craft="${u.id}">${d?"FABRICATE":"NEED PARTS"}</button>`}
        </div>`}).join("")}</div>
        <div class="insp-section-title">PHASE I SHIPMENT</div>
        <div class="ship-target"><span data-ship-count>${l}</span><small> Smart Plating shipped</small></div>
        <div class="insp-progress" data-ship-prog><i style="width:${Math.min(100,l/De[De.length-1].target*100)}%"></i></div>
        <div class="insp-note" data-ship-note></div>
        <div class="insp-section-title">HUB DELIVERIES</div>
        <div data-buffer-group="hub">${c||'<div class="buffer-empty">No shipments yet. Link a producing machine to the HUB input dock on its south side.</div>'}</div>
        <div class="insp-section-title">ORBITAL GRID</div>
        <div class="insp-note"><b>120 MW</b> capacity · <b>17 m</b> power reach. Power Poles extend the grid by 13 m each and chain together.</div>
        <div class="insp-section-title">CONVEYOR FLOWS</div>
        <div class="insp-flows" data-flows></div>`}if(s==="pole")return`
        <div class="insp-section-title">GRID RELAY</div>
        <div class="insp-note" data-pole-note></div>
        <div class="insp-section-title">GRID STATUS</div>
        <div class="insp-note" data-pole-grid></div>`;let r="",o=null;if(s==="constructor"||s==="assembler"?(o=cn(s,t.recipeId)||(s==="constructor"?Mo[0]:So[0]),r+='<div class="insp-section-title">RECIPE</div><div class="recipe-chips">'+(s==="constructor"?Mo:So).map(c=>`<button class="recipe-chip ${c.id===t.recipeId?"active":""}" type="button" data-action="recipe" data-recipe="${c.id}">${c.name}<small>${c.blurb||""}</small></button>`).join("")+"</div>"):s==="smelter"&&(r+=`<div class="insp-section-title">AUTO RECIPE</div>
        <div class="insp-note" style="margin-top:0">Accepts any raw ore and smelts it automatically:<br><b>Iron Ore → Iron Ingot · Copper Ore → Copper Ingot · Limestone → Concrete</b></div>`),s==="miner"){const l=e.nodeById(t.nodeId);r+=`<div class="insp-section-title">EXTRACTION</div>
        <div class="insp-note" style="margin-top:0">${l?`Mining <b>${le[l.type].name}</b> from a <b>${l.purity}</b> node. One ore every 1.9 s at 5 MW.`:"No resource node assigned. Recycle the Miner and place it on a glowing resource node."}</div>`}let a=[];if(s==="smelter"?a=["iron_ore","copper_ore","limestone"]:o&&(a=Object.keys(o.in)),a.length&&(r+='<div class="insp-section-title">INPUT BUFFER</div><div data-buffer-group="inputs">'+a.map(l=>this._bufferRow(l,t.inputs[l]||0,!0)).join("")+`</div><div class="insp-note">Tap +1 / +5 to load from your pack. Buffer limit ${Uo} items.</div>`),s==="storage"){const l=Object.keys(t.output||{}).filter(c=>(t.output[c]||0)>0&&le[c]);r+='<div class="insp-section-title">STORED ITEMS</div><div data-buffer-group="storage">'+(l.length?l.map(c=>this._bufferRow(c,t.output[c])).join(""):'<div class="buffer-empty">Empty. Link a conveyor into STORAGE to buffer items, or use it as a pass-through.</div>')+`</div><div class="insp-note">Pass-through buffer · capacity ${Ll} items. Works without power.</div>`}else{let l=[];if(s==="miner"){const c=e.nodeById(t.nodeId);l=c?[c.type]:[]}else s==="smelter"?l=Gn.map(c=>Object.keys(c.out)[0]):o&&(l=Object.keys(o.out));r+='<div class="insp-section-title">OUTPUT BUFFER</div><div data-buffer-group="outputs">'+(l.length?l.map(c=>this._bufferRow(c,t.output[c]||0)).join(""):'<div class="buffer-empty">No output item.</div>')+"</div>"}return s!=="storage"&&(r+=`<div class="insp-section-title">PRODUCTION</div>
        <div class="insp-progress" data-prog><i></i></div>
        <div class="insp-note" data-note="prog"></div>`),r+='<div class="insp-section-title">CONVEYOR FLOWS</div><div class="insp-flows" data-flows></div>',r}_buildInspectorActions(t){if(t.id==="hub")return"";const e=Jt[t.type];let i="";return e?.output&&(i+='<button class="insp-btn primary" type="button" data-action="link"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 14.5 14.5 9.5"/><path d="M7.5 10.5 5 13a3.5 3.5 0 0 0 5 5l2.5-2.5"/><path d="M16.5 13.5 19 11a3.5 3.5 0 0 0-5-5l-2.5 2.5"/></svg>LINK OUTPUT</button>'),i+='<button class="insp-btn danger" type="button" data-action="demolish"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9.5 7V4h5v3M6 7l1 13h10l1-13M10 11v5.5M14 11v5.5"/></svg>RECYCLE</button>',i}refreshInspector(t=!1){const e=this.selectedDevice;if(!e)return;const i=this.game,s=i.state;if(e.id!=="hub"&&i.machineById(e.id)!==e){this.closeInspector();return}const r=this._inspSignature(e);if(t||r!==this._inspSig){this._inspSig=r;const x={hub:"ORBITAL INFRASTRUCTURE",pole:"POWER GRID",storage:"LOGISTICS"};nt("#insp-kicker").textContent=x[e.type]||"PRODUCTION STRUCTURE",nt("#insp-title").textContent=e.type==="hub"?"HUB ELEVATOR":Jt[e.type].name;const g=t?0:this.inspBody.scrollTop;this.inspBody.innerHTML=this._buildInspectorBody(e),this.inspActions.innerHTML=this._buildInspectorActions(e),this.inspBody.scrollTop=g,this._inspFlows=null}const o=Jx[e.status]||["IDLE",""],a=nt("#insp-status-dot");a.className=o[1]||"";const l=nt("#insp-status");l.textContent!==o[0]&&(l.textContent=o[0]);const c=i.power||{draw:0,capacity:120,consumers:[]};let h;e.type==="hub"?h=`GRID ${Math.round(c.draw)} / ${c.capacity} MW`:e.type==="storage"?h="NO POWER NEEDED":e.type==="pole"?h=e.powered?"RELAY ONLINE":"OUT OF RANGE":h=e.powered?`${e.power} MW`:`OFFLINE · ${e.power} MW`;const u=nt("#insp-power");u.textContent!==h&&(u.textContent=h);const f=ev(e.inputs||{});if(this.inspBody.querySelectorAll('[data-buffer-group="inputs"] [data-buffer-item]').forEach(x=>{const g=x.dataset.bufferItem,m=e.inputs[g]||0,_=x.querySelector(".buffer-count");_.textContent!==String(m)&&(_.textContent=m);const y=m>=cc||f>=Uo,v=i.count(g)>0;x.querySelectorAll(".feed-btn").forEach(w=>{w.disabled=y||!v})}),this.inspBody.querySelectorAll('[data-buffer-group="outputs"] [data-buffer-item]').forEach(x=>{const g=e.output[x.dataset.bufferItem]||0,m=x.querySelector(".buffer-count");m.textContent!==String(g)&&(m.textContent=g)}),this.inspBody.querySelectorAll('[data-buffer-group="storage"] [data-buffer-item]').forEach(x=>{const g=e.output[x.dataset.bufferItem]||0,m=x.querySelector(".buffer-count");m.textContent!==String(g)&&(m.textContent=g)}),this.inspBody.querySelectorAll('[data-buffer-group="hub"] [data-buffer-item]').forEach(x=>{const g=s.hubDelivered[x.dataset.bufferItem]||0,m=x.querySelector(".buffer-count");m.textContent!==String(g)&&(m.textContent=g)}),e.type==="hub"){this.inspBody.querySelectorAll("[data-fab]").forEach(v=>{const w=v.dataset.fab,T=ku(w);if(!T)return;const A=!!s.crafted?.[w],C=i.canAfford(T.cost);v.classList.toggle("done",A),v.classList.toggle("unaffordable",!A&&!C),v.querySelectorAll("[data-fab-cost]").forEach(M=>{M.classList.toggle("short",i.count(M.dataset.fabCost)<Number(M.dataset.need))});const b=v.querySelector(".fab-btn");if(b){b.classList.toggle("unaffordable",!C);const M=C?"FABRICATE":"NEED PARTS";b.textContent!==M&&(b.textContent=M)}});const x=De[De.length-1].target,g=s.hubDelivered.smart_plating||0,m=this.inspBody.querySelector("[data-ship-count]");m&&(m.textContent=g);const _=this.inspBody.querySelector("[data-ship-prog] i");_&&(_.style.width=`${Math.min(100,g/x*100)}%`);const y=this.inspBody.querySelector("[data-ship-note]");if(y){const v=Math.max(0,x-g);let w;s.freeplay?w="Phase I complete. Keep shipping parts to orbit — the elevator is running at full strength.":v>0?w=`Link an output machine to the HUB input dock on its south side. ${v} more Smart Plating needed to complete Phase I.`:w="Smart Plating received. Orbital insertion in progress…",y.textContent!==w&&(y.textContent=w)}}if(e.type==="pole"){const x=this.inspBody.querySelector("[data-pole-note]");if(x){const m=e.powered?"ONLINE — extending the HUB power grid by 13 m. Chain poles within 13 m of each other.":"OFFLINE — move within 13 m of a powered pole or 17 m of the HUB to join the grid.";x.textContent!==m&&(x.textContent=m)}const g=this.inspBody.querySelector("[data-pole-grid]");if(g){const m=c.consumers.filter(y=>y._powerSource).length,_=`${Math.round(c.draw)} / ${c.capacity} MW drawn · ${m} / ${c.consumers.length} machines connected.`;g.textContent!==_&&(g.textContent=_)}}const d=this.inspBody.querySelector("[data-prog]");if(d){const x=d.querySelector("i"),g=this.inspBody.querySelector('[data-note="prog"]');let m=0,_="";if(e.type==="miner"){const y=i.nodeById(e.nodeId);m=fo((e.progress||0)/1.9,0,1),e.status==="no_power"||e.status==="low_power"?_="No power — stay within 17 m of the HUB or place a powered Power Pole nearby.":e.status==="output_full"?_="Output buffer full — connect a conveyor to keep the Miner running.":y?_=`Mining ${le[y.type].name} · ${y.purity} node · next ore in ${Math.max(0,1.9-(e.progress||0)).toFixed(1)} s`:_="No resource node assigned. Recycle the Miner and place it on a glowing resource node."}else{let y=null;if(e.type==="smelter"?y=e.crafting?cn("smelter",e.recipeId):Fu(e)||Gn[0]:y=cn(e.type,e.recipeId),y){m=e.crafting?fo((e.progress||0)/y.time,0,1):0;const v=Object.entries(y.in).map(([T,A])=>`${A} ${le[T]?.name||T}`).join(" + "),w=Object.entries(y.out).map(([T,A])=>`${A} ${le[T]?.name||T}`).join(" + ");e.status==="no_power"||e.status==="low_power"?_="No power — connect within 17 m of the HUB or 13 m of a powered Power Pole.":e.status==="output_full"?_="Output buffer full — link a conveyor or clear space in the output buffer.":e.crafting?_=`${y.name}: ${v} → ${w} · ${Math.round(m*100)}%`:e.status==="wrong_input"?_=e.type==="smelter"?"Holding ore that cannot be smelted right now — check the input buffer.":`${y.name} needs ${v}. Feed it by hand below or link a conveyor.`:_=e.type==="smelter"?"Auto-smelts Iron Ore, Copper Ore or Limestone. Feed the input buffer or link a conveyor.":`${y.name} needs ${v} → ${w}. Feed it by hand below or link a conveyor.`}}x&&(x.style.width=`${(m*100).toFixed(1)}%`),g&&g.textContent!==_&&(g.textContent=_)}const p=this.inspBody.querySelector("[data-flows]");if(p){const x=i.state.belts.filter(_=>_.sourceId===e.id),g=i.state.belts.filter(_=>_.targetId===e.id);let m="";for(const _ of x){const y=i.machineById(_.targetId);m+=`<span><b>OUT →</b> ${y?y.id==="hub"?"HUB":Jt[y.type].short:"—"}${_.items.length?` · ${_.items.length} on belt`:""}</span>`}for(const _ of g){const y=i.machineById(_.sourceId);m+=`<span><b>IN ←</b> ${y?Jt[y.type].short:"—"}${_.items.length?` · ${_.items.length} on belt`:""}</span>`}m||(m="<span>No conveyor links yet.</span>"),m!==this._inspFlows&&(this._inspFlows=m,p.innerHTML=m)}}_ensureLabel(t,e){let i=this.labelEls.get(t);return i||(i=document.createElement("div"),i.className=`world-label ${e}`,i.innerHTML='<span class="wl-pill"><i class="wl-dot"></i><span class="wl-name"></span><span class="wl-sub"></span><span class="wl-status"></span></span>',i.style.display="none",i._sig="",this.labelLayer.appendChild(i),this.labelEls.set(t,i)),i}_setLabelText(t,e,i,s,r){const o=`${e}|${i}|${s}|${r||""}`;if(t._sig===o)return;t._sig=o,t._w=0,t._h=0,t.querySelector(".wl-name").textContent=e;const a=t.querySelector(".wl-sub");a.textContent=i||"",a.style.display=i?"":"none";const l=t.querySelector(".wl-status");l.textContent=s||"",l.style.display=s?"":"none",r&&t.style.setProperty("--c",r)}_placeLabel(t,e,i,s,r,o){const a=this.camera;if(!a){t.style.display="none";return}const l=e-a.position.x,c=i-a.position.y,h=s-a.position.z;if(l*l+c*c+h*h>3025){t.style.display="none";return}const u=this._v;if(u.set(e,i,s),u.project(a),u.z<-1||u.z>1||u.x<-1.15||u.x>1.15||u.y<-1.15||u.y>1.15){t.style.display="none";return}const f=(u.x*.5+.5)*r,d=(-u.y*.5+.5)*o;if(t.style.display!=="inline-flex"&&(t.style.display="inline-flex"),t._w||(t._w=t.offsetWidth||110,t._h=t.offsetHeight||24),f-t._w*.5<4||f+t._w*.5>r-4||d>o-4||d-t._h<4){t.style.display="none";return}t.style.transform=`translate3d(${f.toFixed(1)}px, ${d.toFixed(1)}px, 0) translate(-50%, -100%)`}updateWorldLabels(){const t=this.game;if(!this.labelLayer)return;if(!(t.started&&this.camera&&!this.sheet&&!this.victoryOpen)){for(const a of this.labelEls.values())a.style.display!=="none"&&(a.style.display="none");return}const i=window.innerWidth,s=window.innerHeight,r=new Set,o=t.mode==="build"&&t.ghostPlan?.node?t.ghostPlan.node.id:null;for(const a of t.world.nodes){const l=`node:${a.id}`;r.add(l);const c=this._ensureLabel(l,"node");if(t.nodeOccupied(a)){c.style.display!=="none"&&(c.style.display="none");continue}const h=le[a.type];h&&(this._setLabelText(c,h.name.toUpperCase(),(a.purity||"").toUpperCase(),"",Oh[a.type]||h.color),c.classList.toggle("target",a.id===o),this._placeLabel(c,a.x,a.y+3.45,a.z,i,s))}for(const a of t.state.buildings){const l=`b:${a.id}`;r.add(l);const c=this._ensureLabel(l,"bld"),h=Jt[a.type];if(!h)continue;const u=Qx[a.status]||"";c.classList.toggle("warn",nv.has(a.status)),c.classList.toggle("idle",a.status==="idle"||a.status==="no_input"||a.status==="storage");let f="#ffb05e",d=h.short;if(a.type==="miner"){const x=t.nodeById(a.nodeId);x&&(f=Oh[x.type]||"#7fdcff",d=`MINER · ${le[x.type]?.short||""}`)}this._setLabelText(c,d,"",u,f);const p=tv[a.type]||3.6;this._placeLabel(c,a.x,a.y+p,a.z,i,s)}{const l=this._ensureLabel("hub","bld hubdeliver"),c=t.mode==="build"&&t.state.tool==="conveyor",h=[1,2,4,5,8,11,12],u=As.some(p=>!t.state.crafted?.[p.id]&&(!p.unlocks?.length||p.unlocks.every(x=>!t.state.tools.includes(x)))&&t.canAfford(p.cost)),f=!t.state.freeplay&&(h.includes(t.state.stage)||u),d=t.mode!=="build"&&Math.hypot(t.player.x-t.hub.x,t.player.z-t.hub.z)<(f?34:19);c||d?(r.add("hub"),this._setLabelText(l,"HUB",c?"DELIVERY DOCK":"TAP TO FABRICATE","",f?"#ffb05e":"#7bf29a"),l.classList.toggle("target",c?!!t.linkSource:!!f),this._placeLabel(l,t.hub.x,t.hub.y+9.2,t.hub.z,i,s)):l.style.display!=="none"&&(l.style.display="none")}for(const[a,l]of[...this.labelEls])!r.has(a)&&a!=="hub"&&(l.remove(),this.labelEls.delete(a))}}class sv{constructor(){this.ctx=null,this.master=null,this.ambientGain=null,this.muted=!1;try{this.muted=localStorage.getItem("satisfy-muted")==="1"}catch{}this.ambientStarted=!1}unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(t)try{this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.42,this.master.connect(this.ctx.destination),this.startAmbient()}catch{this.ctx=null}}startAmbient(){if(!this.ctx||this.ambientStarted)return;this.ambientStarted=!0;const t=this.ctx,e=t.createGain();e.gain.value=0,e.connect(this.master),e.gain.linearRampToValueAtTime(.55,t.currentTime+3),this.ambientGain=e;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=420,i.Q.value=.6,i.connect(e),[55,82.4,110,164.8].forEach((d,p)=>{const x=t.createOscillator();x.type=p%2?"triangle":"sine",x.frequency.value=d;const g=t.createGain();g.gain.value=[.11,.07,.055,.03][p];const m=t.createOscillator();m.frequency.value=.05+p*.023;const _=t.createGain();_.gain.value=g.gain.value*.55,m.connect(_),_.connect(g.gain),x.connect(g),g.connect(i),x.start(),m.start()});const r=t.sampleRate*4,o=t.createBuffer(1,r,t.sampleRate),a=o.getChannelData(0);for(let d=0;d<r;d++)a[d]=Math.random()*2-1;const l=t.createBufferSource();l.buffer=o,l.loop=!0;const c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=520,c.Q.value=.7;const h=t.createGain();h.gain.value=.035,l.connect(c),c.connect(h),h.connect(e),l.start();const u=[329.6,392,493.9,659.3,587.3,493.9,392,293.7];let f=0;this.motif=setInterval(()=>{if(this.muted||!this.ctx||this.ctx.state!=="running")return;if(Math.random()<.35){f++;return}const d=u[f%u.length];f++;const p=t.createOscillator();p.type="sine",p.frequency.value=d;const x=t.createGain();x.gain.value=0;const g=t.currentTime;x.gain.linearRampToValueAtTime(.028,g+.25),x.gain.exponentialRampToValueAtTime(1e-4,g+2.2),p.connect(x),x.connect(this.ambientGain),p.start(g),p.stop(g+2.4)},2400)}setMuted(t){this.muted=!!t;try{localStorage.setItem("satisfy-muted",this.muted?"1":"0")}catch{}this.master&&this.ctx&&(this.master.gain.cancelScheduledValues(this.ctx.currentTime),this.master.gain.linearRampToValueAtTime(this.muted?0:.42,this.ctx.currentTime+.15))}toggleMute(){return this.setMuted(!this.muted),this.muted}tone(t,e,{type:i="sine",gain:s=.12,delay:r=0,freqEnd:o=null,attack:a=.008}={}){if(!this.ctx||this.muted)return;const l=this.ctx,c=l.currentTime+r,h=l.createOscillator();h.type=i,h.frequency.setValueAtTime(t,c),o&&h.frequency.exponentialRampToValueAtTime(Math.max(20,o),c+e);const u=l.createGain();u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(s,c+a),u.gain.exponentialRampToValueAtTime(1e-4,c+e),h.connect(u),u.connect(this.master),h.start(c),h.stop(c+e+.03)}noiseBurst(t,{gain:e=.12,delay:i=0,freq:s=900,q:r=.8,type:o="bandpass"}={}){if(!this.ctx||this.muted)return;const a=this.ctx,l=a.currentTime+i,c=Math.max(.05,t)*a.sampleRate,h=a.createBuffer(1,Math.ceil(c),a.sampleRate),u=h.getChannelData(0);for(let x=0;x<c;x++)u[x]=(Math.random()*2-1)*(1-x/c);const f=a.createBufferSource();f.buffer=h;const d=a.createBiquadFilter();d.type=o,d.frequency.value=s,d.Q.value=r;const p=a.createGain();p.gain.value=e,f.connect(d),d.connect(p),p.connect(this.master),f.start(l)}play(t){if(!(!this.ctx||this.muted))switch(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),t){case"click":this.tone(620,.05,{type:"triangle",gain:.07,freqEnd:760});break;case"select":this.tone(440,.07,{type:"triangle",gain:.08,freqEnd:660});break;case"open":this.tone(300,.1,{type:"triangle",gain:.09,freqEnd:480}),this.tone(600,.12,{type:"sine",gain:.06,delay:.06,freqEnd:900});break;case"close":this.tone(480,.1,{type:"triangle",gain:.08,freqEnd:260});break;case"rotate":this.tone(330,.045,{type:"square",gain:.045,freqEnd:240});break;case"place":this.tone(96,.22,{type:"sine",gain:.32,freqEnd:46}),this.noiseBurst(.16,{gain:.14,freq:700,q:.6}),this.tone(740,.1,{type:"triangle",gain:.07,delay:.04,freqEnd:1080}),this.tone(1110,.14,{type:"sine",gain:.045,delay:.1});break;case"belt":for(let e=0;e<4;e++)this.tone(180+e*22,.05,{type:"square",gain:.045,delay:e*.055});this.tone(523,.14,{type:"triangle",gain:.07,delay:.24});break;case"link":this.tone(660,.12,{type:"sine",gain:.1}),this.tone(880,.16,{type:"sine",gain:.09,delay:.08}),this.tone(1320,.2,{type:"sine",gain:.06,delay:.16});break;case"error":this.tone(160,.11,{type:"sawtooth",gain:.07}),this.tone(120,.16,{type:"sawtooth",gain:.07,delay:.1});break;case"feed":this.tone(420,.06,{type:"triangle",gain:.08,freqEnd:560});break;case"mine":this.noiseBurst(.07,{gain:.035,freq:1250+Math.random()*500,q:1.4}),this.tone(150+Math.random()*24,.05,{type:"square",gain:.028,freqEnd:95});break;case"mineHit":this.noiseBurst(.16,{gain:.11,freq:780,q:.7}),this.tone(620,.12,{type:"triangle",gain:.085,freqEnd:980}),this.tone(310,.1,{type:"sine",gain:.06,freqEnd:210});break;case"craft":this.tone(293.7,.1,{type:"triangle",gain:.075}),this.tone(440,.11,{type:"triangle",gain:.075,delay:.07}),this.tone(587.3,.14,{type:"triangle",gain:.08,delay:.14}),this.tone(880,.26,{type:"sine",gain:.07,delay:.21}),this.noiseBurst(.2,{gain:.055,freq:2100,q:1.6,delay:.18});break;case"recipe":this.tone(500,.05,{type:"triangle",gain:.07}),this.tone(700,.07,{type:"triangle",gain:.06,delay:.05});break;case"delivery":this.tone(659,.18,{type:"sine",gain:.11}),this.tone(988,.26,{type:"sine",gain:.085,delay:.09}),this.noiseBurst(.25,{gain:.05,freq:2600,q:2});break;case"demolish":this.noiseBurst(.3,{gain:.2,freq:420,q:.5}),this.tone(170,.28,{type:"sawtooth",gain:.11,freqEnd:52});break;case"refund":this.tone(880,.08,{type:"triangle",gain:.07}),this.tone(1175,.12,{type:"triangle",gain:.06,delay:.06});break;case"jump":this.tone(290,.13,{type:"sine",gain:.1,freqEnd:560}),this.noiseBurst(.12,{gain:.045,freq:1800,q:1});break;case"land":this.tone(90,.1,{type:"sine",gain:.16,freqEnd:55}),this.noiseBurst(.08,{gain:.06,freq:500});break;case"objective":{[523.25,659.25,783.99,1046.5].forEach((i,s)=>this.tone(i,.3,{type:"triangle",gain:.09,delay:s*.09})),this.tone(261.6,.55,{type:"sine",gain:.07,delay:.27});break}case"victory":{[392,523.25,659.25,783.99,1046.5,1318.5].forEach((i,s)=>{this.tone(i,.5,{type:"triangle",gain:.1,delay:s*.12}),this.tone(i/2,.55,{type:"sine",gain:.07,delay:s*.12})}),this.noiseBurst(1.2,{gain:.06,freq:1200,q:.4,delay:.1}),this.tone(130.8,1.6,{type:"sine",gain:.12,delay:.5});break}}}}const Cn=document.getElementById("scene");let sn;try{sn=new O1({canvas:Cn,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch(n){console.error("WebGL unavailable",n);const t=document.getElementById("start-foot");throw t&&(t.textContent="WEBGL UNAVAILABLE — ENABLE HARDWARE ACCELERATION"),n}sn.setClearColor(9421538,1);sn.shadowMap.enabled=!0;sn.shadowMap.type=Ol;sn.toneMapping=Fl;sn.toneMappingExposure=1.02;sn.outputColorSpace=Ye;let mr=!1;try{const n=sn.getContext(),t=n.getExtension("WEBGL_debug_renderer_info"),e=String(t?n.getParameter(t.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER)||"");mr=/swiftshader|llvmpipe|software|basic render/i.test(e)}catch{}const rv=window.matchMedia?.("(pointer: coarse)")?.matches||!1,Gu="satisfy-graphics-v1",Rs={low:{label:"LOW",renderScale:.72,maxDpr:1.25,shadows:!1,softShadows:!1,shadowSize:1024,bloom:!1,bloomStrength:0,msaa:0},medium:{label:"MEDIUM",renderScale:.88,maxDpr:1.6,shadows:!0,softShadows:!1,shadowSize:1024,bloom:!0,bloomStrength:.24,msaa:2},high:{label:"HIGH",renderScale:1,maxDpr:2,shadows:!0,softShadows:!0,shadowSize:2048,bloom:!0,bloomStrength:.36,msaa:4}};function ov(){try{const n=localStorage.getItem(Gu);if(n&&Rs[n])return n}catch{}return mr?"low":rv?"medium":"high"}let gr=ov();const xr=new id,fe=new En(56,1,.1,1100),zo=px(xr,sn,{lowPower:mr}),Se=new Hu({scene:xr,world:zo,camera:fe,domElement:Cn}),vr=new sv,Ce=new iv({game:Se,audio:vr});Ce.camera=fe;Ce.init();const Be={composer:null,bloom:null,renderPass:null,outputPass:null,pixelRatio:1};function Vu(){const n=Rs[gr]||Rs.high,t=Math.min(window.devicePixelRatio||1,n.maxDpr),e=mr?Math.min(n.renderScale,.88):n.renderScale;return Math.max(.55,t*e)}{const n=Rs[gr],t=Vu(),e=new Rn(1,1,{type:Vn,samples:mr?0:n.msaa});Be.pixelRatio=t,Be.composer=new G1(sn,e),Be.composer.setPixelRatio(t),Be.renderPass=new V1(xr,fe),Be.bloom=new Ts(new rt(window.innerWidth,window.innerHeight),n.bloomStrength,.55,.92),Be.bloom.enabled=n.bloom,Be.outputPass=new X1,Be.composer.addPass(Be.renderPass),Be.composer.addPass(Be.bloom),Be.composer.addPass(Be.outputPass)}function Os(){const n=Math.max(1,window.innerWidth),t=Math.max(1,window.innerHeight),e=Vu();Be.pixelRatio=e,sn.setPixelRatio(e),sn.setSize(n,t,!1),Be.composer.setPixelRatio(e),Be.composer.setSize(n,t),Dl=fe.aspect<.72?70:fe.aspect<1.05?62:54,fe.aspect=n/t,fe.updateProjectionMatrix()}let Dl=56;Os();window.addEventListener("resize",Os);window.addEventListener("orientationchange",()=>window.setTimeout(Os,120));window.visualViewport&&window.visualViewport.addEventListener("resize",Os);window.addEventListener("pageshow",Os);function fr(n,t={}){if(!Rs[n])return;gr=n;const e=Rs[n],i=`${e.shadows}|${e.softShadows}`,s=fr._shadowSig;if(sn.shadowMap.enabled=e.shadows,sn.shadowMap.type=e.softShadows?Ol:Nl,s&&s!==i&&xr.traverse(r=>{if(!r.material)return;const o=Array.isArray(r.material)?r.material:[r.material];for(const a of o)a.needsUpdate=!0}),fr._shadowSig=i,zo.setQuality(n),Be.bloom.enabled=e.bloom,Be.bloom.strength=e.bloomStrength,Os(),t.save!==!1)try{localStorage.setItem(Gu,n)}catch{}Ce.setQuality?.(n)}fr(gr,{save:!1});Ce.onQualityChange=n=>fr(n,{save:!0});function av(){if(!window.matchMedia?.("(pointer: coarse)").matches)return;const n=()=>{try{const t=window.screen?.orientation?.lock?.("landscape");t&&t.catch&&t.catch(()=>{})}catch{}};try{const t=document.documentElement;if(!document.fullscreenElement&&t.requestFullscreen){const e=t.requestFullscreen({navigationUI:"hide"});e&&e.then?e.then(n).catch(n):n()}else n()}catch{n()}}document.getElementById("start-btn")?.addEventListener("click",av);const Ft={yaw:0,lookPitch:0,buildPitch:.9,tx:0,ty:3.4,tz:0,exploreZoom:1,buildZoom:1,booted:!1,mode:"intro",bobPhase:0},Fh=1.68,ri=new I,ni=new I,Hi=(n,t,e)=>Math.max(t,Math.min(e,n));function lv(n){const t=.8+n*.02+Math.sin(n*.06)*.12,e=16.5,i=Math.sin(t)*e,s=Math.cos(t)*e,r=ze(i,s),o=Math.max(r+3.4,6.4)+Math.sin(n*.32)*.2;fe.position.set(i,o,s);const a=fe.aspect>1.05?4.4:0,l=Math.cos(t),c=-Math.sin(t);ri.set(-l*a,3.4,-c*a),fe.lookAt(ri),Ft.tx=ri.x,Ft.ty=ri.y,Ft.tz=ri.z,Ft.mode="intro"}function cv(n,t){if(!Ce.started){lv(t);return}const e=Ft.mode,i=Se,s=i.mode!=="build",r=Math.sin(Ft.yaw),o=-Math.cos(Ft.yaw);if(s){const _=i.player,y=_.grounded?Math.min(1,(_.speed||0)/5.5):0;Ft.bobPhase+=n*(6.4+y*5.8)*y;const v=Math.sin(Ft.bobPhase*2)*.034*y,w=Math.cos(Ft.bobPhase)*.024*y,T=Math.cos(Ft.yaw),A=Math.sin(Ft.yaw);if(ni.set(_.x+T*w,_.y+Fh+v,_.z+A*w),!Ft.booted||e==="intro")Ft.booted=!0,fe.position.copy(ni);else{const L=1-Math.exp(-n*(e==="explore"?24:9));fe.position.lerp(ni,L)}Ft.mode="explore",Ft.lookPitch=Hi(Ft.lookPitch,-.72,.85);const C=Math.cos(Ft.lookPitch),b=Math.sin(Ft.lookPitch);ri.set(fe.position.x+r*C,fe.position.y+b,fe.position.z+o*C);const M=Dl*Ft.exploreZoom;Math.abs(fe.fov-M)>.01&&(fe.fov+=(M-fe.fov)*(1-Math.exp(-n*10)),fe.updateProjectionMatrix()),fe.lookAt(ri);return}const a=i.cursor,l=a.x,c=i.heightAt(a.x,a.z)+.9,h=a.z,u=(fe.aspect<.72?25:fe.aspect<1.1?23:21)*Ft.buildZoom;Ft.booted||(Ft.booted=!0),e!=="build"&&(Ft.tx=i.player.x,Ft.ty=i.player.y+Fh*.7,Ft.tz=i.player.z,Ft.dist=7.5,Ft.buildPitch=.68),Ft.mode="build";const f=1-Math.exp(-n*6.5);Ft.tx+=(l-Ft.tx)*f,Ft.ty+=(c-Ft.ty)*f,Ft.tz+=(h-Ft.tz)*f,Ft.dist+=(u-Ft.dist)*(1-Math.exp(-n*5.5));const d=Hi(Ft.buildPitch,.42,1.32),p=Math.cos(d),x=Math.sin(d);ri.set(Ft.tx,Ft.ty,Ft.tz),ni.set(Ft.tx-r*Ft.dist*p,Ft.ty+Ft.dist*x,Ft.tz-o*Ft.dist*p);const g=ze(ni.x,ni.z)+.55;ni.y<g&&(ni.y=g),fe.position.lerp(ni,1-Math.exp(-n*(e==="build"?8.5:5.5)));const m=Dl;Math.abs(fe.fov-m)>.01&&(fe.fov+=(m-fe.fov)*(1-Math.exp(-n*10)),fe.updateProjectionMatrix()),fe.lookAt(ri)}const wn=new Set,hv=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);function uv(n){if(!n)return!1;const t=n.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||n.isContentEditable}window.addEventListener("pointerdown",()=>vr.unlock(),{passive:!0});window.addEventListener("keydown",n=>{if(uv(n.target))return;vr.unlock();const t=n.code;if(t==="Escape"){if(Ce.handleEscape()){n.preventDefault();return}Ce.started&&Se.mode==="build"&&(Se.enterExplore(),n.preventDefault());return}if(!Ce.started){t==="Enter"&&(Ce.startGame(),n.preventDefault());return}if(!Ce.isBlocked()){if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(t)&&n.preventDefault(),document.activeElement&&document.activeElement.tagName==="BUTTON")try{document.activeElement.blur()}catch{}if(t==="KeyB"){if(n.repeat)return;Se.mode==="build"?Se.enterExplore():Se.enterBuild()}else if(t==="KeyR"){if(n.repeat)return;Se.mode==="build"&&Se.rotateGhost()}else if(t==="KeyF"){if(n.repeat)return;Se.mode==="build"&&Se.placeGhost()}else if(t==="Space"||t==="KeyJ"){if(n.repeat)return;Se.jumpPlayer()}else t==="KeyQ"?Ft.yaw+=.13:t==="KeyE"?Ft.yaw-=.13:t==="KeyM"&&(n.repeat||Se.beginMiningHold());(hv.has(t)||t==="Space")&&wn.add(t)}});window.addEventListener("keyup",n=>{wn.delete(n.code),n.code==="KeyM"&&Se.endMiningHold()});window.addEventListener("blur",()=>{wn.clear(),Se.endMiningHold()});document.addEventListener("visibilitychange",()=>{document.hidden&&(wn.clear(),Se.endMiningHold())});const we={id:null,lastX:0,lastY:0,startX:0,startY:0,moved:!1,t0:0};Cn.addEventListener("pointerdown",n=>{if(vr.unlock(),!(!Ce.started||Ce.isBlocked())&&we.id===null&&!(n.pointerType==="mouse"&&n.button!==0)){we.id=n.pointerId,we.lastX=we.startX=n.clientX,we.lastY=we.startY=n.clientY,we.moved=!1,we.t0=performance.now();try{Cn.setPointerCapture(n.pointerId)}catch{}}});Cn.addEventListener("pointermove",n=>{if(n.pointerId!==we.id)return;const t=n.clientX-we.lastX,e=n.clientY-we.lastY;if(we.lastX=n.clientX,we.lastY=n.clientY,!we.moved&&Math.hypot(n.clientX-we.startX,n.clientY-we.startY)>7&&(we.moved=!0),!we.moved)return;const i=n.pointerType==="mouse"?.0042:.0058;Ft.yaw+=t*i,Se.mode==="build"?Ft.buildPitch=Hi(Ft.buildPitch-e*.0035,.48,1.3):Ft.lookPitch=Hi(Ft.lookPitch-e*.0035,-.72,.85),n.preventDefault()});function Wu(n){if(n.pointerId!==we.id)return;const t=!we.moved&&performance.now()-we.t0<600,e=n.clientX,i=n.clientY;we.id=null;try{Cn.releasePointerCapture(n.pointerId)}catch{}t&&n.type==="pointerup"&&Ce.started&&!Ce.isBlocked()&&Se.handleTap(e,i)}Cn.addEventListener("pointerup",Wu);Cn.addEventListener("pointercancel",Wu);Cn.addEventListener("lostpointercapture",n=>{n.pointerId===we.id&&(we.id=null)});Cn.addEventListener("wheel",n=>{if(!Ce.started||Ce.isBlocked())return;n.preventDefault();const t=Math.exp(Hi(n.deltaY,-140,140)*.0012);Se.mode==="build"?Ft.buildZoom=Hi(Ft.buildZoom*t,.62,1.35):Ft.exploreZoom=Hi(Ft.exploreZoom*t,.78,1.3)},{passive:!1});Cn.addEventListener("contextmenu",n=>n.preventDefault());Cn.addEventListener("webglcontextlost",n=>n.preventDefault());let kh=performance.now(),ps=0;function fv(n){const t=typeof n=="number"?n:performance.now();let i=(t-kh)/1e3;kh=t,i>0||(i=.016),i>.05&&(i=.05),ps+=i;const s=!Ce.started||Ce.isBlocked();if(s)Se.updateAmbient(i,ps);else{let r=Ce.joy.x,o=Ce.joy.y;(wn.has("KeyD")||wn.has("ArrowRight"))&&(r+=1),(wn.has("KeyA")||wn.has("ArrowLeft"))&&(r-=1),(wn.has("KeyW")||wn.has("ArrowUp"))&&(o+=1),(wn.has("KeyS")||wn.has("ArrowDown"))&&(o-=1),Se.mode==="build"?Se.updateBuildCursor(i,r,o,Ft.yaw):Se.updatePlayer(i,r,o,Ft.yaw,ps),Se.update(i)}cv(i,ps),Se.updateGuide(s?-1:ps),zo.update(i,ps,fe),Ce.started&&Ce.updateWorldLabels(),Be.composer.render()}sn.setAnimationLoop(fv);window.__satisfy={game:Se,ui:Ce,audio:vr,camera:fe,renderer:sn,world:zo,cam:Ft,scene:xr,post:Be,get quality(){return gr},setQuality:n=>fr(n,{save:!0})};
