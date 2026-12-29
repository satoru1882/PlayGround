(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const bl="180",Vh=0,oc=1,Gh=2,Pu=1,Iu=2,ti=3,gi=0,on=1,ze=2,ii=0,ds=1,In=2,ac=3,lc=4,Wh=5,Ii=100,Xh=101,qh=102,$h=103,Yh=104,jh=200,Kh=201,Zh=202,Jh=203,Sa=204,ba=205,Qh=206,tf=207,ef=208,nf=209,sf=210,rf=211,of=212,af=213,lf=214,Ea=0,wa=1,Ta=2,_s=3,Aa=4,Ca=5,Ra=6,Pa=7,Lu=0,cf=1,uf=2,pi=0,Du=1,Uu=2,Nu=3,El=4,Ou=5,Fu=6,Bu=7,zu=300,vs=301,xs=302,uo=303,Ia=304,So=306,ho=1e3,Di=1001,La=1002,mn=1003,hf=1004,ur=1005,Fn=1006,Po=1007,Ui=1008,Vn=1009,ku=1010,Hu=1011,Ks=1012,wl=1013,Fi=1014,Bn=1015,Hn=1016,Tl=1017,Al=1018,Zs=1020,Vu=35902,Gu=35899,Wu=1021,Xu=1022,Pn=1023,Js=1026,Qs=1027,Cl=1028,Rl=1029,qu=1030,Pl=1031,Il=1033,no=33776,io=33777,so=33778,ro=33779,Da=35840,Ua=35841,Na=35842,Oa=35843,Fa=36196,Ba=37492,za=37496,ka=37808,Ha=37809,Va=37810,Ga=37811,Wa=37812,Xa=37813,qa=37814,$a=37815,Ya=37816,ja=37817,Ka=37818,Za=37819,Ja=37820,Qa=37821,tl=36492,el=36494,nl=36495,il=36283,sl=36284,rl=36285,ol=36286,ff=3200,df=3201,$u=0,pf=1,ei="",Xe="srgb",ys="srgb-linear",fo="linear",pe="srgb",Xi=7680,cc=519,mf=512,gf=513,_f=514,Yu=515,vf=516,xf=517,yf=518,Mf=519,al=35044,uc="300 es",zn=2e3,po=2001;class Es{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Io=Math.PI/180,ll=180/Math.PI;function si(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]).toLowerCase()}function se(n,t,e){return Math.max(t,Math.min(e,n))}function Sf(n,t){return(n%t+t)%t}function Lo(n,t,e){return(1-e)*n+e*t}function On(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ve(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class st{constructor(t=0,e=0){st.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ki{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3];const f=r[o+0],d=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=_;return}if(h!==_||l!==f||c!==d||u!==m){let g=1-a;const p=l*f+c*d+u*m+h*_,x=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const E=Math.sqrt(y),T=Math.atan2(E,p*x);g=Math.sin(g*T)/E,a=Math.sin(a*T)/E}const v=a*x;if(l=l*g+f*v,c=c*g+d*v,u=u*g+m*v,h=h*g+_*v,g===1-a){const E=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=E,c*=E,u*=E,h*=E}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+u*h+l*d-c*f,t[e+1]=l*m+u*f+c*h-a*d,t[e+2]=c*m+u*d+a*f-l*h,t[e+3]=u*m-a*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),f=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"YZX":this._x=f*u*h+c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h-f*d*m;break;case"XZY":this._x=f*u*h-c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=i+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>h){const d=2*Math.sqrt(1+i-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){const d=2*Math.sqrt(1+a-i-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,i=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),u=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Do.copy(this).projectOnVector(t),this.sub(Do)}reflect(t){return this.sub(Do.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Do=new R,hc=new ki;class ee{constructor(t,e,i,s,r,o,a,l,c){ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],m=i[8],_=s[0],g=s[3],p=s[6],x=s[1],y=s[4],v=s[7],E=s[2],T=s[5],C=s[8];return r[0]=o*_+a*x+l*E,r[3]=o*g+a*y+l*T,r[6]=o*p+a*v+l*C,r[1]=c*_+u*x+h*E,r[4]=c*g+u*y+h*T,r[7]=c*p+u*v+h*C,r[2]=f*_+d*x+m*E,r[5]=f*g+d*y+m*T,r[8]=f*p+d*v+m*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,m=e*h+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=h*_,t[1]=(s*c-u*i)*_,t[2]=(a*i-s*o)*_,t[3]=f*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Uo.makeScale(t,e)),this}rotate(t){return this.premultiply(Uo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Uo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Uo=new ee;function ju(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function mo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function bf(){const n=mo("canvas");return n.style.display="block",n}const fc={};function tr(n){n in fc||(fc[n]=!0,console.warn(n))}function Ef(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const dc=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pc=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wf(){const n={enabled:!0,workingColorSpace:ys,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pe&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ei?fo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return tr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return tr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ys]:{primaries:t,whitePoint:i,transfer:fo,toXYZ:dc,fromXYZ:pc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:i,transfer:pe,toXYZ:dc,fromXYZ:pc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),n}const ae=wf();function ri(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ps(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let qi;class Tf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{qi===void 0&&(qi=mo("canvas")),qi.width=t.width,qi.height=t.height;const s=qi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=qi}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=mo("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ri(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ri(e[i]/255)*255):e[i]=ri(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Af=0;class Ll{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=si(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(No(s[o].image)):r.push(No(s[o]))}else r=No(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function No(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Tf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Cf=0;const Oo=new R;class Je extends Es{constructor(t=Je.DEFAULT_IMAGE,e=Je.DEFAULT_MAPPING,i=Di,s=Di,r=Fn,o=Ui,a=Pn,l=Vn,c=Je.DEFAULT_ANISOTROPY,u=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=si(),this.name="",this.source=new Ll(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Oo).x}get height(){return this.source.getSize(Oo).y}get depth(){return this.source.getSize(Oo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ho:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case La:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ho:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case La:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=zu;Je.DEFAULT_ANISOTROPY=1;class De{constructor(t=0,e=0,i=0,s=1){De.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,v=(d+1)/2,E=(p+1)/2,T=(u+f)/4,C=(h+_)/4,D=(m+g)/4;return y>v&&y>E?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=T/i,r=C/i):v>E?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=T/s,r=D/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=C/r,s=D/r),this.set(i,s,r,e),this}let x=Math.sqrt((g-m)*(g-m)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(h-_)/x,this.z=(f-u)/x,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Rf extends Es{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new Je(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ll(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class En extends Rf{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Ku extends Je{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Pf extends Je{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hi{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,An):An.fromBufferAttribute(r,o),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),hr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),hr.copy(i.boundingBox)),hr.applyMatrix4(t.matrixWorld),this.union(hr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ds),fr.subVectors(this.max,Ds),$i.subVectors(t.a,Ds),Yi.subVectors(t.b,Ds),ji.subVectors(t.c,Ds),li.subVectors(Yi,$i),ci.subVectors(ji,Yi),yi.subVectors($i,ji);let e=[0,-li.z,li.y,0,-ci.z,ci.y,0,-yi.z,yi.y,li.z,0,-li.x,ci.z,0,-ci.x,yi.z,0,-yi.x,-li.y,li.x,0,-ci.y,ci.x,0,-yi.y,yi.x,0];return!Fo(e,$i,Yi,ji,fr)||(e=[1,0,0,0,1,0,0,0,1],!Fo(e,$i,Yi,ji,fr))?!1:(dr.crossVectors(li,ci),e=[dr.x,dr.y,dr.z],Fo(e,$i,Yi,ji,fr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Yn=[new R,new R,new R,new R,new R,new R,new R,new R],An=new R,hr=new Hi,$i=new R,Yi=new R,ji=new R,li=new R,ci=new R,yi=new R,Ds=new R,fr=new R,dr=new R,Mi=new R;function Fo(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Mi.fromArray(n,r);const a=s.x*Math.abs(Mi.x)+s.y*Math.abs(Mi.y)+s.z*Math.abs(Mi.z),l=t.dot(Mi),c=e.dot(Mi),u=i.dot(Mi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const If=new Hi,Us=new R,Bo=new R;class Vi{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):If.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Us.subVectors(t,this.center);const e=Us.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Us,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Us.copy(t.center).add(Bo)),this.expandByPoint(Us.copy(t.center).sub(Bo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const jn=new R,zo=new R,pr=new R,ui=new R,ko=new R,mr=new R,Ho=new R;class bo{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(jn.copy(this.origin).addScaledVector(this.direction,e),jn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){zo.copy(t).add(e).multiplyScalar(.5),pr.copy(e).sub(t).normalize(),ui.copy(this.origin).sub(zo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(pr),a=ui.dot(this.direction),l=-ui.dot(pr),c=ui.lengthSq(),u=Math.abs(1-o*o);let h,f,d,m;if(u>0)if(h=o*l-a,f=o*a-l,m=r*u,h>=0)if(f>=-m)if(f<=m){const _=1/u;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(zo).addScaledVector(pr,f),d}intersectSphere(t,e){jn.subVectors(t.center,this.origin);const i=jn.dot(this.direction),s=jn.dot(jn)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,jn)!==null}intersectTriangle(t,e,i,s,r){ko.subVectors(e,t),mr.subVectors(i,t),Ho.crossVectors(ko,mr);let o=this.direction.dot(Ho),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ui.subVectors(this.origin,t);const l=a*this.direction.dot(mr.crossVectors(ui,mr));if(l<0)return null;const c=a*this.direction.dot(ko.cross(ui));if(c<0||l+c>o)return null;const u=-a*ui.dot(Ho);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ge{constructor(t,e,i,s,r,o,a,l,c,u,h,f,d,m,_,g){ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,u,h,f,d,m,_,g)}set(t,e,i,s,r,o,a,l,c,u,h,f,d,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ge().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Ki.setFromMatrixColumn(t,0).length(),r=1/Ki.setFromMatrixColumn(t,1).length(),o=1/Ki.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=o*u,d=o*h,m=a*u,_=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+m*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*u,d=l*h,m=c*u,_=c*h;e[0]=f+_*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-m,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*u,d=l*h,m=c*u,_=c*h;e[0]=f-_*a,e[4]=-o*h,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*u,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*u,d=o*h,m=a*u,_=a*h;e[0]=l*u,e[4]=m*c-d,e[8]=f*c+_,e[1]=l*h,e[5]=_*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,m=a*l,_=a*c;e[0]=l*u,e[4]=_-f*h,e[8]=m*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*h+m,e[10]=f-_*h}else if(t.order==="XZY"){const f=o*l,d=o*c,m=a*l,_=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+_,e[5]=o*u,e[9]=d*h-m,e[2]=m*h-d,e[6]=a*u,e[10]=_*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lf,t,Df)}lookAt(t,e,i){const s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),hi.crossVectors(i,dn),hi.lengthSq()===0&&(Math.abs(i.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),hi.crossVectors(i,dn)),hi.normalize(),gr.crossVectors(dn,hi),s[0]=hi.x,s[4]=gr.x,s[8]=dn.x,s[1]=hi.y,s[5]=gr.y,s[9]=dn.y,s[2]=hi.z,s[6]=gr.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],m=i[2],_=i[6],g=i[10],p=i[14],x=i[3],y=i[7],v=i[11],E=i[15],T=s[0],C=s[4],D=s[8],b=s[12],S=s[1],I=s[5],B=s[9],V=s[13],K=s[2],G=s[6],q=s[10],P=s[14],U=s[3],Y=s[7],Q=s[11],J=s[15];return r[0]=o*T+a*S+l*K+c*U,r[4]=o*C+a*I+l*G+c*Y,r[8]=o*D+a*B+l*q+c*Q,r[12]=o*b+a*V+l*P+c*J,r[1]=u*T+h*S+f*K+d*U,r[5]=u*C+h*I+f*G+d*Y,r[9]=u*D+h*B+f*q+d*Q,r[13]=u*b+h*V+f*P+d*J,r[2]=m*T+_*S+g*K+p*U,r[6]=m*C+_*I+g*G+p*Y,r[10]=m*D+_*B+g*q+p*Q,r[14]=m*b+_*V+g*P+p*J,r[3]=x*T+y*S+v*K+E*U,r[7]=x*C+y*I+v*G+E*Y,r[11]=x*D+y*B+v*q+E*Q,r[15]=x*b+y*V+v*P+E*J,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*l*h-s*c*h-r*a*f+i*c*f+s*a*d-i*l*d)+_*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*u-r*l*u)+g*(+e*c*h-e*a*d-r*o*h+i*o*d+r*a*u-i*c*u)+p*(-s*a*u-e*l*h+e*a*f+s*o*h-i*o*f+i*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],m=t[12],_=t[13],g=t[14],p=t[15],x=h*g*c-_*f*c+_*l*d-a*g*d-h*l*p+a*f*p,y=m*f*c-u*g*c-m*l*d+o*g*d+u*l*p-o*f*p,v=u*_*c-m*h*c+m*a*d-o*_*d-u*a*p+o*h*p,E=m*h*l-u*_*l-m*a*f+o*_*f+u*a*g-o*h*g,T=e*x+i*y+s*v+r*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return t[0]=x*C,t[1]=(_*f*r-h*g*r-_*s*d+i*g*d+h*s*p-i*f*p)*C,t[2]=(a*g*r-_*l*r+_*s*c-i*g*c-a*s*p+i*l*p)*C,t[3]=(h*l*r-a*f*r-h*s*c+i*f*c+a*s*d-i*l*d)*C,t[4]=y*C,t[5]=(u*g*r-m*f*r+m*s*d-e*g*d-u*s*p+e*f*p)*C,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*C,t[7]=(o*f*r-u*l*r+u*s*c-e*f*c-o*s*d+e*l*d)*C,t[8]=v*C,t[9]=(m*h*r-u*_*r-m*i*d+e*_*d+u*i*p-e*h*p)*C,t[10]=(o*_*r-m*a*r+m*i*c-e*_*c-o*i*p+e*a*p)*C,t[11]=(u*a*r-o*h*r-u*i*c+e*h*c+o*i*d-e*a*d)*C,t[12]=E*C,t[13]=(u*_*s-m*h*s+m*i*f-e*_*f-u*i*g+e*h*g)*C,t[14]=(m*a*s-o*_*s-m*i*l+e*_*l+o*i*g-e*a*g)*C,t[15]=(o*h*s-u*a*s+u*i*l-e*h*l-o*i*f+e*a*f)*C,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,m=r*h,_=o*u,g=o*h,p=a*h,x=l*c,y=l*u,v=l*h,E=i.x,T=i.y,C=i.z;return s[0]=(1-(_+p))*E,s[1]=(d+v)*E,s[2]=(m-y)*E,s[3]=0,s[4]=(d-v)*T,s[5]=(1-(f+p))*T,s[6]=(g+x)*T,s[7]=0,s[8]=(m+y)*C,s[9]=(g-x)*C,s[10]=(1-(f+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Ki.set(s[0],s[1],s[2]).length();const o=Ki.set(s[4],s[5],s[6]).length(),a=Ki.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Cn.copy(this);const c=1/r,u=1/o,h=1/a;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=u,Cn.elements[5]*=u,Cn.elements[6]*=u,Cn.elements[8]*=h,Cn.elements[9]*=h,Cn.elements[10]*=h,e.setFromRotationMatrix(Cn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=zn,l=!1){const c=this.elements,u=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s);let m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===zn)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===po)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=zn,l=!1){const c=this.elements,u=2/(e-t),h=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s);let m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===zn)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===po)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ki=new R,Cn=new ge,Lf=new R(0,0,0),Df=new R(1,1,1),hi=new R,gr=new R,dn=new R,mc=new ge,gc=new ki;class Gn{constructor(t=0,e=0,i=0,s=Gn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return mc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gc.setFromEuler(this),this.setFromQuaternion(gc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gn.DEFAULT_ORDER="XYZ";class Dl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Uf=0;const _c=new R,Zi=new ki,Kn=new ge,_r=new R,Ns=new R,Nf=new R,Of=new ki,vc=new R(1,0,0),xc=new R(0,1,0),yc=new R(0,0,1),Mc={type:"added"},Ff={type:"removed"},Ji={type:"childadded",child:null},Vo={type:"childremoved",child:null};class Ae extends Es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ae.DEFAULT_UP.clone();const t=new R,e=new Gn,i=new ki,s=new R(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new ee}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=Ae.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.premultiply(Zi),this}rotateX(t){return this.rotateOnAxis(vc,t)}rotateY(t){return this.rotateOnAxis(xc,t)}rotateZ(t){return this.rotateOnAxis(yc,t)}translateOnAxis(t,e){return _c.copy(t).applyQuaternion(this.quaternion),this.position.add(_c.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vc,t)}translateY(t){return this.translateOnAxis(xc,t)}translateZ(t){return this.translateOnAxis(yc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?_r.copy(t):_r.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(Ns,_r,this.up):Kn.lookAt(_r,Ns,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),Zi.setFromRotationMatrix(Kn),this.quaternion.premultiply(Zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mc),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ff),Vo.child=t,this.dispatchEvent(Vo),Vo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mc),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,t,Nf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,Of,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Ae.DEFAULT_UP=new R(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Rn=new R,Zn=new R,Go=new R,Jn=new R,Qi=new R,ts=new R,Sc=new R,Wo=new R,Xo=new R,qo=new R,$o=new De,Yo=new De,jo=new De;class bn{constructor(t=new R,e=new R,i=new R){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Rn.subVectors(t,e),s.cross(Rn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Rn.subVectors(s,e),Zn.subVectors(i,e),Go.subVectors(t,e);const o=Rn.dot(Rn),a=Rn.dot(Zn),l=Rn.dot(Go),c=Zn.dot(Zn),u=Zn.dot(Go),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(c*l-a*u)*f,m=(o*u-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Jn.x),l.addScaledVector(o,Jn.y),l.addScaledVector(a,Jn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return $o.setScalar(0),Yo.setScalar(0),jo.setScalar(0),$o.fromBufferAttribute(t,e),Yo.fromBufferAttribute(t,i),jo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector($o,r.x),o.addScaledVector(Yo,r.y),o.addScaledVector(jo,r.z),o}static isFrontFacing(t,e,i,s){return Rn.subVectors(i,e),Zn.subVectors(t,e),Rn.cross(Zn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),Rn.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return bn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return bn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return bn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return bn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return bn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;Qi.subVectors(s,i),ts.subVectors(r,i),Wo.subVectors(t,i);const l=Qi.dot(Wo),c=ts.dot(Wo);if(l<=0&&c<=0)return e.copy(i);Xo.subVectors(t,s);const u=Qi.dot(Xo),h=ts.dot(Xo);if(u>=0&&h<=u)return e.copy(s);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(i).addScaledVector(Qi,o);qo.subVectors(t,r);const d=Qi.dot(qo),m=ts.dot(qo);if(m>=0&&d<=m)return e.copy(r);const _=d*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(ts,a);const g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return Sc.subVectors(r,s),a=(h-u)/(h-u+(d-m)),e.copy(s).addScaledVector(Sc,a);const p=1/(g+_+f);return o=_*p,a=f*p,e.copy(i).addScaledVector(Qi,o).addScaledVector(ts,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Zu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},vr={h:0,s:0,l:0};function Ko(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class bt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ae.workingColorSpace){if(t=Sf(t,1),e=se(e,0,1),i=se(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ko(o,r,t+1/3),this.g=Ko(o,r,t),this.b=Ko(o,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){const i=Zu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return ae.workingToColorSpace(Ke.copy(this),t),Math.round(se(Ke.r*255,0,255))*65536+Math.round(se(Ke.g*255,0,255))*256+Math.round(se(Ke.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(Ke.copy(this),e);const i=Ke.r,s=Ke.g,r=Ke.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=Xe){ae.workingToColorSpace(Ke.copy(this),t);const e=Ke.r,i=Ke.g,s=Ke.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(vr);const i=Lo(fi.h,vr.h,e),s=Lo(fi.s,vr.s,e),r=Lo(fi.l,vr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ke=new bt;bt.NAMES=Zu;let Bf=0;class _i extends Es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=si(),this.name="",this.type="Material",this.blending=ds,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sa,this.blendDst=ba,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xi,this.stencilZFail=Xi,this.stencilZPass=Xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(i.blending=this.blending),this.side!==gi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Sa&&(i.blendSrc=this.blendSrc),this.blendDst!==ba&&(i.blendDst=this.blendDst),this.blendEquation!==Ii&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==_s&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Xi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Xi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class gn extends _i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Lu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Fe=new R,xr=new st;let zf=0;class an{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=al,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)xr.fromBufferAttribute(this,e),xr.applyMatrix3(t),this.setXY(e,xr.x,xr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=On(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ve(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=On(e,this.array)),e}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=On(e,this.array)),e}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=On(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=On(e,this.array)),e}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array),s=ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array),s=ve(s,this.array),r=ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==al&&(t.usage=this.usage),t}}class Ju extends an{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Qu extends an{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Qt extends an{constructor(t,e,i){super(new Float32Array(t),e,i)}}let kf=0;const xn=new ge,Zo=new Ae,es=new R,pn=new Hi,Os=new Hi,Ge=new R;class Ee extends Es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ju(t)?Qu:Ju)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ee().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,i){return xn.makeTranslation(t,e,i),this.applyMatrix4(xn),this}scale(t,e,i){return xn.makeScale(t,e,i),this.applyMatrix4(xn),this}lookAt(t){return Zo.lookAt(t),Zo.updateMatrix(),this.applyMatrix4(Zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const i=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Os.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(pn.min,Os.min),pn.expandByPoint(Ge),Ge.addVectors(pn.max,Os.max),pn.expandByPoint(Ge)):(pn.expandByPoint(Os.min),pn.expandByPoint(Os.max))}pn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ge));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ge.fromBufferAttribute(a,c),l&&(es.fromBufferAttribute(t,c),Ge.add(es)),s=Math.max(s,i.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<i.count;D++)a[D]=new R,l[D]=new R;const c=new R,u=new R,h=new R,f=new st,d=new st,m=new st,_=new R,g=new R;function p(D,b,S){c.fromBufferAttribute(i,D),u.fromBufferAttribute(i,b),h.fromBufferAttribute(i,S),f.fromBufferAttribute(r,D),d.fromBufferAttribute(r,b),m.fromBufferAttribute(r,S),u.sub(c),h.sub(c),d.sub(f),m.sub(f);const I=1/(d.x*m.y-m.x*d.y);isFinite(I)&&(_.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(I),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(I),a[D].add(_),a[b].add(_),a[S].add(_),l[D].add(g),l[b].add(g),l[S].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let D=0,b=x.length;D<b;++D){const S=x[D],I=S.start,B=S.count;for(let V=I,K=I+B;V<K;V+=3)p(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const y=new R,v=new R,E=new R,T=new R;function C(D){E.fromBufferAttribute(s,D),T.copy(E);const b=a[D];y.copy(b),y.sub(E.multiplyScalar(E.dot(b))).normalize(),v.crossVectors(T,b);const I=v.dot(l[D])<0?-1:1;o.setXYZW(D,y.x,y.y,y.z,I)}for(let D=0,b=x.length;D<b;++D){const S=x[D],I=S.start,B=S.count;for(let V=I,K=I+B;V<K;V+=3)C(t.getX(V+0)),C(t.getX(V+1)),C(t.getX(V+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new an(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const s=new R,r=new R,o=new R,a=new R,l=new R,c=new R,u=new R,h=new R;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u);let d=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*u;for(let p=0;p<u;p++)f[m++]=c[d++]}return new an(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ee,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bc=new ge,Si=new bo,yr=new Vi,Ec=new R,Mr=new R,Sr=new R,br=new R,Jo=new R,Er=new R,wc=new R,wr=new R;class kt extends Ae{constructor(t=new Ee,e=new gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Er.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(Jo.fromBufferAttribute(h,t),o?Er.addScaledVector(Jo,u):Er.addScaledVector(Jo.sub(e),u))}e.add(Er)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yr.copy(i.boundingSphere),yr.applyMatrix4(r),Si.copy(t.ray).recast(t.near),!(yr.containsPoint(Si.origin)===!1&&(Si.intersectSphere(yr,Ec)===null||Si.origin.distanceToSquared(Ec)>(t.far-t.near)**2))&&(bc.copy(r).invert(),Si.copy(t.ray).applyMatrix4(bc),!(i.boundingBox!==null&&Si.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Si)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=o[g.materialIndex],x=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=x,E=y;v<E;v+=3){const T=a.getX(v),C=a.getX(v+1),D=a.getX(v+2);s=Tr(this,p,t,i,c,u,h,T,C,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const x=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);s=Tr(this,o,t,i,c,u,h,x,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=o[g.materialIndex],x=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=x,E=y;v<E;v+=3){const T=v,C=v+1,D=v+2;s=Tr(this,p,t,i,c,u,h,T,C,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const x=g,y=g+1,v=g+2;s=Tr(this,o,t,i,c,u,h,x,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Hf(n,t,e,i,s,r,o,a){let l;if(t.side===on?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===gi,a),l===null)return null;wr.copy(a),wr.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(wr);return c<e.near||c>e.far?null:{distance:c,point:wr.clone(),object:n}}function Tr(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Mr),n.getVertexPosition(l,Sr),n.getVertexPosition(c,br);const u=Hf(n,t,e,i,Mr,Sr,br,wc);if(u){const h=new R;bn.getBarycoord(wc,Mr,Sr,br,h),s&&(u.uv=bn.getInterpolatedAttribute(s,a,l,c,h,new st)),r&&(u.uv1=bn.getInterpolatedAttribute(r,a,l,c,h,new st)),o&&(u.normal=bn.getInterpolatedAttribute(o,a,l,c,h,new R),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new R,materialIndex:0};bn.getNormal(Mr,Sr,br,f.normal),u.face=f,u.barycoord=h}return u}class oi extends Ee{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let f=0,d=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(h,2));function m(_,g,p,x,y,v,E,T,C,D,b){const S=v/C,I=E/D,B=v/2,V=E/2,K=T/2,G=C+1,q=D+1;let P=0,U=0;const Y=new R;for(let Q=0;Q<q;Q++){const J=Q*I-V;for(let nt=0;nt<G;nt++){const wt=nt*S-B;Y[_]=wt*x,Y[g]=J*y,Y[p]=K,c.push(Y.x,Y.y,Y.z),Y[_]=0,Y[g]=0,Y[p]=T>0?1:-1,u.push(Y.x,Y.y,Y.z),h.push(nt/C),h.push(1-Q/D),P+=1}}for(let Q=0;Q<D;Q++)for(let J=0;J<C;J++){const nt=f+J+G*Q,wt=f+J+G*(Q+1),Pt=f+(J+1)+G*(Q+1),Wt=f+(J+1)+G*Q;l.push(nt,wt,Wt),l.push(wt,Pt,Wt),U+=6}a.addGroup(d,U,b),d+=U,f+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ms(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function nn(n){const t={};for(let e=0;e<n.length;e++){const i=Ms(n[e]);for(const s in i)t[s]=i[s]}return t}function Vf(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function th(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const er={clone:Ms,merge:nn};var Gf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ke extends _i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gf,this.fragmentShader=Wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ms(t.uniforms),this.uniformsGroups=Vf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class eh extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const di=new R,Tc=new st,Ac=new st;class Sn extends eh{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ll*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Io*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ll*2*Math.atan(Math.tan(Io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(di.x,di.y).multiplyScalar(-t/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(di.x,di.y).multiplyScalar(-t/di.z)}getViewSize(t,e){return this.getViewBounds(t,Tc,Ac),e.subVectors(Ac,Tc)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Io*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ns=-90,is=1;class Xf extends Ae{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Sn(ns,is,t,e);s.layers=this.layers,this.add(s);const r=new Sn(ns,is,t,e);r.layers=this.layers,this.add(r);const o=new Sn(ns,is,t,e);o.layers=this.layers,this.add(o);const a=new Sn(ns,is,t,e);a.layers=this.layers,this.add(a);const l=new Sn(ns,is,t,e);l.layers=this.layers,this.add(l);const c=new Sn(ns,is,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===zn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===po)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class nh extends Je{constructor(t=[],e=vs,i,s,r,o,a,l,c,u){super(t,e,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class qf extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new nh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oi(5,5,5),r=new ke({name:"CubemapFromEquirect",uniforms:Ms(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:on,blending:ii});r.uniforms.tEquirect.value=e;const o=new kt(s,r),a=e.minFilter;return e.minFilter===Ui&&(e.minFilter=Fn),new Xf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class fe extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $f={type:"move"};class Qo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,i),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($f)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new fe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Ul{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new bt(t),this.density=e}clone(){return new Ul(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Yf extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class jf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=al,this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const en=new R;class go{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=On(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ve(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=On(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=On(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=On(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=On(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array),s=ve(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array),s=ve(s,this.array),r=ve(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new an(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new go(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Nl extends _i{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ss;const Fs=new R,rs=new R,os=new R,as=new st,Bs=new st,ih=new ge,Ar=new R,zs=new R,Cr=new R,Cc=new st,ta=new st,Rc=new st;class sh extends Ae{constructor(t=new Nl){if(super(),this.isSprite=!0,this.type="Sprite",ss===void 0){ss=new Ee;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new jf(e,5);ss.setIndex([0,1,2,0,2,3]),ss.setAttribute("position",new go(i,3,0,!1)),ss.setAttribute("uv",new go(i,2,3,!1))}this.geometry=ss,this.material=t,this.center=new st(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rs.setFromMatrixScale(this.matrixWorld),ih.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),os.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rs.multiplyScalar(-os.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;Rr(Ar.set(-.5,-.5,0),os,o,rs,s,r),Rr(zs.set(.5,-.5,0),os,o,rs,s,r),Rr(Cr.set(.5,.5,0),os,o,rs,s,r),Cc.set(0,0),ta.set(1,0),Rc.set(1,1);let a=t.ray.intersectTriangle(Ar,zs,Cr,!1,Fs);if(a===null&&(Rr(zs.set(-.5,.5,0),os,o,rs,s,r),ta.set(0,1),a=t.ray.intersectTriangle(Ar,Cr,zs,!1,Fs),a===null))return;const l=t.ray.origin.distanceTo(Fs);l<t.near||l>t.far||e.push({distance:l,point:Fs.clone(),uv:bn.getInterpolation(Fs,Ar,zs,Cr,Cc,ta,Rc,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Rr(n,t,e,i,s,r){as.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Bs.x=r*as.x-s*as.y,Bs.y=s*as.x+r*as.y):Bs.copy(as),n.copy(t),n.x+=Bs.x,n.y+=Bs.y,n.applyMatrix4(ih)}class Kf extends Je{constructor(t=null,e=1,i=1,s,r,o,a,l,c=mn,u=mn,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pc extends an{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ls=new ge,Ic=new ge,Pr=[],Lc=new Hi,Zf=new ge,ks=new kt,Hs=new Vi;class bi extends kt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Pc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Zf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ls),Lc.copy(t.boundingBox).applyMatrix4(ls),this.boundingBox.union(Lc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ls),Hs.copy(t.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(Hs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(ks.geometry=this.geometry,ks.material=this.material,ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hs.copy(this.boundingSphere),Hs.applyMatrix4(i),t.ray.intersectsSphere(Hs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ls),Ic.multiplyMatrices(i,ls),ks.matrixWorld=Ic,ks.raycast(t,Pr);for(let o=0,a=Pr.length;o<a;o++){const l=Pr[o];l.instanceId=r,l.object=this,e.push(l)}Pr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Pc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Kf(new Float32Array(s*this.count),s,this.count,Cl,Bn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ea=new R,Jf=new R,Qf=new ee;class Ri{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=ea.subVectors(i,e).cross(Jf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(ea),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Qf.getNormalMatrix(t),s=this.coplanarPoint(ea).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ei=new Vi,td=new st(.5,.5),Ir=new R;class Ol{constructor(t=new Ri,e=new Ri,i=new Ri,s=new Ri,r=new Ri,o=new Ri){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=zn,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],_=r[9],g=r[10],p=r[11],x=r[12],y=r[13],v=r[14],E=r[15];if(s[0].setComponents(c-o,d-u,p-m,E-x).normalize(),s[1].setComponents(c+o,d+u,p+m,E+x).normalize(),s[2].setComponents(c+a,d+h,p+_,E+y).normalize(),s[3].setComponents(c-a,d-h,p-_,E-y).normalize(),i)s[4].setComponents(l,f,g,v).normalize(),s[5].setComponents(c-l,d-f,p-g,E-v).normalize();else if(s[4].setComponents(c-l,d-f,p-g,E-v).normalize(),e===zn)s[5].setComponents(c+l,d+f,p+g,E+v).normalize();else if(e===po)s[5].setComponents(l,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(t){Ei.center.set(0,0,0);const e=td.distanceTo(t.center);return Ei.radius=.7071067811865476+e,Ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Ir.x=s.normal.x>0?t.max.x:t.min.x,Ir.y=s.normal.y>0?t.max.y:t.min.y,Ir.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ir)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class cl extends _i{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const _o=new R,vo=new R,Dc=new ge,Vs=new bo,Lr=new Vi,na=new R,Uc=new R;class ed extends Ae{constructor(t=new Ee,e=new cl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)_o.fromBufferAttribute(e,s-1),vo.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=_o.distanceTo(vo);t.setAttribute("lineDistance",new Qt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Lr.copy(i.boundingSphere),Lr.applyMatrix4(s),Lr.radius+=r,t.ray.intersectsSphere(Lr)===!1)return;Dc.copy(s).invert(),Vs.copy(t.ray).applyMatrix4(Dc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let _=d,g=m-1;_<g;_+=c){const p=u.getX(_),x=u.getX(_+1),y=Dr(this,t,Vs,l,p,x,_);y&&e.push(y)}if(this.isLineLoop){const _=u.getX(m-1),g=u.getX(d),p=Dr(this,t,Vs,l,_,g,m-1);p&&e.push(p)}}else{const d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let _=d,g=m-1;_<g;_+=c){const p=Dr(this,t,Vs,l,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=Dr(this,t,Vs,l,m-1,d,m-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Dr(n,t,e,i,s,r,o){const a=n.geometry.attributes.position;if(_o.fromBufferAttribute(a,s),vo.fromBufferAttribute(a,r),e.distanceSqToSegment(_o,vo,na,Uc)>i)return;na.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(na);if(!(c<t.near||c>t.far))return{distance:c,point:Uc.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}class ul extends _i{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Nc=new ge,hl=new bo,Ur=new Vi,Nr=new R;class Oc extends Ae{constructor(t=new Ee,e=new ul){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ur.copy(i.boundingSphere),Ur.applyMatrix4(s),Ur.radius+=r,t.ray.intersectsSphere(Ur)===!1)return;Nc.copy(s).invert(),hl.copy(t.ray).applyMatrix4(Nc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,_=d;m<_;m++){const g=c.getX(m);Nr.fromBufferAttribute(h,g),Fc(Nr,g,l,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,_=d;m<_;m++)Nr.fromBufferAttribute(h,m),Fc(Nr,m,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Fc(n,t,e,i,s,r,o){const a=hl.distanceSqToPoint(n);if(a<e){const l=new R;hl.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class ws extends Je{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class rh extends Je{constructor(t,e,i=Fi,s,r,o,a=mn,l=mn,c,u=Js,h=1){if(u!==Js&&u!==Qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:h};super(f,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ll(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class oh extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Fl extends Ee{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new R,u=new st;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const d=i+h/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(a,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class qe extends Ee{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],d=[];let m=0;const _=[],g=i/2;let p=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Qt(h,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(d,2));function x(){const v=new R,E=new R;let T=0;const C=(e-t)/i;for(let D=0;D<=r;D++){const b=[],S=D/r,I=S*(e-t)+t;for(let B=0;B<=s;B++){const V=B/s,K=V*l+a,G=Math.sin(K),q=Math.cos(K);E.x=I*G,E.y=-S*i+g,E.z=I*q,h.push(E.x,E.y,E.z),v.set(G,C,q).normalize(),f.push(v.x,v.y,v.z),d.push(V,1-S),b.push(m++)}_.push(b)}for(let D=0;D<s;D++)for(let b=0;b<r;b++){const S=_[b][D],I=_[b+1][D],B=_[b+1][D+1],V=_[b][D+1];(t>0||b!==0)&&(u.push(S,I,V),T+=3),(e>0||b!==r-1)&&(u.push(I,B,V),T+=3)}c.addGroup(p,T,0),p+=T}function y(v){const E=m,T=new st,C=new R;let D=0;const b=v===!0?t:e,S=v===!0?1:-1;for(let B=1;B<=s;B++)h.push(0,g*S,0),f.push(0,S,0),d.push(.5,.5),m++;const I=m;for(let B=0;B<=s;B++){const K=B/s*l+a,G=Math.cos(K),q=Math.sin(K);C.x=b*q,C.y=g*S,C.z=b*G,h.push(C.x,C.y,C.z),f.push(0,S,0),T.x=G*.5+.5,T.y=q*.5*S+.5,d.push(T.x,T.y),m++}for(let B=0;B<s;B++){const V=E+B,K=I+B;v===!0?u.push(K,K+1,V):u.push(K+1,K,V),D+=3}c.addGroup(p,D,v===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ts extends qe{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Ts(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class rr extends Ee{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const y=new R,v=new R,E=new R;for(let T=0;T<e.length;T+=3)d(e[T+0],y),d(e[T+1],v),d(e[T+2],E),l(y,v,E,x)}function l(x,y,v,E){const T=E+1,C=[];for(let D=0;D<=T;D++){C[D]=[];const b=x.clone().lerp(v,D/T),S=y.clone().lerp(v,D/T),I=T-D;for(let B=0;B<=I;B++)B===0&&D===T?C[D][B]=b:C[D][B]=b.clone().lerp(S,B/I)}for(let D=0;D<T;D++)for(let b=0;b<2*(T-D)-1;b++){const S=Math.floor(b/2);b%2===0?(f(C[D][S+1]),f(C[D+1][S]),f(C[D][S])):(f(C[D][S+1]),f(C[D+1][S+1]),f(C[D+1][S]))}}function c(x){const y=new R;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(x),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function u(){const x=new R;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];const v=g(x)/2/Math.PI+.5,E=p(x)/Math.PI+.5;o.push(v,1-E)}m(),h()}function h(){for(let x=0;x<o.length;x+=6){const y=o[x+0],v=o[x+2],E=o[x+4],T=Math.max(y,v,E),C=Math.min(y,v,E);T>.9&&C<.1&&(y<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),E<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,y){const v=x*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function m(){const x=new R,y=new R,v=new R,E=new R,T=new st,C=new st,D=new st;for(let b=0,S=0;b<r.length;b+=9,S+=6){x.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),T.set(o[S+0],o[S+1]),C.set(o[S+2],o[S+3]),D.set(o[S+4],o[S+5]),E.copy(x).add(y).add(v).divideScalar(3);const I=g(E);_(T,S+0,x,I),_(C,S+2,y,I),_(D,S+4,v,I)}}function _(x,y,v,E){E<0&&x.x===1&&(o[y]=x.x-1),v.x===0&&v.z===0&&(o[y]=E/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rr(t.vertices,t.indices,t.radius,t.details)}}class Bl extends rr{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Bl(t.radius,t.detail)}}class Wn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const u=i[s],f=i[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new st:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new R,s=[],r=[],o=[],a=new R,l=new ge;for(let d=0;d<=t;d++){const m=d/t;s[d]=this.getTangentAt(m,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(se(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(se(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class zl extends Wn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new st){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class nd extends zl{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function kl(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const Or=new R,ia=new kl,sa=new kl,ra=new kl;class ah extends Wn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new R){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Or.subVectors(s[0],s[1]).add(s[0]),c=Or);const h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Or.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Or),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),ia.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,m,_,g),sa.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,m,_,g),ra.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,m,_,g)}else this.curveType==="catmullrom"&&(ia.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),sa.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),ra.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(ia.calc(l),sa.calc(l),ra.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Bc(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function id(n,t){const e=1-n;return e*e*t}function sd(n,t){return 2*(1-n)*n*t}function rd(n,t){return n*n*t}function Ys(n,t,e,i){return id(n,t)+sd(n,e)+rd(n,i)}function od(n,t){const e=1-n;return e*e*e*t}function ad(n,t){const e=1-n;return 3*e*e*n*t}function ld(n,t){return 3*(1-n)*n*n*t}function cd(n,t){return n*n*n*t}function js(n,t,e,i,s){return od(n,t)+ad(n,e)+ld(n,i)+cd(n,s)}class lh extends Wn{constructor(t=new st,e=new st,i=new st,s=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new st){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(js(t,s.x,r.x,o.x,a.x),js(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ud extends Wn{constructor(t=new R,e=new R,i=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new R){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(js(t,s.x,r.x,o.x,a.x),js(t,s.y,r.y,o.y,a.y),js(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ch extends Wn{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hd extends Wn{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class uh extends Wn{constructor(t=new st,e=new st,i=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new st){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ys(t,s.x,r.x,o.x),Ys(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fd extends Wn{constructor(t=new R,e=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new R){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ys(t,s.x,r.x,o.x),Ys(t,s.y,r.y,o.y),Ys(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hh extends Wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Bc(a,l.x,c.x,u.x,h.x),Bc(a,l.y,c.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new st().fromArray(s))}return this}}var fl=Object.freeze({__proto__:null,ArcCurve:nd,CatmullRomCurve3:ah,CubicBezierCurve:lh,CubicBezierCurve3:ud,EllipseCurve:zl,LineCurve:ch,LineCurve3:hd,QuadraticBezierCurve:uh,QuadraticBezierCurve3:fd,SplineCurve:hh});class dd extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fl[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new fl[s.type]().fromJSON(s))}return this}}class dl extends dd{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new ch(this.currentPoint.clone(),new st(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new uh(this.currentPoint.clone(),new st(t,e),new st(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new lh(this.currentPoint.clone(),new st(t,e),new st(i,s),new st(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new hh(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){const c=new zl(t,e,i,s,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class fh extends dl{constructor(t){super(t),this.uuid=si(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new dl().fromJSON(s))}return this}}function pd(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=dh(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=xd(n,t,r,e)),n.length>80*e){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let f=e;f<s;f+=e){const d=n[f],m=n[f+1];d<a&&(a=d),m<l&&(l=m),d>u&&(u=d),m>h&&(h=m)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return nr(r,o,e,a,l,c,0),o}function dh(n,t,e,i,s){let r;if(s===Pd(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=zc(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=zc(o/i|0,n[o],n[o+1],r);return r&&Ss(r,r.next)&&(sr(r),r=r.next),r}function Bi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ss(e,e.next)||Ie(e.prev,e,e.next)===0)){if(sr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function nr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Ed(n,i,s,r);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(r?gd(n,i,s,r):md(n)){t.push(l.i,n.i,c.i),sr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=_d(Bi(n),t),nr(n,t,e,i,s,r,2)):o===2&&vd(n,t,e,i,s,r):nr(Bi(n),t,e,i,s,r,1);break}}}function md(n){const t=n.prev,e=n,i=n.next;if(Ie(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,u=Math.min(s,r,o),h=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c);let m=i.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&Xs(s,a,r,l,o,c,m.x,m.y)&&Ie(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function gd(n,t,e,i){const s=n.prev,r=n,o=n.next;if(Ie(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,l,c),m=Math.min(u,h,f),_=Math.max(a,l,c),g=Math.max(u,h,f),p=pl(d,m,t,e,i),x=pl(_,g,t,e,i);let y=n.prevZ,v=n.nextZ;for(;y&&y.z>=p&&v&&v.z<=x;){if(y.x>=d&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Xs(a,u,l,h,c,f,y.x,y.y)&&Ie(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=d&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Xs(a,u,l,h,c,f,v.x,v.y)&&Ie(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Xs(a,u,l,h,c,f,y.x,y.y)&&Ie(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=x;){if(v.x>=d&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Xs(a,u,l,h,c,f,v.x,v.y)&&Ie(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function _d(n,t){let e=n;do{const i=e.prev,s=e.next.next;!Ss(i,s)&&mh(i,e,e.next,s)&&ir(i,s)&&ir(s,i)&&(t.push(i.i,e.i,s.i),sr(e),sr(e.next),e=n=s),e=e.next}while(e!==n);return Bi(e)}function vd(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ad(o,a)){let l=gh(o,a);o=Bi(o,o.next),l=Bi(l,l.next),nr(o,t,e,i,s,r,0),nr(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function xd(n,t,e,i){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=dh(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Td(c))}s.sort(yd);for(let r=0;r<s.length;r++)e=Md(s[r],e);return e}function yd(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Md(n,t){const e=Sd(n,t);if(!e)return t;const i=gh(e,n);return Bi(i,i.next),Bi(e,e.next)}function Sd(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,o;if(Ss(n,e))return e;do{if(Ss(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===i))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&ph(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){const h=Math.abs(s-e.y)/(i-e.x);ir(e,n)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&bd(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function bd(n,t){return Ie(n.prev,n,t.prev)<0&&Ie(t.next,n,n.next)<0}function Ed(n,t,e,i){let s=n;do s.z===0&&(s.z=pl(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,wd(s)}function wd(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function pl(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Td(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ph(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Xs(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&ph(n,t,e,i,s,r,o,a)}function Ad(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Cd(n,t)&&(ir(n,t)&&ir(t,n)&&Rd(n,t)&&(Ie(n.prev,n,t.prev)||Ie(n,t.prev,t))||Ss(n,t)&&Ie(n.prev,n,n.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ss(n,t){return n.x===t.x&&n.y===t.y}function mh(n,t,e,i){const s=Br(Ie(n,t,e)),r=Br(Ie(n,t,i)),o=Br(Ie(e,i,n)),a=Br(Ie(e,i,t));return!!(s!==r&&o!==a||s===0&&Fr(n,e,t)||r===0&&Fr(n,i,t)||o===0&&Fr(e,n,i)||a===0&&Fr(e,t,i))}function Fr(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Br(n){return n>0?1:n<0?-1:0}function Cd(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&mh(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ir(n,t){return Ie(n.prev,n,n.next)<0?Ie(n,t,n.next)>=0&&Ie(n,n.prev,t)>=0:Ie(n,t,n.prev)<0||Ie(n,n.next,t)<0}function Rd(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function gh(n,t){const e=ml(n.i,n.x,n.y),i=ml(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function zc(n,t,e,i){const s=ml(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function sr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ml(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Pd(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class Id{static triangulate(t,e,i=2){return pd(t,e,i)}}class hs{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return hs.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];kc(t),Hc(i,t);let o=t.length;e.forEach(kc);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Hc(i,e[l]);const a=Id.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function kc(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Hc(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Hl extends Ee{constructor(t=new fh([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new Qt(s,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Ld;let y,v=!1,E,T,C,D;p&&(y=p.getSpacedPoints(u),v=!0,f=!1,E=p.computeFrenetFrames(u,!1),T=new R,C=new R,D=new R),f||(g=0,d=0,m=0,_=0);const b=a.extractPoints(c);let S=b.shape;const I=b.holes;if(!hs.isClockWise(S)){S=S.reverse();for(let rt=0,it=I.length;rt<it;rt++){const H=I[rt];hs.isClockWise(H)&&(I[rt]=H.reverse())}}function V(rt){const H=10000000000000001e-36;let tt=rt[0];for(let ut=1;ut<=rt.length;ut++){const at=ut%rt.length,dt=rt[at],Kt=dt.x-tt.x,Yt=dt.y-tt.y,A=Kt*Kt+Yt*Yt,M=Math.max(Math.abs(dt.x),Math.abs(dt.y),Math.abs(tt.x),Math.abs(tt.y)),k=H*M*M;if(A<=k){rt.splice(at,1),ut--;continue}tt=dt}}V(S),I.forEach(V);const K=I.length,G=S;for(let rt=0;rt<K;rt++){const it=I[rt];S=S.concat(it)}function q(rt,it,H){return it||console.error("THREE.ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(it,H)}const P=S.length;function U(rt,it,H){let tt,ut,at;const dt=rt.x-it.x,Kt=rt.y-it.y,Yt=H.x-rt.x,A=H.y-rt.y,M=dt*dt+Kt*Kt,k=dt*A-Kt*Yt;if(Math.abs(k)>Number.EPSILON){const j=Math.sqrt(M),lt=Math.sqrt(Yt*Yt+A*A),Z=it.x-Kt/j,Ut=it.y+dt/j,_t=H.x-A/lt,It=H.y+Yt/lt,Dt=((_t-Z)*A-(It-Ut)*Yt)/(dt*A-Kt*Yt);tt=Z+dt*Dt-rt.x,ut=Ut+Kt*Dt-rt.y;const ht=tt*tt+ut*ut;if(ht<=2)return new st(tt,ut);at=Math.sqrt(ht/2)}else{let j=!1;dt>Number.EPSILON?Yt>Number.EPSILON&&(j=!0):dt<-Number.EPSILON?Yt<-Number.EPSILON&&(j=!0):Math.sign(Kt)===Math.sign(A)&&(j=!0),j?(tt=-Kt,ut=dt,at=Math.sqrt(M)):(tt=dt,ut=Kt,at=Math.sqrt(M/2))}return new st(tt/at,ut/at)}const Y=[];for(let rt=0,it=G.length,H=it-1,tt=rt+1;rt<it;rt++,H++,tt++)H===it&&(H=0),tt===it&&(tt=0),Y[rt]=U(G[rt],G[H],G[tt]);const Q=[];let J,nt=Y.concat();for(let rt=0,it=K;rt<it;rt++){const H=I[rt];J=[];for(let tt=0,ut=H.length,at=ut-1,dt=tt+1;tt<ut;tt++,at++,dt++)at===ut&&(at=0),dt===ut&&(dt=0),J[tt]=U(H[tt],H[at],H[dt]);Q.push(J),nt=nt.concat(J)}let wt;if(g===0)wt=hs.triangulateShape(G,I);else{const rt=[],it=[];for(let H=0;H<g;H++){const tt=H/g,ut=d*Math.cos(tt*Math.PI/2),at=m*Math.sin(tt*Math.PI/2)+_;for(let dt=0,Kt=G.length;dt<Kt;dt++){const Yt=q(G[dt],Y[dt],at);Mt(Yt.x,Yt.y,-ut),tt===0&&rt.push(Yt)}for(let dt=0,Kt=K;dt<Kt;dt++){const Yt=I[dt];J=Q[dt];const A=[];for(let M=0,k=Yt.length;M<k;M++){const j=q(Yt[M],J[M],at);Mt(j.x,j.y,-ut),tt===0&&A.push(j)}tt===0&&it.push(A)}}wt=hs.triangulateShape(rt,it)}const Pt=wt.length,Wt=m+_;for(let rt=0;rt<P;rt++){const it=f?q(S[rt],nt[rt],Wt):S[rt];v?(C.copy(E.normals[0]).multiplyScalar(it.x),T.copy(E.binormals[0]).multiplyScalar(it.y),D.copy(y[0]).add(C).add(T),Mt(D.x,D.y,D.z)):Mt(it.x,it.y,0)}for(let rt=1;rt<=u;rt++)for(let it=0;it<P;it++){const H=f?q(S[it],nt[it],Wt):S[it];v?(C.copy(E.normals[rt]).multiplyScalar(H.x),T.copy(E.binormals[rt]).multiplyScalar(H.y),D.copy(y[rt]).add(C).add(T),Mt(D.x,D.y,D.z)):Mt(H.x,H.y,h/u*rt)}for(let rt=g-1;rt>=0;rt--){const it=rt/g,H=d*Math.cos(it*Math.PI/2),tt=m*Math.sin(it*Math.PI/2)+_;for(let ut=0,at=G.length;ut<at;ut++){const dt=q(G[ut],Y[ut],tt);Mt(dt.x,dt.y,h+H)}for(let ut=0,at=I.length;ut<at;ut++){const dt=I[ut];J=Q[ut];for(let Kt=0,Yt=dt.length;Kt<Yt;Kt++){const A=q(dt[Kt],J[Kt],tt);v?Mt(A.x,A.y+y[u-1].y,y[u-1].x+H):Mt(A.x,A.y,h+H)}}}W(),et();function W(){const rt=s.length/3;if(f){let it=0,H=P*it;for(let tt=0;tt<Pt;tt++){const ut=wt[tt];yt(ut[2]+H,ut[1]+H,ut[0]+H)}it=u+g*2,H=P*it;for(let tt=0;tt<Pt;tt++){const ut=wt[tt];yt(ut[0]+H,ut[1]+H,ut[2]+H)}}else{for(let it=0;it<Pt;it++){const H=wt[it];yt(H[2],H[1],H[0])}for(let it=0;it<Pt;it++){const H=wt[it];yt(H[0]+P*u,H[1]+P*u,H[2]+P*u)}}i.addGroup(rt,s.length/3-rt,0)}function et(){const rt=s.length/3;let it=0;ct(G,it),it+=G.length;for(let H=0,tt=I.length;H<tt;H++){const ut=I[H];ct(ut,it),it+=ut.length}i.addGroup(rt,s.length/3-rt,1)}function ct(rt,it){let H=rt.length;for(;--H>=0;){const tt=H;let ut=H-1;ut<0&&(ut=rt.length-1);for(let at=0,dt=u+g*2;at<dt;at++){const Kt=P*at,Yt=P*(at+1),A=it+tt+Kt,M=it+ut+Kt,k=it+ut+Yt,j=it+tt+Yt;Ht(A,M,k,j)}}}function Mt(rt,it,H){l.push(rt),l.push(it),l.push(H)}function yt(rt,it,H){ie(rt),ie(it),ie(H);const tt=s.length/3,ut=x.generateTopUV(i,s,tt-3,tt-2,tt-1);L(ut[0]),L(ut[1]),L(ut[2])}function Ht(rt,it,H,tt){ie(rt),ie(it),ie(tt),ie(it),ie(H),ie(tt);const ut=s.length/3,at=x.generateSideWallUV(i,s,ut-6,ut-3,ut-2,ut-1);L(at[0]),L(at[1]),L(at[3]),L(at[1]),L(at[2]),L(at[3])}function ie(rt){s.push(l[rt*3+0]),s.push(l[rt*3+1]),s.push(l[rt*3+2])}function L(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Dd(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new fl[s.type]().fromJSON(s)),new Hl(i,t.options)}}const Ld={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new st(r,o),new st(a,l),new st(c,u)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],h=t[i*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],_=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new st(o,1-l),new st(c,1-h),new st(f,1-m),new st(_,1-p)]:[new st(a,1-l),new st(u,1-h),new st(d,1-m),new st(g,1-p)]}};function Dd(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Vl extends rr{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Vl(t.radius,t.detail)}}class Gl extends Ee{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=se(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],u=1/e,h=new R,f=new st,d=new R,m=new R,_=new R;let g=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,d.x=p*1,d.y=-g,d.z=p*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:g=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(m)}for(let x=0;x<=e;x++){const y=i+x*u*s,v=Math.sin(y),E=Math.cos(y);for(let T=0;T<=t.length-1;T++){h.x=t[T].x*v,h.y=t[T].y,h.z=t[T].x*E,o.push(h.x,h.y,h.z),f.x=x/e,f.y=T/(t.length-1),a.push(f.x,f.y);const C=l[3*T+0]*v,D=l[3*T+1],b=l[3*T+0]*E;c.push(C,D,b)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){const v=y+x*t.length,E=v,T=v+t.length,C=v+t.length+1,D=v+1;r.push(E,T,D),r.push(C,D,T)}this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("uv",new Qt(a,2)),this.setAttribute("normal",new Qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gl(t.points,t.segments,t.phiStart,t.phiLength)}}class xo extends rr{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new xo(t.radius,t.detail)}}class Gi extends Ee{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=t/a,f=e/l,d=[],m=[],_=[],g=[];for(let p=0;p<u;p++){const x=p*f-o;for(let y=0;y<c;y++){const v=y*h-r;m.push(v,-x,0),_.push(0,0,1),g.push(y/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){const y=x+c*p,v=x+c*(p+1),E=x+1+c*(p+1),T=x+1+c*p;d.push(y,v,T),d.push(v,E,T)}this.setIndex(d),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gi(t.width,t.height,t.widthSegments,t.heightSegments)}}class zi extends Ee{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],c=[],u=[];let h=t;const f=(e-t)/s,d=new R,m=new st;for(let _=0;_<=s;_++){for(let g=0;g<=i;g++){const p=r+g/i*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,u.push(m.x,m.y)}h+=f}for(let _=0;_<s;_++){const g=_*(i+1);for(let p=0;p<i;p++){const x=p+g,y=x,v=x+i+1,E=x+i+2,T=x+1;a.push(y,v,T),a.push(v,E,T)}}this.setIndex(a),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zi(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ai extends Ee{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new R,f=new R,d=[],m=[],_=[],g=[];for(let p=0;p<=i;p++){const x=[],y=p/i;let v=0;p===0&&o===0?v=.5/e:p===i&&l===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){const T=E/e;h.x=-t*Math.cos(s+T*r)*Math.sin(o+y*a),h.y=t*Math.cos(o+y*a),h.z=t*Math.sin(s+T*r)*Math.sin(o+y*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),g.push(T+v,1-y),x.push(c++)}u.push(x)}for(let p=0;p<i;p++)for(let x=0;x<e;x++){const y=u[p][x+1],v=u[p][x],E=u[p+1][x],T=u[p+1][x+1];(p!==0||o>0)&&d.push(y,v,T),(p!==i-1||l<Math.PI)&&d.push(v,E,T)}this.setIndex(d),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ai(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ms extends Ee{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],c=[],u=new R,h=new R,f=new R;for(let d=0;d<=i;d++)for(let m=0;m<=s;m++){const _=m/s*r,g=d/i*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(_),h.y=(t+e*Math.cos(g))*Math.sin(_),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=s;m++){const _=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,x=(s+1)*d+m;o.push(_,g,x),o.push(g,p,x)}this.setIndex(o),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ms(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ud extends ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ye extends _i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$u,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Nd extends _i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Od extends _i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Wl extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Fd extends Wl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const oa=new ge,Vc=new R,Gc=new R;class Bd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ol,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Vc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vc),Gc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gc),e.updateMatrixWorld(),oa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oa,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(oa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Xl extends eh{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class zd extends Bd{constructor(){super(new Xl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wc extends Wl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new zd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class kd extends Wl{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Hd extends Sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Vd{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const Xc=new ge;class Gd{constructor(t,e,i=0,s=1/0){this.ray=new bo(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Dl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Xc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xc),this}intersectObject(t,e=!0,i=[]){return gl(t,this,i,e),i.sort(qc),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)gl(t[s],this,i,e);return i.sort(qc),i}}function qc(n,t){return n.distance-t.distance}function gl(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)gl(r[o],t,e,!0)}}function $c(n,t,e,i){const s=Wd(i);switch(e){case Wu:return n*t;case Cl:return n*t/s.components*s.byteLength;case Rl:return n*t/s.components*s.byteLength;case qu:return n*t*2/s.components*s.byteLength;case Pl:return n*t*2/s.components*s.byteLength;case Xu:return n*t*3/s.components*s.byteLength;case Pn:return n*t*4/s.components*s.byteLength;case Il:return n*t*4/s.components*s.byteLength;case no:case io:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case so:case ro:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ua:case Oa:return Math.max(n,16)*Math.max(t,8)/4;case Da:case Na:return Math.max(n,8)*Math.max(t,8)/2;case Fa:case Ba:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ha:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Va:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Xa:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case qa:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case $a:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ya:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ja:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ka:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Za:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ja:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Qa:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case tl:case el:case nl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case il:case sl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case rl:case ol:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wd(n){switch(n){case Vn:case ku:return{byteLength:1,components:1};case Ks:case Hu:case Hn:return{byteLength:2,components:1};case Tl:case Al:return{byteLength:2,components:4};case Fi:case wl:case Bn:return{byteLength:4,components:1};case Vu:case Gu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bl);function _h(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Xd(n){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){const m=h[f],_=h[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){const _=h[d];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var qd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$d=`#ifdef USE_ALPHAHASH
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
#endif`,Yd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jd=`#ifdef USE_AOMAP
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
#endif`,Qd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tp=`#ifdef USE_BATCHING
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
#endif`,ep=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,np=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ip=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rp=`#ifdef USE_IRIDESCENCE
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
#endif`,op=`#ifdef USE_BUMPMAP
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,mp=`#define PI 3.141592653589793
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
} // validated`,gp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_p=`vec3 transformedNormal = objectNormal;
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
#endif`,vp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sp="gl_FragColor = linearToOutputTexel( gl_FragColor );",bp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ep=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Rp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ip=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dp=`#ifdef USE_GRADIENTMAP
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
}`,Up=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Np=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fp=`uniform bool receiveShadow;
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
#endif`,Bp=`#ifdef USE_ENVMAP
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
#endif`,zp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gp=`PhysicalMaterial material;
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
#endif`,Wp=`struct PhysicalMaterial {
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
}`,Xp=`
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
#endif`,qp=`#if defined( RE_IndirectDiffuse )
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
#endif`,$p=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,e0=`#if defined( USE_POINTS_UV )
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
#endif`,n0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,o0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a0=`#ifdef USE_MORPHTARGETS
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
#endif`,l0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,u0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,h0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,p0=`#ifdef USE_NORMALMAP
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
#endif`,m0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,g0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,y0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,M0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,S0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,w0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,P0=`float getShadowMask() {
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
}`,I0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,L0=`#ifdef USE_SKINNING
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
#endif`,D0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,U0=`#ifdef USE_SKINNING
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
#endif`,N0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,O0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,B0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,z0=`#ifdef USE_TRANSMISSION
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
#endif`,k0=`#ifdef USE_TRANSMISSION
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
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const X0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q0=`uniform sampler2D t2D;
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
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z0=`#include <common>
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
}`,J0=`#if DEPTH_PACKING == 3200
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
}`,Q0=`#define DISTANCE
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
}`,tm=`#define DISTANCE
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
}`,em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,im=`uniform float scale;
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
}`,sm=`uniform vec3 diffuse;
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
}`,rm=`#include <common>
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
}`,om=`uniform vec3 diffuse;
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
}`,am=`#define LAMBERT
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
}`,lm=`#define LAMBERT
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
}`,cm=`#define MATCAP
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
}`,um=`#define MATCAP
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
}`,hm=`#define NORMAL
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
}`,fm=`#define NORMAL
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
}`,dm=`#define PHONG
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
}`,pm=`#define PHONG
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
}`,mm=`#define STANDARD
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
}`,gm=`#define STANDARD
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
}`,_m=`#define TOON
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
}`,vm=`#define TOON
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
}`,xm=`uniform float size;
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
}`,ym=`uniform vec3 diffuse;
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
}`,Mm=`#include <common>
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
}`,Sm=`uniform vec3 color;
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
}`,bm=`uniform float rotation;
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
}`,Em=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:qd,alphahash_pars_fragment:$d,alphamap_fragment:Yd,alphamap_pars_fragment:jd,alphatest_fragment:Kd,alphatest_pars_fragment:Zd,aomap_fragment:Jd,aomap_pars_fragment:Qd,batching_pars_vertex:tp,batching_vertex:ep,begin_vertex:np,beginnormal_vertex:ip,bsdfs:sp,iridescence_fragment:rp,bumpmap_pars_fragment:op,clipping_planes_fragment:ap,clipping_planes_pars_fragment:lp,clipping_planes_pars_vertex:cp,clipping_planes_vertex:up,color_fragment:hp,color_pars_fragment:fp,color_pars_vertex:dp,color_vertex:pp,common:mp,cube_uv_reflection_fragment:gp,defaultnormal_vertex:_p,displacementmap_pars_vertex:vp,displacementmap_vertex:xp,emissivemap_fragment:yp,emissivemap_pars_fragment:Mp,colorspace_fragment:Sp,colorspace_pars_fragment:bp,envmap_fragment:Ep,envmap_common_pars_fragment:wp,envmap_pars_fragment:Tp,envmap_pars_vertex:Ap,envmap_physical_pars_fragment:Bp,envmap_vertex:Cp,fog_vertex:Rp,fog_pars_vertex:Pp,fog_fragment:Ip,fog_pars_fragment:Lp,gradientmap_pars_fragment:Dp,lightmap_pars_fragment:Up,lights_lambert_fragment:Np,lights_lambert_pars_fragment:Op,lights_pars_begin:Fp,lights_toon_fragment:zp,lights_toon_pars_fragment:kp,lights_phong_fragment:Hp,lights_phong_pars_fragment:Vp,lights_physical_fragment:Gp,lights_physical_pars_fragment:Wp,lights_fragment_begin:Xp,lights_fragment_maps:qp,lights_fragment_end:$p,logdepthbuf_fragment:Yp,logdepthbuf_pars_fragment:jp,logdepthbuf_pars_vertex:Kp,logdepthbuf_vertex:Zp,map_fragment:Jp,map_pars_fragment:Qp,map_particle_fragment:t0,map_particle_pars_fragment:e0,metalnessmap_fragment:n0,metalnessmap_pars_fragment:i0,morphinstance_vertex:s0,morphcolor_vertex:r0,morphnormal_vertex:o0,morphtarget_pars_vertex:a0,morphtarget_vertex:l0,normal_fragment_begin:c0,normal_fragment_maps:u0,normal_pars_fragment:h0,normal_pars_vertex:f0,normal_vertex:d0,normalmap_pars_fragment:p0,clearcoat_normal_fragment_begin:m0,clearcoat_normal_fragment_maps:g0,clearcoat_pars_fragment:_0,iridescence_pars_fragment:v0,opaque_fragment:x0,packing:y0,premultiplied_alpha_fragment:M0,project_vertex:S0,dithering_fragment:b0,dithering_pars_fragment:E0,roughnessmap_fragment:w0,roughnessmap_pars_fragment:T0,shadowmap_pars_fragment:A0,shadowmap_pars_vertex:C0,shadowmap_vertex:R0,shadowmask_pars_fragment:P0,skinbase_vertex:I0,skinning_pars_vertex:L0,skinning_vertex:D0,skinnormal_vertex:U0,specularmap_fragment:N0,specularmap_pars_fragment:O0,tonemapping_fragment:F0,tonemapping_pars_fragment:B0,transmission_fragment:z0,transmission_pars_fragment:k0,uv_pars_fragment:H0,uv_pars_vertex:V0,uv_vertex:G0,worldpos_vertex:W0,background_vert:X0,background_frag:q0,backgroundCube_vert:$0,backgroundCube_frag:Y0,cube_vert:j0,cube_frag:K0,depth_vert:Z0,depth_frag:J0,distanceRGBA_vert:Q0,distanceRGBA_frag:tm,equirect_vert:em,equirect_frag:nm,linedashed_vert:im,linedashed_frag:sm,meshbasic_vert:rm,meshbasic_frag:om,meshlambert_vert:am,meshlambert_frag:lm,meshmatcap_vert:cm,meshmatcap_frag:um,meshnormal_vert:hm,meshnormal_frag:fm,meshphong_vert:dm,meshphong_frag:pm,meshphysical_vert:mm,meshphysical_frag:gm,meshtoon_vert:_m,meshtoon_frag:vm,points_vert:xm,points_frag:ym,shadow_vert:Mm,shadow_frag:Sm,sprite_vert:bm,sprite_frag:Em},St={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Un={basic:{uniforms:nn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:nn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new bt(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:nn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:nn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:nn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new bt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:nn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:nn([St.points,St.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:nn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:nn([St.common,St.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:nn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:nn([St.sprite,St.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:nn([St.common,St.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:nn([St.lights,St.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Un.physical={uniforms:nn([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};const zr={r:0,b:0,g:0},wi=new Gn,wm=new ge;function Tm(n,t,e,i,s,r,o){const a=new bt(0);let l=r===!0?0:1,c,u,h=null,f=0,d=null;function m(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function _(y){let v=!1;const E=m(y);E===null?p(a,l):E&&E.isColor&&(p(E,1),v=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,v){const E=m(v);E&&(E.isCubeTexture||E.mapping===So)?(u===void 0&&(u=new kt(new oi(1,1,1),new ke({name:"BackgroundCubeMaterial",uniforms:Ms(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,C,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),wi.copy(v.backgroundRotation),wi.x*=-1,wi.y*=-1,wi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(wm.makeRotationFromEuler(wi)),u.material.toneMapped=ae.getTransfer(E.colorSpace)!==pe,(h!==E||f!==E.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=E,f=E.version,d=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new kt(new Gi(2,2),new ke({name:"BackgroundMaterial",uniforms:Ms(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ae.getTransfer(E.colorSpace)!==pe,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=E,f=E.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(zr,th(n)),i.buffers.color.setClear(zr.r,zr.g,zr.b,v,o)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:_,addToRenderList:g,dispose:x}}function Am(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function a(S,I,B,V,K){let G=!1;const q=h(V,B,I);r!==q&&(r=q,c(r.object)),G=d(S,V,B,K),G&&m(S,V,B,K),K!==null&&t.update(K,n.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,v(S,I,B,V),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function h(S,I,B){const V=B.wireframe===!0;let K=i[S.id];K===void 0&&(K={},i[S.id]=K);let G=K[I.id];G===void 0&&(G={},K[I.id]=G);let q=G[V];return q===void 0&&(q=f(l()),G[V]=q),q}function f(S){const I=[],B=[],V=[];for(let K=0;K<e;K++)I[K]=0,B[K]=0,V[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:B,attributeDivisors:V,object:S,attributes:{},index:null}}function d(S,I,B,V){const K=r.attributes,G=I.attributes;let q=0;const P=B.getAttributes();for(const U in P)if(P[U].location>=0){const Q=K[U];let J=G[U];if(J===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&(J=S.instanceColor)),Q===void 0||Q.attribute!==J||J&&Q.data!==J.data)return!0;q++}return r.attributesNum!==q||r.index!==V}function m(S,I,B,V){const K={},G=I.attributes;let q=0;const P=B.getAttributes();for(const U in P)if(P[U].location>=0){let Q=G[U];Q===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&(Q=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&(Q=S.instanceColor));const J={};J.attribute=Q,Q&&Q.data&&(J.data=Q.data),K[U]=J,q++}r.attributes=K,r.attributesNum=q,r.index=V}function _(){const S=r.newAttributes;for(let I=0,B=S.length;I<B;I++)S[I]=0}function g(S){p(S,0)}function p(S,I){const B=r.newAttributes,V=r.enabledAttributes,K=r.attributeDivisors;B[S]=1,V[S]===0&&(n.enableVertexAttribArray(S),V[S]=1),K[S]!==I&&(n.vertexAttribDivisor(S,I),K[S]=I)}function x(){const S=r.newAttributes,I=r.enabledAttributes;for(let B=0,V=I.length;B<V;B++)I[B]!==S[B]&&(n.disableVertexAttribArray(B),I[B]=0)}function y(S,I,B,V,K,G,q){q===!0?n.vertexAttribIPointer(S,I,B,K,G):n.vertexAttribPointer(S,I,B,V,K,G)}function v(S,I,B,V){_();const K=V.attributes,G=B.getAttributes(),q=I.defaultAttributeValues;for(const P in G){const U=G[P];if(U.location>=0){let Y=K[P];if(Y===void 0&&(P==="instanceMatrix"&&S.instanceMatrix&&(Y=S.instanceMatrix),P==="instanceColor"&&S.instanceColor&&(Y=S.instanceColor)),Y!==void 0){const Q=Y.normalized,J=Y.itemSize,nt=t.get(Y);if(nt===void 0)continue;const wt=nt.buffer,Pt=nt.type,Wt=nt.bytesPerElement,W=Pt===n.INT||Pt===n.UNSIGNED_INT||Y.gpuType===wl;if(Y.isInterleavedBufferAttribute){const et=Y.data,ct=et.stride,Mt=Y.offset;if(et.isInstancedInterleavedBuffer){for(let yt=0;yt<U.locationSize;yt++)p(U.location+yt,et.meshPerAttribute);S.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let yt=0;yt<U.locationSize;yt++)g(U.location+yt);n.bindBuffer(n.ARRAY_BUFFER,wt);for(let yt=0;yt<U.locationSize;yt++)y(U.location+yt,J/U.locationSize,Pt,Q,ct*Wt,(Mt+J/U.locationSize*yt)*Wt,W)}else{if(Y.isInstancedBufferAttribute){for(let et=0;et<U.locationSize;et++)p(U.location+et,Y.meshPerAttribute);S.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let et=0;et<U.locationSize;et++)g(U.location+et);n.bindBuffer(n.ARRAY_BUFFER,wt);for(let et=0;et<U.locationSize;et++)y(U.location+et,J/U.locationSize,Pt,Q,J*Wt,J/U.locationSize*et*Wt,W)}}else if(q!==void 0){const Q=q[P];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(U.location,Q);break;case 3:n.vertexAttrib3fv(U.location,Q);break;case 4:n.vertexAttrib4fv(U.location,Q);break;default:n.vertexAttrib1fv(U.location,Q)}}}}x()}function E(){D();for(const S in i){const I=i[S];for(const B in I){const V=I[B];for(const K in V)u(V[K].object),delete V[K];delete I[B]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;const I=i[S.id];for(const B in I){const V=I[B];for(const K in V)u(V[K].object),delete V[K];delete I[B]}delete i[S.id]}function C(S){for(const I in i){const B=i[I];if(B[S.id]===void 0)continue;const V=B[S.id];for(const K in V)u(V[K].object),delete V[K];delete B[S.id]}}function D(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function Cm(n,t,e){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),e.update(u,i,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];e.update(d,i,1)}function l(c,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let m=0;for(let _=0;_<h;_++)m+=u[_]*f[_];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Rm(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==Pn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const D=C===Hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Vn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Bn&&!D)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:E,maxSamples:T}}function Pm(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new Ri,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const m=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{const x=r?0:i,y=x*4;let v=p.clippingState||null;l.value=v,v=u(m,f,y,d);for(let E=0;E!==y;++E)v[E]=e[E];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,d,m){const _=h!==null?h.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=d+_*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,v=d;y!==_;++y,v+=4)o.copy(h[y]).applyMatrix4(x,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function Im(n){let t=new WeakMap;function e(o,a){return a===uo?o.mapping=vs:a===Ia&&(o.mapping=xs),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===uo||a===Ia)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new qf(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const fs=4,Yc=[.125,.215,.35,.446,.526,.582],Li=20,aa=new Xl,jc=new bt;let la=null,ca=0,ua=0,ha=!1;const Pi=(1+Math.sqrt(5))/2,cs=1/Pi,Kc=[new R(-Pi,cs,0),new R(Pi,cs,0),new R(-cs,0,Pi),new R(cs,0,Pi),new R(0,Pi,-cs),new R(0,Pi,cs),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],Lm=new R;class _l{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=Lm}=r;la=this._renderer.getRenderTarget(),ca=this._renderer.getActiveCubeFace(),ua=this._renderer.getActiveMipmapLevel(),ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(la,ca,ua),this._renderer.xr.enabled=ha,t.scissorTest=!1,kr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vs||t.mapping===xs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),la=this._renderer.getRenderTarget(),ca=this._renderer.getActiveCubeFace(),ua=this._renderer.getActiveMipmapLevel(),ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:Hn,format:Pn,colorSpace:ys,depthBuffer:!1},s=Zc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zc(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Dm(r)),this._blurMaterial=Um(r,t,e)}return s}_compileMaterial(t){const e=new kt(this._lodPlanes[0],t);this._renderer.compile(e,aa)}_sceneToCubeUV(t,e,i,s,r){const l=new Sn(90,1,e,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(jc),h.toneMapping=pi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const _=new gn({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),g=new kt(new oi,_);let p=!1;const x=t.background;x?x.isColor&&(_.color.copy(x),t.background=null,p=!0):(_.color.copy(jc),p=!0);for(let y=0;y<6;y++){const v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[y],r.y,r.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[y]));const E=this._cubeSize;kr(s,v*E,y>2?E:0,E,E),h.setRenderTarget(s),p&&h.render(g,l),h.render(t,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=x}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===vs||t.mapping===xs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new kt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;kr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,aa)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Kc[(s-r-1)%Kc.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new kt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Li-1),_=r/m,g=isFinite(r)?1+Math.floor(u*_):Li;g>Li&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Li}`);const p=[];let x=0;for(let C=0;C<Li;++C){const D=C/_,b=Math.exp(-D*D/2);p.push(b),C===0?x+=b:C<g&&(x+=2*b)}for(let C=0;C<p.length;C++)p[C]=p[C]/x;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-i;const v=this._sizeLods[s],E=3*v*(s>y-fs?s-y+fs:0),T=4*(this._cubeSize-v);kr(e,E,T,3*v,2*v),l.setRenderTarget(e),l.render(h,aa)}}function Dm(n){const t=[],e=[],i=[];let s=n;const r=n-fs+1+Yc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-fs?l=Yc[o-n+fs-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,_=3,g=2,p=1,x=new Float32Array(_*m*d),y=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let T=0;T<d;T++){const C=T%3*2/3-1,D=T>2?0:-1,b=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];x.set(b,_*m*T),y.set(f,g*m*T);const S=[T,T,T,T,T,T];v.set(S,p*m*T)}const E=new Ee;E.setAttribute("position",new an(x,_)),E.setAttribute("uv",new an(y,g)),E.setAttribute("faceIndex",new an(v,p)),t.push(E),s>fs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Zc(n,t,e){const i=new En(n,t,e);return i.texture.mapping=So,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function kr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Um(n,t,e){const i=new Float32Array(Li),s=new R(0,1,0);return new ke({name:"SphericalGaussianBlur",defines:{n:Li,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ql(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Jc(){return new ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ql(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Qc(){return new ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function ql(){return`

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
	`}function Nm(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===uo||l===Ia,u=l===vs||l===xs;if(c||u){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new _l(n)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new _l(n)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Om(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&tr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Fm(n,t,e,i){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(h){const f=h.attributes;for(const d in f)t.update(f[d],n.ARRAY_BUFFER)}function c(h){const f=[],d=h.index,m=h.attributes.position;let _=0;if(d!==null){const x=d.array;_=d.version;for(let y=0,v=x.length;y<v;y+=3){const E=x[y+0],T=x[y+1],C=x[y+2];f.push(E,T,T,C,C,E)}}else if(m!==void 0){const x=m.array;_=m.version;for(let y=0,v=x.length/3-1;y<v;y+=3){const E=y+0,T=y+1,C=y+2;f.push(E,T,T,C,C,E)}}else return;const g=new(ju(f)?Qu:Ju)(f,1);g.version=_;const p=r.get(h);p&&t.remove(p),r.set(h,g)}function u(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Bm(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,f*o,m),e.update(d,i,m))}function u(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,i,1)}function h(f,d,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,_,0,m);let p=0;for(let x=0;x<m;x++)p+=d[x]*_[x];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function zm(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function km(n,t,e){const i=new WeakMap,s=new De;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let S=function(){D.dispose(),i.delete(a),a.removeEventListener("dispose",S)};var d=S;f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let v=0;m===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let E=a.attributes.position.count*v,T=1;E>t.maxTextureSize&&(T=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const C=new Float32Array(E*T*4*h),D=new Ku(C,E,T,h);D.type=Bn,D.needsUpdate=!0;const b=v*4;for(let I=0;I<h;I++){const B=p[I],V=x[I],K=y[I],G=E*T*4*I;for(let q=0;q<B.count;q++){const P=q*b;m===!0&&(s.fromBufferAttribute(B,q),C[G+P+0]=s.x,C[G+P+1]=s.y,C[G+P+2]=s.z,C[G+P+3]=0),_===!0&&(s.fromBufferAttribute(V,q),C[G+P+4]=s.x,C[G+P+5]=s.y,C[G+P+6]=s.z,C[G+P+7]=0),g===!0&&(s.fromBufferAttribute(K,q),C[G+P+8]=s.x,C[G+P+9]=s.y,C[G+P+10]=s.z,C[G+P+11]=K.itemSize===4?s.w:1)}}f={count:h,texture:D,size:new st(E,T)},i.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Hm(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const vh=new Je,tu=new rh(1,1),xh=new Ku,yh=new Pf,Mh=new nh,eu=[],nu=[],iu=new Float32Array(16),su=new Float32Array(9),ru=new Float32Array(4);function As(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=eu[s];if(r===void 0&&(r=new Float32Array(s),eu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function He(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ve(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Eo(n,t){let e=nu[t];e===void 0&&(e=new Int32Array(t),nu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Vm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Gm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2fv(this.addr,t),Ve(e,t)}}function Wm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;n.uniform3fv(this.addr,t),Ve(e,t)}}function Xm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4fv(this.addr,t),Ve(e,t)}}function qm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,i))return;ru.set(i),n.uniformMatrix2fv(this.addr,!1,ru),Ve(e,i)}}function $m(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,i))return;su.set(i),n.uniformMatrix3fv(this.addr,!1,su),Ve(e,i)}}function Ym(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,i))return;iu.set(i),n.uniformMatrix4fv(this.addr,!1,iu),Ve(e,i)}}function jm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Km(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2iv(this.addr,t),Ve(e,t)}}function Zm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3iv(this.addr,t),Ve(e,t)}}function Jm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4iv(this.addr,t),Ve(e,t)}}function Qm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function tg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2uiv(this.addr,t),Ve(e,t)}}function eg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3uiv(this.addr,t),Ve(e,t)}}function ng(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4uiv(this.addr,t),Ve(e,t)}}function ig(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(tu.compareFunction=Yu,r=tu):r=vh,e.setTexture2D(t||r,s)}function sg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||yh,s)}function rg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Mh,s)}function og(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||xh,s)}function ag(n){switch(n){case 5126:return Vm;case 35664:return Gm;case 35665:return Wm;case 35666:return Xm;case 35674:return qm;case 35675:return $m;case 35676:return Ym;case 5124:case 35670:return jm;case 35667:case 35671:return Km;case 35668:case 35672:return Zm;case 35669:case 35673:return Jm;case 5125:return Qm;case 36294:return tg;case 36295:return eg;case 36296:return ng;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return og}}function lg(n,t){n.uniform1fv(this.addr,t)}function cg(n,t){const e=As(t,this.size,2);n.uniform2fv(this.addr,e)}function ug(n,t){const e=As(t,this.size,3);n.uniform3fv(this.addr,e)}function hg(n,t){const e=As(t,this.size,4);n.uniform4fv(this.addr,e)}function fg(n,t){const e=As(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function dg(n,t){const e=As(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function pg(n,t){const e=As(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function mg(n,t){n.uniform1iv(this.addr,t)}function gg(n,t){n.uniform2iv(this.addr,t)}function _g(n,t){n.uniform3iv(this.addr,t)}function vg(n,t){n.uniform4iv(this.addr,t)}function xg(n,t){n.uniform1uiv(this.addr,t)}function yg(n,t){n.uniform2uiv(this.addr,t)}function Mg(n,t){n.uniform3uiv(this.addr,t)}function Sg(n,t){n.uniform4uiv(this.addr,t)}function bg(n,t,e){const i=this.cache,s=t.length,r=Eo(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||vh,r[o])}function Eg(n,t,e){const i=this.cache,s=t.length,r=Eo(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||yh,r[o])}function wg(n,t,e){const i=this.cache,s=t.length,r=Eo(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Mh,r[o])}function Tg(n,t,e){const i=this.cache,s=t.length,r=Eo(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||xh,r[o])}function Ag(n){switch(n){case 5126:return lg;case 35664:return cg;case 35665:return ug;case 35666:return hg;case 35674:return fg;case 35675:return dg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return _g;case 35669:case 35673:return vg;case 5125:return xg;case 36294:return yg;case 36295:return Mg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return Tg}}class Cg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ag(e.type)}}class Rg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ag(e.type)}}class Pg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const fa=/(\w+)(\])?(\[|\.)?/g;function ou(n,t){n.seq.push(t),n.map[t.id]=t}function Ig(n,t,e){const i=n.name,s=i.length;for(fa.lastIndex=0;;){const r=fa.exec(i),o=fa.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ou(e,c===void 0?new Cg(a,n,t):new Rg(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new Pg(a),ou(e,h)),e=h}}}class oo{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Ig(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function au(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Lg=37297;let Dg=0;function Ug(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const lu=new ee;function Ng(n){ae._getMatrix(lu,ae.workingColorSpace,n);const t=`mat3( ${lu.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(n)){case fo:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function cu(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Ug(n.getShaderSource(t),a)}else return r}function Og(n,t){const e=Ng(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Fg(n,t){let e;switch(t){case Du:e="Linear";break;case Uu:e="Reinhard";break;case Nu:e="Cineon";break;case El:e="ACESFilmic";break;case Fu:e="AgX";break;case Bu:e="Neutral";break;case Ou:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Hr=new R;function Bg(){ae.getLuminanceCoefficients(Hr);const n=Hr.x.toFixed(4),t=Hr.y.toFixed(4),e=Hr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qs).join(`
`)}function kg(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Hg(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function qs(n){return n!==""}function uu(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Vg=/^[ \t]*#include +<([\w\d./]+)>/gm;function vl(n){return n.replace(Vg,Wg)}const Gg=new Map;function Wg(n,t){let e=ne[t];if(e===void 0){const i=Gg.get(t);if(i!==void 0)e=ne[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return vl(e)}const Xg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fu(n){return n.replace(Xg,qg)}function qg(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function du(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function $g(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Pu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Iu?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ti&&(t="SHADOWMAP_TYPE_VSM"),t}function Yg(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case vs:case xs:t="ENVMAP_TYPE_CUBE";break;case So:t="ENVMAP_TYPE_CUBE_UV";break}return t}function jg(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===xs&&(t="ENVMAP_MODE_REFRACTION"),t}function Kg(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Lu:t="ENVMAP_BLENDING_MULTIPLY";break;case cf:t="ENVMAP_BLENDING_MIX";break;case uf:t="ENVMAP_BLENDING_ADD";break}return t}function Zg(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Jg(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=$g(e),c=Yg(e),u=jg(e),h=Kg(e),f=Zg(e),d=zg(e),m=kg(r),_=s.createProgram();let g,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(qs).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(qs).join(`
`),p.length>0&&(p+=`
`)):(g=[du(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qs).join(`
`),p=[du(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?ne.tonemapping_pars_fragment:"",e.toneMapping!==pi?Fg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,Og("linearToOutputTexel",e.outputColorSpace),Bg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qs).join(`
`)),o=vl(o),o=uu(o,e),o=hu(o,e),a=vl(a),a=uu(a,e),a=hu(a,e),o=fu(o),a=fu(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=x+g+o,v=x+p+a,E=au(s,s.VERTEX_SHADER,y),T=au(s,s.FRAGMENT_SHADER,v);s.attachShader(_,E),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(I){if(n.debug.checkShaderErrors){const B=s.getProgramInfoLog(_)||"",V=s.getShaderInfoLog(E)||"",K=s.getShaderInfoLog(T)||"",G=B.trim(),q=V.trim(),P=K.trim();let U=!0,Y=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,E,T);else{const Q=cu(s,E,"vertex"),J=cu(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+G+`
`+Q+`
`+J)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(q===""||P==="")&&(Y=!1);Y&&(I.diagnostics={runnable:U,programLog:G,vertexShader:{log:q,prefix:g},fragmentShader:{log:P,prefix:p}})}s.deleteShader(E),s.deleteShader(T),D=new oo(s,_),b=Hg(s,_)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,Lg)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=T,this}let Qg=0;class t_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new e_(t),e.set(t,i)),i}}class e_{constructor(t){this.id=Qg++,this.code=t,this.usedTimes=0}}function n_(n,t,e,i,s,r,o){const a=new Dl,l=new t_,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,S,I,B,V){const K=B.fog,G=V.geometry,q=b.isMeshStandardMaterial?B.environment:null,P=(b.isMeshStandardMaterial?e:t).get(b.envMap||q),U=P&&P.mapping===So?P.image.height:null,Y=m[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const Q=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,J=Q!==void 0?Q.length:0;let nt=0;G.morphAttributes.position!==void 0&&(nt=1),G.morphAttributes.normal!==void 0&&(nt=2),G.morphAttributes.color!==void 0&&(nt=3);let wt,Pt,Wt,W;if(Y){const ce=Un[Y];wt=ce.vertexShader,Pt=ce.fragmentShader}else wt=b.vertexShader,Pt=b.fragmentShader,l.update(b),Wt=l.getVertexShaderID(b),W=l.getFragmentShaderID(b);const et=n.getRenderTarget(),ct=n.state.buffers.depth.getReversed(),Mt=V.isInstancedMesh===!0,yt=V.isBatchedMesh===!0,Ht=!!b.map,ie=!!b.matcap,L=!!P,rt=!!b.aoMap,it=!!b.lightMap,H=!!b.bumpMap,tt=!!b.normalMap,ut=!!b.displacementMap,at=!!b.emissiveMap,dt=!!b.metalnessMap,Kt=!!b.roughnessMap,Yt=b.anisotropy>0,A=b.clearcoat>0,M=b.dispersion>0,k=b.iridescence>0,j=b.sheen>0,lt=b.transmission>0,Z=Yt&&!!b.anisotropyMap,Ut=A&&!!b.clearcoatMap,_t=A&&!!b.clearcoatNormalMap,It=A&&!!b.clearcoatRoughnessMap,Dt=k&&!!b.iridescenceMap,ht=k&&!!b.iridescenceThicknessMap,At=j&&!!b.sheenColorMap,$t=j&&!!b.sheenRoughnessMap,zt=!!b.specularMap,Et=!!b.specularColorMap,te=!!b.specularIntensityMap,O=lt&&!!b.transmissionMap,gt=lt&&!!b.thicknessMap,xt=!!b.gradientMap,Lt=!!b.alphaMap,ft=b.alphaTest>0,ot=!!b.alphaHash,Ft=!!b.extensions;let Zt=pi;b.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Zt=n.toneMapping);const Me={shaderID:Y,shaderType:b.type,shaderName:b.name,vertexShader:wt,fragmentShader:Pt,defines:b.defines,customVertexShaderID:Wt,customFragmentShaderID:W,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:yt,batchingColor:yt&&V._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&V.instanceColor!==null,instancingMorph:Mt&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:et===null?n.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:ys,alphaToCoverage:!!b.alphaToCoverage,map:Ht,matcap:ie,envMap:L,envMapMode:L&&P.mapping,envMapCubeUVHeight:U,aoMap:rt,lightMap:it,bumpMap:H,normalMap:tt,displacementMap:f&&ut,emissiveMap:at,normalMapObjectSpace:tt&&b.normalMapType===pf,normalMapTangentSpace:tt&&b.normalMapType===$u,metalnessMap:dt,roughnessMap:Kt,anisotropy:Yt,anisotropyMap:Z,clearcoat:A,clearcoatMap:Ut,clearcoatNormalMap:_t,clearcoatRoughnessMap:It,dispersion:M,iridescence:k,iridescenceMap:Dt,iridescenceThicknessMap:ht,sheen:j,sheenColorMap:At,sheenRoughnessMap:$t,specularMap:zt,specularColorMap:Et,specularIntensityMap:te,transmission:lt,transmissionMap:O,thicknessMap:gt,gradientMap:xt,opaque:b.transparent===!1&&b.blending===ds&&b.alphaToCoverage===!1,alphaMap:Lt,alphaTest:ft,alphaHash:ot,combine:b.combine,mapUv:Ht&&_(b.map.channel),aoMapUv:rt&&_(b.aoMap.channel),lightMapUv:it&&_(b.lightMap.channel),bumpMapUv:H&&_(b.bumpMap.channel),normalMapUv:tt&&_(b.normalMap.channel),displacementMapUv:ut&&_(b.displacementMap.channel),emissiveMapUv:at&&_(b.emissiveMap.channel),metalnessMapUv:dt&&_(b.metalnessMap.channel),roughnessMapUv:Kt&&_(b.roughnessMap.channel),anisotropyMapUv:Z&&_(b.anisotropyMap.channel),clearcoatMapUv:Ut&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:_t&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:It&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:At&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:$t&&_(b.sheenRoughnessMap.channel),specularMapUv:zt&&_(b.specularMap.channel),specularColorMapUv:Et&&_(b.specularColorMap.channel),specularIntensityMapUv:te&&_(b.specularIntensityMap.channel),transmissionMapUv:O&&_(b.transmissionMap.channel),thicknessMapUv:gt&&_(b.thicknessMap.channel),alphaMapUv:Lt&&_(b.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(tt||Yt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!G.attributes.uv&&(Ht||Lt),fog:!!K,useFog:b.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ct,skinning:V.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:nt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Zt,decodeVideoTexture:Ht&&b.map.isVideoTexture===!0&&ae.getTransfer(b.map.colorSpace)===pe,decodeVideoTextureEmissive:at&&b.emissiveMap.isVideoTexture===!0&&ae.getTransfer(b.emissiveMap.colorSpace)===pe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ze,flipSided:b.side===on,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ft&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&b.extensions.multiDraw===!0||yt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function p(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const I in b.defines)S.push(I),S.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(x(S,b),y(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function x(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function y(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){const S=m[b.type];let I;if(S){const B=Un[S];I=er.clone(B.uniforms)}else I=b.uniforms;return I}function E(b,S){let I;for(let B=0,V=u.length;B<V;B++){const K=u[B];if(K.cacheKey===S){I=K,++I.usedTimes;break}}return I===void 0&&(I=new Jg(n,S,b,r),u.push(I)),I}function T(b){if(--b.usedTimes===0){const S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),b.destroy()}}function C(b){l.remove(b)}function D(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:E,releaseProgram:T,releaseShaderCache:C,programs:u,dispose:D}}function i_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function s_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function pu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function mu(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,f,d,m,_,g){let p=n[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:_,group:g},n[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=_,p.group=g),t++,p}function a(h,f,d,m,_,g){const p=o(h,f,d,m,_,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(h,f,d,m,_,g){const p=o(h,f,d,m,_,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,f){e.length>1&&e.sort(h||s_),i.length>1&&i.sort(f||pu),s.length>1&&s.sort(f||pu)}function u(){for(let h=t,f=n.length;h<f;h++){const d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function r_(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new mu,n.set(i,[o])):s>=r.length?(o=new mu,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function o_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new bt};break;case"SpotLight":e={position:new R,direction:new R,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new R,halfWidth:new R,halfHeight:new R};break}return n[t.id]=e,e}}}function a_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let l_=0;function c_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function u_(n){const t=new o_,e=a_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new R);const s=new R,r=new ge,o=new ge;function a(c){let u=0,h=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,m=0,_=0,g=0,p=0,x=0,y=0,v=0,E=0,T=0,C=0;c.sort(c_);for(let b=0,S=c.length;b<S;b++){const I=c[b],B=I.color,V=I.intensity,K=I.distance,G=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=B.r*V,h+=B.g*V,f+=B.b*V;else if(I.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(I.sh.coefficients[q],V);C++}else if(I.isDirectionalLight){const q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const P=I.shadow,U=e.get(I);U.shadowIntensity=P.intensity,U.shadowBias=P.bias,U.shadowNormalBias=P.normalBias,U.shadowRadius=P.radius,U.shadowMapSize=P.mapSize,i.directionalShadow[d]=U,i.directionalShadowMap[d]=G,i.directionalShadowMatrix[d]=I.shadow.matrix,x++}i.directional[d]=q,d++}else if(I.isSpotLight){const q=t.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(B).multiplyScalar(V),q.distance=K,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,i.spot[_]=q;const P=I.shadow;if(I.map&&(i.spotLightMap[E]=I.map,E++,P.updateMatrices(I),I.castShadow&&T++),i.spotLightMatrix[_]=P.matrix,I.castShadow){const U=e.get(I);U.shadowIntensity=P.intensity,U.shadowBias=P.bias,U.shadowNormalBias=P.normalBias,U.shadowRadius=P.radius,U.shadowMapSize=P.mapSize,i.spotShadow[_]=U,i.spotShadowMap[_]=G,v++}_++}else if(I.isRectAreaLight){const q=t.get(I);q.color.copy(B).multiplyScalar(V),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),i.rectArea[g]=q,g++}else if(I.isPointLight){const q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){const P=I.shadow,U=e.get(I);U.shadowIntensity=P.intensity,U.shadowBias=P.bias,U.shadowNormalBias=P.normalBias,U.shadowRadius=P.radius,U.shadowMapSize=P.mapSize,U.shadowCameraNear=P.camera.near,U.shadowCameraFar=P.camera.far,i.pointShadow[m]=U,i.pointShadowMap[m]=G,i.pointShadowMatrix[m]=I.shadow.matrix,y++}i.point[m]=q,m++}else if(I.isHemisphereLight){const q=t.get(I);q.skyColor.copy(I.color).multiplyScalar(V),q.groundColor.copy(I.groundColor).multiplyScalar(V),i.hemi[p]=q,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const D=i.hash;(D.directionalLength!==d||D.pointLength!==m||D.spotLength!==_||D.rectAreaLength!==g||D.hemiLength!==p||D.numDirectionalShadows!==x||D.numPointShadows!==y||D.numSpotShadows!==v||D.numSpotMaps!==E||D.numLightProbes!==C)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+E-T,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,D.directionalLength=d,D.pointLength=m,D.spotLength=_,D.rectAreaLength=g,D.hemiLength=p,D.numDirectionalShadows=x,D.numPointShadows=y,D.numSpotShadows=v,D.numSpotMaps=E,D.numLightProbes=C,i.version=l_++)}function l(c,u){let h=0,f=0,d=0,m=0,_=0;const g=u.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const y=c[p];if(y.isDirectionalLight){const v=i.directional[h];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),h++}else if(y.isSpotLight){const v=i.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(y.isRectAreaLight){const v=i.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){const v=i.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:i}}function gu(n){const t=new u_(n),e=[],i=[];function s(u){c.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function h_(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new gu(n),t.set(s,[a])):r>=o.length?(a=new gu(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const f_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d_=`uniform sampler2D shadow_pass;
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
}`;function p_(n,t,e){let i=new Ol;const s=new st,r=new st,o=new De,a=new Nd({depthPacking:df}),l=new Od,c={},u=e.maxTextureSize,h={[gi]:on,[on]:gi,[ze]:ze},f=new ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:f_,fragmentShader:d_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Ee;m.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new kt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pu;let p=this.type;this.render=function(T,C,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const b=n.getRenderTarget(),S=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),B=n.state;B.setBlending(ii),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const V=p!==ti&&this.type===ti,K=p===ti&&this.type!==ti;for(let G=0,q=T.length;G<q;G++){const P=T[G],U=P.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",P,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const Y=U.getFrameExtents();if(s.multiply(Y),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Y.x),s.x=r.x*Y.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Y.y),s.y=r.y*Y.y,U.mapSize.y=r.y)),U.map===null||V===!0||K===!0){const J=this.type!==ti?{minFilter:mn,magFilter:mn}:{};U.map!==null&&U.map.dispose(),U.map=new En(s.x,s.y,J),U.map.texture.name=P.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();const Q=U.getViewportCount();for(let J=0;J<Q;J++){const nt=U.getViewport(J);o.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),B.viewport(o),U.updateMatrices(P,J),i=U.getFrustum(),v(C,D,U.camera,P,this.type)}U.isPointLightShadow!==!0&&this.type===ti&&x(U,D),U.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(b,S,I)};function x(T,C){const D=t.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new En(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(C,null,D,f,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(C,null,D,d,_,null)}function y(T,C,D,b){let S=null;const I=D.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)S=I;else if(S=D.isPointLight===!0?l:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const B=S.uuid,V=C.uuid;let K=c[B];K===void 0&&(K={},c[B]=K);let G=K[V];G===void 0&&(G=S.clone(),K[V]=G,C.addEventListener("dispose",E)),S=G}if(S.visible=C.visible,S.wireframe=C.wireframe,b===ti?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:h[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const B=n.properties.get(S);B.light=D}return S}function v(T,C,D,b,S){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===ti)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,T.matrixWorld);const V=t.update(T),K=T.material;if(Array.isArray(K)){const G=V.groups;for(let q=0,P=G.length;q<P;q++){const U=G[q],Y=K[U.materialIndex];if(Y&&Y.visible){const Q=y(T,Y,b,S);T.onBeforeShadow(n,T,C,D,V,Q,U),n.renderBufferDirect(D,null,V,Q,T,U),T.onAfterShadow(n,T,C,D,V,Q,U)}}}else if(K.visible){const G=y(T,K,b,S);T.onBeforeShadow(n,T,C,D,V,G,null),n.renderBufferDirect(D,null,V,G,T,null),T.onAfterShadow(n,T,C,D,V,G,null)}}const B=T.children;for(let V=0,K=B.length;V<K;V++)v(B[V],C,D,b,S)}function E(T){T.target.removeEventListener("dispose",E);for(const D in c){const b=c[D],S=T.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const m_={[Ea]:wa,[Ta]:Ra,[Aa]:Pa,[_s]:Ca,[wa]:Ea,[Ra]:Ta,[Pa]:Aa,[Ca]:_s};function g_(n,t){function e(){let O=!1;const gt=new De;let xt=null;const Lt=new De(0,0,0,0);return{setMask:function(ft){xt!==ft&&!O&&(n.colorMask(ft,ft,ft,ft),xt=ft)},setLocked:function(ft){O=ft},setClear:function(ft,ot,Ft,Zt,Me){Me===!0&&(ft*=Zt,ot*=Zt,Ft*=Zt),gt.set(ft,ot,Ft,Zt),Lt.equals(gt)===!1&&(n.clearColor(ft,ot,Ft,Zt),Lt.copy(gt))},reset:function(){O=!1,xt=null,Lt.set(-1,0,0,0)}}}function i(){let O=!1,gt=!1,xt=null,Lt=null,ft=null;return{setReversed:function(ot){if(gt!==ot){const Ft=t.get("EXT_clip_control");ot?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),gt=ot;const Zt=ft;ft=null,this.setClear(Zt)}},getReversed:function(){return gt},setTest:function(ot){ot?et(n.DEPTH_TEST):ct(n.DEPTH_TEST)},setMask:function(ot){xt!==ot&&!O&&(n.depthMask(ot),xt=ot)},setFunc:function(ot){if(gt&&(ot=m_[ot]),Lt!==ot){switch(ot){case Ea:n.depthFunc(n.NEVER);break;case wa:n.depthFunc(n.ALWAYS);break;case Ta:n.depthFunc(n.LESS);break;case _s:n.depthFunc(n.LEQUAL);break;case Aa:n.depthFunc(n.EQUAL);break;case Ca:n.depthFunc(n.GEQUAL);break;case Ra:n.depthFunc(n.GREATER);break;case Pa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Lt=ot}},setLocked:function(ot){O=ot},setClear:function(ot){ft!==ot&&(gt&&(ot=1-ot),n.clearDepth(ot),ft=ot)},reset:function(){O=!1,xt=null,Lt=null,ft=null,gt=!1}}}function s(){let O=!1,gt=null,xt=null,Lt=null,ft=null,ot=null,Ft=null,Zt=null,Me=null;return{setTest:function(ce){O||(ce?et(n.STENCIL_TEST):ct(n.STENCIL_TEST))},setMask:function(ce){gt!==ce&&!O&&(n.stencilMask(ce),gt=ce)},setFunc:function(ce,$n,Dn){(xt!==ce||Lt!==$n||ft!==Dn)&&(n.stencilFunc(ce,$n,Dn),xt=ce,Lt=$n,ft=Dn)},setOp:function(ce,$n,Dn){(ot!==ce||Ft!==$n||Zt!==Dn)&&(n.stencilOp(ce,$n,Dn),ot=ce,Ft=$n,Zt=Dn)},setLocked:function(ce){O=ce},setClear:function(ce){Me!==ce&&(n.clearStencil(ce),Me=ce)},reset:function(){O=!1,gt=null,xt=null,Lt=null,ft=null,ot=null,Ft=null,Zt=null,Me=null}}}const r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,d=[],m=null,_=!1,g=null,p=null,x=null,y=null,v=null,E=null,T=null,C=new bt(0,0,0),D=0,b=!1,S=null,I=null,B=null,V=null,K=null;const G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,P=0;const U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(U)[1]),q=P>=1):U.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),q=P>=2);let Y=null,Q={};const J=n.getParameter(n.SCISSOR_BOX),nt=n.getParameter(n.VIEWPORT),wt=new De().fromArray(J),Pt=new De().fromArray(nt);function Wt(O,gt,xt,Lt){const ft=new Uint8Array(4),ot=n.createTexture();n.bindTexture(O,ot),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ft=0;Ft<xt;Ft++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(gt,0,n.RGBA,1,1,Lt,0,n.RGBA,n.UNSIGNED_BYTE,ft):n.texImage2D(gt+Ft,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ft);return ot}const W={};W[n.TEXTURE_2D]=Wt(n.TEXTURE_2D,n.TEXTURE_2D,1),W[n.TEXTURE_CUBE_MAP]=Wt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[n.TEXTURE_2D_ARRAY]=Wt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),W[n.TEXTURE_3D]=Wt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),et(n.DEPTH_TEST),o.setFunc(_s),H(!1),tt(oc),et(n.CULL_FACE),rt(ii);function et(O){u[O]!==!0&&(n.enable(O),u[O]=!0)}function ct(O){u[O]!==!1&&(n.disable(O),u[O]=!1)}function Mt(O,gt){return h[O]!==gt?(n.bindFramebuffer(O,gt),h[O]=gt,O===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=gt),O===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=gt),!0):!1}function yt(O,gt){let xt=d,Lt=!1;if(O){xt=f.get(gt),xt===void 0&&(xt=[],f.set(gt,xt));const ft=O.textures;if(xt.length!==ft.length||xt[0]!==n.COLOR_ATTACHMENT0){for(let ot=0,Ft=ft.length;ot<Ft;ot++)xt[ot]=n.COLOR_ATTACHMENT0+ot;xt.length=ft.length,Lt=!0}}else xt[0]!==n.BACK&&(xt[0]=n.BACK,Lt=!0);Lt&&n.drawBuffers(xt)}function Ht(O){return m!==O?(n.useProgram(O),m=O,!0):!1}const ie={[Ii]:n.FUNC_ADD,[Xh]:n.FUNC_SUBTRACT,[qh]:n.FUNC_REVERSE_SUBTRACT};ie[$h]=n.MIN,ie[Yh]=n.MAX;const L={[jh]:n.ZERO,[Kh]:n.ONE,[Zh]:n.SRC_COLOR,[Sa]:n.SRC_ALPHA,[sf]:n.SRC_ALPHA_SATURATE,[ef]:n.DST_COLOR,[Qh]:n.DST_ALPHA,[Jh]:n.ONE_MINUS_SRC_COLOR,[ba]:n.ONE_MINUS_SRC_ALPHA,[nf]:n.ONE_MINUS_DST_COLOR,[tf]:n.ONE_MINUS_DST_ALPHA,[rf]:n.CONSTANT_COLOR,[of]:n.ONE_MINUS_CONSTANT_COLOR,[af]:n.CONSTANT_ALPHA,[lf]:n.ONE_MINUS_CONSTANT_ALPHA};function rt(O,gt,xt,Lt,ft,ot,Ft,Zt,Me,ce){if(O===ii){_===!0&&(ct(n.BLEND),_=!1);return}if(_===!1&&(et(n.BLEND),_=!0),O!==Wh){if(O!==g||ce!==b){if((p!==Ii||v!==Ii)&&(n.blendEquation(n.FUNC_ADD),p=Ii,v=Ii),ce)switch(O){case ds:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case In:n.blendFunc(n.ONE,n.ONE);break;case ac:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ds:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case In:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ac:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}x=null,y=null,E=null,T=null,C.set(0,0,0),D=0,g=O,b=ce}return}ft=ft||gt,ot=ot||xt,Ft=Ft||Lt,(gt!==p||ft!==v)&&(n.blendEquationSeparate(ie[gt],ie[ft]),p=gt,v=ft),(xt!==x||Lt!==y||ot!==E||Ft!==T)&&(n.blendFuncSeparate(L[xt],L[Lt],L[ot],L[Ft]),x=xt,y=Lt,E=ot,T=Ft),(Zt.equals(C)===!1||Me!==D)&&(n.blendColor(Zt.r,Zt.g,Zt.b,Me),C.copy(Zt),D=Me),g=O,b=!1}function it(O,gt){O.side===ze?ct(n.CULL_FACE):et(n.CULL_FACE);let xt=O.side===on;gt&&(xt=!xt),H(xt),O.blending===ds&&O.transparent===!1?rt(ii):rt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);const Lt=O.stencilWrite;a.setTest(Lt),Lt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),at(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?et(n.SAMPLE_ALPHA_TO_COVERAGE):ct(n.SAMPLE_ALPHA_TO_COVERAGE)}function H(O){S!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),S=O)}function tt(O){O!==Vh?(et(n.CULL_FACE),O!==I&&(O===oc?n.cullFace(n.BACK):O===Gh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ct(n.CULL_FACE),I=O}function ut(O){O!==B&&(q&&n.lineWidth(O),B=O)}function at(O,gt,xt){O?(et(n.POLYGON_OFFSET_FILL),(V!==gt||K!==xt)&&(n.polygonOffset(gt,xt),V=gt,K=xt)):ct(n.POLYGON_OFFSET_FILL)}function dt(O){O?et(n.SCISSOR_TEST):ct(n.SCISSOR_TEST)}function Kt(O){O===void 0&&(O=n.TEXTURE0+G-1),Y!==O&&(n.activeTexture(O),Y=O)}function Yt(O,gt,xt){xt===void 0&&(Y===null?xt=n.TEXTURE0+G-1:xt=Y);let Lt=Q[xt];Lt===void 0&&(Lt={type:void 0,texture:void 0},Q[xt]=Lt),(Lt.type!==O||Lt.texture!==gt)&&(Y!==xt&&(n.activeTexture(xt),Y=xt),n.bindTexture(O,gt||W[O]),Lt.type=O,Lt.texture=gt)}function A(){const O=Q[Y];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function M(){try{n.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function j(){try{n.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function lt(){try{n.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ut(){try{n.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function _t(){try{n.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function It(){try{n.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Dt(){try{n.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ht(){try{n.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function At(O){wt.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),wt.copy(O))}function $t(O){Pt.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),Pt.copy(O))}function zt(O,gt){let xt=c.get(gt);xt===void 0&&(xt=new WeakMap,c.set(gt,xt));let Lt=xt.get(O);Lt===void 0&&(Lt=n.getUniformBlockIndex(gt,O.name),xt.set(O,Lt))}function Et(O,gt){const Lt=c.get(gt).get(O);l.get(gt)!==Lt&&(n.uniformBlockBinding(gt,Lt,O.__bindingPointIndex),l.set(gt,Lt))}function te(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},Y=null,Q={},h={},f=new WeakMap,d=[],m=null,_=!1,g=null,p=null,x=null,y=null,v=null,E=null,T=null,C=new bt(0,0,0),D=0,b=!1,S=null,I=null,B=null,V=null,K=null,wt.set(0,0,n.canvas.width,n.canvas.height),Pt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:et,disable:ct,bindFramebuffer:Mt,drawBuffers:yt,useProgram:Ht,setBlending:rt,setMaterial:it,setFlipSided:H,setCullFace:tt,setLineWidth:ut,setPolygonOffset:at,setScissorTest:dt,activeTexture:Kt,bindTexture:Yt,unbindTexture:A,compressedTexImage2D:M,compressedTexImage3D:k,texImage2D:Dt,texImage3D:ht,updateUBOMapping:zt,uniformBlockBinding:Et,texStorage2D:_t,texStorage3D:It,texSubImage2D:j,texSubImage3D:lt,compressedTexSubImage2D:Z,compressedTexSubImage3D:Ut,scissor:At,viewport:$t,reset:te}}function __(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,M){return d?new OffscreenCanvas(A,M):mo("canvas")}function _(A,M,k){let j=1;const lt=Yt(A);if((lt.width>k||lt.height>k)&&(j=k/Math.max(lt.width,lt.height)),j<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const Z=Math.floor(j*lt.width),Ut=Math.floor(j*lt.height);h===void 0&&(h=m(Z,Ut));const _t=M?m(Z,Ut):h;return _t.width=Z,_t.height=Ut,_t.getContext("2d").drawImage(A,0,0,Z,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+Z+"x"+Ut+")."),_t}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),A;return A}function g(A){return A.generateMipmaps}function p(A){n.generateMipmap(A)}function x(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(A,M,k,j,lt=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Z=M;if(M===n.RED&&(k===n.FLOAT&&(Z=n.R32F),k===n.HALF_FLOAT&&(Z=n.R16F),k===n.UNSIGNED_BYTE&&(Z=n.R8)),M===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.R8UI),k===n.UNSIGNED_SHORT&&(Z=n.R16UI),k===n.UNSIGNED_INT&&(Z=n.R32UI),k===n.BYTE&&(Z=n.R8I),k===n.SHORT&&(Z=n.R16I),k===n.INT&&(Z=n.R32I)),M===n.RG&&(k===n.FLOAT&&(Z=n.RG32F),k===n.HALF_FLOAT&&(Z=n.RG16F),k===n.UNSIGNED_BYTE&&(Z=n.RG8)),M===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RG8UI),k===n.UNSIGNED_SHORT&&(Z=n.RG16UI),k===n.UNSIGNED_INT&&(Z=n.RG32UI),k===n.BYTE&&(Z=n.RG8I),k===n.SHORT&&(Z=n.RG16I),k===n.INT&&(Z=n.RG32I)),M===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),k===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),k===n.UNSIGNED_INT&&(Z=n.RGB32UI),k===n.BYTE&&(Z=n.RGB8I),k===n.SHORT&&(Z=n.RGB16I),k===n.INT&&(Z=n.RGB32I)),M===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),k===n.UNSIGNED_INT&&(Z=n.RGBA32UI),k===n.BYTE&&(Z=n.RGBA8I),k===n.SHORT&&(Z=n.RGBA16I),k===n.INT&&(Z=n.RGBA32I)),M===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),M===n.RGBA){const Ut=lt?fo:ae.getTransfer(j);k===n.FLOAT&&(Z=n.RGBA32F),k===n.HALF_FLOAT&&(Z=n.RGBA16F),k===n.UNSIGNED_BYTE&&(Z=Ut===pe?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(A,M){let k;return A?M===null||M===Fi||M===Zs?k=n.DEPTH24_STENCIL8:M===Bn?k=n.DEPTH32F_STENCIL8:M===Ks&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Fi||M===Zs?k=n.DEPTH_COMPONENT24:M===Bn?k=n.DEPTH_COMPONENT32F:M===Ks&&(k=n.DEPTH_COMPONENT16),k}function E(A,M){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==mn&&A.minFilter!==Fn?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function T(A){const M=A.target;M.removeEventListener("dispose",T),D(M),M.isVideoTexture&&u.delete(M)}function C(A){const M=A.target;M.removeEventListener("dispose",C),S(M)}function D(A){const M=i.get(A);if(M.__webglInit===void 0)return;const k=A.source,j=f.get(k);if(j){const lt=j[M.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&b(A),Object.keys(j).length===0&&f.delete(k)}i.remove(A)}function b(A){const M=i.get(A);n.deleteTexture(M.__webglTexture);const k=A.source,j=f.get(k);delete j[M.__cacheKey],o.memory.textures--}function S(A){const M=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let lt=0;lt<M.__webglFramebuffer[j].length;lt++)n.deleteFramebuffer(M.__webglFramebuffer[j][lt]);else n.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)n.deleteFramebuffer(M.__webglFramebuffer[j]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const k=A.textures;for(let j=0,lt=k.length;j<lt;j++){const Z=i.get(k[j]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(k[j])}i.remove(A)}let I=0;function B(){I=0}function V(){const A=I;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),I+=1,A}function K(A){const M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function G(A,M){const k=i.get(A);if(A.isVideoTexture&&dt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){const j=A.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(k,A,M);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+M)}function q(A,M){const k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){W(k,A,M);return}e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+M)}function P(A,M){const k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){W(k,A,M);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+M)}function U(A,M){const k=i.get(A);if(A.version>0&&k.__version!==A.version){et(k,A,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+M)}const Y={[ho]:n.REPEAT,[Di]:n.CLAMP_TO_EDGE,[La]:n.MIRRORED_REPEAT},Q={[mn]:n.NEAREST,[hf]:n.NEAREST_MIPMAP_NEAREST,[ur]:n.NEAREST_MIPMAP_LINEAR,[Fn]:n.LINEAR,[Po]:n.LINEAR_MIPMAP_NEAREST,[Ui]:n.LINEAR_MIPMAP_LINEAR},J={[mf]:n.NEVER,[Mf]:n.ALWAYS,[gf]:n.LESS,[Yu]:n.LEQUAL,[_f]:n.EQUAL,[yf]:n.GEQUAL,[vf]:n.GREATER,[xf]:n.NOTEQUAL};function nt(A,M){if(M.type===Bn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Fn||M.magFilter===Po||M.magFilter===ur||M.magFilter===Ui||M.minFilter===Fn||M.minFilter===Po||M.minFilter===ur||M.minFilter===Ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,Y[M.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Y[M.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Y[M.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Q[M.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Q[M.minFilter]),M.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,J[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===mn||M.minFilter!==ur&&M.minFilter!==Ui||M.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function wt(A,M){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",T));const j=M.source;let lt=f.get(j);lt===void 0&&(lt={},f.set(j,lt));const Z=K(M);if(Z!==A.__cacheKey){lt[Z]===void 0&&(lt[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),lt[Z].usedTimes++;const Ut=lt[A.__cacheKey];Ut!==void 0&&(lt[A.__cacheKey].usedTimes--,Ut.usedTimes===0&&b(M)),A.__cacheKey=Z,A.__webglTexture=lt[Z].texture}return k}function Pt(A,M,k){return Math.floor(Math.floor(A/k)/M)}function Wt(A,M,k,j){const Z=A.updateRanges;if(Z.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,k,j,M.data);else{Z.sort((ht,At)=>ht.start-At.start);let Ut=0;for(let ht=1;ht<Z.length;ht++){const At=Z[Ut],$t=Z[ht],zt=At.start+At.count,Et=Pt($t.start,M.width,4),te=Pt(At.start,M.width,4);$t.start<=zt+1&&Et===te&&Pt($t.start+$t.count-1,M.width,4)===Et?At.count=Math.max(At.count,$t.start+$t.count-At.start):(++Ut,Z[Ut]=$t)}Z.length=Ut+1;const _t=n.getParameter(n.UNPACK_ROW_LENGTH),It=n.getParameter(n.UNPACK_SKIP_PIXELS),Dt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let ht=0,At=Z.length;ht<At;ht++){const $t=Z[ht],zt=Math.floor($t.start/4),Et=Math.ceil($t.count/4),te=zt%M.width,O=Math.floor(zt/M.width),gt=Et,xt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,te),n.pixelStorei(n.UNPACK_SKIP_ROWS,O),e.texSubImage2D(n.TEXTURE_2D,0,te,O,gt,xt,k,j,M.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,_t),n.pixelStorei(n.UNPACK_SKIP_PIXELS,It),n.pixelStorei(n.UNPACK_SKIP_ROWS,Dt)}}function W(A,M,k){let j=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(j=n.TEXTURE_3D);const lt=wt(A,M),Z=M.source;e.bindTexture(j,A.__webglTexture,n.TEXTURE0+k);const Ut=i.get(Z);if(Z.version!==Ut.__version||lt===!0){e.activeTexture(n.TEXTURE0+k);const _t=ae.getPrimaries(ae.workingColorSpace),It=M.colorSpace===ei?null:ae.getPrimaries(M.colorSpace),Dt=M.colorSpace===ei||_t===It?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let ht=_(M.image,!1,s.maxTextureSize);ht=Kt(M,ht);const At=r.convert(M.format,M.colorSpace),$t=r.convert(M.type);let zt=y(M.internalFormat,At,$t,M.colorSpace,M.isVideoTexture);nt(j,M);let Et;const te=M.mipmaps,O=M.isVideoTexture!==!0,gt=Ut.__version===void 0||lt===!0,xt=Z.dataReady,Lt=E(M,ht);if(M.isDepthTexture)zt=v(M.format===Qs,M.type),gt&&(O?e.texStorage2D(n.TEXTURE_2D,1,zt,ht.width,ht.height):e.texImage2D(n.TEXTURE_2D,0,zt,ht.width,ht.height,0,At,$t,null));else if(M.isDataTexture)if(te.length>0){O&&gt&&e.texStorage2D(n.TEXTURE_2D,Lt,zt,te[0].width,te[0].height);for(let ft=0,ot=te.length;ft<ot;ft++)Et=te[ft],O?xt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Et.width,Et.height,At,$t,Et.data):e.texImage2D(n.TEXTURE_2D,ft,zt,Et.width,Et.height,0,At,$t,Et.data);M.generateMipmaps=!1}else O?(gt&&e.texStorage2D(n.TEXTURE_2D,Lt,zt,ht.width,ht.height),xt&&Wt(M,ht,At,$t)):e.texImage2D(n.TEXTURE_2D,0,zt,ht.width,ht.height,0,At,$t,ht.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){O&&gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Lt,zt,te[0].width,te[0].height,ht.depth);for(let ft=0,ot=te.length;ft<ot;ft++)if(Et=te[ft],M.format!==Pn)if(At!==null)if(O){if(xt)if(M.layerUpdates.size>0){const Ft=$c(Et.width,Et.height,M.format,M.type);for(const Zt of M.layerUpdates){const Me=Et.data.subarray(Zt*Ft/Et.data.BYTES_PER_ELEMENT,(Zt+1)*Ft/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,Zt,Et.width,Et.height,1,At,Me)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Et.width,Et.height,ht.depth,At,Et.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,zt,Et.width,Et.height,ht.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?xt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Et.width,Et.height,ht.depth,At,$t,Et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,zt,Et.width,Et.height,ht.depth,0,At,$t,Et.data)}else{O&&gt&&e.texStorage2D(n.TEXTURE_2D,Lt,zt,te[0].width,te[0].height);for(let ft=0,ot=te.length;ft<ot;ft++)Et=te[ft],M.format!==Pn?At!==null?O?xt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,Et.width,Et.height,At,Et.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,zt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?xt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Et.width,Et.height,At,$t,Et.data):e.texImage2D(n.TEXTURE_2D,ft,zt,Et.width,Et.height,0,At,$t,Et.data)}else if(M.isDataArrayTexture)if(O){if(gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Lt,zt,ht.width,ht.height,ht.depth),xt)if(M.layerUpdates.size>0){const ft=$c(ht.width,ht.height,M.format,M.type);for(const ot of M.layerUpdates){const Ft=ht.data.subarray(ot*ft/ht.data.BYTES_PER_ELEMENT,(ot+1)*ft/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ot,ht.width,ht.height,1,At,$t,Ft)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,At,$t,ht.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,zt,ht.width,ht.height,ht.depth,0,At,$t,ht.data);else if(M.isData3DTexture)O?(gt&&e.texStorage3D(n.TEXTURE_3D,Lt,zt,ht.width,ht.height,ht.depth),xt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,At,$t,ht.data)):e.texImage3D(n.TEXTURE_3D,0,zt,ht.width,ht.height,ht.depth,0,At,$t,ht.data);else if(M.isFramebufferTexture){if(gt)if(O)e.texStorage2D(n.TEXTURE_2D,Lt,zt,ht.width,ht.height);else{let ft=ht.width,ot=ht.height;for(let Ft=0;Ft<Lt;Ft++)e.texImage2D(n.TEXTURE_2D,Ft,zt,ft,ot,0,At,$t,null),ft>>=1,ot>>=1}}else if(te.length>0){if(O&&gt){const ft=Yt(te[0]);e.texStorage2D(n.TEXTURE_2D,Lt,zt,ft.width,ft.height)}for(let ft=0,ot=te.length;ft<ot;ft++)Et=te[ft],O?xt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,At,$t,Et):e.texImage2D(n.TEXTURE_2D,ft,zt,At,$t,Et);M.generateMipmaps=!1}else if(O){if(gt){const ft=Yt(ht);e.texStorage2D(n.TEXTURE_2D,Lt,zt,ft.width,ft.height)}xt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,At,$t,ht)}else e.texImage2D(n.TEXTURE_2D,0,zt,At,$t,ht);g(M)&&p(j),Ut.__version=Z.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function et(A,M,k){if(M.image.length!==6)return;const j=wt(A,M),lt=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+k);const Z=i.get(lt);if(lt.version!==Z.__version||j===!0){e.activeTexture(n.TEXTURE0+k);const Ut=ae.getPrimaries(ae.workingColorSpace),_t=M.colorSpace===ei?null:ae.getPrimaries(M.colorSpace),It=M.colorSpace===ei||Ut===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);const Dt=M.isCompressedTexture||M.image[0].isCompressedTexture,ht=M.image[0]&&M.image[0].isDataTexture,At=[];for(let ot=0;ot<6;ot++)!Dt&&!ht?At[ot]=_(M.image[ot],!0,s.maxCubemapSize):At[ot]=ht?M.image[ot].image:M.image[ot],At[ot]=Kt(M,At[ot]);const $t=At[0],zt=r.convert(M.format,M.colorSpace),Et=r.convert(M.type),te=y(M.internalFormat,zt,Et,M.colorSpace),O=M.isVideoTexture!==!0,gt=Z.__version===void 0||j===!0,xt=lt.dataReady;let Lt=E(M,$t);nt(n.TEXTURE_CUBE_MAP,M);let ft;if(Dt){O&&gt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,te,$t.width,$t.height);for(let ot=0;ot<6;ot++){ft=At[ot].mipmaps;for(let Ft=0;Ft<ft.length;Ft++){const Zt=ft[Ft];M.format!==Pn?zt!==null?O?xt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ft,0,0,Zt.width,Zt.height,zt,Zt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ft,te,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ft,0,0,Zt.width,Zt.height,zt,Et,Zt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ft,te,Zt.width,Zt.height,0,zt,Et,Zt.data)}}}else{if(ft=M.mipmaps,O&&gt){ft.length>0&&Lt++;const ot=Yt(At[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,te,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(ht){O?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,At[ot].width,At[ot].height,zt,Et,At[ot].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,te,At[ot].width,At[ot].height,0,zt,Et,At[ot].data);for(let Ft=0;Ft<ft.length;Ft++){const Me=ft[Ft].image[ot].image;O?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ft+1,0,0,Me.width,Me.height,zt,Et,Me.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ft+1,te,Me.width,Me.height,0,zt,Et,Me.data)}}else{O?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,zt,Et,At[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,te,zt,Et,At[ot]);for(let Ft=0;Ft<ft.length;Ft++){const Zt=ft[Ft];O?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ft+1,0,0,zt,Et,Zt.image[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ft+1,te,zt,Et,Zt.image[ot])}}}g(M)&&p(n.TEXTURE_CUBE_MAP),Z.__version=lt.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function ct(A,M,k,j,lt,Z){const Ut=r.convert(k.format,k.colorSpace),_t=r.convert(k.type),It=y(k.internalFormat,Ut,_t,k.colorSpace),Dt=i.get(M),ht=i.get(k);if(ht.__renderTarget=M,!Dt.__hasExternalTextures){const At=Math.max(1,M.width>>Z),$t=Math.max(1,M.height>>Z);lt===n.TEXTURE_3D||lt===n.TEXTURE_2D_ARRAY?e.texImage3D(lt,Z,It,At,$t,M.depth,0,Ut,_t,null):e.texImage2D(lt,Z,It,At,$t,0,Ut,_t,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),at(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,lt,ht.__webglTexture,0,ut(M)):(lt===n.TEXTURE_2D||lt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,lt,ht.__webglTexture,Z),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Mt(A,M,k){if(n.bindRenderbuffer(n.RENDERBUFFER,A),M.depthBuffer){const j=M.depthTexture,lt=j&&j.isDepthTexture?j.type:null,Z=v(M.stencilBuffer,lt),Ut=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=ut(M);at(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t,Z,M.width,M.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,Z,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Z,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ut,n.RENDERBUFFER,A)}else{const j=M.textures;for(let lt=0;lt<j.length;lt++){const Z=j[lt],Ut=r.convert(Z.format,Z.colorSpace),_t=r.convert(Z.type),It=y(Z.internalFormat,Ut,_t,Z.colorSpace),Dt=ut(M);k&&at(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,It,M.width,M.height):at(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dt,It,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,It,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function yt(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=i.get(M.depthTexture);j.__renderTarget=M,(!j.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),G(M.depthTexture,0);const lt=j.__webglTexture,Z=ut(M);if(M.depthTexture.format===Js)at(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0);else if(M.depthTexture.format===Qs)at(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function Ht(A){const M=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){const j=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),j){const lt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,j.removeEventListener("dispose",lt)};j.addEventListener("dispose",lt),M.__depthDisposeCallback=lt}M.__boundDepthTexture=j}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const j=A.texture.mipmaps;j&&j.length>0?yt(M.__webglFramebuffer[0],A):yt(M.__webglFramebuffer,A)}else if(k){M.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[j]),M.__webglDepthbuffer[j]===void 0)M.__webglDepthbuffer[j]=n.createRenderbuffer(),Mt(M.__webglDepthbuffer[j],A,!1);else{const lt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,Z)}}else{const j=A.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Mt(M.__webglDepthbuffer,A,!1);else{const lt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,Z)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(A,M,k){const j=i.get(A);M!==void 0&&ct(j.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Ht(A)}function L(A){const M=A.texture,k=i.get(A),j=i.get(M);A.addEventListener("dispose",C);const lt=A.textures,Z=A.isWebGLCubeRenderTarget===!0,Ut=lt.length>1;if(Ut||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=M.version,o.memory.textures++),Z){k.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer[_t]=[];for(let It=0;It<M.mipmaps.length;It++)k.__webglFramebuffer[_t][It]=n.createFramebuffer()}else k.__webglFramebuffer[_t]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer=[];for(let _t=0;_t<M.mipmaps.length;_t++)k.__webglFramebuffer[_t]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Ut)for(let _t=0,It=lt.length;_t<It;_t++){const Dt=i.get(lt[_t]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&at(A)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let _t=0;_t<lt.length;_t++){const It=lt[_t];k.__webglColorRenderbuffer[_t]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[_t]);const Dt=r.convert(It.format,It.colorSpace),ht=r.convert(It.type),At=y(It.internalFormat,Dt,ht,It.colorSpace,A.isXRRenderTarget===!0),$t=ut(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,$t,At,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,k.__webglColorRenderbuffer[_t])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Mt(k.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),nt(n.TEXTURE_CUBE_MAP,M);for(let _t=0;_t<6;_t++)if(M.mipmaps&&M.mipmaps.length>0)for(let It=0;It<M.mipmaps.length;It++)ct(k.__webglFramebuffer[_t][It],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,It);else ct(k.__webglFramebuffer[_t],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);g(M)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let _t=0,It=lt.length;_t<It;_t++){const Dt=lt[_t],ht=i.get(Dt);let At=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(At=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(At,ht.__webglTexture),nt(At,Dt),ct(k.__webglFramebuffer,A,Dt,n.COLOR_ATTACHMENT0+_t,At,0),g(Dt)&&p(At)}e.unbindTexture()}else{let _t=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(_t=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(_t,j.__webglTexture),nt(_t,M),M.mipmaps&&M.mipmaps.length>0)for(let It=0;It<M.mipmaps.length;It++)ct(k.__webglFramebuffer[It],A,M,n.COLOR_ATTACHMENT0,_t,It);else ct(k.__webglFramebuffer,A,M,n.COLOR_ATTACHMENT0,_t,0);g(M)&&p(_t),e.unbindTexture()}A.depthBuffer&&Ht(A)}function rt(A){const M=A.textures;for(let k=0,j=M.length;k<j;k++){const lt=M[k];if(g(lt)){const Z=x(A),Ut=i.get(lt).__webglTexture;e.bindTexture(Z,Ut),p(Z),e.unbindTexture()}}}const it=[],H=[];function tt(A){if(A.samples>0){if(at(A)===!1){const M=A.textures,k=A.width,j=A.height;let lt=n.COLOR_BUFFER_BIT;const Z=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ut=i.get(A),_t=M.length>1;if(_t)for(let Dt=0;Dt<M.length;Dt++)e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer);const It=A.texture.mipmaps;It&&It.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Dt=0;Dt<M.length;Dt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(lt|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(lt|=n.STENCIL_BUFFER_BIT)),_t){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[Dt]);const ht=i.get(M[Dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ht,0)}n.blitFramebuffer(0,0,k,j,0,0,k,j,lt,n.NEAREST),l===!0&&(it.length=0,H.length=0,it.push(n.COLOR_ATTACHMENT0+Dt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(it.push(Z),H.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,H)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_t)for(let Dt=0;Dt<M.length;Dt++){e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[Dt]);const ht=i.get(M[Dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,ht,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const M=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function ut(A){return Math.min(s.maxSamples,A.samples)}function at(A){const M=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function dt(A){const M=o.render.frame;u.get(A)!==M&&(u.set(A,M),A.update())}function Kt(A,M){const k=A.colorSpace,j=A.format,lt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==ys&&k!==ei&&(ae.getTransfer(k)===pe?(j!==Pn||lt!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),M}function Yt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=B,this.setTexture2D=G,this.setTexture2DArray=q,this.setTexture3D=P,this.setTextureCube=U,this.rebindTextures=ie,this.setupRenderTarget=L,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=at}function v_(n,t){function e(i,s=ei){let r;const o=ae.getTransfer(s);if(i===Vn)return n.UNSIGNED_BYTE;if(i===Tl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Al)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Gu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ku)return n.BYTE;if(i===Hu)return n.SHORT;if(i===Ks)return n.UNSIGNED_SHORT;if(i===wl)return n.INT;if(i===Fi)return n.UNSIGNED_INT;if(i===Bn)return n.FLOAT;if(i===Hn)return n.HALF_FLOAT;if(i===Wu)return n.ALPHA;if(i===Xu)return n.RGB;if(i===Pn)return n.RGBA;if(i===Js)return n.DEPTH_COMPONENT;if(i===Qs)return n.DEPTH_STENCIL;if(i===Cl)return n.RED;if(i===Rl)return n.RED_INTEGER;if(i===qu)return n.RG;if(i===Pl)return n.RG_INTEGER;if(i===Il)return n.RGBA_INTEGER;if(i===no||i===io||i===so||i===ro)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===no)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===no)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===so)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Da||i===Ua||i===Na||i===Oa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Da)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ua)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Na)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fa||i===Ba||i===za)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Fa||i===Ba)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===za)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ka||i===Ha||i===Va||i===Ga||i===Wa||i===Xa||i===qa||i===$a||i===Ya||i===ja||i===Ka||i===Za||i===Ja||i===Qa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ka)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ha)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Va)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ga)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Xa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===qa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$a)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ya)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ja)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ka)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Za)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ja)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===tl||i===el||i===nl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===tl)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===el)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===il||i===sl||i===rl||i===ol)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===il)return r.COMPRESSED_RED_RGTC1_EXT;if(i===sl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===rl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const x_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y_=`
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

}`;class M_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new oh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ke({vertexShader:x_,fragmentShader:y_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new kt(new Gi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class S_ extends Es{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,m=null;const _=typeof XRWebGLBinding<"u",g=new M_,p={},x=e.getContextAttributes();let y=null,v=null;const E=[],T=[],C=new st;let D=null;const b=new Sn;b.viewport=new De;const S=new Sn;S.viewport=new De;const I=[b,S],B=new Hd;let V=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let et=E[W];return et===void 0&&(et=new Qo,E[W]=et),et.getTargetRaySpace()},this.getControllerGrip=function(W){let et=E[W];return et===void 0&&(et=new Qo,E[W]=et),et.getGripSpace()},this.getHand=function(W){let et=E[W];return et===void 0&&(et=new Qo,E[W]=et),et.getHandSpace()};function G(W){const et=T.indexOf(W.inputSource);if(et===-1)return;const ct=E[et];ct!==void 0&&(ct.update(W.inputSource,W.frame,c||o),ct.dispatchEvent({type:W.type,data:W.inputSource}))}function q(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",P);for(let W=0;W<E.length;W++){const et=T[W];et!==null&&(T[W]=null,E[W].disconnect(et))}V=null,K=null,g.reset();for(const W in p)delete p[W];t.setRenderTarget(y),d=null,f=null,h=null,s=null,v=null,Wt.stop(),i.isPresenting=!1,t.setPixelRatio(D),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",q),s.addEventListener("inputsourceschange",P),x.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(C),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,Mt=null,yt=null;x.depth&&(yt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=x.stencil?Qs:Js,Mt=x.stencil?Zs:Fi);const Ht={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ht),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new En(f.textureWidth,f.textureHeight,{format:Pn,type:Vn,depthTexture:new rh(f.textureWidth,f.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ct={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new En(d.framebufferWidth,d.framebufferHeight,{format:Pn,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Wt.setContext(s),Wt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function P(W){for(let et=0;et<W.removed.length;et++){const ct=W.removed[et],Mt=T.indexOf(ct);Mt>=0&&(T[Mt]=null,E[Mt].disconnect(ct))}for(let et=0;et<W.added.length;et++){const ct=W.added[et];let Mt=T.indexOf(ct);if(Mt===-1){for(let Ht=0;Ht<E.length;Ht++)if(Ht>=T.length){T.push(ct),Mt=Ht;break}else if(T[Ht]===null){T[Ht]=ct,Mt=Ht;break}if(Mt===-1)break}const yt=E[Mt];yt&&yt.connect(ct)}}const U=new R,Y=new R;function Q(W,et,ct){U.setFromMatrixPosition(et.matrixWorld),Y.setFromMatrixPosition(ct.matrixWorld);const Mt=U.distanceTo(Y),yt=et.projectionMatrix.elements,Ht=ct.projectionMatrix.elements,ie=yt[14]/(yt[10]-1),L=yt[14]/(yt[10]+1),rt=(yt[9]+1)/yt[5],it=(yt[9]-1)/yt[5],H=(yt[8]-1)/yt[0],tt=(Ht[8]+1)/Ht[0],ut=ie*H,at=ie*tt,dt=Mt/(-H+tt),Kt=dt*-H;if(et.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Kt),W.translateZ(dt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),yt[10]===-1)W.projectionMatrix.copy(et.projectionMatrix),W.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const Yt=ie+dt,A=L+dt,M=ut-Kt,k=at+(Mt-Kt),j=rt*L/A*Yt,lt=it*L/A*Yt;W.projectionMatrix.makePerspective(M,k,j,lt,Yt,A),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function J(W,et){et===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(et.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let et=W.near,ct=W.far;g.texture!==null&&(g.depthNear>0&&(et=g.depthNear),g.depthFar>0&&(ct=g.depthFar)),B.near=S.near=b.near=et,B.far=S.far=b.far=ct,(V!==B.near||K!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),V=B.near,K=B.far),B.layers.mask=W.layers.mask|6,b.layers.mask=B.layers.mask&3,S.layers.mask=B.layers.mask&5;const Mt=W.parent,yt=B.cameras;J(B,Mt);for(let Ht=0;Ht<yt.length;Ht++)J(yt[Ht],Mt);yt.length===2?Q(B,b,S):B.projectionMatrix.copy(b.projectionMatrix),nt(W,B,Mt)};function nt(W,et,ct){ct===null?W.matrix.copy(et.matrixWorld):(W.matrix.copy(ct.matrixWorld),W.matrix.invert(),W.matrix.multiply(et.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(et.projectionMatrix),W.projectionMatrixInverse.copy(et.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=ll*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(W){l=W,f!==null&&(f.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(W){return p[W]};let wt=null;function Pt(W,et){if(u=et.getViewerPose(c||o),m=et,u!==null){const ct=u.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Mt=!1;ct.length!==B.cameras.length&&(B.cameras.length=0,Mt=!0);for(let L=0;L<ct.length;L++){const rt=ct[L];let it=null;if(d!==null)it=d.getViewport(rt);else{const tt=h.getViewSubImage(f,rt);it=tt.viewport,L===0&&(t.setRenderTargetTextures(v,tt.colorTexture,tt.depthStencilTexture),t.setRenderTarget(v))}let H=I[L];H===void 0&&(H=new Sn,H.layers.enable(L),H.viewport=new De,I[L]=H),H.matrix.fromArray(rt.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(rt.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(it.x,it.y,it.width,it.height),L===0&&(B.matrix.copy(H.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Mt===!0&&B.cameras.push(H)}const yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const L=h.getDepthInformation(ct[0]);L&&L.isValid&&L.texture&&g.init(L,s.renderState)}if(yt&&yt.includes("camera-access")&&_){t.state.unbindTexture(),h=i.getBinding();for(let L=0;L<ct.length;L++){const rt=ct[L].camera;if(rt){let it=p[rt];it||(it=new oh,p[rt]=it);const H=h.getCameraImage(rt);it.sourceTexture=H}}}}for(let ct=0;ct<E.length;ct++){const Mt=T[ct],yt=E[ct];Mt!==null&&yt!==void 0&&yt.update(Mt,et,c||o)}wt&&wt(W,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),m=null}const Wt=new _h;Wt.setAnimationLoop(Pt),this.setAnimationLoop=function(W){wt=W},this.dispose=function(){}}}const Ti=new Gn,b_=new ge;function E_(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,th(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,x,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,x,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===on&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===on&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const x=t.get(p),y=x.envMap,v=x.envMapRotation;y&&(g.envMap.value=y,Ti.copy(v),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),g.envMapRotation.value.setFromMatrix4(b_.makeRotationFromEuler(Ti)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const x=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function w_(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){const v=y.program;i.uniformBlockBinding(x,v)}function c(x,y){let v=s[x.id];v===void 0&&(m(x),v=u(x),s[x.id]=v,x.addEventListener("dispose",g));const E=y.program;i.updateUBOMapping(x,E);const T=t.render.frame;r[x.id]!==T&&(f(x),r[x.id]=T)}function u(x){const y=h();x.__bindingPointIndex=y;const v=n.createBuffer(),E=x.__size,T=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,E,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const y=s[x.id],v=x.uniforms,E=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let T=0,C=v.length;T<C;T++){const D=Array.isArray(v[T])?v[T]:[v[T]];for(let b=0,S=D.length;b<S;b++){const I=D[b];if(d(I,T,b,E)===!0){const B=I.__offset,V=Array.isArray(I.value)?I.value:[I.value];let K=0;for(let G=0;G<V.length;G++){const q=V[G],P=_(q);typeof q=="number"||typeof q=="boolean"?(I.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,B+K,I.__data)):q.isMatrix3?(I.__data[0]=q.elements[0],I.__data[1]=q.elements[1],I.__data[2]=q.elements[2],I.__data[3]=0,I.__data[4]=q.elements[3],I.__data[5]=q.elements[4],I.__data[6]=q.elements[5],I.__data[7]=0,I.__data[8]=q.elements[6],I.__data[9]=q.elements[7],I.__data[10]=q.elements[8],I.__data[11]=0):(q.toArray(I.__data,K),K+=P.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(x,y,v,E){const T=x.value,C=y+"_"+v;if(E[C]===void 0)return typeof T=="number"||typeof T=="boolean"?E[C]=T:E[C]=T.clone(),!0;{const D=E[C];if(typeof T=="number"||typeof T=="boolean"){if(D!==T)return E[C]=T,!0}else if(D.equals(T)===!1)return D.copy(T),!0}return!1}function m(x){const y=x.uniforms;let v=0;const E=16;for(let C=0,D=y.length;C<D;C++){const b=Array.isArray(y[C])?y[C]:[y[C]];for(let S=0,I=b.length;S<I;S++){const B=b[S],V=Array.isArray(B.value)?B.value:[B.value];for(let K=0,G=V.length;K<G;K++){const q=V[K],P=_(q),U=v%E,Y=U%P.boundary,Q=U+Y;v+=Y,Q!==0&&E-Q<P.storage&&(v+=E-Q),B.__data=new Float32Array(P.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=v,v+=P.storage}}}const T=v%E;return T>0&&(v+=E-T),x.__size=v,x.__cache={},this}function _(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function g(x){const y=x.target;y.removeEventListener("dispose",g);const v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const x in s)n.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class T_{constructor(t={}){const{canvas:e=bf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let E=!1;this._outputColorSpace=Xe;let T=0,C=0,D=null,b=-1,S=null;const I=new De,B=new De;let V=null;const K=new bt(0);let G=0,q=e.width,P=e.height,U=1,Y=null,Q=null;const J=new De(0,0,q,P),nt=new De(0,0,q,P);let wt=!1;const Pt=new Ol;let Wt=!1,W=!1;const et=new ge,ct=new R,Mt=new De,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ht=!1;function ie(){return D===null?U:1}let L=i;function rt(w,F){return e.getContext(w,F)}try{const w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${bl}`),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),L===null){const F="webgl2";if(L=rt(F,w),L===null)throw rt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let it,H,tt,ut,at,dt,Kt,Yt,A,M,k,j,lt,Z,Ut,_t,It,Dt,ht,At,$t,zt,Et,te;function O(){it=new Om(L),it.init(),zt=new v_(L,it),H=new Rm(L,it,t,zt),tt=new g_(L,it),H.reversedDepthBuffer&&f&&tt.buffers.depth.setReversed(!0),ut=new zm(L),at=new i_,dt=new __(L,it,tt,at,H,zt,ut),Kt=new Im(v),Yt=new Nm(v),A=new Xd(L),Et=new Am(L,A),M=new Fm(L,A,ut,Et),k=new Hm(L,M,A,ut),ht=new km(L,H,dt),_t=new Pm(at),j=new n_(v,Kt,Yt,it,H,Et,_t),lt=new E_(v,at),Z=new r_,Ut=new h_(it),Dt=new Tm(v,Kt,Yt,tt,k,d,l),It=new p_(v,k,H),te=new w_(L,ut,H,tt),At=new Cm(L,it,ut),$t=new Bm(L,it,ut),ut.programs=j.programs,v.capabilities=H,v.extensions=it,v.properties=at,v.renderLists=Z,v.shadowMap=It,v.state=tt,v.info=ut}O();const gt=new S_(v,L);this.xr=gt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const w=it.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=it.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(w){w!==void 0&&(U=w,this.setSize(q,P,!1))},this.getSize=function(w){return w.set(q,P)},this.setSize=function(w,F,X=!0){if(gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=w,P=F,e.width=Math.floor(w*U),e.height=Math.floor(F*U),X===!0&&(e.style.width=w+"px",e.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(q*U,P*U).floor()},this.setDrawingBufferSize=function(w,F,X){q=w,P=F,U=X,e.width=Math.floor(w*X),e.height=Math.floor(F*X),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(J)},this.setViewport=function(w,F,X,$){w.isVector4?J.set(w.x,w.y,w.z,w.w):J.set(w,F,X,$),tt.viewport(I.copy(J).multiplyScalar(U).round())},this.getScissor=function(w){return w.copy(nt)},this.setScissor=function(w,F,X,$){w.isVector4?nt.set(w.x,w.y,w.z,w.w):nt.set(w,F,X,$),tt.scissor(B.copy(nt).multiplyScalar(U).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(w){tt.setScissorTest(wt=w)},this.setOpaqueSort=function(w){Y=w},this.setTransparentSort=function(w){Q=w},this.getClearColor=function(w){return w.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,X=!0){let $=0;if(w){let z=!1;if(D!==null){const pt=D.texture.format;z=pt===Il||pt===Pl||pt===Rl}if(z){const pt=D.texture.type,Tt=pt===Vn||pt===Fi||pt===Ks||pt===Zs||pt===Tl||pt===Al,Nt=Dt.getClearColor(),Ct=Dt.getClearAlpha(),qt=Nt.r,jt=Nt.g,Gt=Nt.b;Tt?(m[0]=qt,m[1]=jt,m[2]=Gt,m[3]=Ct,L.clearBufferuiv(L.COLOR,0,m)):(_[0]=qt,_[1]=jt,_[2]=Gt,_[3]=Ct,L.clearBufferiv(L.COLOR,0,_))}else $|=L.COLOR_BUFFER_BIT}F&&($|=L.DEPTH_BUFFER_BIT),X&&($|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Dt.dispose(),Z.dispose(),Ut.dispose(),at.dispose(),Kt.dispose(),Yt.dispose(),k.dispose(),Et.dispose(),te.dispose(),j.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",Dn),gt.removeEventListener("sessionend",tc),vi.stop()};function xt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const w=ut.autoReset,F=It.enabled,X=It.autoUpdate,$=It.needsUpdate,z=It.type;O(),ut.autoReset=w,It.enabled=F,It.autoUpdate=X,It.needsUpdate=$,It.type=z}function ft(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ot(w){const F=w.target;F.removeEventListener("dispose",ot),Ft(F)}function Ft(w){Zt(w),at.remove(w)}function Zt(w){const F=at.get(w).programs;F!==void 0&&(F.forEach(function(X){j.releaseProgram(X)}),w.isShaderMaterial&&j.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,X,$,z,pt){F===null&&(F=yt);const Tt=z.isMesh&&z.matrixWorld.determinant()<0,Nt=Oh(w,F,X,$,z);tt.setMaterial($,Tt);let Ct=X.index,qt=1;if($.wireframe===!0){if(Ct=M.getWireframeAttribute(X),Ct===void 0)return;qt=2}const jt=X.drawRange,Gt=X.attributes.position;let oe=jt.start*qt,_e=(jt.start+jt.count)*qt;pt!==null&&(oe=Math.max(oe,pt.start*qt),_e=Math.min(_e,(pt.start+pt.count)*qt)),Ct!==null?(oe=Math.max(oe,0),_e=Math.min(_e,Ct.count)):Gt!=null&&(oe=Math.max(oe,0),_e=Math.min(_e,Gt.count));const Le=_e-oe;if(Le<0||Le===1/0)return;Et.setup(z,$,Nt,X,Ct);let Se,xe=At;if(Ct!==null&&(Se=A.get(Ct),xe=$t,xe.setIndex(Se)),z.isMesh)$.wireframe===!0?(tt.setLineWidth($.wireframeLinewidth*ie()),xe.setMode(L.LINES)):xe.setMode(L.TRIANGLES);else if(z.isLine){let Xt=$.linewidth;Xt===void 0&&(Xt=1),tt.setLineWidth(Xt*ie()),z.isLineSegments?xe.setMode(L.LINES):z.isLineLoop?xe.setMode(L.LINE_LOOP):xe.setMode(L.LINE_STRIP)}else z.isPoints?xe.setMode(L.POINTS):z.isSprite&&xe.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)tr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))xe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Xt=z._multiDrawStarts,Ce=z._multiDrawCounts,le=z._multiDrawCount,hn=Ct?A.get(Ct).bytesPerElement:1,Wi=at.get($).currentProgram.getUniforms();for(let fn=0;fn<le;fn++)Wi.setValue(L,"_gl_DrawID",fn),xe.render(Xt[fn]/hn,Ce[fn])}else if(z.isInstancedMesh)xe.renderInstances(oe,Le,z.count);else if(X.isInstancedBufferGeometry){const Xt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ce=Math.min(X.instanceCount,Xt);xe.renderInstances(oe,Le,Ce)}else xe.render(oe,Le)};function Me(w,F,X){w.transparent===!0&&w.side===ze&&w.forceSinglePass===!1?(w.side=on,w.needsUpdate=!0,cr(w,F,X),w.side=gi,w.needsUpdate=!0,cr(w,F,X),w.side=ze):cr(w,F,X)}this.compile=function(w,F,X=null){X===null&&(X=w),p=Ut.get(X),p.init(F),y.push(p),X.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),w!==X&&w.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const $=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const pt=z.material;if(pt)if(Array.isArray(pt))for(let Tt=0;Tt<pt.length;Tt++){const Nt=pt[Tt];Me(Nt,X,z),$.add(Nt)}else Me(pt,X,z),$.add(pt)}),p=y.pop(),$},this.compileAsync=function(w,F,X=null){const $=this.compile(w,F,X);return new Promise(z=>{function pt(){if($.forEach(function(Tt){at.get(Tt).currentProgram.isReady()&&$.delete(Tt)}),$.size===0){z(w);return}setTimeout(pt,10)}it.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let ce=null;function $n(w){ce&&ce(w)}function Dn(){vi.stop()}function tc(){vi.start()}const vi=new _h;vi.setAnimationLoop($n),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(w){ce=w,gt.setAnimationLoop(w),w===null?vi.stop():vi.start()},gt.addEventListener("sessionstart",Dn),gt.addEventListener("sessionend",tc),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(F),F=gt.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,F,D),p=Ut.get(w,y.length),p.init(F),y.push(p),et.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Pt.setFromProjectionMatrix(et,zn,F.reversedDepth),W=this.localClippingEnabled,Wt=_t.init(this.clippingPlanes,W),g=Z.get(w,x.length),g.init(),x.push(g),gt.enabled===!0&&gt.isPresenting===!0){const pt=v.xr.getDepthSensingMesh();pt!==null&&Co(pt,F,-1/0,v.sortObjects)}Co(w,F,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(Y,Q),Ht=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,Ht&&Dt.addToRenderList(g,w),this.info.render.frame++,Wt===!0&&_t.beginShadows();const X=p.state.shadowsArray;It.render(X,w,F),Wt===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=g.opaque,z=g.transmissive;if(p.setupLights(),F.isArrayCamera){const pt=F.cameras;if(z.length>0)for(let Tt=0,Nt=pt.length;Tt<Nt;Tt++){const Ct=pt[Tt];nc($,z,w,Ct)}Ht&&Dt.render(w);for(let Tt=0,Nt=pt.length;Tt<Nt;Tt++){const Ct=pt[Tt];ec(g,w,Ct,Ct.viewport)}}else z.length>0&&nc($,z,w,F),Ht&&Dt.render(w),ec(g,w,F);D!==null&&C===0&&(dt.updateMultisampleRenderTarget(D),dt.updateRenderTargetMipmap(D)),w.isScene===!0&&w.onAfterRender(v,w,F),Et.resetDefaultState(),b=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],Wt===!0&&_t.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function Co(w,F,X,$){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Pt.intersectsSprite(w)){$&&Mt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(et);const Tt=k.update(w),Nt=w.material;Nt.visible&&g.push(w,Tt,Nt,X,Mt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Pt.intersectsObject(w))){const Tt=k.update(w),Nt=w.material;if($&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Mt.copy(w.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Mt.copy(Tt.boundingSphere.center)),Mt.applyMatrix4(w.matrixWorld).applyMatrix4(et)),Array.isArray(Nt)){const Ct=Tt.groups;for(let qt=0,jt=Ct.length;qt<jt;qt++){const Gt=Ct[qt],oe=Nt[Gt.materialIndex];oe&&oe.visible&&g.push(w,Tt,oe,X,Mt.z,Gt)}}else Nt.visible&&g.push(w,Tt,Nt,X,Mt.z,null)}}const pt=w.children;for(let Tt=0,Nt=pt.length;Tt<Nt;Tt++)Co(pt[Tt],F,X,$)}function ec(w,F,X,$){const z=w.opaque,pt=w.transmissive,Tt=w.transparent;p.setupLightsView(X),Wt===!0&&_t.setGlobalState(v.clippingPlanes,X),$&&tt.viewport(I.copy($)),z.length>0&&lr(z,F,X),pt.length>0&&lr(pt,F,X),Tt.length>0&&lr(Tt,F,X),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function nc(w,F,X,$){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new En(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?Hn:Vn,minFilter:Ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));const pt=p.state.transmissionRenderTarget[$.id],Tt=$.viewport||I;pt.setSize(Tt.z*v.transmissionResolutionScale,Tt.w*v.transmissionResolutionScale);const Nt=v.getRenderTarget(),Ct=v.getActiveCubeFace(),qt=v.getActiveMipmapLevel();v.setRenderTarget(pt),v.getClearColor(K),G=v.getClearAlpha(),G<1&&v.setClearColor(16777215,.5),v.clear(),Ht&&Dt.render(X);const jt=v.toneMapping;v.toneMapping=pi;const Gt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),Wt===!0&&_t.setGlobalState(v.clippingPlanes,$),lr(w,X,$),dt.updateMultisampleRenderTarget(pt),dt.updateRenderTargetMipmap(pt),it.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let _e=0,Le=F.length;_e<Le;_e++){const Se=F[_e],xe=Se.object,Xt=Se.geometry,Ce=Se.material,le=Se.group;if(Ce.side===ze&&xe.layers.test($.layers)){const hn=Ce.side;Ce.side=on,Ce.needsUpdate=!0,ic(xe,X,$,Xt,Ce,le),Ce.side=hn,Ce.needsUpdate=!0,oe=!0}}oe===!0&&(dt.updateMultisampleRenderTarget(pt),dt.updateRenderTargetMipmap(pt))}v.setRenderTarget(Nt,Ct,qt),v.setClearColor(K,G),Gt!==void 0&&($.viewport=Gt),v.toneMapping=jt}function lr(w,F,X){const $=F.isScene===!0?F.overrideMaterial:null;for(let z=0,pt=w.length;z<pt;z++){const Tt=w[z],Nt=Tt.object,Ct=Tt.geometry,qt=Tt.group;let jt=Tt.material;jt.allowOverride===!0&&$!==null&&(jt=$),Nt.layers.test(X.layers)&&ic(Nt,F,X,Ct,jt,qt)}}function ic(w,F,X,$,z,pt){w.onBeforeRender(v,F,X,$,z,pt),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(v,F,X,$,w,pt),z.transparent===!0&&z.side===ze&&z.forceSinglePass===!1?(z.side=on,z.needsUpdate=!0,v.renderBufferDirect(X,F,$,z,w,pt),z.side=gi,z.needsUpdate=!0,v.renderBufferDirect(X,F,$,z,w,pt),z.side=ze):v.renderBufferDirect(X,F,$,z,w,pt),w.onAfterRender(v,F,X,$,z,pt)}function cr(w,F,X){F.isScene!==!0&&(F=yt);const $=at.get(w),z=p.state.lights,pt=p.state.shadowsArray,Tt=z.state.version,Nt=j.getParameters(w,z.state,pt,F,X),Ct=j.getProgramCacheKey(Nt);let qt=$.programs;$.environment=w.isMeshStandardMaterial?F.environment:null,$.fog=F.fog,$.envMap=(w.isMeshStandardMaterial?Yt:Kt).get(w.envMap||$.environment),$.envMapRotation=$.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,qt===void 0&&(w.addEventListener("dispose",ot),qt=new Map,$.programs=qt);let jt=qt.get(Ct);if(jt!==void 0){if($.currentProgram===jt&&$.lightsStateVersion===Tt)return rc(w,Nt),jt}else Nt.uniforms=j.getUniforms(w),w.onBeforeCompile(Nt,v),jt=j.acquireProgram(Nt,Ct),qt.set(Ct,jt),$.uniforms=Nt.uniforms;const Gt=$.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Gt.clippingPlanes=_t.uniform),rc(w,Nt),$.needsLights=Bh(w),$.lightsStateVersion=Tt,$.needsLights&&(Gt.ambientLightColor.value=z.state.ambient,Gt.lightProbe.value=z.state.probe,Gt.directionalLights.value=z.state.directional,Gt.directionalLightShadows.value=z.state.directionalShadow,Gt.spotLights.value=z.state.spot,Gt.spotLightShadows.value=z.state.spotShadow,Gt.rectAreaLights.value=z.state.rectArea,Gt.ltc_1.value=z.state.rectAreaLTC1,Gt.ltc_2.value=z.state.rectAreaLTC2,Gt.pointLights.value=z.state.point,Gt.pointLightShadows.value=z.state.pointShadow,Gt.hemisphereLights.value=z.state.hemi,Gt.directionalShadowMap.value=z.state.directionalShadowMap,Gt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Gt.spotShadowMap.value=z.state.spotShadowMap,Gt.spotLightMatrix.value=z.state.spotLightMatrix,Gt.spotLightMap.value=z.state.spotLightMap,Gt.pointShadowMap.value=z.state.pointShadowMap,Gt.pointShadowMatrix.value=z.state.pointShadowMatrix),$.currentProgram=jt,$.uniformsList=null,jt}function sc(w){if(w.uniformsList===null){const F=w.currentProgram.getUniforms();w.uniformsList=oo.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function rc(w,F){const X=at.get(w);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function Oh(w,F,X,$,z){F.isScene!==!0&&(F=yt),dt.resetTextureUnits();const pt=F.fog,Tt=$.isMeshStandardMaterial?F.environment:null,Nt=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ys,Ct=($.isMeshStandardMaterial?Yt:Kt).get($.envMap||Tt),qt=$.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,jt=!!X.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Gt=!!X.morphAttributes.position,oe=!!X.morphAttributes.normal,_e=!!X.morphAttributes.color;let Le=pi;$.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Le=v.toneMapping);const Se=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,xe=Se!==void 0?Se.length:0,Xt=at.get($),Ce=p.state.lights;if(Wt===!0&&(W===!0||w!==S)){const tn=w===S&&$.id===b;_t.setState($,w,tn)}let le=!1;$.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Ce.state.version||Xt.outputColorSpace!==Nt||z.isBatchedMesh&&Xt.batching===!1||!z.isBatchedMesh&&Xt.batching===!0||z.isBatchedMesh&&Xt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Xt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Xt.instancing===!1||!z.isInstancedMesh&&Xt.instancing===!0||z.isSkinnedMesh&&Xt.skinning===!1||!z.isSkinnedMesh&&Xt.skinning===!0||z.isInstancedMesh&&Xt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Xt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Xt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Xt.instancingMorph===!1&&z.morphTexture!==null||Xt.envMap!==Ct||$.fog===!0&&Xt.fog!==pt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==_t.numPlanes||Xt.numIntersection!==_t.numIntersection)||Xt.vertexAlphas!==qt||Xt.vertexTangents!==jt||Xt.morphTargets!==Gt||Xt.morphNormals!==oe||Xt.morphColors!==_e||Xt.toneMapping!==Le||Xt.morphTargetsCount!==xe)&&(le=!0):(le=!0,Xt.__version=$.version);let hn=Xt.currentProgram;le===!0&&(hn=cr($,F,z));let Wi=!1,fn=!1,Ls=!1;const Re=hn.getUniforms(),_n=Xt.uniforms;if(tt.useProgram(hn.program)&&(Wi=!0,fn=!0,Ls=!0),$.id!==b&&(b=$.id,fn=!0),Wi||S!==w){tt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Re.setValue(L,"projectionMatrix",w.projectionMatrix),Re.setValue(L,"viewMatrix",w.matrixWorldInverse);const cn=Re.map.cameraPosition;cn!==void 0&&cn.setValue(L,ct.setFromMatrixPosition(w.matrixWorld)),H.logarithmicDepthBuffer&&Re.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Re.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,fn=!0,Ls=!0)}if(z.isSkinnedMesh){Re.setOptional(L,z,"bindMatrix"),Re.setOptional(L,z,"bindMatrixInverse");const tn=z.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Re.setValue(L,"boneTexture",tn.boneTexture,dt))}z.isBatchedMesh&&(Re.setOptional(L,z,"batchingTexture"),Re.setValue(L,"batchingTexture",z._matricesTexture,dt),Re.setOptional(L,z,"batchingIdTexture"),Re.setValue(L,"batchingIdTexture",z._indirectTexture,dt),Re.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&Re.setValue(L,"batchingColorTexture",z._colorsTexture,dt));const vn=X.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&ht.update(z,X,hn),(fn||Xt.receiveShadow!==z.receiveShadow)&&(Xt.receiveShadow=z.receiveShadow,Re.setValue(L,"receiveShadow",z.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(_n.envMap.value=Ct,_n.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&F.environment!==null&&(_n.envMapIntensity.value=F.environmentIntensity),fn&&(Re.setValue(L,"toneMappingExposure",v.toneMappingExposure),Xt.needsLights&&Fh(_n,Ls),pt&&$.fog===!0&&lt.refreshFogUniforms(_n,pt),lt.refreshMaterialUniforms(_n,$,U,P,p.state.transmissionRenderTarget[w.id]),oo.upload(L,sc(Xt),_n,dt)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(oo.upload(L,sc(Xt),_n,dt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Re.setValue(L,"center",z.center),Re.setValue(L,"modelViewMatrix",z.modelViewMatrix),Re.setValue(L,"normalMatrix",z.normalMatrix),Re.setValue(L,"modelMatrix",z.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const tn=$.uniformsGroups;for(let cn=0,Ro=tn.length;cn<Ro;cn++){const xi=tn[cn];te.update(xi,hn),te.bind(xi,hn)}}return hn}function Fh(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function Bh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(w,F,X){const $=at.get(w);$.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),at.get(w.texture).__webglTexture=F,at.get(w.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:X,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){const X=at.get(w);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0};const zh=L.createFramebuffer();this.setRenderTarget=function(w,F=0,X=0){D=w,T=F,C=X;let $=!0,z=null,pt=!1,Tt=!1;if(w){const Ct=at.get(w);if(Ct.__useDefaultFramebuffer!==void 0)tt.bindFramebuffer(L.FRAMEBUFFER,null),$=!1;else if(Ct.__webglFramebuffer===void 0)dt.setupRenderTarget(w);else if(Ct.__hasExternalTextures)dt.rebindTextures(w,at.get(w.texture).__webglTexture,at.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Gt=w.depthTexture;if(Ct.__boundDepthTexture!==Gt){if(Gt!==null&&at.has(Gt)&&(w.width!==Gt.image.width||w.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(w)}}const qt=w.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Tt=!0);const jt=at.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(jt[F])?z=jt[F][X]:z=jt[F],pt=!0):w.samples>0&&dt.useMultisampledRTT(w)===!1?z=at.get(w).__webglMultisampledFramebuffer:Array.isArray(jt)?z=jt[X]:z=jt,I.copy(w.viewport),B.copy(w.scissor),V=w.scissorTest}else I.copy(J).multiplyScalar(U).floor(),B.copy(nt).multiplyScalar(U).floor(),V=wt;if(X!==0&&(z=zh),tt.bindFramebuffer(L.FRAMEBUFFER,z)&&$&&tt.drawBuffers(w,z),tt.viewport(I),tt.scissor(B),tt.setScissorTest(V),pt){const Ct=at.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ct.__webglTexture,X)}else if(Tt){const Ct=F;for(let qt=0;qt<w.textures.length;qt++){const jt=at.get(w.textures[qt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+qt,jt.__webglTexture,X,Ct)}}else if(w!==null&&X!==0){const Ct=at.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ct.__webglTexture,X)}b=-1},this.readRenderTargetPixels=function(w,F,X,$,z,pt,Tt,Nt=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=at.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Tt!==void 0&&(Ct=Ct[Tt]),Ct){tt.bindFramebuffer(L.FRAMEBUFFER,Ct);try{const qt=w.textures[Nt],jt=qt.format,Gt=qt.type;if(!H.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!H.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-$&&X>=0&&X<=w.height-z&&(w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Nt),L.readPixels(F,X,$,z,zt.convert(jt),zt.convert(Gt),pt))}finally{const qt=D!==null?at.get(D).__webglFramebuffer:null;tt.bindFramebuffer(L.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(w,F,X,$,z,pt,Tt,Nt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=at.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Tt!==void 0&&(Ct=Ct[Tt]),Ct)if(F>=0&&F<=w.width-$&&X>=0&&X<=w.height-z){tt.bindFramebuffer(L.FRAMEBUFFER,Ct);const qt=w.textures[Nt],jt=qt.format,Gt=qt.type;if(!H.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!H.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const oe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,oe),L.bufferData(L.PIXEL_PACK_BUFFER,pt.byteLength,L.STREAM_READ),w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Nt),L.readPixels(F,X,$,z,zt.convert(jt),zt.convert(Gt),0);const _e=D!==null?at.get(D).__webglFramebuffer:null;tt.bindFramebuffer(L.FRAMEBUFFER,_e);const Le=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Ef(L,Le,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,oe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,pt),L.deleteBuffer(oe),L.deleteSync(Le),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,X=0){const $=Math.pow(2,-X),z=Math.floor(w.image.width*$),pt=Math.floor(w.image.height*$),Tt=F!==null?F.x:0,Nt=F!==null?F.y:0;dt.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,Tt,Nt,z,pt),tt.unbindTexture()};const kh=L.createFramebuffer(),Hh=L.createFramebuffer();this.copyTextureToTexture=function(w,F,X=null,$=null,z=0,pt=null){pt===null&&(z!==0?(tr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pt=z,z=0):pt=0);let Tt,Nt,Ct,qt,jt,Gt,oe,_e,Le;const Se=w.isCompressedTexture?w.mipmaps[pt]:w.image;if(X!==null)Tt=X.max.x-X.min.x,Nt=X.max.y-X.min.y,Ct=X.isBox3?X.max.z-X.min.z:1,qt=X.min.x,jt=X.min.y,Gt=X.isBox3?X.min.z:0;else{const vn=Math.pow(2,-z);Tt=Math.floor(Se.width*vn),Nt=Math.floor(Se.height*vn),w.isDataArrayTexture?Ct=Se.depth:w.isData3DTexture?Ct=Math.floor(Se.depth*vn):Ct=1,qt=0,jt=0,Gt=0}$!==null?(oe=$.x,_e=$.y,Le=$.z):(oe=0,_e=0,Le=0);const xe=zt.convert(F.format),Xt=zt.convert(F.type);let Ce;F.isData3DTexture?(dt.setTexture3D(F,0),Ce=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(dt.setTexture2DArray(F,0),Ce=L.TEXTURE_2D_ARRAY):(dt.setTexture2D(F,0),Ce=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);const le=L.getParameter(L.UNPACK_ROW_LENGTH),hn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Wi=L.getParameter(L.UNPACK_SKIP_PIXELS),fn=L.getParameter(L.UNPACK_SKIP_ROWS),Ls=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Se.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Se.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,qt),L.pixelStorei(L.UNPACK_SKIP_ROWS,jt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Gt);const Re=w.isDataArrayTexture||w.isData3DTexture,_n=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){const vn=at.get(w),tn=at.get(F),cn=at.get(vn.__renderTarget),Ro=at.get(tn.__renderTarget);tt.bindFramebuffer(L.READ_FRAMEBUFFER,cn.__webglFramebuffer),tt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ro.__webglFramebuffer);for(let xi=0;xi<Ct;xi++)Re&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,at.get(w).__webglTexture,z,Gt+xi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,at.get(F).__webglTexture,pt,Le+xi)),L.blitFramebuffer(qt,jt,Tt,Nt,oe,_e,Tt,Nt,L.DEPTH_BUFFER_BIT,L.NEAREST);tt.bindFramebuffer(L.READ_FRAMEBUFFER,null),tt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||w.isRenderTargetTexture||at.has(w)){const vn=at.get(w),tn=at.get(F);tt.bindFramebuffer(L.READ_FRAMEBUFFER,kh),tt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Hh);for(let cn=0;cn<Ct;cn++)Re?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,vn.__webglTexture,z,Gt+cn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,vn.__webglTexture,z),_n?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,tn.__webglTexture,pt,Le+cn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,tn.__webglTexture,pt),z!==0?L.blitFramebuffer(qt,jt,Tt,Nt,oe,_e,Tt,Nt,L.COLOR_BUFFER_BIT,L.NEAREST):_n?L.copyTexSubImage3D(Ce,pt,oe,_e,Le+cn,qt,jt,Tt,Nt):L.copyTexSubImage2D(Ce,pt,oe,_e,qt,jt,Tt,Nt);tt.bindFramebuffer(L.READ_FRAMEBUFFER,null),tt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else _n?w.isDataTexture||w.isData3DTexture?L.texSubImage3D(Ce,pt,oe,_e,Le,Tt,Nt,Ct,xe,Xt,Se.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(Ce,pt,oe,_e,Le,Tt,Nt,Ct,xe,Se.data):L.texSubImage3D(Ce,pt,oe,_e,Le,Tt,Nt,Ct,xe,Xt,Se):w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,pt,oe,_e,Tt,Nt,xe,Xt,Se.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,pt,oe,_e,Se.width,Se.height,xe,Se.data):L.texSubImage2D(L.TEXTURE_2D,pt,oe,_e,Tt,Nt,xe,Xt,Se);L.pixelStorei(L.UNPACK_ROW_LENGTH,le),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,hn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Wi),L.pixelStorei(L.UNPACK_SKIP_ROWS,fn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ls),pt===0&&F.generateMipmaps&&L.generateMipmap(Ce),tt.unbindTexture()},this.initRenderTarget=function(w){at.get(w).__webglFramebuffer===void 0&&dt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?dt.setTextureCube(w,0):w.isData3DTexture?dt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?dt.setTexture2DArray(w,0):dt.setTexture2D(w,0),tt.unbindTexture()},this.resetState=function(){T=0,C=0,D=null,tt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}const ao={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Cs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const A_=new Xl(-1,1,1,-1,0,1);class C_ extends Ee{constructor(){super(),this.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qt([0,2,0,0,2,0],2))}}const R_=new C_;class $l{constructor(t){this._mesh=new kt(R_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,A_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class P_ extends Cs{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ke?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=er.clone(t.uniforms),this.material=new ke({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new $l(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class _u extends Cs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class I_ extends Cs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class L_{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new st);this._width=i.width,this._height=i.height,e=new En(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Hn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new P_(ao),this.copyPass.material.blending=ii,this.clock=new Vd}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}_u!==void 0&&(o instanceof _u?i=!0:o instanceof I_&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new st);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class D_ extends Cs{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new bt}render(t,e,i){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const U_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new bt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class bs extends Cs{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new st(t.x,t.y):new st(256,256),this.clearColor=new bt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new En(r,o,{type:Hn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const h=new En(r,o,{type:Hn});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new En(r,o,{type:Hn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=U_;this.highPassUniforms=er.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ke({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new st(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=er.clone(ao.uniforms),this.blendMaterial=new ke({uniforms:this.copyUniforms,vertexShader:ao.vertexShader,fragmentShader:ao.fragmentShader,blending:In,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new bt,this._oldClearAlpha=1,this._basic=new gn,this._fsQuad=new $l(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new st(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=bs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=bs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new ke({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new st(.5,.5)},direction:{value:new st(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(t){return new ke({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}bs.BlurDirectionX=new st(1,0);bs.BlurDirectionY=new st(0,1);const Vr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class N_ extends Cs{constructor(){super(),this.uniforms=er.clone(Vr.uniforms),this.material=new Ud({name:Vr.name,uniforms:this.uniforms,vertexShader:Vr.vertexShader,fragmentShader:Vr.fragmentShader}),this._fsQuad=new $l(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ae.getTransfer(this._outputColorSpace)===pe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Du?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Uu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Nu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===El?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Fu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Bu?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ou&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function Yl(n,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count;let o=0;const a=Object.keys(n.attributes),l={},c={},u=[],h=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let x=0,y=a.length;x<y;x++){const v=a[x],E=n.attributes[v];l[v]=new E.constructor(new E.array.constructor(E.count*E.itemSize),E.itemSize,E.normalized);const T=n.morphAttributes[v];T&&(c[v]||(c[v]=[]),T.forEach((C,D)=>{const b=new C.array.constructor(C.count*C.itemSize);c[v][D]=new C.constructor(b,C.itemSize,C.normalized)}))}const d=t*.5,m=Math.log10(1/t),_=Math.pow(10,m),g=d*_;for(let x=0;x<r;x++){const y=i?i.getX(x):x;let v="";for(let E=0,T=a.length;E<T;E++){const C=a[E],D=n.getAttribute(C),b=D.itemSize;for(let S=0;S<b;S++)v+=`${~~(D[h[S]](y)*_+g)},`}if(v in e)u.push(e[v]);else{for(let E=0,T=a.length;E<T;E++){const C=a[E],D=n.getAttribute(C),b=n.morphAttributes[C],S=D.itemSize,I=l[C],B=c[C];for(let V=0;V<S;V++){const K=h[V],G=f[V];if(I[G](o,D[K](y)),b)for(let q=0,P=b.length;q<P;q++)B[q][G](o,b[q][K](y))}}e[v]=o,u.push(o),o++}}const p=n.clone();for(const x in n.attributes){const y=l[x];if(p.setAttribute(x,new y.constructor(y.array.slice(0,o*y.itemSize),y.itemSize,y.normalized)),x in c)for(let v=0;v<c[x].length;v++){const E=c[x][v];p.morphAttributes[x][v]=new E.constructor(E.array.slice(0,o*E.itemSize),E.itemSize,E.normalized)}}return p.setIndex(u),p}function O_(n,t,e){let i=Math.imul(n|0,374761393)+Math.imul(t|0,668265263)+Math.imul(e|0,1442695041);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967295}function me(n,t,e,i,s=.5,r=1,o=1){const a=new Float32Array(n*n);let l=1,c=0,u=t;for(let h=0;h<e;h++){const f=Math.max(2,Math.min(256,Math.round(u*r))),d=Math.max(2,Math.min(256,Math.round(u*o))),m=new Float32Array(f*d);for(let _=0;_<d;_++)for(let g=0;g<f;g++)m[_*f+g]=O_(g,_,i+h*977);for(let _=0;_<n;_++){const g=_/n*d,p=Math.floor(g),x=p%d,y=(x+1)%d,v=g-p,E=v*v*(3-2*v),T=x*f,C=y*f,D=_*n;for(let b=0;b<n;b++){const S=b/n*f,I=Math.floor(S),B=I%f,V=(B+1)%f,K=S-I,G=K*K*(3-2*K),q=m[T+B],P=m[T+V],U=m[C+B],Y=m[C+V],Q=(q+(P-q)*G)*(1-E)+(U+(Y-U)*G)*E;a[D+b]+=Q*l}}c+=l,l*=s,u*=2}for(let h=0;h<a.length;h++)a[h]/=c;return a}const Oe=n=>n<0?0:n>1?1:n,ln=(n,t,e)=>{const i=Oe((e-n)/(t-n));return i*i*(3-2*i)},re=n=>Math.max(0,Math.min(255,Math.round(n*255)));function Qe(n,t){const e=document.createElement("canvas");return e.width=n,e.height=t,e}function de(n,{srgb:t=!1,repeat:e=1,aniso:i=8}={}){const s=new ws(n);return s.wrapS=s.wrapT=ho,Array.isArray(e)?s.repeat.set(e[0],e[1]):s.repeat.set(e,e),t&&(s.colorSpace=Xe),s.anisotropy=i,s.needsUpdate=!0,s}function Xn(n,t,e){const i=Qe(t,t),s=i.getContext("2d"),r=s.createImageData(t,t);for(let o=0;o<t;o++){const a=(o-1+t)%t,l=(o+1)%t;for(let c=0;c<t;c++){const u=(c-1+t)%t,h=(c+1)%t,f=(n[o*t+h]-n[o*t+u])*e,d=(n[l*t+c]-n[a*t+c])*e,m=1/Math.sqrt(f*f+d*d+1),_=(o*t+c)*4;r.data[_]=re(-f*m*.5+.5),r.data[_+1]=re(d*m*.5+.5),r.data[_+2]=re(m*.5+.5),r.data[_+3]=255}}return s.putImageData(r,0,0),i}function qn(n,t,e,i){const s=Qe(t,t),r=s.getContext("2d"),o=r.createImageData(t,t);for(let a=0;a<n.length;a++){const l=re(e+(i-e)*Oe(n[a]));o.data[a*4]=l,o.data[a*4+1]=l,o.data[a*4+2]=l,o.data[a*4+3]=255}return r.putImageData(o,0,0),s}function F_(n,t,e,i,s,r,o,a){n.strokeStyle=o,n.lineWidth=a,n.lineCap="round";const l=[e],c=[i],u=20;e<u?l.push(e+t):e>t-u&&l.push(e-t),i<u?c.push(i+t):i>t-u&&c.push(i-t);for(const h of l)for(const f of c)n.beginPath(),n.moveTo(e+h,i+f),n.lineTo(s+h,r+f),n.stroke()}function Rs(n){let t=n>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}let Gr=null;function B_(){if(Gr)return Gr;const n=512,t=me(n,4,4,101),e=me(n,18,4,217),i=me(n,72,2,331),s=new Float32Array(n*n);for(let h=0;h<s.length;h++)s[h]=t[h]*.42+e[h]*.34+i[h]*.24;const r=Qe(n,n),o=r.getContext("2d"),a=o.createImageData(n,n);for(let h=0;h<n;h++)for(let f=0;f<n;f++){const d=h*n+f,m=s[d],_=t[d],g=e[d],p=i[d];let x=.8+m*.17+(g-.5)*.07,y=.82+m*.15+(p-.5)*.05,v=.74+m*.15+(_-.5)*.05;if(_>.61){const T=ln(.61,.92,_)*.35;x+=T*.1,y+=T*.04,v-=T*.08}if(g<.36){const T=ln(.36,.12,g)*.4;x-=T*.26,y-=T*.24,v-=T*.2}const E=d*4;a.data[E]=re(x),a.data[E+1]=re(y),a.data[E+2]=re(v),a.data[E+3]=255}o.putImageData(a,0,0);const l=Rs(9917);for(let h=0;h<11e3;h++){const f=l()*n,d=l()*n,m=3+l()*10,_=Math.PI*.5+(l()-.5)*1.15,g=165+l()*85,p=l();let x;p<.5?x=`rgba(${Math.round(g*.86)},${Math.round(g)},${Math.round(g*.7)},${.2+l()*.32})`:p<.8?x=`rgba(${Math.round(g*.95)},${Math.round(g*.98)},${Math.round(g*.78)},${.16+l()*.3})`:x=`rgba(${Math.round(g*.62)},${Math.round(g*.56)},${Math.round(g*.42)},${.2+l()*.28})`,F_(o,n,f,d,f+Math.cos(_)*m,d+Math.sin(_)*m,x,.65+l()*1.25)}for(let h=0;h<420;h++){const f=l()*n,d=l()*n,m=.8+l()*2.1,_=120+l()*80,g=l();o.fillStyle=`rgba(${Math.round(_+g*22)},${Math.round(_+g*12)},${Math.round(_*.86)},${.35+l()*.3})`;for(const p of[0,f<6?n:0,f>n-6?-n:0])for(const x of[0,d<6?n:0,d>n-6?-n:0])(p||x)&&!(p===0||x===0)||(o.beginPath(),o.arc(f+p,d+x,m,0,Math.PI*2),o.fill())}const c=new Float32Array(n*n);for(let h=0;h<c.length;h++)c[h]=.78+t[h]*.1+i[h]*.12;const u=40;return Gr={map:de(r,{srgb:!0,repeat:u,aniso:8}),normalMap:de(Xn(s,n,34),{repeat:u,aniso:8}),roughnessMap:de(qn(c,n,.7,1),{repeat:u,aniso:4})},Gr}let Wr=null;function Sh(){if(Wr)return Wr;const n=256,t=me(n,4,4,71),e=me(n,20,3,83),i=me(n,80,1,97),s=new Float32Array(n*n),r=new Float32Array(n*n),o=Qe(n,n),a=o.getContext("2d"),l=a.createImageData(n,n);for(let u=0;u<s.length;u++){const h=t[u]*.45+e[u]*.33+i[u]*.22;s[u]=h;let f=.84+t[u]*.1+(e[u]-.5)*.09+(i[u]-.5)*.05;e[u]<.3&&(f-=ln(.3,.12,e[u])*.16),f=Oe(f);const d=u*4;l.data[d]=re(f),l.data[d+1]=re(f*.995),l.data[d+2]=re(f*.985),l.data[d+3]=255,r[u]=Oe(.34+(t[u]-.5)*.3+(e[u]-.5)*.24+(e[u]<.3?.18:0))}a.putImageData(l,0,0);const c=Rs(773);for(let u=0;u<90;u++){const h=c()*n,f=c()*n,d=5+c()*26,m=c()*Math.PI*2;a.strokeStyle=`rgba(245,245,240,${.05+c()*.13})`,a.lineWidth=.5+c()*.8,a.beginPath(),a.moveTo(h,f),a.lineTo(h+Math.cos(m)*d,f+Math.sin(m)*d),a.stroke()}for(let u=0;u<160;u++){const h=c()*n,f=c()*n;a.fillStyle=`rgba(40,34,28,${.18+c()*.3})`,a.beginPath(),a.arc(h,f,.4+c()*1.3,0,Math.PI*2),a.fill()}for(let u=0;u<26;u++){const h=c()*n,f=c()*n,d=8+c()*34,m=a.createLinearGradient(h,f,h,f+d);m.addColorStop(0,"rgba(35,28,20,0.22)"),m.addColorStop(1,"rgba(35,28,20,0)"),a.fillStyle=m,a.fillRect(h,f,1.4+c()*2.4,d)}return Wr={map:de(o,{srgb:!0,repeat:1,aniso:8}),normalMap:de(Xn(s,n,11),{repeat:1,aniso:8}),roughnessMap:de(qn(r,n,0,1),{repeat:1,aniso:4})},Wr}let Xr=null;function bh(){if(Xr)return Xr;const n=256,t=me(n,5,3,137,.55,.28,2.6),e=me(n,40,2,149,.5,1.4,.7),i=new Float32Array(n*n),s=new Float32Array(n*n),r=Qe(n,n),o=r.getContext("2d"),a=o.createImageData(n,n);for(let c=0;c<i.length;c++){const u=t[c]*.68+e[c]*.32;i[c]=u;let h=.79+t[c]*.19+(e[c]-.5)*.07;h=Oe(h);const f=c*4;a.data[f]=re(h),a.data[f+1]=re(h),a.data[f+2]=re(h*1.01),a.data[f+3]=255,s[c]=Oe(.23+t[c]*.24+(e[c]-.5)*.14)}o.putImageData(a,0,0);const l=Rs(139);for(let c=0;c<140;c++){const u=l()*n,h=l()*n,f=10+l()*46,d=(l()-.5)*.35;o.strokeStyle=`rgba(${l()>.5?"255,255,250":"45,48,52"},${.06+l()*.15})`,o.lineWidth=.4+l()*.9,o.beginPath(),o.moveTo(u,h),o.lineTo(u+Math.cos(d)*f,h+Math.sin(d)*f),o.stroke()}return Xr={map:de(r,{srgb:!0,repeat:1,aniso:8}),normalMap:de(Xn(i,n,9),{repeat:1,aniso:8}),roughnessMap:de(qn(s,n,0,1),{repeat:1,aniso:4})},Xr}let qr=null;function z_(){if(qr)return qr;const n=256,t=me(n,4,4,281),e=me(n,18,3,293),i=me(n,70,2,307),s=new Float32Array(n*n),r=new Float32Array(n*n),o=Qe(n,n),a=o.getContext("2d"),l=a.createImageData(n,n);for(let u=0;u<s.length;u++){const h=t[u]*.42+e[u]*.34+i[u]*.24;s[u]=h;let f=.6+t[u]*.26+(e[u]-.5)*.14+(i[u]-.5)*.1;i[u]<.28&&(f-=ln(.28,.08,i[u])*.22),t[u]>.72&&(f+=ln(.72,.95,t[u])*.1),f=Oe(f);const d=u*4;l.data[d]=re(f*1),l.data[d+1]=re(f*.99),l.data[d+2]=re(f*.96),l.data[d+3]=255,r[u]=Oe(.8+t[u]*.12+i[u]*.08)}a.putImageData(l,0,0);const c=Rs(311);for(let u=0;u<16;u++){let h=c()*n,f=c()*n,d=c()*Math.PI*2;a.strokeStyle=`rgba(40,38,34,${.16+c()*.16})`,a.lineWidth=.5+c()*.7,a.beginPath(),a.moveTo(h,f);for(let m=0;m<9;m++)d+=(c()-.5)*.9,h+=Math.cos(d)*(5+c()*8),f+=Math.sin(d)*(5+c()*8),a.lineTo(h,f);a.stroke()}for(let u=0;u<40;u++){const h=c()*n,f=c()*n,d=6+c()*22,m=a.createRadialGradient(h,f,0,h,f,d);m.addColorStop(0,"rgba(45,42,36,0.16)"),m.addColorStop(1,"rgba(45,42,36,0)"),a.fillStyle=m,a.fillRect(h-d,f-d,d*2,d*2)}return qr={map:de(o,{srgb:!0,repeat:1,aniso:8}),normalMap:de(Xn(s,n,22),{repeat:1,aniso:8}),roughnessMap:de(qn(r,n,0,1),{repeat:1,aniso:4})},qr}let $r=null;function k_(){if($r)return $r;const n=256,t=me(n,12,3,409),e=me(n,48,2,419),i=new Float32Array(n*n),s=new Float32Array(n*n),r=Qe(n,n),o=r.getContext("2d"),a=o.createImageData(n,n);for(let l=0;l<n;l++)for(let c=0;c<n;c++){const u=l*n+c,h=(c+l)%64,f=h<32?1:0,d=Math.min(h%32,32-h%32)/2.5,m=Oe(Math.min(1,d)),_=ln(.58,.86,t[u])*.6+ln(.7,.92,e[u])*.36;let g=f?.075:.84,p=f?.08:.63,x=f?.09:.14;g=g*(1-_)+.38*_,p=p*(1-_)+.36*_,x=x*(1-_)+.32*_;const y=.86+(e[u]-.5)*.2+(t[u]-.5)*.1;g*=y,p*=y,x*=y,i[u]=.5+(f?-.22:.2)*m+(e[u]-.5)*.18,s[u]=Oe(.42+_*.32+(t[u]-.5)*.2);const v=u*4;a.data[v]=re(g),a.data[v+1]=re(p),a.data[v+2]=re(x),a.data[v+3]=255}return o.putImageData(a,0,0),$r={map:de(r,{srgb:!0,repeat:1,aniso:8}),normalMap:de(Xn(i,n,18),{repeat:1,aniso:8}),roughnessMap:de(qn(s,n,0,1),{repeat:1,aniso:4})},$r}let Yr=null;function Eh(){if(Yr)return Yr;const n=256,t=me(n,60,2,523),e=me(n,10,3,541),i=new Float32Array(n*n),s=new Float32Array(n*n),r=Qe(n,n),o=r.getContext("2d"),a=o.createImageData(n,n);for(let l=0;l<n;l++)for(let c=0;c<n;c++){const u=l*n+c,h=(l+(1-Math.abs(c/n-.5)*2)*10)%32,f=h<14?ln(0,2.5,h)*ln(14,11.5,h):0,d=t[u]*.6+e[u]*.4;i[u]=f*.72+d*.28;let m=.085+f*.075+(d-.5)*.055;e[u]>.7&&(m+=ln(.7,.92,e[u])*.07),m=Oe(m);const _=u*4;a.data[_]=re(m),a.data[_+1]=re(m*1.02),a.data[_+2]=re(m*1.06),a.data[_+3]=255,s[u]=Oe(.74+(1-f)*.08+(d-.5)*.16+(e[u]>.7?.08:0))}return o.putImageData(a,0,0),Yr={map:de(r,{srgb:!0,repeat:[1,1],aniso:8}),normalMap:de(Xn(i,n,62),{repeat:[1,1],aniso:8}),roughnessMap:de(qn(s,n,0,1),{repeat:[1,1],aniso:4})},Yr}let jr=null;function H_(){if(jr)return jr;const n=256,t=me(n,5,4,601,.55,2.7,.32),e=me(n,22,3,613,.5,2,.5),i=me(n,6,3,631),s=new Float32Array(n*n),r=new Float32Array(n*n),o=Qe(n,n),a=o.getContext("2d"),l=a.createImageData(n,n);for(let c=0;c<s.length;c++){const h=1-Math.abs(t[c]-.5)*2*.72+(e[c]-.5)*.42;s[c]=Oe(h);const f=Oe(.5+h*.5);let d=.2+f*.36,m=.155+f*.29,_=.11+f*.2;if(i[c]>.68){const p=ln(.68,.9,i[c])*.45;d=d*(1-p)+.44*p,m=m*(1-p)+.5*p,_=_*(1-p)+.36*p}const g=c*4;l.data[g]=re(d),l.data[g+1]=re(m),l.data[g+2]=re(_),l.data[g+3]=255,r[c]=Oe(.84+(1-h)*.12+(e[c]-.5)*.08)}return a.putImageData(l,0,0),jr={map:de(o,{srgb:!0,repeat:[1,2],aniso:8}),normalMap:de(Xn(s,n,46),{repeat:[1,2],aniso:8}),roughnessMap:de(qn(r,n,0,1),{repeat:[1,2],aniso:4})},jr}let Kr=null;function V_(){if(Kr)return Kr;const n=256,t=me(n,5,4,701),e=me(n,22,3,719),i=me(n,68,2,733),s=new Float32Array(n*n),r=new Float32Array(n*n),o=Qe(n,n),a=o.getContext("2d"),l=a.createImageData(n,n);for(let u=0;u<s.length;u++){const f=ln(.28,.72,e[u])*.68+i[u]*.32;s[u]=f;const d=.5+f*.5,m=u*4;l.data[m]=re(d*.9),l.data[m+1]=re(d),l.data[m+2]=re(d*.78),l.data[m+3]=255,r[u]=Oe(.72+(1-f)*.18+(t[u]-.5)*.1)}a.putImageData(l,0,0);const c=Rs(751);for(let u=0;u<2400;u++){const h=c()*n,f=c()*n,d=1.2+c()*3.4,m=.8+c()*2,_=c()*Math.PI,g=c();a.fillStyle=g>.55?`rgba(235,255,215,${.1+c()*.18})`:`rgba(40,58,28,${.12+c()*.18})`,a.save(),a.translate(h,f),a.rotate(_),a.beginPath(),a.ellipse(0,0,d,m,0,0,Math.PI*2),a.fill(),a.restore()}return Kr={map:de(o,{srgb:!0,repeat:[2,2],aniso:8}),normalMap:de(Xn(s,n,38),{repeat:[2,2],aniso:8}),roughnessMap:de(qn(r,n,0,1),{repeat:[2,2],aniso:4})},Kr}let Zr=null;function wh(){if(Zr)return Zr;const n=256,t=me(n,4,4,809),e=me(n,14,3,823),i=me(n,52,2,839),s=me(n,6,4,853),r=new Float32Array(n*n),o=new Float32Array(n*n),a=Qe(n,n),l=a.getContext("2d"),c=l.createImageData(n,n);for(let u=0;u<r.length;u++){const f=(1-Math.abs(s[u]-.5)*2)*.45+e[u]*.33+i[u]*.22;r[u]=f;const d=Oe(.56+f*.44),m=u*4;c.data[m]=re(d*1),c.data[m+1]=re(d*.98),c.data[m+2]=re(d*.92),c.data[m+3]=255,o[u]=Oe(.82+(1-f)*.14+(t[u]-.5)*.08)}return l.putImageData(c,0,0),Zr={map:de(a,{srgb:!0,repeat:1,aniso:8}),normalMap:de(Xn(r,n,42),{repeat:1,aniso:8}),roughnessMap:de(qn(o,n,0,1),{repeat:1,aniso:4})},Zr}let Jr=null;function G_(){if(Jr)return Jr;const n=256,t=me(n,5,4,907,.55,.32,2.7),e=me(n,24,3,919),i=new Float32Array(n*n),s=new Float32Array(n*n),r=Qe(n,n),o=r.getContext("2d"),a=o.createImageData(n,n);for(let l=0;l<i.length;l++){const c=Math.sin(t[l]*30)*.5+.5,u=t[l]*.45+e[l]*.3+c*.25;i[l]=u;const h=Oe(.56+u*.44),f=t[l],d=l*4;a.data[d]=re(h*(.92+f*.1)),a.data[d+1]=re(h*(.82+f*.05)),a.data[d+2]=re(h*(.68+f*.02)),a.data[d+3]=255,s[l]=Oe(.86+(1-u)*.1)}return o.putImageData(a,0,0),Jr={map:de(r,{srgb:!0,repeat:[2,2],aniso:8}),normalMap:de(Xn(i,n,30),{repeat:[2,2],aniso:8}),roughnessMap:de(qn(s,n,0,1),{repeat:[2,2],aniso:4})},Jr}function da(n=1){const i=me(256,5,5,n*37+11),s=me(256,14,3,n*53+29),r=Qe(512,256),o=r.getContext("2d"),a=o.createImageData(512,256);for(let c=0;c<256;c++)for(let u=0;u<512;u++){const h=Math.floor(u/512*255),f=Math.floor(c/256*255),d=i[f*256+h],m=s[f*256+h],_=(u/512-.5)/.47,g=(c/256-.58)/.34,p=1-ln(.32,1.08,Math.hypot(_,g)),x=d*.72+m*.28,y=ln(.43,.66,x)*p,v=ln(.45,.78,x+(.5-c/256)*.5);let E=.63+v*.36,T=.69+v*.3,C=.79+v*.19;const D=Oe(y*.94),b=(c*512+u)*4;a.data[b]=re(E),a.data[b+1]=re(T),a.data[b+2]=re(C),a.data[b+3]=re(D)}o.putImageData(a,0,0);const l=new ws(r);return l.colorSpace=Xe,l.anisotropy=4,l.needsUpdate=!0,l}let pa=null;function W_(){if(pa)return pa;const n=256,t=256,e=Qe(n,t),i=e.getContext("2d");i.clearRect(0,0,n,t);const s=Rs(4711);for(let a=0;a<42;a++){const l=n*.5+(s()-.5)*n*.5,c=t*(.42+s()*.52),u=(s()-.5)*n*.62,h=3+s()*5.5,f=(s()-.5)*n*.35,d=l+u,m=t-c,_=l+u*.35+f,g=t-c*.62,p=78+s()*34,x=32+s()*26,y=30+s()*28,v=i.createLinearGradient(0,t,0,m);v.addColorStop(0,`hsl(${p-8}, ${x}%, ${y-12}%)`),v.addColorStop(.55,`hsl(${p}, ${x}%, ${y+4}%)`),v.addColorStop(1,`hsl(${p+14}, ${x+12}%, ${y+20}%)`),i.fillStyle=v,i.beginPath(),i.moveTo(l-h,t),i.quadraticCurveTo(_-h*.55,g,d,m),i.quadraticCurveTo(_+h*.55,g,l+h,t),i.closePath(),i.fill(),s()>.82&&(i.fillStyle=`hsla(${p+18}, ${x+15}%, ${y+34}%, 0.9)`,i.beginPath(),i.ellipse(d,m+4,2.2+s()*1.8,6+s()*5,u*.004,0,Math.PI*2),i.fill())}const r=i.createLinearGradient(0,t-30,0,t);r.addColorStop(0,"rgba(35,45,20,0)"),r.addColorStop(1,"rgba(30,38,18,0.55)"),i.fillStyle=r,i.fillRect(0,t-30,n,30);const o=new ws(e);return o.colorSpace=Xe,o.anisotropy=4,o.premultiplyAlpha=!1,o.needsUpdate=!0,pa=o,o}function X_(n){if(!n)return null;const t=512,e=256,i=Qe(t,e),s=i.getContext("2d"),r=s.createLinearGradient(0,0,0,e);r.addColorStop(0,"#2a5c9e"),r.addColorStop(.28,"#5f96ca"),r.addColorStop(.46,"#b7d5e6"),r.addColorStop(.5,"#e8e2cd"),r.addColorStop(.53,"#8d9983"),r.addColorStop(.72,"#4d5d3f"),r.addColorStop(1,"#2c3628"),s.fillStyle=r,s.fillRect(0,0,t,e);const o=new R(-32,50,30).normalize(),a=(Math.atan2(o.z,o.x)/(Math.PI*2)+.5)*t,l=(.5-Math.asin(o.y)/Math.PI)*e,c=s.createRadialGradient(a,l,0,a,l,t*.42);c.addColorStop(0,"rgba(255,244,214,0.95)"),c.addColorStop(.08,"rgba(255,225,170,0.7)"),c.addColorStop(.3,"rgba(255,196,130,0.22)"),c.addColorStop(1,"rgba(255,196,130,0)"),s.fillStyle=c,s.fillRect(0,0,t,e);const u=s.createRadialGradient(a,l,0,a,l,t*.035);u.addColorStop(0,"rgba(255,255,248,1)"),u.addColorStop(.35,"rgba(255,246,224,0.95)"),u.addColorStop(1,"rgba(255,230,190,0)"),s.fillStyle=u,s.beginPath(),s.arc(a,l,t*.04,0,Math.PI*2),s.fill();const h=s.createLinearGradient(0,e*.54,t,e);h.addColorStop(0,"rgba(20,30,20,0.0)"),h.addColorStop(1,"rgba(20,30,20,0.35)"),s.fillStyle=h,s.fillRect(0,e*.54,t,e*.46);const f=(a+t*.5)%t,d=s.createRadialGradient(f,e*.3,0,f,e*.3,t*.3);d.addColorStop(0,"rgba(190,220,255,0.32)"),d.addColorStop(1,"rgba(190,220,255,0)"),s.fillStyle=d,s.fillRect(0,0,t,e);const m=new ws(i);m.mapping=uo,m.colorSpace=Xe;const _=new _l(n);_.compileEquirectangularShader();const g=_.fromEquirectangular(m);return m.dispose(),_.dispose(),g.texture}let Gs=null;function Th(){if(Gs)return Gs;const n=128,t=Qe(n,n),e=t.getContext("2d"),i=e.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);return i.addColorStop(0,"rgba(0,0,0,0.62)"),i.addColorStop(.45,"rgba(0,0,0,0.34)"),i.addColorStop(.8,"rgba(0,0,0,0.08)"),i.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=i,e.fillRect(0,0,n,n),Gs=new ws(t),Gs.colorSpace=ei,Gs}function xl(n,t,e){return Math.max(t,Math.min(e,n))}function gs(n,t,e){return n+(t-n)*e}function Nn(n,t,e){const i=xl((e-n)/(t-n),0,1);return i*i*(3-2*i)}function jl(n){let t=n>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function $s(n,t){let e=Math.imul(n|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967295}function q_(n,t){const e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,o=s*s*(3-2*s),a=r*r*(3-2*r),l=$s(e,i),c=$s(e+1,i),u=$s(e,i+1),h=$s(e+1,i+1);return gs(gs(l,c,o),gs(u,h,o),a)}function Ni(n,t,e=4){let i=.5,s=1,r=0,o=0;for(let a=0;a<e;a++)r+=i*q_(n*s+a*17.3,t*s-a*9.1),o+=i,i*=.5,s*=2.03;return r/o}function Be(n,t){const e=Math.hypot(n,t),i=Nn(16,44,e),s=(Ni(n*.032+3.1,t*.032-1.7)-.5)*8.5+(Ni(n*.085-9.2,t*.085+4.4,3)-.5)*1.8,r=Math.pow(Nn(48,120,e),1.5)*(16+Ni(n*.018+9.2,t*.018-4.1)*11),o=(Ni(n*.32+11,t*.32+7,2)-.5)*.2;return i*(s+r)+o}const Kl=new R(-32,50,30).normalize(),We=(n,t=1.25)=>new bt(n).multiplyScalar(t),$_=[{id:"iron-a",type:"iron_ore",x:7.2,z:-5.8,purity:"Pure"},{id:"copper-a",type:"copper_ore",x:11.6,z:5.4,purity:"Normal"},{id:"limestone-a",type:"limestone",x:-8.6,z:4.8,purity:"Pure"},{id:"iron-b",type:"iron_ore",x:-11.6,z:-8.6,purity:"Normal"},{id:"coal-a",type:"coal",x:2.4,z:-14.6,purity:"Normal"},{id:"copper-b",type:"copper_ore",x:17.4,z:-7.4,purity:"Impure"}],Y_={iron_ore:{rock:5663618,rock2:8229799,gem:12967152,emissive:1793426,ring:8379647,glow:7261183},copper_ore:{rock:8150858,rock2:11174756,gem:16753239,emissive:8532231,ring:16753229,glow:16751182},limestone:{rock:10195842,rock2:13813933,gem:16182482,emissive:4866866,ring:16770726,glow:16773840},coal:{rock:3159356,rock2:5067870,gem:16742959,emissive:9054726,ring:16747066,glow:16742959}},j_=new gn({map:Th(),color:0,transparent:!0,opacity:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,toneMapped:!1});function K_(n,t){const e=Y_[n.type],i=jl(1337+t*71),s=new fe,r=Be(n.x,n.z);s.position.set(n.x,r,n.z);const o=wh(),a=new Ye({color:We(e.rock,1.28),map:o.map,normalMap:o.normalMap,roughnessMap:o.roughnessMap,normalScale:new st(1.2,1.2),roughness:1,metalness:.08,envMapIntensity:.65}),l=new Ye({color:We(e.rock2,1.22),map:o.map,normalMap:o.normalMap,roughnessMap:o.roughnessMap,normalScale:new st(1,1),roughness:1,metalness:.1,envMapIntensity:.7}),c=new Ye({color:We(e.gem,1.05),emissive:new bt(e.emissive),emissiveIntensity:.62,roughness:.12,metalness:.42,envMapIntensity:1.9,flatShading:!1}),u=new Bl(1,1),h=new xo(1,1),f=new Ts(.3,1,6),d=new kt(new Gi(6.2,6.2),j_);d.rotation.x=-Math.PI/2,d.position.y=.03,d.renderOrder=1,s.add(d);const m=new kt(new qe(2.1,2.48,.34,14),a);m.position.y=.02,m.rotation.y=i()*3,m.receiveShadow=!0,m.castShadow=!0,s.add(m);const _=[[-.9,.55,.3,1.15],[.9,.5,-.2,1],[.1,.75,-.85,1.05],[-.55,.42,-.95,.8],[.95,.38,.85,.8],[-1.15,.32,.95,.65],[.35,.3,1.15,.55]];for(const[C,D,b,S]of _){const I=new kt(i()>.5?u:h,i()>.45?a:l);I.position.set(C+(i()-.5)*.25,D*.72,b+(i()-.5)*.25),I.scale.set(S*(.95+i()*.3),D*(1.1+i()*.4),S*(.95+i()*.25)),I.rotation.set(i()*2,i()*3,i()*1.4),I.castShadow=!0,I.receiveShadow=!0,s.add(I)}for(let C=0;C<11;C++){const D=C/11*Math.PI*2+i()*.6,b=.3+i()*1.15,S=new kt(f,c),I=.5+i()*.95;S.scale.set(.55+i()*.45,I,.55+i()*.45),S.position.set(Math.cos(D)*b,.48+I*.3,Math.sin(D)*b),S.rotation.set((i()-.5)*.55,i()*3,(i()-.5)*.55),S.castShadow=!0,S.receiveShadow=!0,s.add(S)}const g=new gn({color:e.ring,transparent:!0,opacity:.66,blending:In,depthWrite:!1,side:ze}),p=new kt(new zi(2.54,2.65,96),g);p.rotation.x=-Math.PI/2,p.position.y=.16,s.add(p);const x=g.clone();x.opacity=.3;const y=new kt(new zi(2.84,2.88,64,1,0,Math.PI*.6),x);y.rotation.x=-Math.PI/2,y.position.y=.17,s.add(y);const v=new gn({color:e.glow,transparent:!0,opacity:.72,blending:In,depthWrite:!1}),E=new kt(new qe(.03,.045,1.5,8),v);E.position.set(1.65,2.15,-1.1),s.add(E);const T=new kt(new xo(.14,1),v);return T.position.set(1.65,2.98,-1.1),s.add(T),{id:n.id,type:n.type,purity:n.purity,x:n.x,z:n.z,y:r,group:s,ring:p,ringMat:g,ring2:y,ringMat2:x,beaconTip:T,beaconMat:v,occupiedBy:null,radius:2.1}}function Z_(){const n=new ai(470,48,28),t=new ke({side:on,depthWrite:!1,fog:!1,toneMapped:!1,uniforms:{uZenith:{value:new bt(2120350)},uMid:{value:new bt(7252440)},uHorizon:{value:new bt(15392714)},uGround:{value:new bt(10135195)},uSun:{value:Kl.clone()},uSunColor:{value:new bt(16773849)},uTime:{value:0}},vertexShader:`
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
      }`}),e=new kt(n,t);return e.renderOrder=-20,e.frustumCulled=!1,e}function J_(){const n=new fe,t=new ai(24,64,44),e=new ke({fog:!1,toneMapped:!1,transparent:!0,depthWrite:!1,uniforms:{uA:{value:new bt(11062246)},uB:{value:new bt(4157343)},uC:{value:new bt(15324084)},uLight:{value:Kl.clone()}},vertexShader:`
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
      }`}),i=new kt(t,e);n.add(i);const s=new zi(31,47,96,1),r=new ke({transparent:!0,side:ze,depthWrite:!1,fog:!1,toneMapped:!1,uniforms:{uCol:{value:new bt(14339304)}},vertexShader:"varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`varying vec2 vP; uniform vec3 uCol;
      void main(){ float r = length(vP); float t = (r - 31.0) / 16.0;
        float band = 0.35 + 0.45 * sin(t * 42.0) + 0.16 * sin(t * 88.0 + 1.3);
        float edge = smoothstep(0.0, 0.1, t) * smoothstep(1.0, 0.8, t);
        gl_FragColor = vec4(uCol, max(band, 0.0) * edge * 0.58); }`}),o=new kt(s,r);return o.rotation.set(-Math.PI/2+.42,.24,.32),n.add(o),n.userData.sphere=i,n.userData.ring=o,n}function vu(n,t,e){let i=new Vl(n,t);i=Yl(i,1e-4);const s=i.attributes.position,r=new R;for(let o=0;o<s.count;o++){r.fromBufferAttribute(s,o);const a=r.clone().normalize(),l=1+.2*Math.sin(a.x*4.3+e)+.15*Math.sin(a.y*5.7+a.z*3.1+e*1.7)+.09*Math.sin(a.z*7.2+a.x*2.2+e*2.3);r.multiplyScalar(l),s.setXYZ(o,r.x,r.y,r.z)}return i.computeVertexNormals(),i.computeBoundingSphere(),i}function Q_(n){let t=new Ts(1,1,14,5,!1);t=Yl(t,1e-4);const e=t.attributes.position,i=new R;for(let s=0;s<e.count;s++){i.fromBufferAttribute(e,s);const r=i.y+.5,o=Math.atan2(i.z,i.x),a=Math.hypot(i.x,i.z),l=1+.2*Math.sin(o*3+r*7+n)+.12*Math.sin(o*5-r*11+n*2.1);i.x*=l,i.z*=l,i.y-=a*.14+Math.sin(o*4+n)*.025,e.setXYZ(s,i.x,i.y,i.z)}return t.computeVertexNormals(),t.computeBoundingSphere(),t}function tv(n){const t=[];for(let o=0;o<=14;o++){const a=o/14,l=1-.52*Nn(0,.74,a)-.46*Nn(.74,1,a);t.push(new st(Math.max(.015,l),a))}let i=new Gl(t,16);i=Yl(i,1e-4);const s=i.attributes.position,r=new R;for(let o=0;o<s.count;o++){r.fromBufferAttribute(s,o);const a=Math.atan2(r.z,r.x),l=r.y,c=1+.12*Math.sin(l*21+n)+.09*Math.sin(a*3+n)+.06*Math.sin(a*7+l*9+n*2);r.x*=c,r.z*=c,s.setXYZ(o,r.x,r.y,r.z)}return i.computeVertexNormals(),i.computeBoundingSphere(),i}function ev(){const e=[],i=[],s=[],r=[],o=(l,c)=>{const u=e.length/3;e.push(-l*.5,0,-c*.5,l*.5,0,c*.5,l*.5,.8,c*.5,-l*.5,.8,-c*.5),i.push(0,0,1,0,1,1,0,1),r.push(0,1,0,0,1,0,0,1,0,0,1,0),s.push(u,u+1,u+2,u,u+2,u+3)};o(1,0),o(0,1),o(.7071,.7071);const a=new Ee;return a.setAttribute("position",new Qt(e,3)),a.setAttribute("normal",new Qt(r,3)),a.setAttribute("uv",new Qt(i,2)),a.setIndex(s),a}function nv(){const e=new Gi(300,300,180,180);e.rotateX(-Math.PI/2);const i=e.attributes.position,s=new Float32Array(i.count*3),r=new bt(6064709),o=new bt(9808728),a=new bt(12560220),l=new bt(10128504),c=new bt(4091984),u=new bt(9073752),h=new bt;for(let _=0;_<i.count;_++){const g=i.getX(_),p=i.getZ(_),x=Be(g,p);i.setY(_,x);const y=Ni(g*.055+5.1,p*.055-2.4,3),v=Ni(g*.14-8.2,p*.14+6.3,3);h.copy(r).lerp(o,Nn(.3,.72,y)),h.lerp(c,Nn(.55,.8,Ni(g*.11+21,p*.11-14,2))*.5),h.lerp(a,Nn(.57,.78,v)*.55),h.lerp(u,Nn(9.5,5.2,Math.hypot(g,p))*.36);const E=Be(g+.9,p)-Be(g-.9,p),T=Be(g,p+.9)-Be(g,p-.9),C=Math.min(1,Math.hypot(E,T)*.75);h.lerp(l,Math.min(1,Nn(.35,.95,C)+Nn(4.5,16,x)*.85));const D=.9+($s(Math.floor(g*3.1),Math.floor(p*3.1))-.5)*.16;s[_*3]=h.r*D,s[_*3+1]=h.g*D,s[_*3+2]=h.b*D}e.setAttribute("color",new an(s,3)),e.computeVertexNormals();const f=B_(),d=new Ye({vertexColors:!0,map:f.map,normalMap:f.normalMap,roughnessMap:f.roughnessMap,normalScale:new st(1.15,1.15),roughness:1,metalness:0,envMapIntensity:.35}),m=new kt(e,d);return m.receiveShadow=!0,m.name="terrain",m}function iv(n){const t=[],e=new ai(.2,12,8);e.scale(1.5,.8,1);const i=new Fl(.34,10);i.rotateX(-Math.PI/2);const s=new Ye({color:16761418,emissive:16747034,emissiveIntensity:.35,roughness:.45}),r=new gn({color:16771535,transparent:!0,opacity:.45,side:ze,depthWrite:!1}),o=jl(4242);for(let a=0;a<11;a++){const l=new fe;l.add(new kt(e,s));const c=new kt(i,r);c.position.x=-.24,c.rotation.z=.25,l.add(c);const u=new kt(i,r);u.position.x=.24,u.rotation.z=-.25,l.add(u),l.scale.setScalar(.7+o()*.5);const h=13+o()*21,f=o()*Math.PI*2;l.userData={radius:h,ang:f,speed:(.07+o()*.1)*(o()>.5?1:-1),phase:o()*6,height:2.2+o()*4.2,cx:(o()-.5)*14,cz:(o()-.5)*14,wl:c,wr:u},n.add(l),t.push(l)}return t}function sv(n,t,e={}){const i=jl(20261228),s=!!e.lowPower,r=Z_();n.add(r);const o=J_();o.position.set(64,72,-330),o.scale.setScalar(1.45),n.add(o);const a=new Ee,l=[];for(let P=0;P<180;P++){const U=i()*Math.PI*2,Y=.25+i()*.72,Q=430;l.push(Math.cos(U)*Math.cos(Y)*Q,Math.sin(Y)*Q,Math.sin(U)*Math.cos(Y)*Q)}a.setAttribute("position",new Qt(l,3));const c=new Oc(a,new ul({color:14674431,size:1,sizeAttenuation:!1,transparent:!0,opacity:.4,depthWrite:!1,fog:!1}));c.renderOrder=-19,n.add(c);const u=new Fd(12442111,6972744,.82);n.add(u);const h=new kd(16771538,.16);n.add(h);const f=new Wc(16773330,3.45);f.position.copy(Kl).multiplyScalar(90),f.target.position.set(0,0,0),f.castShadow=!0,s?f.shadow.mapSize.set(1024,1024):f.shadow.mapSize.set(2048,2048),f.shadow.camera.left=-38,f.shadow.camera.right=38,f.shadow.camera.top=38,f.shadow.camera.bottom=-38,f.shadow.camera.near=20,f.shadow.camera.far=180,f.shadow.bias=-28e-5,f.shadow.normalBias=.035,n.add(f),n.add(f.target);const d=new Wc(9354495,.42);d.position.set(38,20,-36),n.add(d),n.fog=new Ul(12834266,.0046),n.background=new bt(10274274);let m=null;t&&(m=X_(t),n.environment=m,n.environmentIntensity=.95);const _=[da(1),da(2),da(3)],g=[],p=[[-150,92,-280,160,58,0],[86,108,-330,190,66,1],[235,82,-200,118,40,2],[-58,124,-400,200,72,2],[-265,98,-175,140,48,1],[175,100,-148,98,34,0],[22,136,-470,190,62,1],[-210,124,-350,160,54,0],[285,90,-84,128,44,2],[-132,88,85,112,36,2],[64,92,118,120,40,0]];for(const[P,U,Y,Q,J,nt]of p){const wt=new Nl({map:_[nt],transparent:!0,opacity:.86,depthWrite:!1,fog:!1,color:nt===1?16774890:16775922}),Pt=new sh(wt);Pt.position.set(P,U,Y),Pt.scale.set(Q,J,1),Pt.renderOrder=-15,g.push(Pt),n.add(Pt)}const x=nv();n.add(x);const y=$_.map((P,U)=>K_(P,U));for(const P of y)n.add(P.group);const v=y.map(P=>({x:P.x,z:P.z,r:3.1})),E=(P,U,Y=0)=>{if(Math.hypot(P,U)<6.4+Y)return!1;for(const Q of v)if(Math.hypot(P-Q.x,U-Q.z)<Q.r+Y)return!1;return!0};{const Q=ev(),J=new Ye({map:W_(),alphaTest:.34,side:ze,roughness:.92,metalness:0,color:16777215,envMapIntensity:.45}),nt=new bi(Q,J,3720),wt=new Ae,Pt=[new bt(16056281),new bt(16777215),new bt(14872772),new bt(16774351),new bt(14215360)],Wt=[new bt(12113572),new bt(10930586),new bt(13229218),new bt(10469538)];let W=0,et=0;for(;W<3720&&et++<3e4;){const ct=W>=3300,Mt=3.6+Math.pow(i(),.7)*(ct?38:44),yt=i()*Math.PI*2,Ht=Math.cos(yt)*Mt,ie=Math.sin(yt)*Mt;if(!E(Ht,ie,ct?.4:Mt<12?.6:-.4)||Math.abs(Ht)<2.6&&ie>0&&ie<14)continue;const L=ct?1.25+i()*.9:.62+i()*.82;wt.position.set(Ht,Be(Ht,ie)-.02,ie),wt.rotation.set(0,i()*6.28,0),wt.scale.set(L*(ct?1.45:1),L*(ct?.72:.8+i()*.65),L*(ct?1.45:1)),wt.updateMatrix(),nt.setMatrixAt(W,wt.matrix);const rt=ct?Wt:Pt;nt.setColorAt(W,rt[Math.floor(i()*rt.length)]),W++}nt.count=W,nt.instanceMatrix.needsUpdate=!0,nt.instanceColor&&(nt.instanceColor.needsUpdate=!0),nt.receiveShadow=!0,nt.castShadow=!1,nt.frustumCulled=!1,n.add(nt)}{const P=new ai(.2,10,8);P.scale(.85,1.15,.85);const U=new Ye({color:12255216,emissive:3137736,emissiveIntensity:1.15,roughness:.28,metalness:.05,envMapIntensity:1.2}),Y=new bi(P,U,65),Q=new Ae;let J=0,nt=0;for(;J<65&&nt++<5e3;){const wt=7+Math.pow(i(),.8)*34,Pt=i()*Math.PI*2,Wt=Math.cos(Pt)*wt,W=Math.sin(Pt)*wt;if(!E(Wt,W,.9))continue;const et=Be(Wt,W),ct=.65+i()*.75;Q.position.set(Wt,et+.26*ct,W),Q.rotation.set(i()*.3,i()*6,i()*.3),Q.scale.setScalar(ct),Q.updateMatrix(),Y.setMatrixAt(J,Q.matrix),J++}Y.count=J,Y.instanceMatrix.needsUpdate=!0,Y.castShadow=!1,Y.receiveShadow=!0,Y.frustumCulled=!1,n.add(Y)}{const U=vu(1,1,3.7),Y=wh(),Q=new Ye({color:16777215,map:Y.map,normalMap:Y.normalMap,roughnessMap:Y.roughnessMap,normalScale:new st(1.1,1.1),roughness:1,metalness:.04,envMapIntensity:.55}),J=new bi(U,Q,115),nt=[We(8354928,1.15),We(10130051,1.15),We(6714488,1.2),We(10851453,1.1),We(7897713,1.15)],wt=new Ae;let Pt=0,Wt=0;for(;Pt<115&&Wt++<7e3;){const W=8.5+Math.pow(i(),.8)*42,et=i()*Math.PI*2,ct=Math.cos(et)*W,Mt=Math.sin(et)*W;if(!E(ct,Mt,1.2))continue;const yt=.35+Math.pow(i(),1.7)*1.9;wt.position.set(ct,Be(ct,Mt)+yt*.24,Mt),wt.rotation.set(i()*3,i()*6,i()*3),wt.scale.set(yt*(.8+i()*.6),yt*(.55+i()*.48),yt*(.8+i()*.6)),wt.updateMatrix(),J.setMatrixAt(Pt,wt.matrix),J.setColorAt(Pt,nt[Math.floor(i()*nt.length)]),Pt++}J.count=Pt,J.castShadow=!0,J.receiveShadow=!0,J.frustumCulled=!1,J.instanceMatrix.needsUpdate=!0,J.instanceColor&&(J.instanceColor.needsUpdate=!0),n.add(J)}{const P=[],U=[[22.5,-8.5,1.15,0],[26,8,1,1],[-21.5,-11.5,1.2,0],[-25,10,1.05,1],[17.5,20,.95,0],[-18,22,1.1,0],[28,-22,1.25,1],[-30,-20,1.1,0],[12,-29,1.15,0],[-10,-30,1.25,1],[31,2,1.15,0],[-33,-2,1.3,1],[40,19,1.2,0],[-40,18,1.15,0],[38,-12,1.3,1],[-39,-15,1.2,1]];for(const[et,ct,Mt,yt]of U)P.push({x:et,z:ct,s:Mt,kind:yt,hue:i()});let Y=0;for(;P.length<62&&Y++<1200;){const et=28+i()*42,ct=i()*Math.PI*2,Mt=Math.cos(ct)*et,yt=Math.sin(ct)*et;E(Mt,yt,2)&&P.push({x:Mt,z:yt,s:.85+i()*.7,kind:i()<.48?0:1,hue:i()})}const Q=P.filter(et=>et.kind===0),J=P.filter(et=>et.kind===1),nt=new Ae,wt=H_(),Pt=V_(),Wt=new Ye({color:We(9072213,1.35),map:wt.map,normalMap:wt.normalMap,roughnessMap:wt.roughnessMap,normalScale:new st(1.15,1.15),roughness:1,metalness:0,envMapIntensity:.45}),W=new Ye({color:16777215,map:Pt.map,normalMap:Pt.normalMap,roughnessMap:Pt.roughnessMap,normalScale:new st(1.15,1.15),roughness:1,metalness:0,envMapIntensity:.5});if(Q.length){const et=new qe(.14,.34,3.9,12,3);et.translate(0,1.95,0);const ct=new bi(et,Wt,Q.length),Mt=5,yt=vu(1.28,2,11.3),Ht=new bi(yt,W,Q.length*Mt),ie=[We(3116149,1.35),We(3906391,1.3),We(8018096,1.35),We(4881842,1.35),We(11818650,1.25)],L=[.3,.28,.17,.15,.1],rt=H=>{let tt=0;for(let ut=0;ut<L.length;ut++)if(tt+=L[ut],H<tt)return ie[ut];return ie[0]},it=[[0,3.55,0,1.12,1.02],[.96,3.02,.3,.86,.78],[-.92,3.12,-.34,.9,.82],[.22,3.08,-.98,.82,.76],[-.24,2.86,.98,.82,.74]];Q.forEach((H,tt)=>{const ut=Be(H.x,H.z);nt.position.set(H.x,ut,H.z),nt.rotation.set(0,H.hue*6.28,0),nt.scale.set(H.s,H.s,H.s),nt.updateMatrix(),ct.setMatrixAt(tt,nt.matrix);const at=rt(H.hue);for(let dt=0;dt<Mt;dt++){const[Kt,Yt,A,M,k]=it[dt],j=H.hue*6.28+dt*2.2,lt=Math.cos(j),Z=Math.sin(j),Ut=H.x+(Kt*lt-A*Z)*H.s,_t=H.z+(Kt*Z+A*lt)*H.s;nt.position.set(Ut,ut+(Yt+(dt-1)*.16)*H.s,_t),nt.rotation.set(H.hue*2+dt,j,.1*dt),nt.scale.set(H.s*M,H.s*k,H.s*M),nt.updateMatrix();const It=tt*Mt+dt;Ht.setMatrixAt(It,nt.matrix);const Dt=at.clone().multiplyScalar(dt===0?1.1:.92);Ht.setColorAt(It,Dt)}}),ct.castShadow=!0,ct.receiveShadow=!0,Ht.castShadow=!0,Ht.receiveShadow=!0,ct.frustumCulled=!1,Ht.frustumCulled=!1,ct.instanceMatrix.needsUpdate=!0,Ht.instanceMatrix.needsUpdate=!0,Ht.instanceColor.needsUpdate=!0,n.add(ct,Ht)}if(J.length){const et=new qe(.11,.27,5.2,10,3);et.translate(0,2.6,0);const ct=new bi(et,Wt,J.length),Mt=5,yt=Q_(2.4),Ht=[];for(let H=0;H<Mt;H++)Ht.push(new bi(yt,W,J.length));const ie=[We(2977362,1.32),We(3504992,1.3),We(5147220,1.28),We(2842736,1.35)],L=[2.7,3.75,4.75,5.65,6.45],rt=[1.95,1.8,1.6,1.38,1.05],it=[1.38,1.15,.94,.72,.48];J.forEach((H,tt)=>{const ut=Be(H.x,H.z);nt.position.set(H.x,ut,H.z),nt.rotation.set(0,H.hue*6.28,0),nt.scale.set(H.s,H.s,H.s),nt.updateMatrix(),ct.setMatrixAt(tt,nt.matrix);for(let at=0;at<Mt;at++)nt.position.set(H.x,ut+(L[at]+rt[at]*.5)*H.s,H.z),nt.rotation.set(0,H.hue*5+at*.7,0),nt.scale.set(H.s*it[at],H.s*rt[at],H.s*it[at]),nt.updateMatrix(),Ht[at].setMatrixAt(tt,nt.matrix),Ht[at].setColorAt(tt,ie[(tt+at)%ie.length].clone().multiplyScalar(1-at*.035))});for(const H of[ct,...Ht])H.castShadow=!0,H.receiveShadow=!0,H.frustumCulled=!1,H.instanceMatrix.needsUpdate=!0,H.instanceColor&&(H.instanceColor.needsUpdate=!0),n.add(H)}}{const P=G_(),U=[16777215,15919318,14210760].map(Q=>new Ye({color:Q,map:P.map,normalMap:P.normalMap,roughnessMap:P.roughnessMap,normalScale:new st(1.2,1.2),roughness:1,metalness:0,envMapIntensity:.3}));[[-58,-74,7,30],[-38,-92,9,24],[-78,-50,6,25],[58,-84,8,34],[80,-50,6,27],[22,-104,10,26],[-12,-112,8,23],[102,8,8,31],[-103,6,10,36],[88,52,7,25],[-86,60,9,29],[18,104,9,26],[54,98,8,23],[-52,96,11,27]].forEach(([Q,J,nt,wt],Pt)=>{const Wt=tv(Pt*1.9),W=new kt(Wt,U[Pt%3]);W.scale.set(nt,wt,nt*(.8+i()*.3)),W.position.set(Q,Be(Q,J)-3,J),W.rotation.y=i()*6,n.add(W)})}const T=85,C=new Ee,D=new Float32Array(T*3),b=new Float32Array(T*3),S=[],I=new bt(11075567),B=new bt(16769946);for(let P=0;P<T;P++){const U=3+i()*26,Y=i()*Math.PI*2,Q=Math.cos(Y)*U,J=Math.sin(Y)*U*.85,nt=Be(Q,J)+1.2+i()*6;S.push([Q,nt,J,i()*6.28,.4+i()*.8]),D.set([Q,nt,J],P*3);const wt=i()<.72?I:B;b.set([wt.r,wt.g,wt.b],P*3)}C.setAttribute("position",new an(D,3)),C.setAttribute("color",new an(b,3));const V=new Oc(C,new ul({size:.12,vertexColors:!0,transparent:!0,opacity:.62,blending:In,depthWrite:!1,sizeAttenuation:!0}));n.add(V);const K=iv(n),G=g.map(P=>({obj:P,baseX:P.position.x}));function q(P,U,Y){r.position.copy(Y.position),r.material.uniforms.uTime.value=U,c.position.copy(Y.position),o.rotation.y+=P*.006,o.userData.ring.rotation.z+=P*.012;for(const J of G)J.obj.position.x=J.baseX+Math.sin(U*.012+J.baseX*.05)*14+U*.22;for(const J of y){const nt=.52+Math.sin(U*2.2+J.x)*.2;J.ringMat.opacity=J.occupiedBy?.24:nt,J.ringMat2.opacity=J.occupiedBy?.1:nt*.5,J.ring.rotation.z=U*.25,J.ring2.rotation.z=-U*.35,J.beaconTip.position.y=2.98+Math.sin(U*2.6+J.z)*.07,J.beaconTip.rotation.y=U*1.4,J.beaconMat.opacity=J.occupiedBy?.26:.62+Math.sin(U*2.2+J.x)*.16}const Q=C.attributes.position.array;for(let J=0;J<T;J++){const[nt,wt,Pt,Wt,W]=S[J];Q[J*3]=nt+Math.sin(U*.22*W+Wt)*.9,Q[J*3+1]=wt+Math.sin(U*.5*W+Wt*2)*.55,Q[J*3+2]=Pt+Math.cos(U*.18*W+Wt)*.9}C.attributes.position.needsUpdate=!0;for(const J of K){const nt=J.userData;nt.ang+=P*nt.speed;const wt=nt.cx+Math.cos(nt.ang)*nt.radius,Pt=nt.cz+Math.sin(nt.ang)*nt.radius,Wt=Be(wt,Pt)+nt.height+Math.sin(U*1.3+nt.phase)*.6;J.position.set(wt,Wt,Pt),J.rotation.y=-nt.ang+(nt.speed>0?0:Math.PI);const W=Math.sin(U*9+nt.phase)*.55;nt.wl.rotation.z=.25+W,nt.wr.rotation.z=-.25-W}}return{sky:r,planet:o,stars:c,sun:f,hemi:u,terrain:x,nodes:y,spires:[],critters:K,environment:m,update:q}}const Ws=new R;function yn(n,t,e,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ws.copy(t),Ws[i]=0,Ws.normalize();const c=.5*o/(o+a),u=1-Ws.angleTo(n)/l;return Math.sign(Ws[e])===1?u*c:a/(o+a)+c+c*(1-u)}class Zl extends oi{constructor(t=1,e=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new R,c=new R,u=new R(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,_=new R,g=.5/o;for(let p=0,x=0;p<h.length;p+=3,x+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*r,h[p+1]=u.y*Math.sign(l.y)+c.y*r,h[p+2]=u.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:_.set(1,0,0),d[x+0]=yn(_,c,"z","y",r,i),d[x+1]=1-yn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),d[x+0]=1-yn(_,c,"z","y",r,i),d[x+1]=1-yn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),d[x+0]=1-yn(_,c,"x","z",r,t),d[x+1]=yn(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),d[x+0]=1-yn(_,c,"x","z",r,t),d[x+1]=1-yn(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),d[x+0]=1-yn(_,c,"x","y",r,t),d[x+1]=1-yn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),d[x+0]=yn(_,c,"x","y",r,t),d[x+1]=1-yn(_,c,"y","x",r,e);break}}static fromJSON(t){return new Zl(t.width,t.height,t.depth,t.segments,t.radius)}}const Jt={miner:{name:"MINER MK.1",short:"MINER",power:5,radius:1.6,grid:2,cost:{iron_plate:4,concrete:6},desc:"Extracts the resource below it. Must sit on a resource node.",inputs:[],output:{x:0,y:1.42,z:1.78}},smelter:{name:"SMELTER",short:"SMELTER",power:4,radius:1.8,grid:2,cost:{iron_plate:3,concrete:4},desc:"Auto-smelts ore into ingots, or limestone into concrete.",inputs:[{x:0,y:1.05,z:-1.66}],output:{x:0,y:1.05,z:1.66}},constructor:{name:"CONSTRUCTOR",short:"CONSTRUCTOR",power:4,radius:1.8,grid:2,cost:{iron_plate:4,iron_rod:4},desc:"Crafts basic parts. Pick a recipe in the build bar.",inputs:[{x:0,y:1.05,z:-1.7}],output:{x:0,y:1.05,z:1.7}},assembler:{name:"ASSEMBLER",short:"ASSEMBLER",power:10,radius:2.15,grid:2,cost:{iron_plate:6,iron_rod:6,wire:4},desc:"Combines two components into advanced parts.",inputs:[{x:-.85,y:1.1,z:-1.92},{x:.85,y:1.1,z:-1.92}],output:{x:0,y:1.1,z:1.92}},storage:{name:"STORAGE",short:"STORAGE",power:0,radius:1.65,grid:2,cost:{concrete:6,iron_rod:2},desc:"Buffers up to 120 items. Works as a pass-through container.",inputs:[{x:0,y:1.15,z:-1.4}],output:{x:0,y:1.15,z:1.4}},pole:{name:"POWER POLE",short:"POLE",power:0,radius:.7,grid:2,cost:{iron_rod:2,concrete:1},desc:"Extends the HUB power field by 13 m. Chain poles together.",inputs:[],output:null},hub:{name:"HUB",short:"HUB",power:0,radius:4.8,grid:0,cost:{},desc:"Orbital delivery point and 120 MW power source.",inputs:[{x:0,y:1.38,z:4.22}],output:null},conveyor:{name:"CONVEYOR BELT",short:"CONVEYOR",power:0,radius:0,grid:0,cost:{iron_plate:2},desc:"Tap a source machine, then a target machine to link them."}},rv=["miner","smelter","constructor","assembler","storage","pole","conveyor","demolish"],Rt={orange:15890970,orangeHi:16749368,orangeDark:11883534,orangeDeep:8141324,dark:2304046,darker:1382685,steel:8885152,steelDark:5068899,light:13884128,concrete:10065550,concreteDark:7171175,belt:1843236,rail:15901215},ma=new Map,ov=new Set([Rt.orange,Rt.orangeHi,Rt.orangeDark,Rt.orangeDeep,Rt.dark,Rt.darker,Rt.light,15002093,1843495,4608606,3357765]),av=new Set([Rt.steel,Rt.steelDark]),lv=new Set([Rt.concrete,Rt.concreteDark,10723738,7697518]);function cv(n){return ov.has(n)?"paint":av.has(n)?"metal":lv.has(n)?"concrete":n===Rt.rail?"hazard":n===Rt.belt?"rubber":null}function Bt(n,t={}){const e=n+"|"+JSON.stringify(t);if(ma.has(e))return ma.get(e);const{roughness:i=.55,metalness:s=.25,smooth:r=!1,...o}=t,l=r||o.map||o.emissive!==void 0?null:cv(n),c=l==="paint"?Sh():l==="metal"?bh():l==="concrete"?z_():l==="hazard"?k_():l==="rubber"?Eh():null,u={color:l==="hazard"?16777215:n,roughness:c?1:i,metalness:s,...o};if(c){const f=l==="metal"?.58:l==="rubber"?1.25:l==="concrete"?1.05:.36;u.map=c.map,u.normalMap=c.normalMap,u.roughnessMap=c.roughnessMap,u.normalScale=new st(f,f),u.envMapIntensity=o.envMapIntensity??(l==="metal"?1.25:.95)}const h=new Ye(u);return ma.set(e,h),h}function ye(n,t=2.2,e=1118481){return Bt(e,{emissive:n,emissiveIntensity:t,roughness:.3,metalness:.2})}function N(n,t,e,i,s,r=0,o=0,a=0,l=0,c=0,u=0){const h=Math.min(.045,Math.min(t,e,i)*.22),f=h>.003?new Zl(t,e,i,3,h):new oi(t,e,i),d=new kt(f,s);return d.position.set(r,o,a),d.rotation.set(c,l,u),d.castShadow=!0,d.receiveShadow=!0,n.add(d),d}function vt(n,t,e,i,s,r,o=0,a=0,l=0,c=0,u=0,h=0){const f=s<=6?s:s<=8?20:Math.max(20,Math.round(s*1.8)),d=new kt(new qe(t,e,i,f),r);return d.position.set(o,a,l),d.rotation.set(c,u,h),d.castShadow=!0,d.receiveShadow=!0,n.add(d),d}function Te(n,t,e,i=0,s=0,r=0,o=1,a=1,l=1,c=20){const u=new kt(new ai(t,Math.max(c,16),Math.max(12,c-4)),e);return u.position.set(i,s,r),u.scale.set(o,a,l),u.castShadow=!0,u.receiveShadow=!0,n.add(u),u}function be(n,t,e,i,s=0,r=0,o=0,a=0,l=0,c=0,u=10,h=40){const f=new kt(new ms(t,e,Math.max(u,8),Math.max(h,27)),i);return f.position.set(s,r,o),f.rotation.set(a,l,c),f.castShadow=!0,f.receiveShadow=!0,n.add(f),f}function Vt(n,t,e,i,s,r=10){const o=new R(...t),l=new R(...e).clone().sub(o),c=l.length(),u=new kt(new qe(i,i,c,Math.max(r,10)),s);return u.position.copy(o).addScaledVector(l,.5),u.quaternion.setFromUnitVectors(new R(0,1,0),l.normalize()),u.castShadow=!0,u.receiveShadow=!0,n.add(u),u}function yo(n,t,e,i,s,r,o,a,l=0,c=0,u=0){const h=new fh,f=i*4;for(let g=0;g<f;g++){const p=g/f*Math.PI*2,x=g%4===0||g%4===1?1:.78,y=t*x,v=Math.cos(p)*y,E=Math.sin(p)*y;g===0?h.moveTo(v,E):h.lineTo(v,E)}h.closePath();const d=new dl;d.absarc(0,0,t*.34,0,Math.PI*2,!0),h.holes.push(d);const m=new Hl(h,{depth:e,bevelEnabled:!0,bevelSegments:2,bevelSize:Math.min(.018,e*.25),bevelThickness:.015,curveSegments:6});m.translate(0,0,-e/2);const _=new kt(m,s);return _.position.set(r,o,a),_.rotation.set(l,c,u),_.castShadow=!0,_.receiveShadow=!0,n.add(_),_}function $e(n,t,e,i,s,r,o,a=.045,l=.06,c=0,u=0,h=0){const f=new fe;f.position.set(s,r,o),f.rotation.set(c,u,h);for(let d=0;d<e;d++){const m=d/e*Math.PI*2,_=new kt(new qe(a,a,l,6),i);_.position.set(Math.cos(m)*t,0,Math.sin(m)*t),_.castShadow=!0,f.add(_)}return n.add(f),f}function Ah(n,t,e,i,s,r,o,a,l=7){N(n,t,e,.07,o,i,s,r);for(let c=0;c<l;c++){const u=s-e*.38+c/Math.max(1,l-1)*e*.76;N(n,t*.8,Math.max(.025,e/l*.42),.05,a,i,u,r+.045,0,.35)}}function mi(n,t,e,i,s=1.1,r=.9){const o=t[0],a=t[1],l=e[0],c=e[1],u=t[2],h=Math.hypot(l-o,c-a),f=Math.max(1,Math.round(h/s));for(let d=0;d<=f;d++){const m=d/f,_=o+(l-o)*m,g=a+(c-a)*m;Vt(n,[_,u,g],[_,u+r,g],.025,i,8)}Vt(n,[o,u+r,a],[l,u+r,c],.032,i,10),Vt(n,[o,u+r*.52,a],[l,u+r*.52,c],.022,i,8)}function or(n,t,e,i,s,r,o=.4,a=8){for(const l of[-o/2,o/2])Vt(n,[t+l,i,e],[t+l,s,e],.025,r,8);for(let l=1;l<a;l++){const c=i+l/a*(s-i);Vt(n,[t-o/2,c,e],[t+o/2,c,e],.022,r,8)}}function wn(n,t,e,i,s,r){Vt(n,t,e,i,s,12);const o=new R(...t),l=new R(...e).clone().sub(o),c=l.length();if(c<.25)return;l.normalize();const u=new ki().setFromUnitVectors(new R(0,1,0),l);for(const h of[.12,.5,.88]){const f=new kt(new qe(i*1.45,i*1.45,i*1.1,12),r||s);f.position.copy(o).addScaledVector(l,c*h),f.quaternion.copy(u),f.castShadow=!0,n.add(f)}}const uv=new gn({map:Th(),color:0,transparent:!0,opacity:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,toneMapped:!1});function Ch(n,t,e=1){const i=new Gi(t*2.05,t*2.05*e),s=new kt(i,uv);return s.rotation.x=-Math.PI/2,s.position.y=.028,s.renderOrder=1,s.userData.isDecal=!0,s.name="contactShadow",n.add(s),s}function Ln(n,t,e,i,s,r){const o=Bt(Rt.darker,{roughness:.45,metalness:.7}),a=Bt(Rt.steelDark,{roughness:.4,metalness:.75});N(n,.66,.54,.3,a,t,e,i-s*.04);const c=ye(r?16747308:4184319,2,1184274);be(n,.19,.055,c,t,e,i+s*.12,0,0,0,7,16),vt(n,.16,.16,.16,12,o,t,e,i+s*.045,Math.PI/2);const u=new kt(new Ts(.075,.13,4),c);u.position.set(t,e,i+s*.2),u.rotation.x=s>0?Math.PI/2:-Math.PI/2,n.add(u);const h=Bt(Rt.rail,{roughness:.6,metalness:.2});N(n,.12,.08,.12,h,t-.24,e+.23,i-s*.12),N(n,.12,.08,.12,h,t+.24,e+.23,i-s*.12)}function Ps(n,t,e,i,s,r){const o=Bt(Rt.rail,{roughness:.6,metalness:.2});N(n,t,.06,e,o,i,s,r)}function hv(){const n=new fe,t=Bt(Rt.orange,{roughness:.44,metalness:.35}),e=Bt(Rt.orangeDark,{roughness:.5,metalness:.35}),i=Bt(Rt.dark,{roughness:.5,metalness:.65}),s=Bt(Rt.steel,{roughness:.35,metalness:.78}),r=Bt(Rt.light,{roughness:.45,metalness:.4});N(n,2.5,.36,2.9,i,0,.34,0),N(n,.42,.46,3.1,s,-1.02,.26,0),N(n,.42,.46,3.1,s,1.02,.26,0),N(n,2.9,.16,.4,t,0,.42,1.38),N(n,1.72,1.32,1.72,t,0,1.2,-.42),N(n,1.86,.2,1.86,i,0,1.9,-.42),N(n,1.5,.14,.1,r,0,1.52,.46),N(n,.08,.7,.9,Bt(Rt.orangeDark),-.9,1.15,-.35),N(n,.08,.7,.9,Bt(Rt.orangeDark),.9,1.15,-.35);for(let u=0;u<4;u++)N(n,.52,.05,.06,i,.25,1.05+u*.14,.46);N(n,.24,1.8,.24,i,-.62,1.55,.72),N(n,.24,1.8,.24,i,.62,1.55,.72),N(n,1.6,.24,.34,s,0,2.42,.72),N(n,1.2,.16,.28,t,0,2.6,.72);const o=new fe;o.position.set(0,1.55,.92),n.add(o),vt(o,.3,.42,.95,8,s,0,.35,0);const a=new kt(new Ts(.4,.9,24),s);a.position.y=-.55,a.rotation.x=Math.PI,a.castShadow=!0,o.add(a);for(let u=0;u<5;u++)be(o,.33-u*.058,.028,i,0,-.2-u*.145,0,Math.PI/2,0,0,8,28);be(o,.46,.07,t,0,.42,0,Math.PI/2,0,0,8,36),vt(n,.62,.68,.2,16,i,0,1.16,.92,Math.PI/2,0,0),$e(n,.5,10,s,0,1.16,1.03,.035,.05,Math.PI/2,0,0);const l=ye(6479103,2.2,793122);vt(n,.08,.1,.22,16,i,.5,2.12,-.9),Te(n,.095,l,.5,2.28,-.9,1,1,1,16),Ln(n,0,1.42,1.6,1,!0),N(n,.72,.36,.7,i,0,1.25,1.42,0,.35),Ps(n,.62,.2,0,1.46,1.33);for(const u of[-1.02,1.02])for(const h of[-1.35,1.35])vt(n,.3,.36,.18,20,i,u,.13,h),$e(n,.2,6,s,u,.235,h);N(n,2.45,.12,.22,i,0,.26,-.95),N(n,2.45,.12,.22,i,0,.26,.95);for(const u of[-1,1]){N(n,.05,.85,1.25,e,u*.89,1.22,-.38);for(let h=0;h<3;h++)N(n,.05,.04,1.1,s,u*.925,.98+h*.22,-.38);Vt(n,[u*.96,1.78,-.86],[u*.96,1.78,-.42],.025,s,8),Vt(n,[u*.96,1.78,-.42],[u*.9,1.78,-.42],.02,s,8)}$e(n,.36,8,s,0,1.92,-.42,.042,.05),Ah(n,.74,.5,.42,1.28,.455,i,i,6);for(const u of[-.78,.78])for(const h of[.66,1.78])vt(n,.045,.045,.06,12,s,u,h,.77,Math.PI/2);Vt(n,[-.62,1.75,.72],[.62,2.32,.72],.035,s,10),Vt(n,[.62,1.75,.72],[-.62,2.32,.72],.035,s,10),Vt(n,[-.62,1.55,.52],[-.62,2.42,.72],.032,i,10),Vt(n,[.62,1.55,.52],[.62,2.42,.72],.032,i,10);for(const u of[-1,1])vt(n,.09,.09,.95,18,s,u*.42,1.72,.72),vt(n,.13,.13,.16,18,i,u*.42,2.2,.72),vt(n,.13,.13,.16,18,i,u*.42,1.26,.72);wn(n,[-.82,1.5,.3],[-.82,2.32,.58],.028,s,i),wn(n,[.82,1.5,.3],[.82,2.32,.58],.028,s,i),vt(n,.2,.2,.1,24,i,0,2.78,.72,0,0,Math.PI/2),$e(n,.12,6,s,.06,2.78,.72,.022,.05,0,0,Math.PI/2),yo(n,.34,.12,10,s,-.42,1.22,.52,0,0,0),mi(n,[-.78,-1.18,1.92],[.78,-1.18,1.92],s,.9,.62),mi(n,[-.78,.22,1.92],[-.78,-1.18,1.92],s,.8,.62),mi(n,[.78,.22,1.92],[.78,-1.18,1.92],s,.8,.62),or(n,-.87,-1.16,.4,1.86,s,.34,6),vt(n,.1,.12,.16,16,i,-.55,2,.38,Math.PI/2,0,0);const c=ye(16773320,2,2828832);return Te(n,.08,c,-.55,2,.47,1,1,.7,14),Vt(n,[.72,2,-1.1],[.72,2.9,-1.1],.012,s,8),Te(n,.04,l,.72,2.92,-1.1,1,1,1,12),n.userData.anim=(u,h,f)=>{h&&(o.rotation.y+=u*7,o.position.y=1.55+Math.sin(f*11)*.045),l.emissiveIntensity=1.5+Math.sin(f*(h?8:2))*.8},n}function fv(){const n=new fe,t=Bt(Rt.orange,{roughness:.44,metalness:.35}),e=Bt(Rt.orangeDark,{roughness:.5,metalness:.35}),i=Bt(Rt.dark,{roughness:.5,metalness:.65}),s=Bt(Rt.steel,{roughness:.38,metalness:.78}),r=Bt(Rt.concreteDark,{roughness:.9,metalness:.05});N(n,2.9,.42,2.9,r,0,.21,0),N(n,2.24,1.95,2.24,i,0,1.42,0),N(n,.16,1.5,1.8,t,-1.18,1.45,0),N(n,.16,1.5,1.8,t,1.18,1.45,0),N(n,2.5,.26,2.5,e,0,2.5,0),N(n,2.6,.1,2.6,s,0,2.32,0);for(const u of[-1.1,1.1])for(const h of[-1.1,1.1])N(n,.2,2,.2,s,u,1.42,h);N(n,1.42,.82,.14,Bt(Rt.darker),0,1.72,1.15);const o=ye(16738840,2.8,3805188);N(n,1.12,.56,.08,o,0,1.72,1.23),N(n,.08,.58,.1,i,-.3,1.72,1.26),N(n,.08,.58,.1,i,.3,1.72,1.26),Ps(n,2.1,.14,0,2.66,1.14),vt(n,.42,.52,1.5,10,i,-.58,3.24,-.48),be(n,.44,.08,t,-.58,3.98,-.48,Math.PI/2,0,0,6,16),vt(n,.48,.48,.14,10,s,-.58,3.45,-.48),vt(n,.18,.2,.9,8,s,.65,3.02,-.45),vt(n,.26,.2,.18,8,t,.65,3.5,-.45);const a=[],l=new ai(.36,16,12);for(let u=0;u<5;u++){const h=new kt(l,new gn({color:14673379,transparent:!0,opacity:0,depthWrite:!1}));h.position.set(-.58,4.1,-.48),n.add(h),a.push(h)}Ln(n,0,1.05,1.6,1,!0),Ln(n,0,1.05,-1.6,-1,!1),vt(n,.09,.09,1.6,20,s,1.3,1.8,0,Math.PI/2,0,0),vt(n,.09,.09,.55,20,s,1.3,1.52,.55),N(n,2.62,.14,2.62,r,0,.07,0);for(const u of[-1.28,1.28])for(const h of[-1.28,1.28])vt(n,.11,.13,.12,16,s,u,.48,h),$e(n,.07,4,i,u,.56,h,.02,.03);for(const u of[.86,1.72,2.14]){N(n,2.42,.1,2.42,s,0,u,0);for(const h of[-1.16,1.16])for(const f of[-.85,-.3,.3,.85])vt(n,.035,.035,.06,10,i,h,u,f,0,0,Math.PI/2)}for(const u of[-1,1]){for(let h=0;h<8;h++)N(n,.12,1.15,.08,s,u*1.46,1.45,-.72+h*.2);N(n,.16,.12,1.78,i,u*1.46,2.04,0),N(n,.16,.12,1.78,i,u*1.46,.86,0),wn(n,[u*1.46,2.04,-.86],[u*1.46,2.04,.86],.07,i,s),wn(n,[u*1.46,.86,-.86],[u*1.46,.86,.86],.07,i,s),Vt(n,[u*1.46,.86,.86],[u*1.32,1.55,1.22],.06,s,12)}for(const u of[-.66,.66])for(const h of[1.4,2.04])vt(n,.05,.05,.07,12,s,u,h,1.24,Math.PI/2);N(n,1.62,.1,.12,s,0,2.19,1.2),N(n,1.62,.1,.12,s,0,1.25,1.2);const c=ye(16751164,1.8,3806724);for(const u of[-1,1])vt(n,.16,.2,.14,20,i,u*1.22,1.7,.65,0,0,Math.PI/2),vt(n,.1,.1,.05,18,c,u*1.31,1.7,.65,0,0,Math.PI/2);for(const u of[2.95,3.35,3.75,4.05])be(n,.5-(u-2.95)*.03,.035,s,-.58,u,-.48,Math.PI/2,0,0,8,32);for(let u=0;u<4;u++){const h=u/4*Math.PI*2+.4;Vt(n,[-.58+Math.cos(h)*.44,3.95,-.48+Math.sin(h)*.44],[-.58+Math.cos(h)*.58,4.26,-.48+Math.sin(h)*.58],.035,i,8)}return vt(n,.62,.16,.2,28,i,-.58,4.32,-.48),or(n,-.02,-.48,2.62,4.05,s,.26,6),vt(n,.16,.16,.08,20,s,-.62,.92,1.15,Math.PI/2),vt(n,.12,.12,.03,20,ye(16770736,.7,2763296),-.62,.92,1.2,Math.PI/2),mi(n,[-1.18,1.16,2.66],[1.18,1.16,2.66],s,.95,.5),vt(n,.3,.3,.26,24,i,.65,3.58,-.45),be(n,.3,.035,s,.65,3.72,-.45,Math.PI/2,0,0,8,32),n.userData.anim=(u,h,f)=>{o.emissiveIntensity=h?2.4+Math.sin(f*9)*.5:.35;for(let d=0;d<a.length;d++){let m=(f*.3+d/a.length)%1;const _=a[d];_.position.set(-.58+Math.sin(m*5+d)*.22+m*.5,4.15+m*2.2,-.48+Math.cos(m*4+d)*.15-m*.35),_.scale.setScalar(.35+m*1.3),_.material.opacity=h?(1-m)*.46:Math.max(0,_.material.opacity-u*.5)}},n}function dv(){const n=new fe,t=Bt(Rt.orange,{roughness:.44,metalness:.35}),e=Bt(Rt.orangeDark,{roughness:.5,metalness:.35}),i=Bt(Rt.dark,{roughness:.5,metalness:.65}),s=Bt(Rt.steel,{roughness:.36,metalness:.8}),r=Bt(Rt.darker,{roughness:.55,metalness:.6}),o=Bt(Rt.rail,{roughness:.6,metalness:.2}),a=ye(4775167,1.6,728615);N(n,2.8,.36,2.9,i,0,.18,0);for(const f of[-1.08,1.08])for(const d of[-1.15,1.15])N(n,.24,2.05,.24,s,f,1.38,d),N(n,.28,.42,.28,t,f,.62,d);N(n,.14,1.34,1.95,t,-1.2,1.28,0),N(n,.14,1.34,1.95,e,1.2,1.28,0),N(n,.05,.8,1.1,i,-1.28,1.32,-.25);for(let f=0;f<5;f++)N(n,.06,.07,.9,s,-1.32,1.02+f*.15,-.25);N(n,.06,.62,.86,Bt(Rt.darker),1.29,1.48,-.15),N(n,.03,.4,.62,a,1.33,1.48,-.15),N(n,2.72,.34,2.86,i,0,2.54,0),N(n,2.86,.16,3,t,0,2.76,0),N(n,1.5,.18,.26,e,0,2.92,-.9),N(n,.36,.16,.5,ye(6479103,2,990498),0,2.92,.94),Ps(n,1.9,.1,0,2.86,1.43);const l=new fe;l.position.set(0,1.62,.15),n.add(l),vt(n,.16,.16,.9,8,s,0,2.08,.15),N(l,.72,.34,.72,t,0,0,0),N(l,.5,.12,.5,s,0,-.22,0),N(l,.86,.26,.86,i,0,-.36,0),N(n,1.05,.28,.95,s,0,.5,.15),N(n,.8,.2,.74,e,0,.7,.15);const c=yo(n,.4,.14,12,s,-.62,1.15,1.27),u=yo(n,.28,.12,9,t,.62,1.15,1.27);vt(n,.11,.11,.12,16,i,-.62,1.15,1.32,Math.PI/2,0,0),vt(n,.08,.08,.12,16,i,.62,1.15,1.32,Math.PI/2,0,0),$e(n,.08,4,i,-.62,1.15,1.39,.022,.04,Math.PI/2),N(n,2.2,.18,.16,o,0,.36,1.3),Ln(n,0,1.05,1.62,1,!0),Ln(n,0,1.05,-1.62,-1,!1);for(const f of[-1.2,1.2])for(const d of[-1.25,1.25])vt(n,.24,.3,.18,20,s,f,.09,d),$e(n,.16,6,i,f,.19,d,.03,.04);Vt(n,[-1.08,.36,-1.15],[1.08,.36,1.15],.05,i,10),Vt(n,[1.08,.36,-1.15],[-1.08,.36,1.15],.05,i,10);for(const f of[-1.08,1.08])for(const d of[-1.15,1.15])N(n,.34,.34,.34,i,f,.5,d),$e(n,.16,4,s,f,.69,d,.024,.04);for(const f of[-1.34,1.34])N(n,2.72,.1,.12,s,0,2.78,f);for(const f of[-1.36,1.36])N(n,.12,.1,2.92,s,f,2.78,0);for(const f of[-1.15,1.15])Vt(n,[f,2.46,-1.1],[f,2.86,1.1],.035,s,10),Vt(n,[f,2.86,-1.1],[f,2.46,1.1],.035,s,10);for(const f of[-.3,.3])vt(n,.055,.055,1.35,24,s,f,1.55,.38),vt(n,.09,.09,.14,20,i,f,2.25,.38),vt(n,.09,.09,.14,20,i,f,.85,.38);wn(n,[.6,2.66,.3],[.4,1.98,.15],.03,s,i),wn(n,[-.6,2.66,.3],[-.4,1.98,.15],.03,s,i),$e(n,.3,8,s,0,2.28,.15,.04,.05),N(n,.95,.85,.26,i,0,1.35,-1.24);for(let f=0;f<6;f++)N(n,.08,.7,.12,s,-.36+f*.145,1.35,-1.39);be(n,.24,.05,s,0,1.35,-1.4,0,0,0,10,32),vt(n,.2,.2,.06,24,r,0,1.35,-1.4,Math.PI/2,0,0);for(let f=0;f<4;f++){const d=f===0?ye(7208850,1.6,859922):s;vt(n,.045,.045,.05,12,d,1.35,1.33+(f>1?.1:0),-.4+f%2*.16+(f>1?.08:0),0,0,Math.PI/2)}Vt(n,[1.34,1.16,.12],[1.55,1.02,.16],.025,s,10),Te(n,.07,i,1.57,1,.16,1,1,1,16),wn(n,[1.16,2.2,-1.2],[1.16,2.2,-.15],.035,i,s),mi(n,[-1.35,-1.4,2.9],[-1.35,1.4,2.9],s,1,.55),mi(n,[1.35,-1.4,2.9],[1.35,1.4,2.9],s,1,.55),or(n,1.34,.55,.4,2.5,s,.34,7);const h=ye(16773583,2,2828832);for(const f of[-.85,.85])vt(n,.12,.16,.14,20,i,f,2.44,.75,.35,0,0),Te(n,.1,h,f,2.39,.81,1,.7,1,16);return n.userData.anim=(f,d,m)=>{d?(l.position.y=1.62+Math.sin(m*6.5)*.2,c.rotation.z+=f*2.8,u.rotation.z-=f*4.2,a.emissiveIntensity=1.7+Math.sin(m*5)*.5):(l.position.y+=(1.62-l.position.y)*Math.min(1,f*4),a.emissiveIntensity=.45)},n}function pv(){const n=new fe,t=Bt(Rt.orange,{roughness:.44,metalness:.35}),e=Bt(Rt.orangeDark,{roughness:.5,metalness:.35}),i=Bt(Rt.dark,{roughness:.5,metalness:.65}),s=Bt(Rt.steel,{roughness:.36,metalness:.8}),r=Bt(Rt.light,{roughness:.45,metalness:.4}),o=ye(4775167,1.8,728615);N(n,3.7,.38,3.5,i,0,.19,0),N(n,3.45,.12,3.25,s,0,.43,0);for(const m of[-1.58,1.58]){N(n,.48,1.5,2.5,t,m,1.24,.05),N(n,.52,.22,2.6,e,m,.62,.05),N(n,.2,.85,1.15,i,m*1.1,1.35,.05);for(let _=0;_<4;_++)N(n,.06,.08,.9,s,m*1.19,1+_*.18,.05);N(n,.52,.2,2.6,e,m,2,.05)}N(n,2.9,2,.42,i,0,1.45,-1.42),N(n,2.5,.5,.14,t,0,2.06,-1.65),N(n,1.8,.3,.12,e,0,.8,1.55);for(const m of[-1.2,1.2])for(const _ of[-1.25,1.25])N(n,.2,2.22,.2,s,m,1.52,_);N(n,3.5,.34,3.1,s,0,2.72,0),N(n,3.25,.16,2.5,t,0,2.95,0),N(n,2.2,.18,1.5,i,0,3.06,0),N(n,.7,.2,.7,r,0,3.22,0),N(n,.48,.16,.48,o,0,3.35,0),N(n,.06,.08,2,o,-1.86,1.6,.05),N(n,.06,.08,2,o,1.86,1.6,.05),vt(n,.95,1.05,.24,12,i,0,.72,.12),vt(n,.78,.82,.1,12,s,0,.89,.12);const a=new fe;a.position.set(0,1.2,.12),n.add(a),vt(a,.42,.48,.38,8,t,0,0,0),be(a,.5,.09,s,0,0,0,Math.PI/2,0,0,6,12),be(a,.28,.07,o,0,.24,0,Math.PI/2,0,0,6,12),N(a,.22,.24,.22,r,0,.32,0);const l=m=>{const _=new fe;_.position.set(m*1.05,1.72,-.55),n.add(_),Te(_,.26,s,0,0,0,1,1,1,10),vt(_,.2,.28,.36,8,t,0,-.5,0);const g=new fe;g.position.y=-.18,_.add(g),N(g,.24,1.15,.3,r,0,-.48,.1,0,.45),N(g,.28,.3,.4,i,0,-.88,.44,0,.45);const p=new fe;return p.position.set(0,-.96,.55),g.add(p),Te(p,.2,t,0,0,0,1,1,1,8),N(p,.2,.86,.22,t,0,0,.4,0,Math.PI/2),N(p,.34,.2,.26,i,0,0,.88),N(p,.12,.26,.12,s,-.14,-.16,.96),N(p,.12,.26,.12,s,.14,-.16,.96),{base:_,upper:g,fore:p}},c=l(-1),u=l(1),h=ye(6479103,2,728615);vt(n,.06,.08,.5,8,i,-1.35,3.25,-1.1),Te(n,.12,h,-1.35,3.56,-1.1,1,1,1,8),Ln(n,-.85,1.1,-1.86,-1,!1),Ln(n,.85,1.1,-1.86,-1,!1),Ln(n,0,1.1,1.86,1,!0),Ps(n,1.5,.12,0,.45,1.68);for(const m of[-1.6,1.6])for(const _ of[-1.44,1.44])vt(n,.26,.32,.18,20,s,m,.09,_),$e(n,.17,6,i,m,.19,_,.03,.04);for(const m of[-1,0,1])N(n,3.5,.12,.18,i,0,.3,m);for(const m of[-1.15,0,1.15])N(n,.18,.12,3.3,i,m,.3,0);for(const m of[-1,1]){for(let _=0;_<5;_++)N(n,.06,1.3,.09,e,m*1.83,1.22,-.9+_*.45);for(let _=0;_<5;_++)N(n,.05,.06,.78,s,m*1.86,.86+_*.1,.4);Vt(n,[m*1.9,1.55,-1.18],[m*1.9,1.55,-.92],.025,s,8),Vt(n,[m*1.9,1.55,-.92],[m*1.83,1.55,-.92],.02,s,8),vt(n,.035,.035,.16,14,s,m*1.9,1.6,-.86,0,0,0),vt(n,.035,.035,.16,14,s,m*1.9,1.6,.9,0,0,0)}for(const m of[-1.72,1.72])Vt(n,[m,1.85,-1.3],[m,2.68,1.3],.035,s,10),Vt(n,[m,2.68,-1.3],[m,1.85,1.3],.035,s,10);for(const m of[-1.3,1.3])N(n,.1,.1,2.9,s,m,2.5,0);N(n,2.8,.16,.22,i,0,2.42,-.62),N(n,.5,.3,.44,e,.35,2.32,-.62),vt(n,.1,.1,.12,20,s,.35,2.12,-.62,0,0,Math.PI/2),Vt(n,[.35,2.12,-.62],[.35,1.8,-.62],.018,s,8),Te(n,.07,s,.35,1.76,-.62,1,1,1,14),yo(n,1.16,.1,28,s,0,.53,.12,Math.PI/2,0,0),vt(n,1.04,1.04,.08,32,i,0,.58,.12);for(let m=0;m<8;m++){const _=m/8*Math.PI*2;N(a,.08,.28,.2,s,Math.sin(_)*.5,0,Math.cos(_)*.5,_)}$e(a,.34,8,s,0,.2,0,.035,.05),be(a,.36,.045,e,0,-.17,0,Math.PI/2,0,0,8,32);for(const m of[c,u])$e(m.base,.2,6,i,0,.12,0,.03,.04),vt(m.base,.14,.14,.12,20,i,0,.25,0),Vt(m.base,[.16,-.05,0],[.16,-.6,.3],.03,s,10),Te(m.fore,.14,s,0,0,.02,1,1,1,16),vt(m.fore,.06,.06,.95,20,i,0,0,.42,Math.PI/2,0,0),N(m.fore,.1,.24,.12,e,-.18,-.16,.96),N(m.fore,.1,.24,.12,e,0,-.16,.96),N(m.fore,.1,.24,.12,e,.18,-.16,.96);N(n,1.6,.8,.14,i,-.35,1.35,-1.68);const f=ye(6479103,1.6,728615);for(let m=0;m<3;m++)vt(n,.14,.14,.06,20,s,-.85+m*.45,1.48,-1.76,Math.PI/2),vt(n,.1,.1,.03,20,m===1?ye(7208850,1.6,859922):f,-.85+m*.45,1.48,-1.8,Math.PI/2);wn(n,[1.05,1.55,-1.64],[1.45,2.5,-1.25],.045,i,s),wn(n,[-1.05,1.55,-1.64],[-1.45,2.5,-1.25],.045,i,s),mi(n,[-1.7,-1.5,3],[-1.7,1.5,3],s,1,.55),mi(n,[1.7,-1.5,3],[1.7,1.5,3],s,1,.55),or(n,-1.86,1.18,.4,2,s,.32,7);const d=ye(16773584,1.9,3025696);for(const m of[-.95,.95])vt(n,.11,.14,.16,20,i,m,2.5,1.4,.5,0,0),Te(n,.085,d,m,2.44,1.46,1,.7,1,16);return n.userData.anim=(m,_,g)=>{_?(a.rotation.y+=m*2.2,a.position.y=1.2+Math.sin(g*5)*.06,c.base.rotation.x=-.12+Math.sin(g*3.4)*.34,c.base.rotation.z=.18+Math.sin(g*2.3)*.15,u.base.rotation.x=-.12+Math.sin(g*3.4+2.2)*.34,u.base.rotation.z=-.18-Math.sin(g*2.6+1.1)*.15,c.fore.rotation.x=.2+Math.sin(g*4.2)*.25,u.fore.rotation.x=.2+Math.sin(g*4.2+1.8)*.25,h.emissiveIntensity=2+Math.sin(g*7)*.9):(c.base.rotation.x+=(-.35-c.base.rotation.x)*Math.min(1,m*3),u.base.rotation.x+=(-.35-u.base.rotation.x)*Math.min(1,m*3),h.emissiveIntensity=.5)},n}function mv(){const n=new fe,t=Bt(Rt.orange,{roughness:.44,metalness:.35}),e=Bt(Rt.dark,{roughness:.5,metalness:.65}),i=Bt(Rt.steel,{roughness:.38,metalness:.78}),s=Bt(4608606,{roughness:.62,metalness:.35}),r=Bt(3357765,{roughness:.7,metalness:.3}),o=Bt(Rt.light,{roughness:.45,metalness:.4});N(n,2.55,.32,2.55,e,0,.16,0),N(n,2.15,1.65,2.15,s,0,1.15,0);for(let l=-2;l<=2;l++)N(n,.12,1.6,.08,r,l*.38,1.15,1.09),N(n,.08,1.6,.12,r,1.09,1.15,l*.38);for(const l of[-1,1])for(const c of[-1,1])N(n,.2,1.82,.2,t,l*1.05,1.2,c*1.05);N(n,2.35,.2,2.35,t,0,2.08,0),N(n,1.75,.26,1.75,i,0,2.3,0),N(n,1.2,.12,1.2,e,0,2.48,0),Ps(n,1.5,.14,0,1.58,1.14),N(n,.8,.5,.08,Bt(Rt.light),0,1.18,1.14),N(n,.55,.12,.09,t,0,1.28,1.17),N(n,.55,.09,.09,e,0,1.1,1.17);const a=ye(6479103,1.6,728615);N(n,.16,.1,.08,a,.86,2.3,.86),Ln(n,0,1.15,1.34,1,!0),Ln(n,0,1.15,-1.34,-1,!1);for(const l of[-1,1])for(const c of[-1,1])vt(n,.22,.28,.16,20,i,l*1.06,.08,c*1.06),N(n,.3,.28,.3,e,l*1.1,.55,c*1.1),N(n,.32,.08,.32,t,l*1.1,2.16,c*1.1);for(const l of[-.62,.62])N(n,.62,.2,.16,e,l,.14,1.3),N(n,.62,.2,.16,e,l,.14,-1.3);for(let l=-2;l<=2;l++)N(n,.12,1.6,.08,r,l*.38,1.15,-1.09),N(n,.08,1.6,.12,r,-1.09,1.15,l*.38);for(const l of[-.72,.72])vt(n,.035,.035,1.35,16,i,l,1.2,1.17),Vt(n,[l,1.1,1.17],[l+(l>0?-.14:.14),1.1,1.24],.028,i,8);for(const l of[.62,1.78])for(const c of[-1.06,1.06])N(n,.1,.24,.14,i,c,l,1.1);N(n,.55,.34,.05,o,-.55,1.88,1.14);for(let l=0;l<3;l++)N(n,.38,.035,.03,e,-.55,1.96-l*.08,1.18);Ah(n,.8,.5,0,1.88,-1.14,e,r,6),wn(n,[1.16,1.78,.3],[1.38,1.25,.3],.045,i,e),N(n,.32,.44,.18,e,1.14,1.86,.5),vt(n,.06,.06,.06,16,a,1.14,1.92,.6,Math.PI/2);for(let l=-2;l<=2;l++)N(n,.12,.1,1.72,r,l*.36,2.48,0);for(const l of[-.85,.85])for(const c of[-.6,.6])be(n,.12,.035,i,l,2.58,c,Math.PI/2,0,0,8,24);return vt(n,.1,.12,.24,20,i,0,2.62,0),vt(n,.16,.16,.08,20,e,0,2.76,0),or(n,.62,-1.16,.36,1.98,i,.32,6),n.userData.anim=(l,c,u)=>{a.emissiveIntensity=1.2+Math.sin(u*2.4)*.6},n}function gv(){const n=new fe,t=Bt(Rt.dark,{roughness:.5,metalness:.65}),e=Bt(Rt.steel,{roughness:.38,metalness:.78}),i=Bt(Rt.orange,{roughness:.44,metalness:.35}),s=Bt(Rt.concrete,{roughness:.9,metalness:.05}),r=Bt(15002093,{roughness:.28,metalness:.05,smooth:!0,envMapIntensity:1.2}),o=ye(6479103,2.2,793122);vt(n,.52,.62,.28,28,s,0,.14,0),vt(n,.42,.48,.12,28,s,0,.34,0),N(n,.78,.08,.78,t,0,.42,0),$e(n,.32,8,e,0,.48,0,.04,.05),vt(n,.075,.13,4.95,28,e,0,2.88,0);for(const a of[.95,1.7,2.55,3.4,4.2])be(n,.14-(a-.95)*.012,.04,a===1.7||a===3.4?i:t,0,a,0,Math.PI/2,0,0,8,36);for(let a=0;a<8;a++){const l=a*Math.PI/4;Vt(n,[Math.cos(l)*.3,.46,Math.sin(l)*.3],[Math.cos(l)*.09,.98,Math.sin(l)*.09],.028,t,8)}for(let a=0;a<13;a++){const l=.72+a*.3,c=a%2?1:-1;Vt(n,[c*.07,l,0],[c*.28,l,0],.018,e,8),Te(n,.03,e,c*.29,l,0,1,1,1,12)}N(n,1.9,.13,.16,t,0,4.86,0),Vt(n,[-.86,4.79,0],[0,4.42,0],.035,e,10),Vt(n,[.86,4.79,0],[0,4.42,0],.035,e,10),Vt(n,[-.62,4.82,.05],[.62,4.82,-.05],.028,i,10);for(const a of[-.72,0,.72]){vt(n,.035,.035,.3,16,e,a,5.04,0);for(let l=0;l<4;l++)vt(n,.115-l*.012,.125-l*.012,.05,24,r,a,4.96+l*.075,0);vt(n,.05,.05,.12,16,e,a,5.22,0)}N(n,1.32,.11,.14,e,0,5.56,0),Vt(n,[-.58,5.52,0],[0,5.26,0],.028,e,10),Vt(n,[.58,5.52,0],[0,5.26,0],.028,e,10);for(const a of[-.52,.52])vt(n,.14,.1,.2,20,t,a,5.62,0),be(n,.15,.03,e,a,5.53,0,Math.PI/2,0,0,8,32),Te(n,.16,o,a,5.76,0,1,.78,1,18),vt(n,.04,.06,.28,16,t,a,5.44,0);vt(n,.028,.04,.8,16,e,0,6.12,0),Te(n,.065,o,0,6.54,0,1,1,1,16),N(n,.42,.56,.32,t,0,1.96,.16),N(n,.32,.44,.04,e,0,1.96,.33),$e(n,.17,4,e,0,1.86,.34,.025,.03,Math.PI/2),N(n,.26,.18,.05,o,0,2.12,.35);for(let a=0;a<3;a++)vt(n,.038,.038,.06,14,e,-.1+a*.1,1.82,.36,Math.PI/2);return wn(n,[.16,2.2,.26],[.11,2.86,.12],.032,e,t),wn(n,[-.16,2.2,.26],[-.11,1.5,.2],.032,t,e),N(n,.32,.36,.04,i,0,2.48,.17),N(n,.2,.06,.028,t,0,2.5,.19),N(n,.12,.06,.028,t,0,2.4,.19),n.userData.anim=(a,l,c)=>{o.emissiveIntensity=1.8+Math.sin(c*3)*.6},n}const xu={miner:1.95,smelter:2.15,constructor:2.15,assembler:2.65,storage:1.95,pole:.85};function Rh(n){let t;switch(n){case"miner":t=hv();break;case"smelter":t=fv();break;case"constructor":t=dv();break;case"assembler":t=pv();break;case"storage":t=mv();break;case"pole":t=gv();break;default:t=new fe}return xu[n]&&Ch(t,xu[n]),t.userData.type=n,t}function _v(n){const t=Rh(n),e=[];t.traverse(s=>{s.userData.isDecal&&e.push(s)});for(const s of e)s.parent?.remove(s);const i=new Ye({color:7208864,emissive:2873706,emissiveIntensity:.9,transparent:!0,opacity:.58,depthWrite:!1,roughness:.35,metalness:.1});return t.traverse(s=>{s.isMesh&&(s.material=i,s.castShadow=!1,s.receiveShadow=!1,s.renderOrder=6)}),t.userData.anim=null,t.userData.ghostMat=i,t}function vv(n,t){const e=n.userData.ghostMat;e&&(e.color.setHex(t?7208864:16735050),e.emissive.setHex(t?2873706:16722714))}function xv(n,t){const e=document.createElement("canvas");e.width=512,e.height=128;const i=e.getContext("2d");i.fillStyle="rgba(8,12,16,0.82)";const s=14,r=8,o=10,a=496,l=108;i.beginPath(),i.moveTo(r+s,o),i.lineTo(r+a-26,o),i.lineTo(r+a,o+26),i.lineTo(r+a,o+l-s),i.lineTo(r+a-s,o+l),i.lineTo(r+s,o+l),i.lineTo(r,o+l-s),i.lineTo(r,o+s),i.closePath(),i.fill(),i.strokeStyle="rgba(255,140,50,0.9)",i.lineWidth=3,i.stroke(),i.fillStyle="#ff8c36",i.fillRect(24,32,8,64),i.fillStyle="#ffffff",i.font='900 62px "Arial Black", Impact, sans-serif',i.textBaseline="middle",i.fillText("HUB",48,54),i.fillStyle="#ff9a45",i.font="700 22px Arial, sans-serif",i.fillText(t,50,96);const c=new ws(e);c.colorSpace=Xe,c.anisotropy=4;const u=new Nl({map:c,transparent:!0,depthWrite:!1,depthTest:!1,fog:!1}),h=new sh(u);return h.scale.set(5.6,1.4,1),h.renderOrder=20,h}function yv(){const n=new fe;Ch(n,6.1);const t=Bt(Rt.orange,{roughness:.42,metalness:.38}),e=Bt(Rt.orange,{roughness:.36,metalness:.5,smooth:!0,envMapIntensity:1.15}),i=Bt(Rt.light,{roughness:.3,metalness:.55,smooth:!0,envMapIntensity:1.4}),s=Bt(Rt.orangeHi,{roughness:.4,metalness:.35}),r=Bt(Rt.orangeDark,{roughness:.5,metalness:.35}),o=Bt(Rt.dark,{roughness:.48,metalness:.68}),a=Bt(Rt.darker,{roughness:.55,metalness:.6}),l=Bt(Rt.steel,{roughness:.36,metalness:.8});Bt(Rt.light,{roughness:.45,metalness:.4});const c=Bt(10723738,{roughness:.92,metalness:.02}),u=Bt(7697518,{roughness:.95,metalness:.02}),h=Bt(Rt.rail,{roughness:.6,metalness:.2}),f=ye(5037311,.9,533039);vt(n,5,5.15,.24,48,u,0,.05,0),vt(n,4.6,4.7,.36,48,c,0,.3,0),vt(n,4.82,4.86,.06,48,u,0,.46,0),be(n,4.42,.07,t,0,.5,0,Math.PI/2,0,0,6,48),be(n,3.6,.035,h,0,.5,0,Math.PI/2,0,0,6,48);for(let P=0;P<12;P++){const U=P/12*Math.PI*2;N(n,.55,.06,.16,P%2?h:a,Math.sin(U)*4.05,.51,Math.cos(U)*4.05,U)}const d=ye(16747050,2.2,2757380);for(let P=0;P<8;P++){const U=P/8*Math.PI*2+Math.PI/8;N(n,.34,.12,.14,d,Math.sin(U)*4.6,.54,Math.cos(U)*4.6,U)}vt(n,2.5,2.7,.42,8,o,0,.66,0),vt(n,2.15,2.35,.36,8,l,0,1.02,0),vt(n,1.85,2.05,.5,8,a,0,1.4,0),vt(n,1.22,1.75,3.5,10,e,0,3.3,0),vt(n,1.5,1.73,.26,8,l,0,2.26,0),be(n,1.54,.055,s,0,2.42,0,Math.PI/2,0,0,6,32),vt(n,1.33,1.47,.2,8,r,0,4.92,0),Te(n,1.24,i,0,5.22,0,1,1.05,1,24),be(n,.98,.13,f,0,5.42,0,Math.PI/2,0,0,8,32),be(n,1.14,.05,t,0,5.05,0,Math.PI/2,0,0,6,32);const m=ye(5430527,1.2,533039);for(const P of[-.62,0,.62])N(n,P===0?.52:.44,.62,.1,m,Math.sin(P)*1.56,3.7,Math.cos(P)*1.56,P),N(n,P===0?.64:.56,.74,.06,a,Math.sin(P)*(1.56-.045),3.7,Math.cos(P)*(1.56-.045),P);N(n,.84,1.25,.15,a,0,2,1.69),N(n,.62,1.02,.09,r,0,2,1.77),N(n,.1,.3,.08,h,.2,2,1.83);for(const P of[-1,1])for(const U of[-1,1])Vt(n,[P*1.25,1.65,U*1.25],[P*2.85,.58,U*2.85],.14,o,8),Vt(n,[P*1.55,.72,U*1.55],[P*2.6,.58,U*2.6],.1,l,8),vt(n,.42,.5,.2,10,o,P*2.85,.58,U*2.85),vt(n,.24,.3,.16,8,t,P*2.85,.72,U*2.85);N(n,1.15,1.05,1.65,t,2.65,1.08,.35,.55),N(n,1.17,.14,1.67,o,2.65,1.24,.35,.55),N(n,1.17,.14,1.67,h,2.65,1.08,.35,.55),N(n,.95,.85,1.25,l,-2.6,1.05,-.2,-.45),N(n,.97,.12,1.27,r,-2.6,1.25,-.2,-.45),Vt(n,[-2.15,.55,-2.2],[-2.15,7.2,-2.2],.075,o,6),N(n,1.15,.08,.08,l,-2.15,6.2,-2.2),N(n,.75,.08,.08,l,-2.15,6.65,-2.2);const _=ye(16734774,2.4,2754564);Te(n,.16,_,-2.15,7.3,-2.2,1,1,1,10),Vt(n,[-2.02,5.26,-2.1],[-1.85,5.55,-1.95],.06,o,12);const g=new kt(new ai(.72,36,22,0,Math.PI*2,0,Math.PI*.38),l);g.position.set(-1.85,5.55,-1.95),g.rotation.set(1.05,.5,-.4),g.castShadow=!0,g.receiveShadow=!0,n.add(g),Te(n,.09,o,-2.02,5.86,-1.64,1,1,1,16);for(let P=0;P<3;P++){const U=P/3*Math.PI*2;Vt(n,[-1.85+Math.cos(U)*.36,5.55+Math.sin(U)*.36,-1.95+.08],[-2.02,5.86,-1.64],.018,l,8)}vt(n,.05,.07,1.9,6,o,.25,7.05,.1);const p=ye(16742954,2.6,2756612);Te(n,.14,p,.25,8.06,.1,1,1,1,10),be(n,.35,.035,t,.25,7.7,.1,Math.PI/2,0,0,5,16),N(n,1.75,.95,1.25,o,0,.92,3.72),N(n,1.9,.2,1.4,t,0,1.44,3.72),N(n,1,.55,.12,a,0,1.05,4.36),Ln(n,0,1.38,4.15,1,!0),Ps(n,1.25,.16,0,1.55,4.32);for(let P=0;P<24;P++){const U=P/24*Math.PI*2;N(n,.035,.02,1.72,u,Math.sin(U)*3.48,.492,Math.cos(U)*3.48,U)}$e(n,4.36,36,l,0,.5,0,.055,.045),be(n,3,.035,u,0,.492,0,Math.PI/2,0,0,8,96);{const Y=[];for(let Q=0;Q<=22;Q++){const J=.34+Q/22*(Math.PI*2-.68),nt=Math.sin(J)*4.55,wt=Math.cos(J)*4.55;if(Y.push([nt,wt]),Vt(n,[nt,.5,wt],[nt,1.05,wt],.028,l,8),Q>0){const Pt=Y[Q-1];Vt(n,[Pt[0],1.05,Pt[1]],[nt,1.05,wt],.032,l,10),Vt(n,[Pt[0],.8,Pt[1]],[nt,.8,wt],.02,l,8)}}}for(let P=0;P<12;P++){const U=P/12*Math.PI*2;Vt(n,[Math.sin(U)*2.52,.56,Math.cos(U)*2.52],[Math.sin(U)*2.32,1.22,Math.cos(U)*2.32],.06,o,10)}be(n,2.42,.06,l,0,.92,0,Math.PI/2,0,0,8,72);for(let P=0;P<6;P++){const U=P/6*Math.PI*2+.3;vt(n,.085,.085,1.4,18,l,Math.sin(U)*2,1,Math.cos(U)*2,0,0,.35*Math.cos(U))}for(let P=0;P<12;P++){const U=P/12*Math.PI*2;N(n,.07,3.15,.09,r,Math.sin(U)*1.52,3.28,Math.cos(U)*1.52,U,0,0)}for(const[P,U]of[[2.62,1.6],[3.42,1.49],[4.3,1.4]])be(n,U,.04,l,0,P,0,Math.PI/2,0,0,8,64);for(const P of[1.42,-1.42]){const U=Math.sin(P)*1.53,Y=Math.cos(P)*1.53;N(n,.78,.95,.14,o,U,3.3,Y,P),N(n,.6,.72,.06,r,U*1.05,3.3,Y*1.05,P),$e(n,.34,4,l,U*1.08,3.3,Y*1.08,.035,.05,Math.PI/2,P,0)}for(let P=0;P<4;P++){const U=P/4*Math.PI*2+Math.PI/4,Y=Math.sin(U)*1.66,Q=Math.cos(U)*1.66;N(n,.46,.42,.34,o,Y,2.42,Q,U),vt(n,.13,.2,.22,20,l,Y*1.14,2.3,Q*1.14,0,0,0),vt(n,.09,.16,.06,20,ye(8381183,1.4,662050),Y*1.19,2.18,Q*1.19)}be(n,.48,.1,l,0,6.36,0,Math.PI/2,0,0,12,56),be(n,.7,.05,t,0,6.06,0,Math.PI/2,0,0,8,56);for(let P=0;P<4;P++){const U=P/4*Math.PI*2+Math.PI/4,Y=Math.sin(U)*1.25,Q=Math.cos(U)*1.25;N(n,.3,.26,.26,o,Y,5.02,Q,U),vt(n,.06,.11,.16,16,l,Y*1.14,5.02,Q*1.14,0,0,.6*Math.sin(U))}Te(n,.22,l,.72,4.88,.62,1,.7,1,20),Te(n,.18,f,.72,4.88,.78,1,.7,.5,18);for(const P of[-1,1])for(const U of[-1,1])Te(n,.22,o,P*1.25,1.65,U*1.25,1,1,1,20),Vt(n,[P*1.25,1.82,U*1.25],[P*2.85,.74,U*2.85],.06,l,12),$e(n,.31,8,l,P*2.85,.69,U*2.85,.04,.05),N(n,.62,.07,.24,h,P*2.65,.66,U*2.65,Math.atan2(P,U));for(let P=0;P<5;P++)N(n,1.18,.08,.07,r,2.65,.72+P*.2,1.08,.55);N(n,.92,.58,1.15,r,2.62,1.94,.34,.55),N(n,.96,.1,1.19,l,2.62,2.22,.34,.55),N(n,1,.2,1.3,o,-2.6,.56,-.2,-.45),N(n,.98,.14,1.28,h,-2.6,1.35,-.2,-.45);for(const P of[5.4,6.2,6.9]){const U=P<6?.42:.3;Vt(n,[-2.15-U,P,-2.2],[-2.15+U,P,-2.2],.03,l,10),Vt(n,[-2.15,P,-2.2-U],[-2.15,P,-2.2+U],.03,l,10)}Vt(n,[-2.56,5.4,-2.2],[-2.15,6.2,-2.2],.022,l,8),Vt(n,[-1.74,5.4,-2.2],[-2.15,6.2,-2.2],.022,l,8),Vt(n,[-2.42,6.2,-2.2],[-2.15,6.9,-2.2],.022,l,8),Vt(n,[-1.88,6.2,-2.2],[-2.15,6.9,-2.2],.022,l,8),Te(n,.1,l,-2.15,6,-2.2,1,1,1,16);for(let P=0;P<7;P++)vt(n,.11,.11,1.3,20,l,0,1.56,3.22+P*.19,0,0,Math.PI/2);for(const P of[-1.06,1.06])N(n,.1,.34,1.5,o,P,1.58,3.76);N(n,.42,1.15,.36,o,1.5,.78,3.9,-.35),N(n,.3,.26,.05,ye(6479103,1.5,728615),1.58,1.08,4.06,-.35),$e(n,.15,4,l,1.5,1.3,3.86,.025,.04);for(const P of[-1.04,1.04])Vt(n,[P,1.5,4.18],[P,2.15,4.18],.045,l,10),Vt(n,[P,2.15,4.18],[P*.85,2.28,3.2],.045,l,10);N(n,2.25,.09,1.15,r,0,2.3,3.72),N(n,2.3,.05,1.2,l,0,2.36,3.72);const x=ye(16756832,2,2757380);N(n,.55,.05,.2,x,0,2.25,3.55);const y=new gn({color:16751173,transparent:!0,opacity:.55,blending:In,depthWrite:!1,side:ze}),v=new kt(new ms(2.25,.028,10,128),y);v.rotation.x=Math.PI/2,v.position.y=4.45,n.add(v);const E=new kt(new ms(2.55,.02,10,128,Math.PI*.72),y.clone());E.rotation.x=Math.PI/2,E.position.y=4.7,n.add(E);const T=new kt(new ms(1.95,.018,10,96,Math.PI*.5),y.clone());T.rotation.x=Math.PI/2,T.position.y=4.2,n.add(T);const C=new ke({transparent:!0,depthWrite:!1,blending:In,side:ze,fog:!1,toneMapped:!1,uniforms:{uTime:{value:0},uColor:{value:new bt(16756832)},uStrength:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`varying vec2 vUv; uniform float uTime; uniform vec3 uColor; uniform float uStrength;
      void main(){
        float fade = pow(1.0 - vUv.y, 1.8) * smoothstep(0.0, 0.015, vUv.y);
        float bands = 0.62 + 0.38 * sin(vUv.y * 110.0 - uTime * 5.0);
        float edge = 0.55 + 0.45 * sin(vUv.x * 6.2831 * 2.0 + uTime * 0.7);
        gl_FragColor = vec4(uColor * (0.8 + edge * 0.5), fade * bands * 0.72 * uStrength);
      }`}),D=new qe(.11,.11,110,32,1,!0),b=new kt(D,C);b.position.set(.25,5.2+55,.1),n.add(b);const S=C.clone();S.uniforms.uColor.value=new bt(16742954),S.uniforms.uStrength.value=.35;const I=new kt(new qe(.55,.42,110,40,1,!0),S);I.position.copy(b.position),n.add(I);const B=new gn({color:16748346,transparent:!0,opacity:.2,blending:In,depthWrite:!1}),V=new kt(new qe(1.1,.7,18,40,1,!0),B);V.position.set(.25,5.2+9,.1),n.add(V);const K=xv("HUB","ORBITAL ELEVATOR // DELIVERY POINT");K.position.set(0,9.4,0),n.add(K);let G=0;const q={pulse:0};return n.userData.anim=(P,U,Y)=>{v.rotation.z=Y*.35,E.rotation.z=-Y*.5,T.rotation.z=Y*.7,y.opacity=.42+Math.sin(Y*2.4)*.15,C.uniforms.uTime.value=Y,S.uniforms.uTime.value=Y*.7,C.uniforms.uStrength.value=1+q.pulse*3+G*4,S.uniforms.uStrength.value=.35+q.pulse*1.5+G*2,_.emissiveIntensity=1.6+Math.sin(Y*3.6)*1,p.emissiveIntensity=2+Math.sin(Y*4.4+1)*.9,q.pulse=Math.max(0,q.pulse-P*2.2),G=Math.max(0,G-P*.25),K.position.y=9.4+Math.sin(Y*1.2)*.12;const Q=1+q.pulse*.04+G*.08;K.scale.set(5.6*Q,1.4*Q,1)},n.userData.pulse=()=>{q.pulse=1},n.userData.launch=()=>{G=1},n.userData.state=q,n.userData.beam=b,n}function Mv(){const n=new fe,t=Bt(Rt.orange,{roughness:.5,metalness:.25}),e=Bt(Rt.orangeDark,{roughness:.55,metalness:.3}),i=Bt(1843495,{roughness:.6,metalness:.45}),s=Bt(15002093,{roughness:.4,metalness:.35,smooth:!0,envMapIntensity:1.15}),r=Bt(Rt.steel,{roughness:.35,metalness:.8}),o=ye(3134719,1.1,465959),a=ye(16742938,2.2,1903106),l=new fe;n.add(l),N(l,.66,.2,.42,i,0,.9,0),N(l,.16,.22,.46,e,-.35,.9,0),N(l,.16,.22,.46,e,.35,.9,0);const c=v=>{const E=new fe;return E.position.set(v*.22,.9,0),l.add(E),N(E,.26,.48,.3,i,0,-.25,0),N(E,.28,.16,.34,t,0,-.1,.02),N(E,.22,.44,.26,t,0,-.66,.02),N(E,.24,.16,.28,s,0,-.45,.04),N(E,.27,.16,.44,i,0,-.9,.07),N(E,.27,.1,.16,s,0,-.83,.18),E},u=c(-1),h=c(1),f=new fe;f.position.y=.98,l.add(f),N(f,.7,.62,.44,t,0,.32,0),N(f,.76,.14,.48,i,0,.03,0),N(f,.48,.28,.08,s,0,.4,.24),N(f,.34,.1,.09,e,0,.28,.26),be(f,.24,.075,i,0,.64,0,Math.PI/2,0,0,6,14),N(f,.56,.62,.26,i,0,.33,-.33),N(f,.48,.14,.3,r,0,.66,-.33),N(f,.12,.3,.05,a,-.16,.38,-.48),N(f,.12,.3,.05,a,.16,.38,-.48),N(f,.36,.08,.05,a,0,.15,-.48),vt(f,.025,.025,.55,5,r,.25,.85,-.38),N(f,.26,.2,.42,s,-.49,.57,0),N(f,.26,.2,.42,s,.49,.57,0),N(f,.08,.22,.34,t,-.62,.55,0),N(f,.08,.22,.34,t,.62,.55,0);const d=v=>{const E=new fe;return E.position.set(v*.5,.54,0),f.add(E),N(E,.2,.4,.24,t,0,-.18,0),N(E,.17,.12,.26,i,0,-.38,0),N(E,.18,.34,.22,i,0,-.56,.02),N(E,.22,.14,.28,s,0,-.78,.04),E},m=d(-1),_=d(1),g=new fe;g.position.set(0,.86,0),f.add(g),Te(g,.27,s,0,0,0,1,1.02,1.02,16),N(g,.36,.15,.12,o,0,.02,.2),N(g,.4,.07,.14,i,0,.11,.2),N(g,.12,.1,.1,t,0,-.12,.23),N(g,.06,.1,.2,t,.25,.08,0),N(g,.06,.1,.2,t,-.25,.08,0),Te(f,.07,a,-.49,.68,.1,1,1,1,8);let p=0,x=0,y=0;return n.userData.update=(v,{moving:E,speedNorm:T,grounded:C,verticalVel:D,time:b})=>{x+=((E&&C?1:0)-x)*Math.min(1,v*10),y+=((C?0:1)-y)*Math.min(1,v*9),p+=v*(5.2+T*5.5)*(E?1:.25);const S=Math.sin(p)*.68*x,I=Math.cos(p)*.4*x;u.rotation.x=S+y*.35,h.rotation.x=-S-y*.15,m.rotation.x=-S*.75-y*.65,_.rotation.x=S*.75-y*.45,m.rotation.z=.08+y*.35,_.rotation.z=-.08-y*.35,l.position.y=Math.abs(Math.sin(p))*.045*x+Math.sin(b*1.8)*.012*(1-x),f.rotation.x=.07*x+(D<-1?.1:0)-(D>1?.06:0),f.rotation.y=I*.45,g.rotation.x=-.04*x,o.emissiveIntensity=.95+Math.sin(b*3.2)*.18,a.emissiveIntensity=1.8+Math.sin(b*5.1)*.5},n}function yu(n,t,e,i,s=40){const r=[],o=[],a=[],l=[],c=new R(0,1,0),u=new R,h=new R,f=new R;for(let m=0;m<=s;m++){const _=m/s;n.getPointAt(_,h),n.getTangentAt(_,f),u.crossVectors(f,c),u.lengthSq()<1e-5?u.set(1,0,0):u.normalize();const g=h.x+u.x*e,p=h.y+i,x=h.z+u.z*e;if(r.push(g-u.x*t,p,x-u.z*t,g+u.x*t,p,x+u.z*t),o.push(0,1,0,0,1,0),a.push(0,_*8,1,_*8),m<s){const y=m*2;l.push(y,y+2,y+1,y+1,y+2,y+3)}}const d=new Ee;return d.setAttribute("position",new Qt(r,3)),d.setAttribute("normal",new Qt(o,3)),d.setAttribute("uv",new Qt(a,2)),d.setIndex(l),d}const ga=Eh(),Sv=new Ye({color:2764339,map:ga.map,normalMap:ga.normalMap,roughnessMap:ga.roughnessMap,roughness:1,metalness:.08,normalScale:new st(1.3,1.3),envMapIntensity:.7,side:ze}),_a=Sh(),Mu=new Ye({color:Rt.rail,map:_a.map,normalMap:_a.normalMap,roughnessMap:_a.roughnessMap,roughness:1,metalness:.3,normalScale:new st(.6,.6),envMapIntensity:1,side:ze}),va=bh(),Ai=new Ye({color:5397865,map:va.map,normalMap:va.normalMap,roughnessMap:va.roughnessMap,roughness:1,metalness:.72,normalScale:new st(.8,.8),envMapIntensity:1.2});function bv(n,t,e,i,s){const r=[],o=[],a=[],l=[],c=new R(0,1,0),u=new R,h=new R,f=new R;for(let m=0;m<=s;m++){const _=m/s;n.getPointAt(_,h),n.getTangentAt(_,f),u.crossVectors(f,c),u.lengthSq()<1e-5?u.set(1,0,0):u.normalize();const g=h.x+u.x*t,p=h.z+u.z*t;r.push(g,h.y+e,p,g,h.y+i,p);const x=u.x*Math.sign(t),y=u.z*Math.sign(t);if(o.push(x,0,y,x,0,y),a.push(_*8,0,_*8,1),m<s){const v=m*2;l.push(v,v+2,v+1,v+1,v+2,v+3)}}const d=new Ee;return d.setAttribute("position",new Qt(r,3)),d.setAttribute("normal",new Qt(o,3)),d.setAttribute("uv",new Qt(a,2)),d.setIndex(l),d.computeVertexNormals(),d}function Ev(n,t){const e=new fe,i=Math.max(24,Math.min(96,Math.round(t*6))),s=new kt(yu(n,.44,0,0,i),Sv);s.receiveShadow=!0,e.add(s);for(const m of[-1,1]){const _=new kt(yu(n,.065,m*.5,.07,i),Mu);_.castShadow=!1,e.add(_);const g=new kt(bv(n,m*.53,-.07,.1,i),Ai);g.castShadow=!0,g.receiveShadow=!0,e.add(g)}const r=new R(0,1,0),o=new R,a=new R,l=new R,c=new ki,u=new R(0,1,0),h=new qe(.075,.075,.84,18),f=Math.max(4,Math.round(t/1.15));for(let m=1;m<f;m++){const _=m/f;n.getPointAt(_,a),n.getTangentAt(_,l),o.crossVectors(l,r),o.lengthSq()<1e-5?o.set(1,0,0):o.normalize();const g=new kt(h,Ai);g.position.set(a.x,a.y-.085,a.z),c.setFromUnitVectors(u,o),g.quaternion.copy(c),e.add(g)}for(const m of[.015,.985]){n.getPointAt(m,a),n.getTangentAt(m,l),o.crossVectors(l,r),o.lengthSq()<1e-5?o.set(1,0,0):o.normalize();const _=new kt(new qe(.13,.13,.92,24),Ai);_.position.set(a.x,a.y-.09,a.z),_.quaternion.setFromUnitVectors(u,o),_.castShadow=!0,e.add(_)}const d=Math.max(1,Math.floor(t/3));for(let m=1;m<=d;m++){const _=m/(d+1);n.getPointAt(_,a),n.getTangentAt(_,l),o.crossVectors(l,r),o.lengthSq()<1e-5?o.set(1,0,0):o.normalize();const g=Math.max(.35,a.y+.34),p=a.y-g;for(const y of[-1,1]){const v=a.x+o.x*y*.36,E=a.z+o.z*y*.36;Vt(e,[a.x+o.x*y*.18,a.y-.06,a.z+o.z*y*.18],[v,p+.03,E],.05,Ai,12);const T=new kt(new qe(.17,.2,.07,20),Ai);T.position.set(v,p+.035,E),T.castShadow=!0,T.receiveShadow=!0,e.add(T);const C=new kt(new qe(.06,.06,.09,12),Mu);C.position.set(v,p+.075,E),e.add(C)}const x=a.y-g*.52;Vt(e,[a.x+o.x*.26,x,a.z+o.z*.26],[a.x-o.x*.26,x,a.z-o.z*.26],.035,Ai,12),N(e,.12,.1,.12,Ai,a.x,a.y-.16,a.z,Math.atan2(o.x,o.z))}return e}function Su(n){return new ah(n,!1,"centripetal",.5)}const he={iron_ore:{name:"Iron Ore",short:"Fe",color:"#71869b",raw:!0,desc:"Raw ferrous ore. Smelt into iron ingots."},copper_ore:{name:"Copper Ore",short:"Cu",color:"#d9793f",raw:!0,desc:"Raw copper ore. Smelt into copper ingots."},limestone:{name:"Limestone",short:"Ls",color:"#d8cda9",raw:!0,desc:"Crush or smelt into concrete."},coal:{name:"Coal",short:"C",color:"#2b3036",raw:!0,desc:"Carbon-rich fuel. Reserved for future power."},iron_ingot:{name:"Iron Ingot",short:"Ing",color:"#cbd5df",raw:!1,desc:"Smelted iron. Used for plates, rods and more."},copper_ingot:{name:"Copper Ingot",short:"Cui",color:"#f59a52",raw:!1,desc:"Smelted copper. Used for wire."},concrete:{name:"Concrete",short:"Con",color:"#b3b0a4",raw:!1,desc:"Building material for foundations and machines."},iron_plate:{name:"Iron Plate",short:"Plt",color:"#aab6c3",raw:!1,desc:"Core building part. Used in almost everything."},iron_rod:{name:"Iron Rod",short:"Rod",color:"#dde3e9",raw:!1,desc:"Structural part for poles, frames and rotors."},screw:{name:"Screws",short:"Scr",color:"#98a3ae",raw:!1,desc:"Fasteners for reinforced plates and rotors."},wire:{name:"Copper Wire",short:"Wir",color:"#e3a25c",raw:!1,desc:"Drawn copper wire. Used in advanced components."},reinforced_plate:{name:"Reinforced Plate",short:"RPl",color:"#7e8fa1",raw:!1,desc:"Pressed plate with screw reinforcement."},rotor:{name:"Rotor",short:"Rot",color:"#b9c5d3",raw:!1,desc:"Spinning component for smart plating."},smart_plating:{name:"Smart Plating",short:"Smt",color:"#3f8cff",raw:!1,desc:"Adaptive orbital coating. Phase I delivery part."},modular_frame:{name:"Modular Frame",short:"Frm",color:"#d8a03d",raw:!1,desc:"Heavy structural frame."}},kn=[{id:"iron_ingot",name:"Iron Ingot",in:{iron_ore:1},out:{iron_ingot:1},time:2.2},{id:"copper_ingot",name:"Copper Ingot",in:{copper_ore:1},out:{copper_ingot:1},time:2},{id:"concrete",name:"Concrete",in:{limestone:1},out:{concrete:1},time:2.4}],lo=[{id:"iron_plate",name:"Iron Plate",in:{iron_ingot:1},out:{iron_plate:1},time:1.6,blurb:"1 Ingot → 1 Plate"},{id:"iron_rod",name:"Iron Rod",in:{iron_ingot:1},out:{iron_rod:1},time:1.4,blurb:"1 Ingot → 1 Rod"},{id:"screw",name:"Screws",in:{iron_rod:1},out:{screw:4},time:1.2,blurb:"1 Rod → 4 Screws"},{id:"wire",name:"Copper Wire",in:{copper_ingot:1},out:{wire:2},time:1.2,blurb:"1 Ingot → 2 Wire"}],co=[{id:"reinforced_plate",name:"Reinforced Plate",in:{iron_plate:2,screw:4},out:{reinforced_plate:1},time:5,blurb:"2 Plates + 4 Screws"},{id:"rotor",name:"Rotor",in:{iron_rod:2,screw:4},out:{rotor:1},time:4.4,blurb:"2 Rods + 4 Screws"},{id:"smart_plating",name:"Smart Plating",in:{reinforced_plate:1,rotor:1},out:{smart_plating:1},time:5.6,blurb:"1 Reinforced Plate + 1 Rotor"},{id:"modular_frame",name:"Modular Frame",in:{reinforced_plate:3,iron_rod:6},out:{modular_frame:1},time:8,blurb:"3 Reinforced Plates + 6 Rods"}],wo={smelter:kn,constructor:lo,assembler:co};function rn(n,t){return(wo[n]||[]).find(e=>e.id===t)||null}function wv(n){if(!n)return null;if(n.type==="smelter"){if(n.crafting&&n.recipeId)return rn("smelter",n.recipeId);for(const t of kn)if(Object.keys(t.in).every(e=>(n.inputs[e]||0)>=t.in[e]))return t;return null}return n.type==="constructor"||n.type==="assembler"?rn(n.type,n.recipeId)||wo[n.type][0]:null}function Ph(n){if(!n)return null;if(n.type==="smelter"){const t=wv(n);if(t)return t;for(const e of kn)if(Object.keys(e.in).some(i=>(n.inputs[i]||0)>0))return e;return kn[0]}return n.type==="constructor"||n.type==="assembler"?rn(n.type,n.recipeId)||wo[n.type][0]:null}const Jl=12,Mo=24,yl=16,Ml=120,sn=[{tag:"SET UP EXTRACTION",title:"Place a Miner",desc:"Open BUILD, pick MINER and place it on a glowing resource node.",target:1,reward:{iron_plate:8,concrete:8},progress:n=>Math.min(1,n.buildings.filter(t=>t.type==="miner").length)},{tag:"FIRST SMELT",title:"Link Miner → Smelter",desc:"Place a Smelter, then use CONVEYOR to tap the Miner, then the Smelter.",target:1,reward:{iron_rod:6,concrete:6},progress:n=>n.belts.some(t=>bu(n,t.sourceId)?.type==="miner"&&bu(n,t.targetId)?.type==="smelter")?1:0},{tag:"GET THE LINE ROLLING",title:"Produce 10 Iron Ingots",desc:"Keep the Smelter powered and fed. It turns Iron Ore into Iron Ingots.",target:10,reward:{iron_plate:8,wire:4},progress:n=>Math.min(10,n.stats.produced.iron_ingot||0)},{tag:"PLATE PRESS",title:"Build a Constructor",desc:"Place a CONSTRUCTOR and set its recipe to IRON PLATE. Link the Smelter to it.",target:1,reward:{concrete:8,iron_rod:6},progress:n=>Math.min(1,n.buildings.filter(t=>t.type==="constructor").length)},{tag:"STOCKPILE",title:"Produce 8 Iron Plates",desc:"A Constructor turns Iron Ingots into Iron Plates. Feed it ingots by belt or by hand.",target:8,reward:{wire:4,reinforced_plate:4,rotor:4},progress:n=>Math.min(8,n.stats.produced.iron_plate||0)},{tag:"AUTOMATE THE HUB",title:"Build an Assembler",desc:"Place an ASSEMBLER. It combines two components into advanced parts.",target:1,reward:{iron_plate:8,concrete:8,wire:4},progress:n=>Math.min(1,n.buildings.filter(t=>t.type==="assembler").length)},{tag:"ORBITAL SHIPMENT",title:"Ship 2 Smart Plating",desc:"Set the Assembler to SMART PLATING. Feed it 1 Reinforced Plate + 1 Rotor per cycle, then link its output to the HUB.",target:2,reward:{},progress:n=>Math.min(2,n.hubDelivered.smart_plating||0)}];function bu(n,t){return t==="hub"?{type:"hub"}:n.buildings.find(e=>e.id===t)}const Qr="satisfy-mobile-save-v1",Tv=3.4,Ih=.95,Eu=17,wu=13,Ci=22,Av=4.95;function Ze(n){let t=0;for(const e in n)t+=n[e]||0;return t}function Lh(n){for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return n}function Cv(n,t,e){return n+Lh(t-n)*e}const Rv=new oi(.34,.3,.34);new oi(.25,.24,.25);const xa=new Map;function Pv(n){if(!xa.has(n)){const t=new bt(he[n]?.color||"#cccccc"),e=n==="smart_plating"?new bt(1857023):t.clone().multiplyScalar(.18);xa.set(n,new Ye({color:t,emissive:e,emissiveIntensity:n==="smart_plating"?.9:.35,roughness:.45,metalness:.35}))}return xa.get(n)}class Dh{constructor({scene:t,world:e,camera:i,domElement:s}){this.scene=t,this.world=e,this.camera=i,this.domElement=s,this.heightAt=Be,this.ui=null,this.audio=null,this.mode="explore",this.started=!1,this.simTime=0,this.raycaster=new Gd,this.raycaster.far=300,this.state=this.freshState(),this.player={x:.4,z:11.3,y:Be(.4,11.3),vx:0,vz:0,vy:0,grounded:!0,facing:Math.PI,moving:!1,speed:0},this.cursor=new R(.4,0,11.3),this.ghostRot=0,this.ghost=null,this.ghostPlan=null,this.linkSource=null,this.inspected=null,this.hub={id:"hub",type:"hub",x:0,z:0,y:Be(0,0),rot:0,inputs:{},output:{},powered:!0,power:0,status:"hub",inputsTotal:0,outputTotal:0},this.hub.group=yv(),this.hub.group.position.set(0,this.hub.y,0),this.hub.group.traverse(l=>{l.userData.owner=this.hub}),t.add(this.hub.group),this.hub.group.updateMatrixWorld(!0),this.playerModel=Mv(),this.playerModel.visible=!1,t.add(this.playerModel),this.playerModel.position.set(this.player.x,this.player.y,this.player.z),this.playerModel.rotation.y=this.player.facing,this.powerLines=new fe,this.powerLines.name="power-lines",t.add(this.powerLines);const r=new zi(.92,1,64),o=new gn({color:16751173,transparent:!0,opacity:.9,side:ze,blending:In,depthWrite:!1});this.selectRing=new kt(r,o),this.selectRing.rotation.x=-Math.PI/2,this.selectRing.visible=!1,this.selectRing.renderOrder=3,t.add(this.selectRing);const a=new gn({color:7208864,transparent:!0,opacity:.5,side:ze,depthWrite:!1,blending:In});this.ghostPad=new kt(new zi(.86,1,48),a),this.ghostPad.rotation.x=-Math.PI/2,this.ghostPad.visible=!1,this.ghostPad.renderOrder=3,t.add(this.ghostPad),this.padPulse=0,this.dirty=!1,this.saveTimer=0,this.objTimer=0,this.hudTimer=0,this.victoryTimer=-1,this.victoryShown=!1,this.lastHubToast=-10,this.phaseFlash=0,this.loadSave(),this.recomputePower(),this.started&&this.enterExplore(!0)}freshState(){const t={};for(const e of Object.keys(he))t[e]=0;return Object.assign(t,{iron_plate:16,iron_rod:12,concrete:24,wire:8}),{version:3,stage:0,freeplay:!1,nextId:1,inventory:t,buildings:[],belts:[],hubDelivered:{},stats:{produced:{},delivered:{},links:0,placed:0,demolished:0},player:{x:.4,z:11.3,facing:Math.PI},tool:"miner",recipeSel:{constructor:"iron_plate",assembler:"reinforced_plate"},ghostRot:0}}serialize(){const t=this.state;return{version:3,stage:t.stage,freeplay:t.freeplay,nextId:t.nextId,inventory:{...t.inventory},hubDelivered:{...t.hubDelivered},stats:{produced:{...t.stats.produced},delivered:{...t.stats.delivered},links:t.stats.links,placed:t.stats.placed,demolished:t.stats.demolished},player:{x:this.player.x,z:this.player.z,facing:this.player.facing},tool:t.tool,recipeSel:{...t.recipeSel},ghostRot:this.ghostRot,buildings:t.buildings.map(e=>({id:e.id,type:e.type,x:e.x,z:e.z,rot:e.rot,recipeId:e.recipeId||null,nodeId:e.nodeId||null,inputs:{...e.inputs},output:{...e.output},crafting:!!e.crafting,progress:e.progress||0})),belts:t.belts.map(e=>({id:e.id,sourceId:e.sourceId,targetId:e.targetId,inputIndex:e.inputIndex||0}))}}save(){if(this.started)try{localStorage.setItem(Qr,JSON.stringify(this.serialize())),this.dirty=!1}catch{}}markDirty(){this.dirty=!0,this.saveTimer=.8}hasSave(){try{return!!localStorage.getItem(Qr)}catch{return!1}}loadSave(){let t=null;try{const e=localStorage.getItem(Qr);e&&(t=JSON.parse(e))}catch{t=null}if(!t||t.version!==3)return this.applyPlayerFromState(),!1;try{const e=this.freshState(),i={...e.inventory};for(const r of Object.keys(i))i[r]=Number(t.inventory?.[r])||0;const s={...e,stage:xl(Number(t.stage)||0,0,sn.length),freeplay:!!t.freeplay,nextId:Number(t.nextId)||1,inventory:i,hubDelivered:{...t.hubDelivered||{}},stats:{produced:{...t.stats?.produced||{}},delivered:{...t.stats?.delivered||{}},links:Number(t.stats?.links)||0,placed:Number(t.stats?.placed)||0,demolished:Number(t.stats?.demolished)||0},recipeSel:{...e.recipeSel,...t.recipeSel||{}},tool:t.tool||"miner",buildings:[],belts:[]};this.state=s,this.ghostRot=Number(t.ghostRot)||0;for(const r of this.world.nodes)r.occupiedBy=null;for(const r of t.buildings||[])!Jt[r.type]||r.type==="hub"||!this.spawnBuilding({id:r.id,type:r.type,x:r.x,z:r.z,rot:r.rot,recipeId:r.recipeId,nodeId:r.nodeId,inputs:r.inputs,output:r.output,crafting:r.crafting,progress:r.progress},{silent:!0})||(s.nextId=Math.max(s.nextId,(Number(r.id)||0)+1));for(const r of t.belts||[]){const o=this.machineById(r.sourceId),a=this.machineById(r.targetId);!o||!a||!Jt[o.type]?.output||!Jt[a.type]?.inputs?.length||(this.createBelt(o,a,{id:r.id,inputIndex:r.inputIndex||0}),s.nextId=Math.max(s.nextId,(Number(r.id)||0)+1))}return s.player=t.player||e.player,this.applyPlayerFromState(),!0}catch(e){return console.warn("Failed to load save, starting fresh.",e),this.state=this.freshState(),this.applyPlayerFromState(),!1}}applyPlayerFromState(){const t=this.state.player||{x:.4,z:11.3,facing:Math.PI};this.player.x=Number(t.x)||0,this.player.z=Number(t.z)||11.3,this.player.y=this.heightAt(this.player.x,this.player.z),this.player.facing=Number(t.facing)||Math.PI,this.player.vx=this.player.vz=this.player.vy=0,this.player.grounded=!0,this.cursor.set(this.player.x,0,this.player.z),this.playerModel.position.set(this.player.x,this.player.y,this.player.z),this.playerModel.rotation.y=this.player.facing}start(){this.started||(this.started=!0,this.mode="explore",this.ensureToolState(),this.recomputePower(),this.checkObjectives(!0),this.refreshUi(),this.save())}resetGame(){try{localStorage.removeItem(Qr)}catch{}window.location.reload()}count(t){return this.state.inventory[t]||0}canAfford(t){return Object.entries(t).every(([e,i])=>this.count(e)>=i)}pay(t){for(const[e,i]of Object.entries(t))this.state.inventory[e]=this.count(e)-i}refund(t,e=!0){for(const[i,s]of Object.entries(t)){const r=e?s:Math.max(1,Math.floor(s*.5));this.state.inventory[i]=this.count(i)+r}}addItems(t){for(const[e,i]of Object.entries(t))this.state.inventory[e]=this.count(e)+i}costText(t){return Object.entries(t).map(([e,i])=>`${i} ${he[e]?.name||e}`).join(", ")}machineById(t){return t==="hub"?this.hub:this.state.buildings.find(e=>e.id===t)||null}specOf(t){return Jt[t?.type]||null}forwardOf(t){return{x:Math.sin(t.rot||0),z:Math.cos(t.rot||0)}}portWorld(t,e){const i=Math.cos(t.rot||0),s=Math.sin(t.rot||0);return new R(t.x+e.x*i+e.z*s,t.y+e.y,t.z-e.x*s+e.z*i)}nodeById(t){return this.world.nodes.find(e=>e.id===t)||null}nodeOccupied(t){return t?this.state.buildings.some(e=>e.type==="miner"&&e.nodeId===t.id):!0}starterNode(t,e,i=26){const s=this.world.nodes.filter(u=>!this.nodeOccupied(u)&&Math.hypot(u.x-t,u.z-e)<=i);if(!s.length)return null;const o=this.state.buildings.some(u=>u.type==="miner"&&this.nodeById(u.nodeId)?.type==="iron_ore")?s:s.filter(u=>u.type==="iron_ore"),a=o.length?o:s;let l=null,c=1/0;for(const u of a){const h=(u.x-t)**2+(u.z-e)**2;h<c&&(c=h,l=u)}return l}nearestNode(t,e,i=1/0,s=!1){let r=null,o=i*i;for(const a of this.world.nodes){if(s&&this.nodeOccupied(a))continue;const l=(a.x-t)**2+(a.z-e)**2;l<o&&(o=l,r=a)}return r}spawnBuilding(t,e={}){const i=Jt[t.type];if(!i||!i.grid)return null;const s={id:Number(t.id)||this.state.nextId++,type:t.type,x:Number(t.x)||0,z:Number(t.z)||0,rot:Number(t.rot)||0,y:this.heightAt(Number(t.x)||0,Number(t.z)||0),nodeId:t.nodeId||null,recipeId:t.type==="constructor"?t.recipeId||this.state.recipeSel.constructor||"iron_plate":t.type==="assembler"?t.recipeId||this.state.recipeSel.assembler||"reinforced_plate":t.type==="smelter"&&t.recipeId||null,inputs:{...t.inputs||{}},output:{...t.output||{}},crafting:!!t.crafting,progress:Number(t.progress)||0,power:i.power,powered:!1,overloaded:!1,working:!1,status:"idle",inputsTotal:0,outputTotal:0};if(s.type==="miner"&&s.nodeId){const r=this.nodeById(s.nodeId);r&&(r.occupiedBy=s.id)}return s.group=Rh(s.type),s.group.position.set(s.x,s.y,s.z),s.group.rotation.y=s.rot,s.group.traverse(r=>{r.userData.owner=s}),this.scene.add(s.group),s.group.updateMatrixWorld(!0),s.inputsTotal=Ze(s.inputs),s.outputTotal=Ze(s.output),this.state.buildings.push(s),s}computePlacement(t,e,i){const s=Jt[t.type];return i==="output"?this.portWorld(t,s.output):this.portWorld(t,s.inputs[e]||s.inputs[0])}computeBeltPath(t,e,i){const s=this.computePlacement(t,0,"output"),r=this.computePlacement(e,i||0,"input"),o=this.forwardOf(t),a=this.forwardOf(e),l=(v,E,T)=>new R(v,E,T),c=s.clone(),u=l(c.x+o.x*.95,c.y-.12,c.z+o.z*.95),h=l(c.x+o.x*2.1,0,c.z+o.z*2.1);h.y=Math.max(c.y-.35,this.heightAt(h.x,h.z)+.44);const f=l(r.x-a.x*2.2,0,r.z-a.z*2.2);f.y=Math.max(r.y-.35,this.heightAt(f.x,f.z)+.44);const d=l(r.x-a.x*.95,r.y-.12,r.z-a.z*.95),m=r.clone(),_=[c,u,h];h.distanceTo(f)>.7&&_.push(h.clone().lerp(f,.34),h.clone().lerp(f,.67)),_.push(f,d,m);const p=Su(_),x=[],y=34;for(let v=0;v<=y;v++){const E=p.getPointAt(v/y);v>0&&v<y&&(E.y=Math.max(E.y,this.heightAt(E.x,E.z)+.36)),x.push(E)}return Su(x)}createBelt(t,e,i={}){let s=i.inputIndex;if(s==null){const l=Jt[e.type].inputs.length;if(l>1){const c=new Set(this.state.belts.filter(h=>h.targetId===e.id).map(h=>h.inputIndex||0));let u=-1;for(let h=0;h<l;h++)if(!c.has(h)){u=h;break}if(u>=0)s=u;else{let h=1/0;s=0;for(let f=0;f<l;f++){const d=this.computePlacement(e,f,"input"),m=(d.x-t.x)**2+(d.z-t.z)**2;m<h&&(h=m,s=f)}}}else s=0}const r=this.computeBeltPath(t,e,s),o=Math.max(1.2,r.getLength()),a={id:i.id||this.state.nextId++,sourceId:t.id,targetId:e.id,inputIndex:s,items:[],curve:r,length:o,group:null};return a.group=Ev(r,o),a.group.userData.beltId=a.id,a.group.traverse(l=>{l.userData.beltId=a.id}),this.scene.add(a.group),a.group.updateMatrixWorld(!0),this.state.belts.push(a),a}removeBelt(t,e=!1){this.scene.remove(t.group),t.group.traverse(s=>{s.isMesh&&s.geometry&&s.geometry.dispose()});const i=this.state.belts.indexOf(t);i>=0&&this.state.belts.splice(i,1),e&&(this.refund(Jt.conveyor.cost,!0),this.audio?.play("refund")),this.markDirty()}removeBuilding(t){if(t.type==="hub")return!1;for(const i of[...this.state.belts])(i.sourceId===t.id||i.targetId===t.id)&&this.removeBelt(i,!1);if(t.nodeId){const i=this.nodeById(t.nodeId);i&&i.occupiedBy===t.id&&(i.occupiedBy=null)}this.scene.remove(t.group),t.group.traverse(i=>{i.isMesh&&i.geometry&&i.geometry.dispose()});const e=this.state.buildings.indexOf(t);return e>=0&&this.state.buildings.splice(e,1),this.refund(Jt[t.type].cost,!0),this.state.stats.demolished++,this.linkSource===t&&(this.linkSource=null),this.inspected===t&&this.closeInspector(),this.recomputePower(),this.markDirty(),!0}recomputePower(){const t=this.hub,e=this.state.buildings.filter(h=>h.type==="pole");for(const h of e)h.powered=!1,h._powerParent=null;const i=[];let s=!0,r=0;for(;s&&r++<100;){s=!1;for(const h of e){if(h.powered)continue;if(Math.hypot(h.x-t.x,h.z-t.z)<=Eu-.01){h.powered=!0,h._powerParent=t,i.push(h),s=!0;continue}let f=null,d=wu+.01;for(const m of i){const _=Math.hypot(h.x-m.x,h.z-m.z);_<=d&&(d=_,f=m)}f&&(h.powered=!0,h._powerParent=f,i.push(h),s=!0)}}const o=[{id:"hub",device:t,x:t.x,z:t.z,range:Eu}].concat(i.map(h=>({id:h.id,device:h,x:h.x,z:h.z,range:wu})));let a=0;const l=this.state.buildings.filter(h=>h.type!=="pole"&&h.type!=="storage");for(const h of l)h._powerSource=null;for(const h of o)h.load=0;for(const h of l){let f=null,d=1/0;for(const m of o){const _=Math.hypot(h.x-m.x,h.z-m.z);_<=m.range&&_<d&&(d=_,f=m)}h._powerSource=f,f?(h.powered=!0,h.overloaded=!1,a+=h.power,f.load+=h.power):(h.powered=!1,h.overloaded=!1)}const c=120,u=a>c;if(u)for(const h of l)h.overloaded=!!h._powerSource,h.powered=!1;for(const h of this.state.buildings)h.type==="storage"&&(h.powered=!0,h.overloaded=!1);this.power={capacity:c,requested:a,draw:u?0:a,overloaded:u,sources:o,poweredPoles:i,consumers:l,connectedCount:l.filter(h=>h._powerSource).length},this.rebuildPowerLines()}rebuildPowerLines(){for(;this.powerLines.children.length;){const r=this.powerLines.children.pop();r.geometry&&r.geometry.dispose()}const t=new cl({color:7003391,transparent:!0,opacity:.65}),e=new cl({color:7003391,transparent:!0,opacity:.32}),i=(r,o,a,l)=>{const c=[];for(let f=0;f<=10;f++){const d=f/10;c.push(new R(gs(r.x,o.x,d),gs(r.y,o.y,d)-Math.sin(d*Math.PI)*l,gs(r.z,o.z,d)))}const u=new Ee().setFromPoints(c),h=new ed(u,a);h.frustumCulled=!1,this.powerLines.add(h)},s=r=>{const o=r.x-this.hub.x,a=r.z-this.hub.z,l=Math.hypot(o,a)||1;return new R(this.hub.x+o/l*1.8,this.hub.y+4.9,this.hub.z+a/l*1.8)};for(const r of this.power?.poweredPoles||[]){const o=r._powerParent;o&&(o.type==="hub"?i(new R(r.x,r.y+5.2,r.z),s(r),t,.7):i(new R(r.x,r.y+5.2,r.z),new R(o.x,o.y+5.2,o.z),t,.55))}for(const r of this.power?.consumers||[]){const o=r._powerSource;if(!o)continue;const a=o.id==="hub"?s(r):new R(o.x,o.y+5,o.z),l=r.type==="assembler"?3.35:r.type==="smelter"?3.9:(r.type==="miner",2.45);i(new R(r.x,r.y+l,r.z),a,e,.35)}}allowFeedTypes(t){if(!t)return[];if(t.type==="smelter")return["iron_ore","copper_ore","limestone"];if(t.type==="constructor"||t.type==="assembler"){const e=Ph(t);return e?Object.keys(e.in):[]}return[]}recipeAccepts(t,e){if(!t)return!1;if(t.type==="hub"||t.type==="storage")return!0;if(t.type==="smelter")return kn.some(i=>e in i.in);if(t.type==="constructor"||t.type==="assembler"){const i=rn(t.type,t.recipeId);return!!i&&e in i.in}return!1}canAcceptType(t,e){return t?t.type==="hub"||t.type==="storage"?!0:!(!this.recipeAccepts(t,e)||(t.inputs[e]||0)>=Jl||Ze(t.inputs)>=Mo):!1}acceptItem(t,e){return t?t.type==="hub"?(this.state.hubDelivered[e]=(this.state.hubDelivered[e]||0)+1,this.state.stats.delivered[e]=(this.state.stats.delivered[e]||0)+1,this.onHubDelivery(e),!0):t.type==="storage"?Ze(t.output)>=Ml?!1:(t.output[e]=(t.output[e]||0)+1,t.outputTotal=Ze(t.output),!0):this.canAcceptType(t,e)?(t.inputs[e]=(t.inputs[e]||0)+1,t.inputsTotal=Ze(t.inputs),!0):!1:!1}outputTypesFor(t){if(t.type==="hub"||t.type==="pole")return[];if(t.type==="storage"){const i=Object.keys(t.output).filter(s=>t.output[s]>0);return i.length?i:Object.keys(he)}if(t.type==="miner"){const i=this.nodeById(t.nodeId);return i?[i.type]:[]}if(t.type==="smelter")return kn.map(i=>Object.keys(i.out)[0]);const e=rn(t.type,t.recipeId);return e?Object.keys(e.out):[]}hasInputs(t,e){return Object.entries(t.in).every(([i,s])=>(e.inputs[i]||0)>=s)}outputRoom(t,e){let i=0;for(const s of Object.values(t.out))i+=s;return Ze(e.output)+i<=yl}updateMachine(t,e,i){if(t.type==="pole"){t.working=!1,t.status=t.powered?"online":"no_power";return}if(t.type==="storage"){t.working=!1,t.status="storage",t.powered=!0;return}if(!t.powered){t.working=!1,t.status=t.overloaded?"low_power":"no_power";return}const s=t.type;if(s==="miner"){const o=this.nodeById(t.nodeId);if(Lv(t)>=yl){t.working=!1,t.status="output_full";return}t.working=!0,t.status="working",t.progress+=e,Iv(t,o,this);return}if(!t.crafting){let o=null;if(s==="smelter"){for(const a of kn)if(this.hasInputs(a,t)&&this.outputRoom(a,t)){o=a;break}}else{const a=rn(s,t.recipeId);a&&this.hasInputs(a,t)&&this.outputRoom(a,t)&&(o=a)}if(o){for(const[a,l]of Object.entries(o.in))t.inputs[a]-=l;t.inputsTotal=Ze(t.inputs),t.crafting=!0,t.recipeId=o.id,t.progress=0}else{if(t.working=!1,Ze(t.inputs)===0)t.status="no_input";else if(s==="smelter")t.status="wrong_input";else{const a=rn(s,t.recipeId);a&&!this.hasInputs(a,t)?t.status="wrong_input":a&&!this.outputRoom(a,t)?t.status="output_full":t.status="blocked"}return}}const r=rn(s,t.recipeId)||(s==="smelter"?kn[0]:null);if(!r){t.crafting=!1,t.working=!1,t.status="idle";return}if(t.working=!0,t.status="working",t.progress<r.time&&(t.progress=Math.min(r.time,t.progress+e)),t.progress>=r.time){if(!this.outputRoom(r,t)){t.working=!1,t.status="output_full";return}for(const[o,a]of Object.entries(r.out))t.output[o]=(t.output[o]||0)+a,this.state.stats.produced[o]=(this.state.stats.produced[o]||0)+a,this.onProduced(t,o,a);t.outputTotal=Ze(t.output),t.crafting=!1,t.progress=0,s==="smelter"&&(t.recipeId=null)}}pushOutputs(){for(const t of this.state.buildings){if(!t.powered&&t.type!=="storage"||t.type==="pole")continue;const e=this.state.belts.filter(i=>i.sourceId===t.id);if(e.length)for(const i of e){if(!Dv(i))continue;const s=this.machineById(i.targetId);if(!s)continue;const r=Object.keys(t.output);let o=null;for(const a of r)if(!((t.output[a]||0)<=0)&&this.acceptCandidate(s,a)){o=a;break}o&&(t.output[o]--,t.type==="storage"&&(t.outputTotal=Ze(t.output)),this.addBeltItem(i,o))}}}acceptCandidate(t,e){return t?t.type==="hub"?!0:t.type==="storage"?Ze(t.output)<Ml:this.canAcceptType(t,e):!1}addBeltItem(t,e){const i=new kt(Rv,Pv(e));i.castShadow=!1,i.userData.beltId=t.id,t.group.add(i);const s={item:e,dist:0,mesh:i,spin:Math.random()*6};t.items.push(s),this.positionBeltItem(t,s,0)}positionBeltItem(t,e,i){const s=xl(e.dist/t.length,0,1),r=t.curve.getPointAt(s);e.mesh.position.set(r.x,r.y+.17,r.z),e.mesh.rotation.y+=i*.9+0,e.mesh.rotation.x=.15}updateBelts(t){for(const e of this.state.belts){const i=this.machineById(e.targetId);if(!i)continue;e.items.length>1&&e.items.sort((o,a)=>a.dist-o.dist);const s=[];let r=1/0;for(const o of e.items){let a=o.dist+Tv*t;if(a>=e.length-.001){if(this.acceptItem(i,o.item)){e.group.remove(o.mesh);continue}a=e.length}const l=r-Ih;a>l&&(a=l),a<0&&(a=0),o.dist=a,r=a,s.push(o),this.positionBeltItem(e,o,t)}e.items=s}}}function Iv(n,t,e){if(!t){n.working=!1,n.status="wrong_input";return}if(n.progress>=1.9){if(Ze(n.output)>=yl){n.working=!1,n.status="output_full";return}n.output[t.type]=(n.output[t.type]||0)+1,n.outputTotal=Ze(n.output),e.state.stats.produced[t.type]=(e.state.stats.produced[t.type]||0)+1,e.onProduced(n,t.type,1),n.progress=0}}function Lv(n){let t=0;for(const e in n.output)t+=n.output[e]||0;return t}function Dv(n){if(!n.items.length)return!0;let t=1/0;for(const e of n.items)e.dist<t&&(t=e.dist);return t>=Ih}Object.assign(Dh.prototype,{ensureToolState(){!Jt[this.state.tool]&&this.state.tool!=="demolish"&&(this.state.tool="miner");for(const n of["constructor","assembler"])rn(n,this.state.recipeSel?.[n])||(this.state.recipeSel[n]=wo[n][0].id)},enterBuild(n){if(!this.started)return;this.mode="build",this.cursor.set(this.player.x,0,this.player.z),this.ensureToolState();let t=n;t||(t=this.state.buildings.some(i=>i.type==="miner")?this.state.tool==="demolish"?"miner":this.state.tool:"miner"),this.selectTool(t,{fromEnter:!0}),this.ghost&&(this.ghost.visible=!0),this.ui?.buildUi&&this.ui.buildUi.classList.add("active"),this.ui?.onModeChange?.("build"),this.audio?.play("open"),this.inspected&&this.closeInspector()},enterExplore(n=!1){this.mode="explore",this.linkSource=null,this.clearGhost(),this.ghostPad.visible=!1,this.closeInspector(),this.ui?.buildUi&&this.ui.buildUi.classList.remove("active"),this.ui?.onModeChange?.("explore"),n||this.audio?.play("close"),this.markDirty(),this.refreshUi()},selectTool(n,t={}){if(this.mode==="build"&&!(!Jt[n]&&n!=="demolish")){if(this.ensureToolState(),this.state.tool=n,this.linkSource=null,this.inspected&&this.closeInspector(),n==="conveyor"||n==="demolish")this.clearGhost();else if((!this.ghost||this.ghost.userData.type!==n)&&(this.clearGhost(),this.ghost=_v(n),this.scene.add(this.ghost)),this.ghost.visible=!0,n==="miner"){const e=this.starterNode(this.player.x,this.player.z,26)||this.starterNode(this.cursor.x,this.cursor.z,26);e&&(this.cursor.set(e.x,0,e.z),this.ghostRot=Math.atan2(this.hub.x-e.x,this.hub.z-e.z))}this.updateGhost(),this.refreshUi(),this.markDirty()}},clearGhost(){this.ghost&&(this.scene.remove(this.ghost),this.ghost.traverse(n=>{n.isMesh&&n.geometry&&n.geometry.dispose()}),this.ghost=null),this.ghostPlan=null,this.ghostPad&&(this.ghostPad.visible=!1)},setBuildRecipe(n,t){n!=="constructor"&&n!=="assembler"||rn(n,t)&&(this.state.recipeSel[n]=t,this.audio?.play("click"),this.refreshUi(),this.markDirty())},rotateGhost(){this.mode!=="build"||!this.ghost||(this.ghostRot=Lh(this.ghostRot+Math.PI/2),this.state.ghostRot=this.ghostRot,this.updateGhost(),this.audio?.play("rotate"),this.ui?.pulseGhostButton?.("rotate"))},updateBuildCursor(n,t,e,i){if(!this.started||this.mode!=="build")return;const s=Math.hypot(t,e);if(s>.02){const r=Math.min(1,s)/s;t*=r,e*=r;const o=Math.sin(i),a=-Math.cos(i),l=Math.cos(i),c=Math.sin(i),u=l*t+o*e,h=c*t+a*e,f=9.2;this.cursor.x+=u*f*n,this.cursor.z+=h*f*n;const d=this.cursor.x-this.player.x,m=this.cursor.z-this.player.z,_=Math.hypot(d,m);_>Ci-.2&&(this.cursor.x=this.player.x+d/_*(Ci-.2),this.cursor.z=this.player.z+m/_*(Ci-.2))}this.updateGhost()},updateGhost(){if(this.mode!=="build"||!this.ghost||this.inspected){this.ghost&&(this.ghost.visible=!1),this.ghostPad&&(this.ghostPad.visible=!1),this.ghostPlan=null,this.ui?.onGhostUpdate?.(null);return}const n=this.ghost.userData.type,t=Jt[n];let e,i,s=!0,r="",o=null;const a=this.cursor;n==="miner"?(o=this.nearestNode(a.x,a.z,4.4),o?(e=o.x,i=o.z):(e=Math.round(a.x/2)*2,i=Math.round(a.z/2)*2)):(e=Math.round(a.x/2)*2,i=Math.round(a.z/2)*2);const l=Math.hypot(e-this.player.x,i-this.player.z);if(n==="miner"&&!o)s=!1,r="Place on a glowing resource node";else if(n==="miner"&&this.nodeOccupied(o))s=!1,r="This node already has a Miner";else if(l>Ci)s=!1,r="Out of build range — move closer";else if(Math.hypot(e,i)>48)s=!1,r="Outside the landing zone";else if(n!=="miner"){if(Math.hypot(e-this.hub.x,i-this.hub.z)<Av+t.radius&&(s=!1,r="Too close to the HUB"),s){for(const f of this.world.nodes)if(Math.hypot(e-f.x,i-f.z)<t.radius+2.15){s=!1,r="Clear the resource node first";break}}if(s)for(const f of this.state.buildings){const d=Jt[f.type];if(f.type==="miner"&&f.nodeId){const m=this.nodeById(f.nodeId);if(m&&Math.hypot(e-m.x,i-m.z)<t.radius+2.15){s=!1,r="Clear the resource node first";break}}else if(Math.hypot(e-f.x,i-f.z)<(t.radius+d.radius)*.88){s=!1,r="Space is occupied";break}}}if(s){for(const[f,d]of Object.entries(t.cost||{}))if(this.count(f)<d){s=!1,r=`Not enough ${he[f]?.name||f}`;break}}const c=this.heightAt(e,i),u=this.ghostRot;this.ghost.visible=!0,this.ghost.position.set(e,c,i),this.ghost.rotation.y=u,vv(this.ghost,s);const h=n==="pole"?.55:n==="miner"?2.05:t.radius*.95;this.ghostPad.visible=!0,this.ghostPad.position.set(e,c+.07,i),this.ghostPad.scale.setScalar(h),this.ghostPad.material.color.setHex(s?7208864:16735050),this.ghostPad.material.opacity=.42+.16*Math.sin(this.simTime*4.2)+this.padPulse*.45,this.ghostPad.rotation.z=this.simTime*.35,this.ghostPlan={type:n,x:e,y:c,z:i,rot:u,node:o,valid:s,reason:r},this.ui?.onGhostUpdate?.(this.ghostPlan)},placeGhost(){if(this.mode!=="build"||!this.ghost)return this.ui?.toast("NO TOOL SELECTED","Pick a machine from the build bar first.","info",1800),!1;this.inspected&&this.closeInspector(),this.updateGhost();const n=this.ghostPlan;if(!n)return!1;if(!n.valid)return this.audio?.play("error"),this.ui?.toast("CANNOT PLACE",n.reason||"Invalid position","warn",1800),this.ui?.shakePlaceButton?.(),!1;const t=Jt[n.type],e=t.cost;this.pay(e);const i=this.spawnBuilding({type:n.type,x:n.x,z:n.z,rot:n.rot,nodeId:n.node?.id||null,recipeId:n.type==="constructor"?this.state.recipeSel.constructor:n.type==="assembler"?this.state.recipeSel.assembler:null});return i.y=n.y,i.group.position.y=n.y,this.state.stats.placed++,this.recomputePower(),this.padPulse=1,this.audio?.play("place"),this.ui?.pulseBuild?.(),this.ui?.toast(`${t.name} ONLINE`,`−${this.costText(e)}`,"success",1900),n.type!=="storage"&&!i.powered&&window.setTimeout(()=>{this.state.buildings.includes(i)&&!i.powered&&!this.power.overloaded&&this.ui?.toast("NO POWER","Place a POWER POLE within 13 m to connect this machine.","warn",3400)},900),n.type!=="miner"&&(this.state.ghostRot=this.ghostRot),this.updateGhost(),this.checkObjectives(),this.refreshUi(),this.markDirty(),!0},pickAt(n,t){const e=this.domElement.getBoundingClientRect();if(!e.width||!e.height)return{};const i=new st((n-e.left)/e.width*2-1,-((t-e.top)/e.height)*2+1);this.raycaster.setFromCamera(i,this.camera);const s=[this.hub.group,...this.state.buildings.map(a=>a.group),...this.state.belts.map(a=>a.group)],r=this.raycaster.intersectObjects(s,!0);for(const a of r){if(!a.object.visible)continue;let l=a.object;for(;l;){if(l.userData.owner)return{device:l.userData.owner,point:a.point};if(l.userData.beltId!=null){const c=this.state.belts.find(u=>u.id===l.userData.beltId);if(c)return{belt:c,point:a.point}}l=l.parent}}const o=this.raycaster.intersectObject(this.world.terrain,!1)[0];return o?{terrain:!0,point:o.point}:{}},handleTap(n,t){if(!this.started)return;const e=this.pickAt(n,t);if(this.mode!=="build"){e.device&&this.openInspector(e.device);return}if(this.state.tool==="demolish"){e.device?e.device.id==="hub"?this.ui?.toast("HUB LOCKED","Orbital infrastructure cannot be demolished.","warn",1800):this.demolishDevice(e.device):e.belt&&(this.removeBelt(e.belt,!0),this.ui?.toast("CONVEYOR RECYCLED","+2 Iron Plates refunded","info",1600),this.refreshUi());return}if(this.state.tool==="conveyor"){e.device?this.handleLinkTap(e.device):e.terrain&&this.linkSource&&(this.linkSource=null,this.audio?.play("close"),this.ui?.toast("LINK CANCELLED","Tap a source machine to start a new conveyor.","info",1500),this.refreshUi());return}if(e.device){this.openInspector(e.device);return}if(e.terrain){this.cursor.x=e.point.x,this.cursor.z=e.point.z;const i=this.cursor.x-this.player.x,s=this.cursor.z-this.player.z,r=Math.hypot(i,s);r>Ci-.2&&(this.cursor.x=this.player.x+i/r*(Ci-.2),this.cursor.z=this.player.z+s/r*(Ci-.2)),this.updateGhost()}},openInspector(n){n&&(this.inspected=n,this.ui?.openInspector?.(n),this.audio?.play("click"),this.mode==="build"&&this.updateGhost())},closeInspector(){this.inspected&&(this.inspected=null,this.ui?.closeInspector?.(),this.mode==="build"&&this.ghost&&this.updateGhost())},beginLinkFrom(n){if(!n||!Jt[n.type]?.output){this.ui?.toast("NO OUTPUT PORT","This structure cannot start a conveyor.","warn",2e3);return}this.mode!=="build"?this.enterBuild("conveyor"):this.selectTool("conveyor"),this.linkSource=n,this.closeInspector();const t=this.outputTypesFor(n).slice(0,3).map(e=>he[e]?.name||e).join(" / ");this.ui?.toast("SELECT DESTINATION",`Tap a machine that accepts ${t}.`,"info",2600),this.refreshUi()},linkMachines(n,t){if(!n||!t)return{ok:!1,msg:"Pick two machines"};if(n===t)return{ok:!1,msg:"Pick a different destination"};const e=Jt[n.type],i=Jt[t.type];if(!e?.output)return{ok:!1,msg:`${e?.short||"Source"} has no output port`};if(!i?.inputs?.length)return{ok:!1,msg:`${i?.short||"Target"} has no input port`};if(this.state.belts.some(a=>a.sourceId===n.id&&a.targetId===t.id))return{ok:!1,msg:"These machines are already linked"};const s=this.outputTypesFor(n);if(!s.filter(a=>this.recipeAccepts(t,a)).length)return{ok:!1,msg:`${i.short} does not accept ${he[s[0]]?.name||"that item"}`};if(!this.canAfford(Jt.conveyor.cost))return{ok:!1,msg:"Need 2 Iron Plates to build a conveyor"};this.pay(Jt.conveyor.cost),this.state.stats.links++;const o=this.createBelt(n,t);return this.audio?.play("belt"),this.markDirty(),this.refreshUi(),{ok:!0,belt:o}},handleLinkTap(n){if(!n)return;if(!this.linkSource){if(n.type==="pole"){this.ui?.toast("NO ITEM PORTS","Power poles only carry electricity.","warn",1800);return}if(!Jt[n.type]?.output){this.ui?.toast("NO OUTPUT PORT",`${Jt[n.type]?.short||"This structure"} has no output.`,"warn",1800);return}this.linkSource=n,this.audio?.play("select");const i=this.outputTypesFor(n).slice(0,3).map(s=>he[s]?.name||s).join(" / ");this.ui?.toast("SOURCE SELECTED",`Now tap a destination for ${i} — or the HUB to ship.`,"info",2400),this.refreshUi();return}if(this.linkSource===n){this.linkSource=null,this.audio?.play("close"),this.ui?.toast("LINK CANCELLED","Tap a source machine to start again.","info",1400),this.refreshUi();return}const t=this.linkSource,e=this.linkMachines(t,n);if(!e.ok){this.audio?.play("error"),this.ui?.toast("LINK FAILED",e.msg,"warn",2200),Jt[n.type]?.output&&!this.state.belts.some(i=>i.sourceId===t.id&&i.targetId===n.id)&&(!Jt[n.type]?.inputs?.length||n.type==="pole")&&(this.linkSource=null),this.refreshUi();return}this.audio?.play("link"),this.ui?.toast("CONVEYOR LINKED",`${Jt[t.type].short} → ${Jt[n.type].short} · −2 Iron Plates`,"success",2e3),this.linkSource=Jt[n.type]?.output?n:null,this.checkObjectives(),this.refreshUi(),this.markDirty()},setRecipe(n,t){if(!n||n.type!=="constructor"&&n.type!=="assembler")return!1;const e=rn(n.type,t);if(!e)return!1;if(n.recipeId===t)return!0;if(n.crafting){const s=rn(n.type,n.recipeId);if(s)for(const[r,o]of Object.entries(s.in))n.inputs[r]=(n.inputs[r]||0)+o;n.crafting=!1,n.progress=0}let i=0;for(const[s,r]of Object.entries(n.inputs))r>0&&(this.state.inventory[s]=this.count(s)+r,i+=r);return n.inputs={},n.inputsTotal=0,n.recipeId=t,n.status="no_input",this.audio?.play("recipe"),this.ui?.toast(`${Jt[n.type].short} RECIPE SET`,`${e.name} — ${e.blurb}${i?" · inputs returned":""}`,"info",2400),this.refreshUi(),this.markDirty(),!0},feedMachine(n,t,e=1){if(!n||!this.allowFeedTypes(n).includes(t))return 0;let i=0;for(let s=0;s<e&&!(this.count(t)<=0||(n.inputs[t]||0)>=Jl||Ze(n.inputs)>=Mo);s++)this.state.inventory[t]--,n.inputs[t]=(n.inputs[t]||0)+1,i++;return i>0?(n.inputsTotal=Ze(n.inputs),this.audio?.play("feed"),this.markDirty(),this.refreshUi()):this.audio?.play("error"),i},demolishDevice(n){if(!n||n.id==="hub")return;const t=Jt[n.type],e=t.name,i=this.costText(t.cost);this.removeBuilding(n),this.audio?.play("demolish"),this.ui?.toast(`${e} RECYCLED`,`Refunded ${i}`,"info",2e3),this.refreshUi()},onProduced(n,t,e){this.ui?.pulseResource?.(t)},onHubDelivery(n){if(this.hub.group.userData.pulse?.(),this.audio?.play("delivery"),n==="smart_plating"&&!this.state.freeplay){const t=this.state.hubDelivered.smart_plating||0,e=sn[sn.length-1].target;this.ui?.toast("HUB RECEIVED SMART PLATING",`${Math.min(t,e)} / ${e} delivered to orbit`,"hub",2600)}else this.simTime-this.lastHubToast>1.5&&(this.lastHubToast=this.simTime,this.ui?.toast("HUB RECEIVED",`+1 ${he[n]?.name||n} shipped`,"info",1400));this.checkObjectives()},checkObjectives(n=!1){if(!this.started)return!1;let t=!1,e=0;for(;!this.state.freeplay&&this.state.stage<sn.length&&e++<4;){const i=sn[this.state.stage];if(i.progress(this.state)<i.target)break;const s=Object.entries(i.reward||{}).map(([r,o])=>`+${o} ${he[r]?.name||r}`).join(", ");this.addItems(i.reward||{}),this.state.stage++,t=!0,this.ui?.flashObjective?.(),this.audio?.play("objective"),this.state.stage>=sn.length?this.completePhase():this.ui?.toast("OBJECTIVE COMPLETE",`${i.tag} ✓${s?`  Reward: ${s}`:""}`,"success",4200)}return t&&(this.refreshUi(),this.markDirty()),t},completePhase(){this.state.freeplay=!0,this.padPulse=1,this.victoryTimer=2.7,this.victoryShown=!1,this.hub.group.userData.launch?.(),this.audio?.play("victory"),this.ui?.celebrate?.(),this.ui?.toast("ORBITAL SHIPMENT AWAY","Phase I complete. Smart Plating is climbing the elevator beam!","success",5200),this.save()},refreshUi(){this.ui?.refreshHud?.(),this.ui?.refreshInspector?.(),this.ui?.syncBuildUi?.()},jumpPlayer(){!this.started||this.mode!=="explore"||this.player.grounded&&(this.player.vy=6.4,this.player.grounded=!1,this.audio?.play("jump"))},updatePlayer(n,t,e,i,s){const r=this.player;if(this.mode!=="explore"){r.vx+=(0-r.vx)*Math.min(1,n*12),r.vz+=(0-r.vz)*Math.min(1,n*12),r.speed=Math.hypot(r.vx,r.vz),r.moving=r.speed>.4,this.playerModel.position.set(r.x,r.y,r.z),this.playerModel.userData.update(n,{moving:r.moving,speedNorm:r.speed/5.4,grounded:r.grounded,verticalVel:r.vy,time:s});return}let o=Math.hypot(t,e);o>1&&(t/=o,e/=o,o=1);const a=Math.sin(i),l=-Math.cos(i),c=Math.cos(i),u=Math.sin(i),h=c*t+a*e,f=u*t+l*e,d=5.5,m=1-Math.exp(-n*(o>.05?13:16));r.vx+=(h*d-r.vx)*m,r.vz+=(f*d-r.vz)*m;let _=r.x+r.vx*n,g=r.z+r.vz*n;const p=Math.hypot(_,g);p>72&&(_=_/p*72,g=g/p*72);const x=this.resolveCollisions(_,g);r.x=x.x,r.z=x.z;const y=this.heightAt(r.x,r.z);if(r.grounded?(r.y+=(y-r.y)*Math.min(1,n*16),Math.abs(y-r.y)>1.2&&(r.y=y)):(r.vy-=19*n,r.y+=r.vy*n,r.y<=y&&(r.y=y,r.vy=0,r.grounded=!0,this.audio?.play("land"))),r.speed=Math.hypot(r.vx,r.vz),r.moving=r.speed>.45,r.moving){const v=Math.atan2(r.vx,r.vz);r.facing=Cv(r.facing,v,1-Math.exp(-n*12))}this.playerModel.position.set(r.x,r.y,r.z),this.playerModel.rotation.y=r.facing,this.playerModel.userData.update(n,{moving:r.moving,speedNorm:Math.min(1,r.speed/d),grounded:r.grounded,verticalVel:r.vy,time:s})},resolveCollisions(n,t){const e=[{x:this.hub.x,z:this.hub.z,r:5.15}];for(const r of this.world.nodes)e.push({x:r.x,z:r.z,r:2.05});for(const r of this.state.buildings){let a=Jt[r.type].radius*.82;if(r.type==="pole"&&(a=.3),r.type==="miner"&&r.nodeId){const l=this.nodeById(r.nodeId);if(l){e.push({x:l.x,z:l.z,r:2.05});continue}}e.push({x:r.x,z:r.z,r:a+.35})}let i=n,s=t;for(let r=0;r<3;r++)for(const o of e){const a=i-o.x,l=s-o.z,c=Math.hypot(a,l);if(c<o.r){const u=o.r-c;c>1e-4?(i+=a/c*u,s+=l/c*u):i+=o.r}}return{x:i,z:s}},updateSelectionRing(n){let t=null,e=1.8;this.mode==="build"&&this.linkSource?(t=this.linkSource,e=t.id==="hub"?5.2:Jt[t.type].radius):this.inspected&&(t=this.inspected,e=t.id==="hub"?5.3:Jt[t.type].radius+.25),t?(this.selectRing.visible=!0,this.selectRing.position.set(t.x,this.heightAt(t.x,t.z)+.1,t.z),this.selectRing.scale.setScalar(e*1.2),this.selectRing.material.opacity=.6+.25*Math.sin(n*5),this.selectRing.rotation.z=n*.25):this.selectRing.visible=!1},updateAmbient(n,t){this.hub.group.userData.anim?.(n,!0,t);for(const e of this.state.buildings)e.group.userData.anim?.(n,!1,t);this.playerModel.userData.update(n,{moving:!1,speedNorm:0,grounded:!0,verticalVel:0,time:t}),this.updateSelectionRing(t)},update(n){this.simTime+=n,this.victoryTimer>0&&(this.victoryTimer-=n,this.victoryTimer<=0&&!this.victoryShown&&(this.victoryShown=!0,this.ui?.showVictory?.(this.victoryStats()))),this.padPulse>0&&(this.padPulse=Math.max(0,this.padPulse-n*2.6)),this.hub.group.userData.anim?.(n,!0,this.simTime);for(const t of this.state.buildings)this.updateMachine(t,n,this.simTime),t.group.userData.anim?.(n,t.working,this.simTime);this.pushOutputs(),this.updateBelts(n),this.updateSelectionRing(this.simTime),this.mode==="build"&&this.ghost&&this.updateGhost(),this.objTimer-=n,this.objTimer<=0&&(this.objTimer=.25,this.checkObjectives()),this.hudTimer-=n,this.hudTimer<=0&&(this.hudTimer=.2,this.ui?.refreshHud?.(),this.inspected&&this.ui?.refreshInspector?.(),this.mode==="build"&&this.ui?.syncBuildUi?.()),this.dirty&&(this.saveTimer-=n,this.saveTimer<=0&&this.save()),this.ui?.updateWorldLabels&&this.ui.updateWorldLabels()},victoryStats(){const n=this.state,t=n.stats.produced;return{placed:n.buildings.length,links:n.belts.length,produced:Object.values(t).reduce((e,i)=>e+i,0),delivered:Object.values(n.hubDelivered).reduce((e,i)=>e+i,0),smart:n.hubDelivered.smart_plating||0}}});const mt=(n,t=document)=>t.querySelector(n),Tu=["iron_ingot","iron_plate","concrete","iron_rod","reinforced_plate","smart_plating"],Uv={miner:'<path d="M4 21h16M7 21V9l5-4 5 4v12"/><path d="M9 9h6M12 5v6"/><path d="m12 11-2.2 2.2L12 17l2.2-3.8L12 11Z"/><path d="M5.5 13h1.2M17.3 13h1.2"/>',smelter:'<path d="M5 21V8l4-3h6l4 3v13"/><path d="M5 21h14M8 11h8v6H8z"/><path d="M12 16.8c-1.5-1.1-1.5-2.7 0-4 1.5 1.3 1.5 2.9 0 4Z"/><path d="M15.5 5V2.8M18 5.6V3.5"/>',constructor:'<path d="M4 21h16M5 4h14v3.5H5zM7.5 7.5v4M16.5 7.5v4M9.5 8.5v3.5h5V8.5"/><path d="M8 14h8l1.4 4.5H6.6L8 14Z"/><path d="M12 14v4.5"/>',assembler:'<circle cx="12" cy="4.6" r="2.1"/><path d="M12 6.8v6.2M12 13 7 16M12 13l5 3"/><circle cx="6.4" cy="17.2" r="1.7"/><circle cx="17.6" cy="17.2" r="1.7"/><path d="M3 21h18M8 21v-2.2M16 21v-2.2"/>',storage:'<path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5v-9Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9M8 5.2l8 4.6M16 5.2 8 9.8"/>',pole:'<path d="M12 21V7M6 9.5h12M8 13h8M4 21h16"/><path d="M6 9.5V6M12 9.5V4.5M18 9.5V6"/><circle cx="6" cy="5" r="1"/><circle cx="12" cy="3.6" r="1"/><circle cx="18" cy="5" r="1"/>',conveyor:'<rect x="2.5" y="9.5" width="19" height="7" rx="3.5"/><circle cx="6.5" cy="13" r="1.5"/><circle cx="17.5" cy="13" r="1.5"/><path d="M9 6.5h6M12 3.5v3M9.5 13h5M12.5 11l2 2-2 2"/>',demolish:'<path d="M4 7h16M9.5 7V4h5v3M6 7l1 13h10l1-13M10 11v5.5M14 11v5.5"/><path d="m17 3 3 3M20 3l-3 3"/>'},Nv={ore:'<path d="M12 3 20 8l-2 9-9 2-5-7 3-6 5-3Z" fill="var(--c)" stroke="rgba(255,255,255,.32)" stroke-width="1.2" stroke-linejoin="round"/><path d="m7 6 5 4 6-2M12 10l1 8" stroke="rgba(0,0,0,.3)" stroke-width="1.2" fill="none"/><path d="m10.5 5.5-1.8 4.3" stroke="rgba(255,255,255,.35)" stroke-width="1"/>',limestone:'<path d="M4 10 10 5l8 2 2 8-7 5-7-3-2-7Z" fill="var(--c)" stroke="rgba(255,255,255,.4)" stroke-width="1.2" stroke-linejoin="round"/><path d="m4 10 7 3 9-6M11 13l2 7M11 13l4-4" stroke="rgba(0,0,0,.24)" stroke-width="1.2" fill="none"/>',coal:'<path d="m5 16 1-7 5-4 6 2 3 7-4 6-7-1-4-3Z" fill="var(--c)" stroke="rgba(255,255,255,.32)" stroke-width="1.2" stroke-linejoin="round"/><path d="m7 11 4 3 6-2M11 14l1 5" stroke="rgba(255,255,255,.22)" stroke-width="1.2" fill="none"/>',ingot:'<path d="M5 14.5h13l2-5.5H7l-2 5.5Z" fill="var(--c)" stroke="rgba(255,255,255,.45)" stroke-width="1.2"/><path d="M5 14.5V18h13l2-3.5H5Z" fill="rgba(0,0,0,.28)"/><path d="M8 11.8h7" stroke="rgba(255,255,255,.45)" stroke-width="1.1"/>',plate:'<path d="m4 8.5 12-4.5 4 3L8 11.5l-4-3Z" fill="var(--c)" stroke="rgba(255,255,255,.4)" stroke-width="1.2"/><path d="m4 11.5 12-4.5 4 3-12 4.5-4-3Z" fill="rgba(0,0,0,.32)"/><path d="m4 14.5 12-4.5 4 3-12 4.5-4-3Z" fill="var(--c)" stroke="rgba(255,255,255,.34)" stroke-width="1.2"/>',rod:'<path d="M6.5 19 18 6.5" stroke="rgba(0,0,0,.4)" stroke-width="5.5" stroke-linecap="round"/><path d="M6 18.5 17.5 6" stroke="var(--c)" stroke-width="4.6" stroke-linecap="round"/><path d="M7 17.5 17.5 6.5" stroke="rgba(255,255,255,.45)" stroke-width="1.3" stroke-linecap="round"/><circle cx="18" cy="5.5" r="2.4" fill="var(--c)" stroke="rgba(255,255,255,.4)" stroke-width="1"/>',screw:'<circle cx="12" cy="12" r="8" fill="var(--c)" stroke="rgba(255,255,255,.4)" stroke-width="1.2"/><path d="M8 12a4 4 0 1 1 4 4M7.5 9.7h9M7.5 12h9M8.5 14.3h7" stroke="rgba(0,0,0,.45)" stroke-width="1.3" fill="none"/><circle cx="12" cy="12" r="1.2" fill="rgba(0,0,0,.45)"/>',wire:'<circle cx="8.5" cy="12" r="5" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="3.2"/><circle cx="8.2" cy="12" r="5" fill="none" stroke="var(--c)" stroke-width="2.7"/><circle cx="14" cy="12" r="5" fill="none" stroke="var(--c)" stroke-width="2.4"/><circle cx="14" cy="12" r="5" fill="none" stroke="rgba(255,255,255,.38)" stroke-width="1.1"/><path d="m18 8.2 3-2.2M18 15.8l3 2.2" stroke="var(--c)" stroke-width="2.2" stroke-linecap="round"/>',block:'<path d="M4 8 12 4l8 4v8l-8 4-8-4V8Z" fill="var(--c)" stroke="rgba(255,255,255,.35)" stroke-width="1.2" stroke-linejoin="round"/><path d="m4 8 8 4 8-4M12 12v8" stroke="rgba(0,0,0,.3)" stroke-width="1.2" fill="none"/><path d="M8 6v4M16 6v4" stroke="rgba(255,255,255,.34)" stroke-width="1.2"/><circle cx="8" cy="8" r=".7" fill="rgba(0,0,0,.3)"/>',reinforced:'<path d="m3 8 11-4 7 4v7l-11 5-7-5V8Z" fill="var(--c)" stroke="rgba(255,255,255,.4)" stroke-width="1.2" stroke-linejoin="round"/><path d="m6 9 8-3 4 3v5l-8 3-4-3V9Z" fill="rgba(0,0,0,.16)" stroke="rgba(0,0,0,.4)" stroke-width="1.3"/><circle cx="8.2" cy="10" r="1" fill="#fff" opacity=".9"/><circle cx="14.8" cy="8.6" r="1" fill="#fff" opacity=".9"/><circle cx="14.8" cy="13.4" r="1" fill="#fff" opacity=".9"/><circle cx="8.2" cy="14" r="1" fill="#fff" opacity=".9"/>',rotor:'<path d="M12 2.5v4.5M12 17v4.5M2.5 12H7M17 12h4.5M5.2 5.2l3.2 3.2M15.6 15.6l3.2 3.2M18.8 5.2l-3.2 3.2M8.4 15.6l-3.2 3.2" stroke="var(--c)" stroke-width="3.2" stroke-linecap="round"/><circle cx="12" cy="12" r="4.4" fill="var(--c)" stroke="rgba(0,0,0,.4)" stroke-width="1.3"/><circle cx="12" cy="12" r="1.8" fill="rgba(0,0,0,.4)"/>',smart:'<path d="M12 2 21 7v10l-9 5-9-5V7l9-5Z" fill="var(--c)" stroke="rgba(255,255,255,.55)" stroke-width="1.3"/><path d="M12 6 17 9v6l-5 3-5-3V9l5-3Z" fill="rgba(255,255,255,.2)" stroke="#b9e0ff" stroke-width="1.1"/><circle cx="12" cy="12" r="1.8" fill="#e5f5ff"/>',frame:'<rect x="4" y="4" width="16" height="16" rx="1.5" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="4"/><rect x="4" y="4" width="16" height="16" rx="1.5" fill="none" stroke="var(--c)" stroke-width="3"/><path d="M4 9h16M4 15h16M9 4v16M15 4v16" stroke="var(--c)" stroke-width="1.2" opacity=".6"/><rect x="8.5" y="8.5" width="7" height="7" fill="rgba(0,0,0,.3)"/>'},Ov={iron_ore:"ore",copper_ore:"ore",limestone:"limestone",coal:"coal",iron_ingot:"ingot",copper_ingot:"ingot",concrete:"block",iron_plate:"plate",iron_rod:"rod",screw:"screw",wire:"wire",reinforced_plate:"reinforced",rotor:"rotor",smart_plating:"smart",modular_frame:"frame"};function to(n){return`<svg viewBox="0 0 24 24" aria-hidden="true" style="--c:${he[n]?.color||"#aaa"}">${Nv[Ov[n]||"ore"]}</svg>`}function Fv(n){return Object.entries(n).map(([t,e])=>`<span class="cost-chip" title="${e} ${he[t].name}"><i class="cost-dot" style="--c:${he[t].color}"></i>${e}</span>`).join("")}const Bv={working:["PROCESSING","working"],no_power:["NO POWER","warn"],low_power:["GRID OVERLOAD","warn"],no_input:["WAITING FOR INPUT",""],wrong_input:["WRONG INGREDIENT","warn"],output_full:["OUTPUT FULL","warn"],blocked:["STALLED","warn"],idle:["IDLE",""],storage:["BUFFERING","powered"],online:["GRID ONLINE","powered"],hub:["ORBITAL LINK ONLINE","powered"],no_recipe:["NO RECIPE","warn"]},zv={no_power:"NO POWER",low_power:"OVERLOAD",no_input:"NO INPUT",wrong_input:"WRONG ITEM",output_full:"OUTPUT FULL",blocked:"STALLED",working:"",idle:"",storage:"",online:""},kv={miner:3.5,smelter:4.95,constructor:3.7,assembler:4.2,storage:3.35,pole:6.45};function ya(n,t,e){return Math.max(t,Math.min(e,n))}function Hv(n){let t=0;for(const e in n)t+=n[e]||0;return t}const Au={iron_ore:"#7fdcff",copper_ore:"#ffa24d",limestone:"#ffe6a6",coal:"#ff8a3a"},Vv=new Set(["no_power","low_power","wrong_input","output_full","blocked"]);class Gv{constructor({game:t,audio:e}){this.game=t,this.audio=e,this.started=!1,this.joy={x:0,y:0,active:!1,pointerId:null,cx:0,cy:0,r:40},this.sheet=null,this.victoryOpen=!1,this.resetArmed=!1,this.resetTimer=null,this.buildUi=mt("#build-ui"),this.toolDock=mt("#tool-dock"),this.recipeRow=mt("#recipe-row"),this.inspector=mt("#inspector"),this.inspBody=mt("#insp-body"),this.inspActions=mt("#insp-actions"),this.strip=mt("#resource-strip"),this.toasts=mt("#toasts"),this.labelLayer=mt("#world-labels"),this.selectedDevice=null,this.labelEls=new Map,this._ghostSig="",this._recipeKey="",this._bannerKey="",this._inspSig="",this._objKey="",this._powerKey="",this._worldText=new Map,this._stripPrev={},this._bumpTimers=new Map,this._v=new R,this._inspSig="",this._inspFlows=null}init(){this.game.ui=this,this.buildStrip(),this.buildToolDock(),this.bind(),this.refreshHud(!0),this.syncBuildUi(),this.updateWorldLabels();try{if(this.game.hasSave()){const t=mt("#start-foot");t.textContent="SAVE DETECTED · CONTINUING YOUR FACTORY",t.classList.add("saved")}}catch{}window.addEventListener("resize",()=>this.onResize()),this.onResize()}onResize(){const t=mt("#joystick");this.joy.r=Math.max(32,(t?.clientWidth||112)*.35)}bind(){mt("#start-btn").addEventListener("click",()=>this.startGame()),mt("#build-btn").addEventListener("click",()=>{this.audio.unlock(),this.audio.play("open"),this.game.enterBuild()}),mt("#jump-btn").addEventListener("click",()=>{this.audio.unlock(),this.game.jumpPlayer()}),mt("#place-btn").addEventListener("click",()=>{this.audio.unlock(),this.game.placeGhost()}),mt("#rotate-btn").addEventListener("click",()=>{this.audio.unlock(),this.game.rotateGhost()}),mt("#build-exit-btn").addEventListener("click",()=>{this.audio.unlock(),this.game.enterExplore()}),mt("#inventory-btn").addEventListener("click",()=>{this.audio.unlock(),this.audio.play("click"),this.openSheet("inventory")}),mt("#menu-btn").addEventListener("click",()=>{this.audio.unlock(),this.audio.play("click"),this.openSheet("menu")});const t=mt("#joystick"),e=mt("#joy-knob"),i=r=>{if(r.pointerId!==this.joy.pointerId)return;let o=r.clientX-this.joy.cx,a=r.clientY-this.joy.cy;const l=Math.hypot(o,a);l>this.joy.r&&(o=o/l*this.joy.r,a=a/l*this.joy.r),e.style.transition="none",e.style.transform=`translate(${o}px, ${a}px)`,this.joy.x=o/this.joy.r,this.joy.y=-a/this.joy.r,r.preventDefault()},s=r=>{r.pointerId===this.joy.pointerId&&(this.joy.pointerId=null,this.joy.x=0,this.joy.y=0,this.joy.active=!1,t.classList.remove("active"),e.style.transition="transform .14s cubic-bezier(.2,.8,.2,1)",e.style.transform="translate(0px, 0px)")};t.addEventListener("pointerdown",r=>{if(!this.started||this.isBlocked()||this.joy.pointerId!==null)return;const o=t.getBoundingClientRect();this.joy.pointerId=r.pointerId,this.joy.cx=o.left+o.width/2,this.joy.cy=o.top+o.height/2,this.joy.r=Math.max(30,o.width*.35),this.joy.active=!0,t.classList.add("active");try{t.setPointerCapture(r.pointerId)}catch{}this.audio.unlock(),i(r),r.preventDefault()}),t.addEventListener("pointermove",i),t.addEventListener("pointerup",s),t.addEventListener("pointercancel",s),t.addEventListener("lostpointercapture",r=>{r.pointerId===this.joy.pointerId&&s(r)}),this.toolDock.addEventListener("click",r=>{const o=r.target.closest(".tool-card");o&&(this.audio.unlock(),this.audio.play("click"),this.game.selectTool(o.dataset.tool))}),this.recipeRow.addEventListener("click",r=>{const o=r.target.closest("[data-build-recipe]");o&&(this.audio.unlock(),this.game.setBuildRecipe(o.dataset.type,o.dataset.buildRecipe))}),this.inspector.addEventListener("click",r=>{const o=r.target.closest("[data-action]");if(!o)return;const a=this.selectedDevice,l=o.dataset.action;if(this.audio.unlock(),l==="close"){this.game.closeInspector();return}if(a){if(l==="link")this.audio.play("click"),this.game.beginLinkFrom(a);else if(l==="demolish")this.game.demolishDevice(a);else if(l==="recipe")this.game.setRecipe(a,o.dataset.recipe),this.refreshInspector(!0);else if(l==="feed"){const c=Number(o.dataset.amount)||1;this.game.feedMachine(a,o.dataset.item,c),this.refreshInspector(!0)}}}),document.querySelectorAll(".sheet-close").forEach(r=>r.addEventListener("click",()=>{this.audio.play("click"),this.closeSheet()}));for(const r of["inventory-modal","menu-modal"]){const o=mt("#"+r);o.addEventListener("pointerdown",a=>{a.target===o&&this.closeSheet()})}mt("#menu-resume").addEventListener("click",()=>{this.audio.play("click"),this.closeSheet()}),mt("#menu-save").addEventListener("click",()=>{this.game.save(),this.audio.play("objective");const r=mt("#menu-save-note");r.textContent="SAVED ✓",window.setTimeout(()=>{r.textContent="AUTOSAVE ON"},1500)}),mt("#menu-sound").addEventListener("click",()=>{this.audio.unlock();const r=this.audio.toggleMute();mt("#menu-sound-state").textContent=r?"OFF":"ON",r||this.audio.play("click")}),mt("#menu-reset").addEventListener("click",()=>{if(!this.resetArmed){this.resetArmed=!0,mt("#menu-reset").classList.add("armed"),mt("#menu-reset-note").textContent="TAP AGAIN TO WIPE",this.audio.play("warn")||this.audio.play("error"),clearTimeout(this.resetTimer),this.resetTimer=window.setTimeout(()=>{this.resetArmed=!1,mt("#menu-reset").classList.remove("armed"),mt("#menu-reset-note").textContent="TAP TWICE"},4e3);return}clearTimeout(this.resetTimer),this.game.resetGame()}),mt("#victory-continue").addEventListener("click",()=>{this.audio.play("click"),this.closeVictory()})}startGame(){if(this.started)return;this.audio.unlock(),this.audio.play("open"),this.started=!0,mt("#app").classList.add("started");const e=mt("#start-screen");e.classList.add("leaving"),window.setTimeout(()=>{e.style.display="none"},560),this.game.start(),this.audio.startAmbient?.(),this.onModeChange("explore"),this.refreshHud(!0),this.syncBuildUi(),this.updateWorldLabels();try{document.activeElement?.blur?.()}catch{}window.setTimeout(()=>{this.game.started&&(this.game.state.buildings.length===0?this.toast("WELCOME, PIONEER","Tap BUILD to place your first Miner on a glowing resource node.","info",4600):this.toast("WELCOME BACK, PIONEER","Your factory is running. Tap BUILD to expand it.","info",3600))},700)}onModeChange(t){const e=mt("#app");e.classList.toggle("build-mode",t==="build"),e.classList.toggle("explore-mode",t!=="build"),mt("#joy-label").textContent=t==="build"?"PAN":"MOVE",mt("#hint-bar").textContent=t==="build"?"STICK PAN · DRAG ORBIT · R ROTATE · F PLACE · ESC EXIT":"WASD MOVE · DRAG TO LOOK · SPACE JUMP · B BUILD",this.joy.active&&(this.joy.x=0,this.joy.y=0,this.joy.active=!1,this.joy.pointerId=null,mt("#joystick").classList.remove("active"),mt("#joy-knob").style.transform="translate(0px,0px)"),this._ghostSig="",this._bannerKey="",this.syncBuildUi()}isBlocked(){return this.sheet!==null||this.victoryOpen}openSheet(t){this.closeVictory(!0),this.sheet=t;const e=mt("#"+t+"-modal");e&&(mt("#app").classList.add("sheet-open"),e.classList.add("open"),e.setAttribute("aria-hidden","false"),t==="inventory"&&this.renderInventory(),t==="menu"&&(mt("#menu-sound-state").textContent=this.audio.muted?"OFF":"ON",this.resetArmed=!1,mt("#menu-reset").classList.remove("armed"),mt("#menu-reset-note").textContent="TAP TWICE",mt("#menu-save-note").textContent="AUTOSAVE ON"),document.exitPointerLock?.())}closeSheet(){if(!this.sheet)return;const t=mt("#"+this.sheet+"-modal");t&&(t.classList.remove("open"),t.setAttribute("aria-hidden","true")),this.sheet=null,mt("#app").classList.remove("sheet-open"),clearTimeout(this.resetTimer),this.resetArmed=!1}handleEscape(){return this.victoryOpen?(this.closeVictory(),!0):this.sheet?(this.closeSheet(),!0):this.game.inspected?(this.game.closeInspector(),!0):!1}showVictory(t){this.closeSheet(),this.victoryOpen=!0,mt("#victory-stats").innerHTML=`
      <div class="victory-stat"><b>${t.placed}</b><span>Machines</span></div>
      <div class="victory-stat"><b>${t.links}</b><span>Conveyors</span></div>
      <div class="victory-stat"><b>${t.produced}</b><span>Parts made</span></div>
      <div class="victory-stat"><b>${t.smart}</b><span>Smart Plating</span></div>`;const e=mt("#victory-modal");e.classList.add("open"),e.setAttribute("aria-hidden","false"),mt("#app").classList.add("modal-open"),this.audio.play("delivery"),window.setTimeout(()=>{try{mt("#victory-continue").focus({preventScroll:!0})}catch{}},80)}closeVictory(t=!1){if(!this.victoryOpen)return;this.victoryOpen=!1;const e=mt("#victory-modal");e.classList.remove("open"),e.setAttribute("aria-hidden","true"),mt("#app").classList.remove("modal-open")}celebrate(){const t=mt("#app");t.classList.remove("celebrate"),t.offsetWidth,t.classList.add("celebrate"),window.setTimeout(()=>t.classList.remove("celebrate"),2400),this.spawnSparks(34)}spawnSparks(t=24){const e=["#ffb05e","#ff7a1a","#65dcff","#7bf29a","#fff2d6","#ffc857"];for(let i=0;i<t;i++){const s=document.createElement("i");s.className="fx-spark";const r=50+(Math.random()-.5)*46;s.style.setProperty("--x",`${r}vw`),s.style.setProperty("--y",`${4+Math.random()*16}vh`),s.style.setProperty("--dx",`${(Math.random()-.5)*180}px`),s.style.setProperty("--dy",`${180+Math.random()*380}px`),s.style.setProperty("--d",`${1.5+Math.random()*1.4}s`),s.style.setProperty("--c",e[i%e.length]),s.style.animationDelay=`${Math.random()*.4}s`,app.appendChild(s),window.setTimeout(()=>s.remove(),3400)}}toast(t,e="",i="info",s=2600){if(!this.toasts)return;for(;this.toasts.children.length>=4;)this.toasts.firstElementChild.remove();const r=document.createElement("div");r.className=`toast ${i}`,r.innerHTML='<span class="toast-mark"></span><div class="toast-body"><div class="toast-title"></div><div class="toast-text"></div></div>',r.querySelector(".toast-title").textContent=t;const o=r.querySelector(".toast-text");e?o.textContent=e:o.remove(),this.toasts.appendChild(r),window.setTimeout(()=>{r.classList.add("out"),window.setTimeout(()=>r.remove(),320)},s)}renderInventory(){const t=this.game,e=t.state,i=mt("#inv-grid");i.innerHTML=Object.keys(he).map(u=>{const h=t.count(u);return`<div class="inv-item ${h===0?"zero":""}" title="${he[u].desc}">
        ${to(u)}
        <div><b>${he[u].name}</b><small>${he[u].desc}</small></div>
        <strong>${h}</strong>
      </div>`}).join("");const s=Object.values(e.stats.produced).reduce((u,h)=>u+h,0),r=Object.values(e.hubDelivered).reduce((u,h)=>u+h,0),o=t.power?.draw||0,a=t.power?.capacity||120;mt("#inv-stats").innerHTML=`
      <div class="stat-box"><b>${e.buildings.length}</b><span>Machines built</span></div>
      <div class="stat-box"><b>${e.belts.length}</b><span>Conveyor links</span></div>
      <div class="stat-box"><b>${o}<small style="font-size:13px;color:var(--muted)"> / ${a} MW</small></b><span>Power grid draw</span></div>
      <div class="stat-box"><b>${s}</b><span>Parts produced</span></div>
      <div class="stat-box"><b>${r}</b><span>Items shipped to HUB</span></div>
      <div class="stat-box"><b>${e.stats.link||e.stats.links||0}</b><span>Conveyors installed</span></div>`;const l=mt("#inv-hub"),c=Object.entries(e.hubDelivered).filter(([,u])=>u>0);l.innerHTML=c.length?c.map(([u,h])=>`<span class="res-chip" style="--c:${he[u].color}">${to(u)}${he[u].name} <b>×${h}</b></span>`).join(""):"<span>No shipments yet. Link a machine to the HUB input dock to ship its output into orbit.</span>"}buildStrip(){this.strip.innerHTML=Tu.map(t=>`
      <div class="res-chip" data-item="${t}" title="${he[t].name}">
        ${to(t)}<span class="res-name">${he[t].name}</span><span class="res-count">0</span>
      </div>`).join("")}buildToolDock(){const t={name:"DEMOLISH",short:"DEMOLISH",desc:"Recycle a machine, belt or pole for a full material refund.",cost:{}};this.toolDock.innerHTML=rv.map(e=>{const i=Jt[e]||t;let s;return e==="demolish"?s='<span class="free">REFUND</span>':s=Fv(i.cost),`<button class="tool-card" type="button" data-tool="${e}" aria-label="${i.name}" title="${i.desc}">
        <svg class="tool-ico" viewBox="0 0 24 24" aria-hidden="true">${Uv[e]}</svg>
        <span class="tool-name">${e==="constructor"?"CONSTR":e==="conveyor"?"BELT":e==="demolish"?"DEMOLISH":i.short}</span>
        <span class="tool-cost">${s}</span>
      </button>`}).join("")}syncRecipeRow(t){const e=this.game.state;let i=t,s="";const r=(o,a,l)=>(i+=":"+l,'<span class="recipe-label">RECIPE</span>'+a.map(c=>`<button class="recipe-pill ${c.id===l?"active":""}" type="button" data-build-recipe="${c.id}" data-type="${o}">${c.name} <small>${c.blurb}</small></button>`).join(""));if(t==="constructor"?s=r("constructor",lo,e.recipeSel.constructor):t==="assembler"?s=r("assembler",co,e.recipeSel.assembler):t==="smelter"&&(s='<span class="recipe-auto"><b>AUTO RECIPE</b> Iron Ore → Iron Ingot · Copper Ore → Copper Ingot · Limestone → Concrete</span>'),i!==this._recipeKey){this._recipeKey=i,this.recipeRow.innerHTML=s;const o=this.recipeRow.scrollLeft;this.recipeRow.classList.toggle("hidden",!s);const a=this.recipeRow.querySelector(".recipe-pill.active");if(a&&this.game.mode==="build"){const l=a.getBoundingClientRect(),c=this.recipeRow.getBoundingClientRect();(l.left<c.left+8||l.right>c.right-8)&&a.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"})}this.recipeRow.scrollLeft=o}}syncBuildUi(){if(!this.game)return;const t=this.game,e=t.state,i=mt("#app"),s=e.tool||"miner";i.dataset.tool=s;for(const d of this.toolDock.querySelectorAll(".tool-card")){const m=d.dataset.tool;d.classList.toggle("selected",t.mode==="build"&&m===s);const _=m==="demolish"||m==="conveyor"||t.canAfford(Jt[m].cost);d.classList.toggle("unaffordable",!_)}if(t.mode==="build"){if(this._shownTool!==s){this._shownTool=s;const d=this.toolDock.querySelector(".tool-card.selected");if(d){const m=this.toolDock.getBoundingClientRect(),_=d.getBoundingClientRect();if(_.left<m.left+8||_.right>m.right-8){const g=this.toolDock.scrollLeft+(_.left-m.left)-(m.width-_.width)/2;this.toolDock.scrollTo({left:Math.max(0,g),behavior:"smooth"})}}}}else this._shownTool=null;t.mode==="build"&&this.syncRecipeRow(s);const r=s!=="conveyor"&&s!=="demolish";mt("#build-actions").classList.toggle("only-exit",!r);const a=Jt[s];let l="BUILD MODE",c=a?.name||"",u=a?.desc||"";if(s==="conveyor")if(l="CONVEYOR BELT · 2 IRON PLATES / LINK",t.linkSource){const d=t.linkSource;c=`LINK FROM ${Jt[d.type].short}`,u=`Tap the destination for ${t.outputTypesFor(d).slice(0,3).map(m=>he[m].name).join(" / ")} — or tap HUB to ship. Tap ${Jt[d.type].short} again to cancel.`}else c="SELECT A SOURCE MACHINE",u="Tap the machine that produces the item you want to move. Then tap the destination.";else s==="demolish"&&(l="DEMOLISH TOOL",c="RECYCLE STRUCTURES",u="Tap a machine, conveyor or pole to remove it. Full material refund. The HUB is locked.");const h=`${s}|${l}|${c}|${u}`;h!==this._bannerKey&&(this._bannerKey=h,mt("#build-tag").textContent=l,mt("#build-title").textContent=c,mt("#build-hint").textContent=u),t.mode==="build"&&r?this.syncGhostFeedback():mt("#reticle-reason").classList.remove("show");const f=mt("#build-btn");t.started&&f.classList.toggle("pulse",e.buildings.length===0)}syncGhostFeedback(){const e=this.game.ghostPlan,i=mt("#build-reticle"),s=mt("#reticle-reason"),r=mt("#place-btn");if(!e){i.className="",s.classList.remove("show"),r.classList.remove("invalid");return}i.className=e.valid?"valid":"invalid",r.classList.toggle("invalid",!e.valid),!e.valid&&e.reason?(s.textContent!==e.reason&&(s.textContent=e.reason),s.classList.add("show")):s.classList.remove("show");const o=Jt[e.type],a=mt("#build-hint"),l=e.valid?o.desc:e.reason;a.textContent!==l&&(a.textContent=l)}onGhostUpdate(t){if(!t){this._ghostSig!==""&&(this._ghostSig="",this.syncGhostFeedback());return}const e=`${t.type}|${t.valid}|${t.reason}`;e!==this._ghostSig&&(this._ghostSig=e,this.syncGhostFeedback())}pulseGhostButton(t){const i=mt(t==="rotate"?"#rotate-btn":"#place-btn");i&&(i.classList.remove("bump"),i.offsetWidth,i.classList.add("bump"))}shakePlaceButton(){const t=mt("#place-btn");t&&(t.classList.remove("shake"),t.offsetWidth,t.classList.add("shake"))}pulseBuild(){const t=mt("#build-btn");t&&(t.classList.remove("bump"),t.offsetWidth,t.classList.add("bump"))}refreshHud(t=!1){const e=this.game;if(!e.state)return;if(this.refreshStrip(t),this.refreshObjective(),this.refreshPower(),e.state.tool)for(const r of this.toolDock.querySelectorAll(".tool-card")){const o=r.dataset.tool,a=o==="demolish"||o==="conveyor"||e.canAfford(Jt[o].cost);r.classList.toggle("unaffordable",!a),r.classList.toggle("selected",e.mode==="build"&&o===e.state.tool)}const i=mt("#build-btn");i&&e.started&&i.classList.toggle("pulse",e.state.buildings.length===0);const s=mt("#inventory-btn");s&&s.classList.toggle("bump",!1)}refreshStrip(t=!1){const e=this.game;for(const i of this.strip.querySelectorAll(".res-chip")){const s=i.dataset.item,r=e.count(s),o=i.querySelector(".res-count");o.textContent!==String(r)&&(o.textContent=r),i.classList.toggle("zero",r===0),!t&&this._stripPrev[s]!==void 0&&this._stripPrev[s]!==r&&this.bumpChip(s),this._stripPrev[s]=r}}bumpChip(t){const e=this.strip.querySelector(`.res-chip[data-item="${t}"]`);e&&(e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump"),clearTimeout(this._bumpTimers.get(t)),this._bumpTimers.set(t,window.setTimeout(()=>e.classList.remove("bump"),420)))}pulseResource(t){if(!Tu.includes(t))return;const e=this.strip.querySelector(`.res-chip[data-item="${t}"]`);if(!e)return;const i=this.game.count(t),s=e.querySelector(".res-count");s.textContent!==String(i)&&(s.textContent=i),e.classList.toggle("zero",i===0),this._stripPrev[t]=i,this.bumpChip(t)}refreshObjective(){const t=this.game,e=t.state,i=mt("#obj-step"),s=mt("#obj-tag"),r=mt("#obj-title"),o=mt("#obj-desc"),a=mt("#obj-bar-fill"),l=mt("#obj-count");let c,u,h,f,d,m,_;if(e.freeplay||e.stage>=sn.length)c="freeplay",u="FREE PLAY MODE",h="PHASE I DONE",f="FACTORY ONLINE",d="Orbital shipment launched. Keep expanding your factory — build, link and optimize at your own pace.",m="DONE",_=100;else{const g=sn[e.stage],p=g.progress(e);c=`s${e.stage}:${Math.min(p,g.target)}:${g.target}`,u=`OBJECTIVE ${e.stage+1}/${sn.length}`,h=e.stage===sn.length-1?"FINAL STEP":`PHASE I · ${e.stage+1}/${sn.length}`,f=g.title,d=g.desc,m=`${Math.min(p,g.target)} / ${g.target}`,_=Math.round(ya(p/g.target,0,1)*100)}c!==this._objKey&&(this._objKey=c,i.textContent=u,s.textContent=h,r.textContent=f,o.textContent=d,l.textContent=m,a.style.width=_+"%")}flashObjective(){const t=mt("#objective-card");t&&(t.classList.remove("flash"),t.offsetWidth,t.classList.add("flash"))}refreshPower(){const t=this.game,e=t.power;if(!e)return;const i=mt("#power-chip"),s=mt("#power-text"),r=Math.round(e.draw),o=Math.round(e.requested||e.draw),a=e.capacity;let l=`${r}:${o}:${a}:${e.overloaded}:${e.consumers.filter(u=>!u._powerSource).length}`;if(l===this._powerKey)return;this._powerKey=l;const c=e.consumers.filter(u=>!u._powerSource).length;s.textContent=e.overloaded?`OVERLOAD ${o} / ${a} MW`:`${r} / ${a} MW`,i.classList.toggle("low",e.overloaded||o>a),i.classList.toggle("unpowered",!e.overloaded&&c>0),i.title=`Power grid: ${r} MW used of ${a} MW · ${c?c+" machine(s) out of range — place Power Poles":"All machines connected"}`}openInspector(t){t&&(this.selectedDevice=t,this._inspSig="",this._inspFlows=null,mt("#app").classList.add("inspector-open"),this.refreshInspector(!0))}closeInspector(){this.selectedDevice=null,this._inspSig="",this._inspFlows=null,mt("#app").classList.remove("inspector-open"),this.inspBody&&(this.inspBody.innerHTML=""),this.inspActions&&(this.inspActions.innerHTML="")}_bufferRow(t,e,i=!1){const s=this.game;let r="";if(i){const o=s.count(t)<=0?" disabled":"";r=`<button class="feed-btn" type="button" data-action="feed" data-item="${t}" data-amount="1"${o}>+1</button><button class="feed-btn more" type="button" data-action="feed" data-item="${t}" data-amount="5"${o}>+5</button>`}return`<div class="buffer-row" data-buffer-item="${t}">${to(t)}<span class="buffer-name">${he[t].name}</span><span class="buffer-count">${e}</span>${r}</div>`}_inspSignature(t){const e=this.game,i=e.state;let s=`${t.id}|${t.type}`;return(t.type==="constructor"||t.type==="assembler")&&(s+=`|${t.recipeId||""}`),t.type==="storage"&&(s+=`|${Object.keys(t.output||{}).filter(r=>t.output[r]>0).sort().join(",")}`),t.type==="hub"&&(s+=`|${Object.keys(i.hubDelivered).filter(r=>i.hubDelivered[r]>0).sort().join(",")}|${i.freeplay?1:0}`),s}_buildInspectorBody(t){const e=this.game,i=e.state,s=t.type;if(s==="hub"){const l=i.hubDelivered.smart_plating||0,c=Object.entries(i.hubDelivered).filter(([,u])=>u>0).map(([u,h])=>this._bufferRow(u,h)).join("");return`
        <div class="insp-section-title">PHASE I SHIPMENT</div>
        <div class="ship-target"><span data-ship-count>${l}</span><small> Smart Plating shipped</small></div>
        <div class="insp-progress" data-ship-prog><i style="width:${Math.min(100,l/sn[sn.length-1].target*100)}%"></i></div>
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
        <div class="insp-note" data-pole-grid></div>`;let r="",o=null;if(s==="constructor"||s==="assembler"?(o=rn(s,t.recipeId)||(s==="constructor"?lo[0]:co[0]),r+='<div class="insp-section-title">RECIPE</div><div class="recipe-chips">'+(s==="constructor"?lo:co).map(c=>`<button class="recipe-chip ${c.id===t.recipeId?"active":""}" type="button" data-action="recipe" data-recipe="${c.id}">${c.name}<small>${c.blurb||""}</small></button>`).join("")+"</div>"):s==="smelter"&&(r+=`<div class="insp-section-title">AUTO RECIPE</div>
        <div class="insp-note" style="margin-top:0">Accepts any raw ore and smelts it automatically:<br><b>Iron Ore → Iron Ingot · Copper Ore → Copper Ingot · Limestone → Concrete</b></div>`),s==="miner"){const l=e.nodeById(t.nodeId);r+=`<div class="insp-section-title">EXTRACTION</div>
        <div class="insp-note" style="margin-top:0">${l?`Mining <b>${he[l.type].name}</b> from a <b>${l.purity}</b> node. One ore every 1.9 s at 5 MW.`:"No resource node assigned. Recycle the Miner and place it on a glowing resource node."}</div>`}let a=[];if(s==="smelter"?a=["iron_ore","copper_ore","limestone"]:o&&(a=Object.keys(o.in)),a.length&&(r+='<div class="insp-section-title">INPUT BUFFER</div><div data-buffer-group="inputs">'+a.map(l=>this._bufferRow(l,t.inputs[l]||0,!0)).join("")+`</div><div class="insp-note">Tap +1 / +5 to load from your pack. Buffer limit ${Mo} items.</div>`),s==="storage"){const l=Object.keys(t.output||{}).filter(c=>(t.output[c]||0)>0&&he[c]);r+='<div class="insp-section-title">STORED ITEMS</div><div data-buffer-group="storage">'+(l.length?l.map(c=>this._bufferRow(c,t.output[c])).join(""):'<div class="buffer-empty">Empty. Link a conveyor into STORAGE to buffer items, or use it as a pass-through.</div>')+`</div><div class="insp-note">Pass-through buffer · capacity ${Ml} items. Works without power.</div>`}else{let l=[];if(s==="miner"){const c=e.nodeById(t.nodeId);l=c?[c.type]:[]}else s==="smelter"?l=kn.map(c=>Object.keys(c.out)[0]):o&&(l=Object.keys(o.out));r+='<div class="insp-section-title">OUTPUT BUFFER</div><div data-buffer-group="outputs">'+(l.length?l.map(c=>this._bufferRow(c,t.output[c]||0)).join(""):'<div class="buffer-empty">No output item.</div>')+"</div>"}return s!=="storage"&&(r+=`<div class="insp-section-title">PRODUCTION</div>
        <div class="insp-progress" data-prog><i></i></div>
        <div class="insp-note" data-note="prog"></div>`),r+='<div class="insp-section-title">CONVEYOR FLOWS</div><div class="insp-flows" data-flows></div>',r}_buildInspectorActions(t){if(t.id==="hub")return"";const e=Jt[t.type];let i="";return e?.output&&(i+='<button class="insp-btn primary" type="button" data-action="link"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 14.5 14.5 9.5"/><path d="M7.5 10.5 5 13a3.5 3.5 0 0 0 5 5l2.5-2.5"/><path d="M16.5 13.5 19 11a3.5 3.5 0 0 0-5-5l-2.5 2.5"/></svg>LINK OUTPUT</button>'),i+='<button class="insp-btn danger" type="button" data-action="demolish"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9.5 7V4h5v3M6 7l1 13h10l1-13M10 11v5.5M14 11v5.5"/></svg>RECYCLE</button>',i}refreshInspector(t=!1){const e=this.selectedDevice;if(!e)return;const i=this.game,s=i.state;if(e.id!=="hub"&&i.machineById(e.id)!==e){this.closeInspector();return}const r=this._inspSignature(e);if(t||r!==this._inspSig){this._inspSig=r;const _={hub:"ORBITAL INFRASTRUCTURE",pole:"POWER GRID",storage:"LOGISTICS"};mt("#insp-kicker").textContent=_[e.type]||"PRODUCTION STRUCTURE",mt("#insp-title").textContent=e.type==="hub"?"HUB ELEVATOR":Jt[e.type].name;const g=t?0:this.inspBody.scrollTop;this.inspBody.innerHTML=this._buildInspectorBody(e),this.inspActions.innerHTML=this._buildInspectorActions(e),this.inspBody.scrollTop=g,this._inspFlows=null}const o=Bv[e.status]||["IDLE",""],a=mt("#insp-status-dot");a.className=o[1]||"";const l=mt("#insp-status");l.textContent!==o[0]&&(l.textContent=o[0]);const c=i.power||{draw:0,capacity:120,consumers:[]};let u;e.type==="hub"?u=`GRID ${Math.round(c.draw)} / ${c.capacity} MW`:e.type==="storage"?u="NO POWER NEEDED":e.type==="pole"?u=e.powered?"RELAY ONLINE":"OUT OF RANGE":u=e.powered?`${e.power} MW`:`OFFLINE · ${e.power} MW`;const h=mt("#insp-power");h.textContent!==u&&(h.textContent=u);const f=Hv(e.inputs||{});if(this.inspBody.querySelectorAll('[data-buffer-group="inputs"] [data-buffer-item]').forEach(_=>{const g=_.dataset.bufferItem,p=e.inputs[g]||0,x=_.querySelector(".buffer-count");x.textContent!==String(p)&&(x.textContent=p);const y=p>=Jl||f>=Mo,v=i.count(g)>0;_.querySelectorAll(".feed-btn").forEach(E=>{E.disabled=y||!v})}),this.inspBody.querySelectorAll('[data-buffer-group="outputs"] [data-buffer-item]').forEach(_=>{const g=e.output[_.dataset.bufferItem]||0,p=_.querySelector(".buffer-count");p.textContent!==String(g)&&(p.textContent=g)}),this.inspBody.querySelectorAll('[data-buffer-group="storage"] [data-buffer-item]').forEach(_=>{const g=e.output[_.dataset.bufferItem]||0,p=_.querySelector(".buffer-count");p.textContent!==String(g)&&(p.textContent=g)}),this.inspBody.querySelectorAll('[data-buffer-group="hub"] [data-buffer-item]').forEach(_=>{const g=s.hubDelivered[_.dataset.bufferItem]||0,p=_.querySelector(".buffer-count");p.textContent!==String(g)&&(p.textContent=g)}),e.type==="hub"){const _=sn[sn.length-1].target,g=s.hubDelivered.smart_plating||0,p=this.inspBody.querySelector("[data-ship-count]");p&&(p.textContent=g);const x=this.inspBody.querySelector("[data-ship-prog] i");x&&(x.style.width=`${Math.min(100,g/_*100)}%`);const y=this.inspBody.querySelector("[data-ship-note]");if(y){const v=Math.max(0,_-g);let E;s.freeplay?E="Phase I complete. Keep shipping parts to orbit — the elevator is running at full strength.":v>0?E=`Link an output machine to the HUB input dock on its south side. ${v} more Smart Plating needed to complete Phase I.`:E="Smart Plating received. Orbital insertion in progress…",y.textContent!==E&&(y.textContent=E)}}if(e.type==="pole"){const _=this.inspBody.querySelector("[data-pole-note]");if(_){const p=e.powered?"ONLINE — extending the HUB power grid by 13 m. Chain poles within 13 m of each other.":"OFFLINE — move within 13 m of a powered pole or 17 m of the HUB to join the grid.";_.textContent!==p&&(_.textContent=p)}const g=this.inspBody.querySelector("[data-pole-grid]");if(g){const p=c.consumers.filter(y=>y._powerSource).length,x=`${Math.round(c.draw)} / ${c.capacity} MW drawn · ${p} / ${c.consumers.length} machines connected.`;g.textContent!==x&&(g.textContent=x)}}const d=this.inspBody.querySelector("[data-prog]");if(d){const _=d.querySelector("i"),g=this.inspBody.querySelector('[data-note="prog"]');let p=0,x="";if(e.type==="miner"){const y=i.nodeById(e.nodeId);p=ya((e.progress||0)/1.9,0,1),e.status==="no_power"||e.status==="low_power"?x="No power — stay within 17 m of the HUB or place a powered Power Pole nearby.":e.status==="output_full"?x="Output buffer full — connect a conveyor to keep the Miner running.":y?x=`Mining ${he[y.type].name} · ${y.purity} node · next ore in ${Math.max(0,1.9-(e.progress||0)).toFixed(1)} s`:x="No resource node assigned. Recycle the Miner and place it on a glowing resource node."}else{let y=null;if(e.type==="smelter"?y=e.crafting?rn("smelter",e.recipeId):Ph(e)||kn[0]:y=rn(e.type,e.recipeId),y){p=e.crafting?ya((e.progress||0)/y.time,0,1):0;const v=Object.entries(y.in).map(([T,C])=>`${C} ${he[T]?.name||T}`).join(" + "),E=Object.entries(y.out).map(([T,C])=>`${C} ${he[T]?.name||T}`).join(" + ");e.status==="no_power"||e.status==="low_power"?x="No power — connect within 17 m of the HUB or 13 m of a powered Power Pole.":e.status==="output_full"?x="Output buffer full — link a conveyor or clear space in the output buffer.":e.crafting?x=`${y.name}: ${v} → ${E} · ${Math.round(p*100)}%`:e.status==="wrong_input"?x=e.type==="smelter"?"Holding ore that cannot be smelted right now — check the input buffer.":`${y.name} needs ${v}. Feed it by hand below or link a conveyor.`:x=e.type==="smelter"?"Auto-smelts Iron Ore, Copper Ore or Limestone. Feed the input buffer or link a conveyor.":`${y.name} needs ${v} → ${E}. Feed it by hand below or link a conveyor.`}}_&&(_.style.width=`${(p*100).toFixed(1)}%`),g&&g.textContent!==x&&(g.textContent=x)}const m=this.inspBody.querySelector("[data-flows]");if(m){const _=i.state.belts.filter(x=>x.sourceId===e.id),g=i.state.belts.filter(x=>x.targetId===e.id);let p="";for(const x of _){const y=i.machineById(x.targetId);p+=`<span><b>OUT →</b> ${y?y.id==="hub"?"HUB":Jt[y.type].short:"—"}${x.items.length?` · ${x.items.length} on belt`:""}</span>`}for(const x of g){const y=i.machineById(x.sourceId);p+=`<span><b>IN ←</b> ${y?Jt[y.type].short:"—"}${x.items.length?` · ${x.items.length} on belt`:""}</span>`}p||(p="<span>No conveyor links yet.</span>"),p!==this._inspFlows&&(this._inspFlows=p,m.innerHTML=p)}}_ensureLabel(t,e){let i=this.labelEls.get(t);return i||(i=document.createElement("div"),i.className=`world-label ${e}`,i.innerHTML='<span class="wl-pill"><i class="wl-dot"></i><span class="wl-name"></span><span class="wl-sub"></span><span class="wl-status"></span></span>',i.style.display="none",i._sig="",this.labelLayer.appendChild(i),this.labelEls.set(t,i)),i}_setLabelText(t,e,i,s,r){const o=`${e}|${i}|${s}|${r||""}`;if(t._sig===o)return;t._sig=o,t.querySelector(".wl-name").textContent=e;const a=t.querySelector(".wl-sub");a.textContent=i||"",a.style.display=i?"":"none";const l=t.querySelector(".wl-status");l.textContent=s||"",l.style.display=s?"":"none",r&&t.style.setProperty("--c",r)}_placeLabel(t,e,i,s,r,o){const a=this.camera;if(!a){t.style.display="none";return}const l=e-a.position.x,c=i-a.position.y,u=s-a.position.z;if(l*l+c*c+u*u>3025){t.style.display="none";return}const h=this._v;if(h.set(e,i,s),h.project(a),h.z<-1||h.z>1||h.x<-1.15||h.x>1.15||h.y<-1.15||h.y>1.15){t.style.display="none";return}const f=(h.x*.5+.5)*r,d=(-h.y*.5+.5)*o;t.style.transform=`translate3d(${f.toFixed(1)}px, ${d.toFixed(1)}px, 0) translate(-50%, -100%)`,t.style.display!=="inline-flex"&&(t.style.display="inline-flex")}updateWorldLabels(){const t=this.game;if(!this.labelLayer)return;if(!(t.started&&this.camera&&!this.sheet&&!this.victoryOpen)){for(const a of this.labelEls.values())a.style.display!=="none"&&(a.style.display="none");return}const i=window.innerWidth,s=window.innerHeight,r=new Set,o=t.mode==="build"&&t.ghostPlan?.node?t.ghostPlan.node.id:null;for(const a of t.world.nodes){const l=`node:${a.id}`;r.add(l);const c=this._ensureLabel(l,"node");if(t.nodeOccupied(a)){c.style.display!=="none"&&(c.style.display="none");continue}const u=he[a.type];u&&(this._setLabelText(c,u.name.toUpperCase(),(a.purity||"").toUpperCase(),"",Au[a.type]||u.color),c.classList.toggle("target",a.id===o),this._placeLabel(c,a.x,a.y+3.45,a.z,i,s))}for(const a of t.state.buildings){const l=`b:${a.id}`;r.add(l);const c=this._ensureLabel(l,"bld"),u=Jt[a.type];if(!u)continue;const h=zv[a.status]||"";c.classList.toggle("warn",Vv.has(a.status)),c.classList.toggle("idle",a.status==="idle"||a.status==="no_input"||a.status==="storage");let f="#ffb05e",d=u.short;if(a.type==="miner"){const _=t.nodeById(a.nodeId);_&&(f=Au[_.type]||"#7fdcff",d=`MINER · ${he[_.type]?.short||""}`)}this._setLabelText(c,d,"",h,f);const m=kv[a.type]||3.6;this._placeLabel(c,a.x,a.y+m,a.z,i,s)}{const l=this._ensureLabel("hub","bld hubdeliver");t.mode==="build"&&t.state.tool==="conveyor"?(r.add("hub"),this._setLabelText(l,"HUB","DELIVERY DOCK","","#7bf29a"),l.classList.toggle("target",!!t.linkSource),this._placeLabel(l,t.hub.x,t.hub.y+6.6,t.hub.z,i,s)):l.style.display!=="none"&&(l.style.display="none")}for(const[a,l]of[...this.labelEls])!r.has(a)&&a!=="hub"&&(l.remove(),this.labelEls.delete(a))}}class Wv{constructor(){this.ctx=null,this.master=null,this.ambientGain=null,this.muted=!1;try{this.muted=localStorage.getItem("satisfy-muted")==="1"}catch{}this.ambientStarted=!1}unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(t)try{this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.42,this.master.connect(this.ctx.destination),this.startAmbient()}catch{this.ctx=null}}startAmbient(){if(!this.ctx||this.ambientStarted)return;this.ambientStarted=!0;const t=this.ctx,e=t.createGain();e.gain.value=0,e.connect(this.master),e.gain.linearRampToValueAtTime(.55,t.currentTime+3),this.ambientGain=e;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=420,i.Q.value=.6,i.connect(e),[55,82.4,110,164.8].forEach((d,m)=>{const _=t.createOscillator();_.type=m%2?"triangle":"sine",_.frequency.value=d;const g=t.createGain();g.gain.value=[.11,.07,.055,.03][m];const p=t.createOscillator();p.frequency.value=.05+m*.023;const x=t.createGain();x.gain.value=g.gain.value*.55,p.connect(x),x.connect(g.gain),_.connect(g),g.connect(i),_.start(),p.start()});const r=t.sampleRate*4,o=t.createBuffer(1,r,t.sampleRate),a=o.getChannelData(0);for(let d=0;d<r;d++)a[d]=Math.random()*2-1;const l=t.createBufferSource();l.buffer=o,l.loop=!0;const c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=520,c.Q.value=.7;const u=t.createGain();u.gain.value=.035,l.connect(c),c.connect(u),u.connect(e),l.start();const h=[329.6,392,493.9,659.3,587.3,493.9,392,293.7];let f=0;this.motif=setInterval(()=>{if(this.muted||!this.ctx||this.ctx.state!=="running")return;if(Math.random()<.35){f++;return}const d=h[f%h.length];f++;const m=t.createOscillator();m.type="sine",m.frequency.value=d;const _=t.createGain();_.gain.value=0;const g=t.currentTime;_.gain.linearRampToValueAtTime(.028,g+.25),_.gain.exponentialRampToValueAtTime(1e-4,g+2.2),m.connect(_),_.connect(this.ambientGain),m.start(g),m.stop(g+2.4)},2400)}setMuted(t){this.muted=!!t;try{localStorage.setItem("satisfy-muted",this.muted?"1":"0")}catch{}this.master&&this.ctx&&(this.master.gain.cancelScheduledValues(this.ctx.currentTime),this.master.gain.linearRampToValueAtTime(this.muted?0:.42,this.ctx.currentTime+.15))}toggleMute(){return this.setMuted(!this.muted),this.muted}tone(t,e,{type:i="sine",gain:s=.12,delay:r=0,freqEnd:o=null,attack:a=.008}={}){if(!this.ctx||this.muted)return;const l=this.ctx,c=l.currentTime+r,u=l.createOscillator();u.type=i,u.frequency.setValueAtTime(t,c),o&&u.frequency.exponentialRampToValueAtTime(Math.max(20,o),c+e);const h=l.createGain();h.gain.setValueAtTime(1e-4,c),h.gain.exponentialRampToValueAtTime(s,c+a),h.gain.exponentialRampToValueAtTime(1e-4,c+e),u.connect(h),h.connect(this.master),u.start(c),u.stop(c+e+.03)}noiseBurst(t,{gain:e=.12,delay:i=0,freq:s=900,q:r=.8,type:o="bandpass"}={}){if(!this.ctx||this.muted)return;const a=this.ctx,l=a.currentTime+i,c=Math.max(.05,t)*a.sampleRate,u=a.createBuffer(1,Math.ceil(c),a.sampleRate),h=u.getChannelData(0);for(let _=0;_<c;_++)h[_]=(Math.random()*2-1)*(1-_/c);const f=a.createBufferSource();f.buffer=u;const d=a.createBiquadFilter();d.type=o,d.frequency.value=s,d.Q.value=r;const m=a.createGain();m.gain.value=e,f.connect(d),d.connect(m),m.connect(this.master),f.start(l)}play(t){if(!(!this.ctx||this.muted))switch(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),t){case"click":this.tone(620,.05,{type:"triangle",gain:.07,freqEnd:760});break;case"select":this.tone(440,.07,{type:"triangle",gain:.08,freqEnd:660});break;case"open":this.tone(300,.1,{type:"triangle",gain:.09,freqEnd:480}),this.tone(600,.12,{type:"sine",gain:.06,delay:.06,freqEnd:900});break;case"close":this.tone(480,.1,{type:"triangle",gain:.08,freqEnd:260});break;case"rotate":this.tone(330,.045,{type:"square",gain:.045,freqEnd:240});break;case"place":this.tone(96,.22,{type:"sine",gain:.32,freqEnd:46}),this.noiseBurst(.16,{gain:.14,freq:700,q:.6}),this.tone(740,.1,{type:"triangle",gain:.07,delay:.04,freqEnd:1080}),this.tone(1110,.14,{type:"sine",gain:.045,delay:.1});break;case"belt":for(let e=0;e<4;e++)this.tone(180+e*22,.05,{type:"square",gain:.045,delay:e*.055});this.tone(523,.14,{type:"triangle",gain:.07,delay:.24});break;case"link":this.tone(660,.12,{type:"sine",gain:.1}),this.tone(880,.16,{type:"sine",gain:.09,delay:.08}),this.tone(1320,.2,{type:"sine",gain:.06,delay:.16});break;case"error":this.tone(160,.11,{type:"sawtooth",gain:.07}),this.tone(120,.16,{type:"sawtooth",gain:.07,delay:.1});break;case"feed":this.tone(420,.06,{type:"triangle",gain:.08,freqEnd:560});break;case"recipe":this.tone(500,.05,{type:"triangle",gain:.07}),this.tone(700,.07,{type:"triangle",gain:.06,delay:.05});break;case"delivery":this.tone(659,.18,{type:"sine",gain:.11}),this.tone(988,.26,{type:"sine",gain:.085,delay:.09}),this.noiseBurst(.25,{gain:.05,freq:2600,q:2});break;case"demolish":this.noiseBurst(.3,{gain:.2,freq:420,q:.5}),this.tone(170,.28,{type:"sawtooth",gain:.11,freqEnd:52});break;case"refund":this.tone(880,.08,{type:"triangle",gain:.07}),this.tone(1175,.12,{type:"triangle",gain:.06,delay:.06});break;case"jump":this.tone(290,.13,{type:"sine",gain:.1,freqEnd:560}),this.noiseBurst(.12,{gain:.045,freq:1800,q:1});break;case"land":this.tone(90,.1,{type:"sine",gain:.16,freqEnd:55}),this.noiseBurst(.08,{gain:.06,freq:500});break;case"objective":{[523.25,659.25,783.99,1046.5].forEach((i,s)=>this.tone(i,.3,{type:"triangle",gain:.09,delay:s*.09})),this.tone(261.6,.55,{type:"sine",gain:.07,delay:.27});break}case"victory":{[392,523.25,659.25,783.99,1046.5,1318.5].forEach((i,s)=>{this.tone(i,.5,{type:"triangle",gain:.1,delay:s*.12}),this.tone(i/2,.55,{type:"sine",gain:.07,delay:s*.12})}),this.noiseBurst(1.2,{gain:.06,freq:1200,q:.4,delay:.1}),this.tone(130.8,1.6,{type:"sine",gain:.12,delay:.5});break}}}}const Tn=document.getElementById("scene");let un;try{un=new T_({canvas:Tn,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch(n){console.error("WebGL unavailable",n);const t=document.getElementById("start-foot");throw t&&(t.textContent="WEBGL UNAVAILABLE — ENABLE HARDWARE ACCELERATION"),n}un.setClearColor(9421538,1);un.shadowMap.enabled=!0;un.shadowMap.type=Iu;un.toneMapping=El;un.toneMappingExposure=1.02;un.outputColorSpace=Xe;let To=!1;try{const n=un.getContext(),t=n.getExtension("WEBGL_debug_renderer_info"),e=String(t?n.getParameter(t.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER)||"");To=/swiftshader|llvmpipe|software|basic render/i.test(e)}catch{}const Xv=window.matchMedia?.("(pointer: coarse)")?.matches||!1,Ao=new Yf,ue=new Sn(56,1,.1,1100),Ql=sv(Ao,un,{lowPower:To}),Ue=new Dh({scene:Ao,world:Ql,camera:ue,domElement:Tn}),ar=new Wv,Ne=new Gv({game:Ue,audio:ar});Ne.camera=ue;Ne.init();const Pe={composer:null,bloom:null,renderPass:null,outputPass:null,pixelRatio:1,quality:1};function Uh(){const n=window.devicePixelRatio||1;return To?.8:Xv?Math.min(n,1.5):Math.min(n,2)}{const n=Uh(),t=new En(1,1,{type:Hn,samples:To?0:n>1.5?2:4});Pe.pixelRatio=n,Pe.composer=new L_(un,t),Pe.composer.setPixelRatio(n),Pe.renderPass=new D_(Ao,ue),Pe.bloom=new bs(new st(window.innerWidth,window.innerHeight),.36,.55,.92),Pe.outputPass=new N_,Pe.composer.addPass(Pe.renderPass),Pe.composer.addPass(Pe.bloom),Pe.composer.addPass(Pe.outputPass)}function Is(){const n=Math.max(1,window.innerWidth),t=Math.max(1,window.innerHeight),e=Math.max(.5,Uh()*(Pe.quality<1?.72:1));Pe.pixelRatio=e,un.setPixelRatio(e),un.setSize(n,t,!1),Pe.composer.setPixelRatio(e),Pe.composer.setSize(n,t),Sl=ue.aspect<.72?70:ue.aspect<1.05?62:54,ue.aspect=n/t,ue.updateProjectionMatrix()}let Sl=56;Is();window.addEventListener("resize",Is);window.addEventListener("orientationchange",()=>window.setTimeout(Is,120));window.visualViewport&&window.visualViewport.addEventListener("resize",Is);window.addEventListener("pageshow",Is);function qv(){if(!window.matchMedia?.("(pointer: coarse)").matches)return;const n=()=>{try{const t=window.screen?.orientation?.lock?.("landscape");t&&t.catch&&t.catch(()=>{})}catch{}};try{const t=document.documentElement;if(!document.fullscreenElement&&t.requestFullscreen){const e=t.requestFullscreen({navigationUI:"hide"});e&&e.then?e.then(n).catch(n):n()}else n()}catch{n()}}document.getElementById("start-btn")?.addEventListener("click",qv);const Ot={yaw:0,lookPitch:0,buildPitch:.9,tx:0,ty:3.4,tz:0,exploreZoom:1,buildZoom:1,booted:!1,mode:"intro",bobPhase:0},Cu=1.68,ni=new R,Qn=new R,Oi=(n,t,e)=>Math.max(t,Math.min(e,n));function $v(n){const t=.8+n*.02+Math.sin(n*.06)*.12,e=16.5,i=Math.sin(t)*e,s=Math.cos(t)*e,r=Be(i,s),o=Math.max(r+3.4,6.4)+Math.sin(n*.32)*.2;ue.position.set(i,o,s);const a=ue.aspect>1.05?4.4:0,l=Math.cos(t),c=-Math.sin(t);ni.set(-l*a,3.4,-c*a),ue.lookAt(ni),Ot.tx=ni.x,Ot.ty=ni.y,Ot.tz=ni.z,Ot.mode="intro"}function Yv(n,t){if(!Ne.started){$v(t);return}const e=Ot.mode,i=Ue,s=i.mode!=="build",r=Math.sin(Ot.yaw),o=-Math.cos(Ot.yaw);if(s){const x=i.player,y=x.grounded?Math.min(1,(x.speed||0)/5.5):0;Ot.bobPhase+=n*(6.4+y*5.8)*y;const v=Math.sin(Ot.bobPhase*2)*.034*y,E=Math.cos(Ot.bobPhase)*.024*y,T=Math.cos(Ot.yaw),C=Math.sin(Ot.yaw);if(Qn.set(x.x+T*E,x.y+Cu+v,x.z+C*E),!Ot.booted||e==="intro")Ot.booted=!0,ue.position.copy(Qn);else{const I=1-Math.exp(-n*(e==="explore"?24:9));ue.position.lerp(Qn,I)}Ot.mode="explore",Ot.lookPitch=Oi(Ot.lookPitch,-.72,.85);const D=Math.cos(Ot.lookPitch),b=Math.sin(Ot.lookPitch);ni.set(ue.position.x+r*D,ue.position.y+b,ue.position.z+o*D);const S=Sl*Ot.exploreZoom;Math.abs(ue.fov-S)>.01&&(ue.fov+=(S-ue.fov)*(1-Math.exp(-n*10)),ue.updateProjectionMatrix()),ue.lookAt(ni);return}const a=i.cursor,l=a.x,c=i.heightAt(a.x,a.z)+.9,u=a.z,h=(ue.aspect<.72?25:ue.aspect<1.1?23:21)*Ot.buildZoom;Ot.booted||(Ot.booted=!0),e!=="build"&&(Ot.tx=i.player.x,Ot.ty=i.player.y+Cu*.7,Ot.tz=i.player.z,Ot.dist=7.5,Ot.buildPitch=.68),Ot.mode="build";const f=1-Math.exp(-n*6.5);Ot.tx+=(l-Ot.tx)*f,Ot.ty+=(c-Ot.ty)*f,Ot.tz+=(u-Ot.tz)*f,Ot.dist+=(h-Ot.dist)*(1-Math.exp(-n*5.5));const d=Oi(Ot.buildPitch,.42,1.32),m=Math.cos(d),_=Math.sin(d);ni.set(Ot.tx,Ot.ty,Ot.tz),Qn.set(Ot.tx-r*Ot.dist*m,Ot.ty+Ot.dist*_,Ot.tz-o*Ot.dist*m);const g=Be(Qn.x,Qn.z)+.55;Qn.y<g&&(Qn.y=g),ue.position.lerp(Qn,1-Math.exp(-n*(e==="build"?8.5:5.5)));const p=Sl;Math.abs(ue.fov-p)>.01&&(ue.fov+=(p-ue.fov)*(1-Math.exp(-n*10)),ue.updateProjectionMatrix()),ue.lookAt(ni)}const Mn=new Set,jv=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);function Kv(n){if(!n)return!1;const t=n.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||n.isContentEditable}window.addEventListener("pointerdown",()=>ar.unlock(),{passive:!0});window.addEventListener("keydown",n=>{if(Kv(n.target))return;ar.unlock();const t=n.code;if(t==="Escape"){if(Ne.handleEscape()){n.preventDefault();return}Ne.started&&Ue.mode==="build"&&(Ue.enterExplore(),n.preventDefault());return}if(!Ne.started){t==="Enter"&&(Ne.startGame(),n.preventDefault());return}if(!Ne.isBlocked()){if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(t)&&n.preventDefault(),document.activeElement&&document.activeElement.tagName==="BUTTON")try{document.activeElement.blur()}catch{}if(t==="KeyB"){if(n.repeat)return;Ue.mode==="build"?Ue.enterExplore():Ue.enterBuild()}else if(t==="KeyR"){if(n.repeat)return;Ue.mode==="build"&&Ue.rotateGhost()}else if(t==="KeyF"){if(n.repeat)return;Ue.mode==="build"&&Ue.placeGhost()}else if(t==="Space"||t==="KeyJ"){if(n.repeat)return;Ue.jumpPlayer()}else t==="KeyQ"?Ot.yaw+=.13:t==="KeyE"&&(Ot.yaw-=.13);(jv.has(t)||t==="Space")&&Mn.add(t)}});window.addEventListener("keyup",n=>{Mn.delete(n.code)});window.addEventListener("blur",()=>Mn.clear());document.addEventListener("visibilitychange",()=>{document.hidden&&Mn.clear()});const we={id:null,lastX:0,lastY:0,startX:0,startY:0,moved:!1,t0:0};Tn.addEventListener("pointerdown",n=>{if(ar.unlock(),!(!Ne.started||Ne.isBlocked())&&we.id===null&&!(n.pointerType==="mouse"&&n.button!==0)){we.id=n.pointerId,we.lastX=we.startX=n.clientX,we.lastY=we.startY=n.clientY,we.moved=!1,we.t0=performance.now();try{Tn.setPointerCapture(n.pointerId)}catch{}}});Tn.addEventListener("pointermove",n=>{if(n.pointerId!==we.id)return;const t=n.clientX-we.lastX,e=n.clientY-we.lastY;if(we.lastX=n.clientX,we.lastY=n.clientY,!we.moved&&Math.hypot(n.clientX-we.startX,n.clientY-we.startY)>7&&(we.moved=!0),!we.moved)return;const i=n.pointerType==="mouse"?.0042:.0058;Ot.yaw-=t*i,Ue.mode==="build"?Ot.buildPitch=Oi(Ot.buildPitch-e*.0035,.48,1.3):Ot.lookPitch=Oi(Ot.lookPitch-e*.0035,-.72,.85),n.preventDefault()});function Nh(n){if(n.pointerId!==we.id)return;const t=!we.moved&&performance.now()-we.t0<600,e=n.clientX,i=n.clientY;we.id=null;try{Tn.releasePointerCapture(n.pointerId)}catch{}t&&n.type==="pointerup"&&Ne.started&&!Ne.isBlocked()&&Ue.handleTap(e,i)}Tn.addEventListener("pointerup",Nh);Tn.addEventListener("pointercancel",Nh);Tn.addEventListener("lostpointercapture",n=>{n.pointerId===we.id&&(we.id=null)});Tn.addEventListener("wheel",n=>{if(!Ne.started||Ne.isBlocked())return;n.preventDefault();const t=Math.exp(Oi(n.deltaY,-140,140)*.0012);Ue.mode==="build"?Ot.buildZoom=Oi(Ot.buildZoom*t,.62,1.35):Ot.exploreZoom=Oi(Ot.exploreZoom*t,.78,1.3)},{passive:!1});Tn.addEventListener("contextmenu",n=>n.preventDefault());Tn.addEventListener("webglcontextlost",n=>n.preventDefault());let Ru=performance.now(),us=0,eo=0,Ma=0;function Zv(n){const t=typeof n=="number"?n:performance.now();let e=(t-Ru)/1e3,i=e;if(Ru=t,i>0||(i=.016),i>.05&&(i=.05),us+=i,us>2.5&&e>0&&e<.5&&(eo+=e,Ma++,eo>3.5&&(Ma/eo<26&&Pe.quality>0&&(Pe.quality=Math.max(0,Pe.quality-1),Pe.quality===0&&(Pe.bloom.strength=0),Is()),eo=0,Ma=0)),!Ne.started||Ne.isBlocked())Ue.updateAmbient(i,us);else{let r=Ne.joy.x,o=Ne.joy.y;(Mn.has("KeyD")||Mn.has("ArrowRight"))&&(r+=1),(Mn.has("KeyA")||Mn.has("ArrowLeft"))&&(r-=1),(Mn.has("KeyW")||Mn.has("ArrowUp"))&&(o+=1),(Mn.has("KeyS")||Mn.has("ArrowDown"))&&(o-=1),Ue.mode==="build"?Ue.updateBuildCursor(i,r,o,Ot.yaw):Ue.updatePlayer(i,r,o,Ot.yaw,us),Ue.update(i)}Yv(i,us),Ql.update(i,us,ue),Ne.started&&Ne.updateWorldLabels(),Pe.composer.render()}un.setAnimationLoop(Zv);window.__satisfy={game:Ue,ui:Ne,audio:ar,camera:ue,renderer:un,world:Ql,cam:Ot,scene:Ao,post:Pe};
