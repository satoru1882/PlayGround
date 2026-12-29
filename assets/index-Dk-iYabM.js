(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Ll="180",Ku=0,mc=1,Zu=2,Dl=1,Ul=2,ti=3,_i=0,ln=1,ke=2,ii=0,ps=1,gn=2,gc=3,_c=4,Ju=5,Li=100,Qu=101,td=102,ed=103,nd=104,id=200,sd=201,rd=202,od=203,La=204,Da=205,ad=206,ld=207,cd=208,hd=209,ud=210,dd=211,fd=212,pd=213,md=214,Ua=0,Na=1,Oa=2,vs=3,Fa=4,Ba=5,za=6,ka=7,Bh=0,gd=1,_d=2,mi=0,zh=1,kh=2,Hh=3,Nl=4,Vh=5,Gh=6,Wh=7,Xh=300,xs=301,ys=302,Mo=303,Ha=304,Uo=306,So=1e3,Ni=1001,Va=1002,_n=1003,vd=1004,xr=1005,Fn=1006,Ho=1007,Oi=1008,Vn=1009,qh=1010,$h=1011,tr=1012,Ol=1013,zi=1014,Bn=1015,Hn=1016,Fl=1017,Bl=1018,er=1020,Yh=35902,jh=35899,Kh=1021,Zh=1022,In=1023,nr=1026,ir=1027,zl=1028,kl=1029,Jh=1030,Hl=1031,Vl=1033,uo=33776,fo=33777,po=33778,mo=33779,Ga=35840,Wa=35841,Xa=35842,qa=35843,$a=36196,Ya=37492,ja=37496,Ka=37808,Za=37809,Ja=37810,Qa=37811,tl=37812,el=37813,nl=37814,il=37815,sl=37816,rl=37817,ol=37818,al=37819,ll=37820,cl=37821,hl=36492,ul=36494,dl=36495,fl=36283,pl=36284,ml=36285,gl=36286,xd=3200,yd=3201,Qh=0,Md=1,ei="",$e="srgb",Ms="srgb-linear",bo="linear",pe="srgb",$i=7680,vc=519,Sd=512,bd=513,Ed=514,tu=515,wd=516,Td=517,Ad=518,Cd=519,_l=35044,xc="300 es",zn=2e3,Eo=2001;class Ts{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vo=Math.PI/180,vl=180/Math.PI;function si(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]).toLowerCase()}function se(n,t,e){return Math.max(t,Math.min(e,n))}function Rd(n,t){return(n%t+t)%t}function Go(n,t,e){return(1-e)*n+e*t}function On(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ve(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class nt{constructor(t=0,e=0){nt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vi{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const d=r[o+0],f=r[o+1],p=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==p){let g=1-a;const m=l*d+c*f+h*p+u*_,x=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const E=Math.sqrt(y),T=Math.atan2(E,m*x);g=Math.sin(g*T)/E,a=Math.sin(a*T)/E}const v=a*x;if(l=l*g+d*v,c=c*g+f*v,h=h*g+p*v,u=u*g+_*v,g===1-a){const E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){const f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,i=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Wo.copy(this).projectOnVector(t),this.sub(Wo)}reflect(t){return this.sub(Wo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Wo=new R,yc=new Vi;class ne{constructor(t,e,i,s,r,o,a,l,c){ne.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],_=s[0],g=s[3],m=s[6],x=s[1],y=s[4],v=s[7],E=s[2],T=s[5],C=s[8];return r[0]=o*_+a*x+l*E,r[3]=o*g+a*y+l*T,r[6]=o*m+a*v+l*C,r[1]=c*_+h*x+u*E,r[4]=c*g+h*y+u*T,r[7]=c*m+h*v+u*C,r[2]=d*_+f*x+p*E,r[5]=d*g+f*y+p*T,r[8]=d*m+f*v+p*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=e*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Xo.makeScale(t,e)),this}rotate(t){return this.premultiply(Xo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Xo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Xo=new ne;function eu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function wo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Pd(){const n=wo("canvas");return n.style.display="block",n}const Mc={};function sr(n){n in Mc||(Mc[n]=!0,console.warn(n))}function Id(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const Sc=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bc=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ld(){const n={enabled:!0,workingColorSpace:Ms,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pe&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ei?bo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return sr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return sr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ms]:{primaries:t,whitePoint:i,transfer:bo,toXYZ:Sc,fromXYZ:bc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:i,transfer:pe,toXYZ:Sc,fromXYZ:bc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),n}const le=Ld();function ri(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ms(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Yi;class Dd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Yi===void 0&&(Yi=wo("canvas")),Yi.width=t.width,Yi.height=t.height;const s=Yi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Yi}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=wo("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ri(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ri(e[i]/255)*255):e[i]=ri(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ud=0;class Gl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=si(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qo(s[o].image)):r.push(qo(s[o]))}else r=qo(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function qo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Dd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Nd=0;const $o=new R;class tn extends Ts{constructor(t=tn.DEFAULT_IMAGE,e=tn.DEFAULT_MAPPING,i=Ni,s=Ni,r=Fn,o=Oi,a=In,l=Vn,c=tn.DEFAULT_ANISOTROPY,h=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=si(),this.name="",this.source=new Gl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize($o).x}get height(){return this.source.getSize($o).y}get depth(){return this.source.getSize($o).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case So:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case Va:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case So:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case Va:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Xh;tn.DEFAULT_ANISOTROPY=1;class Ue{constructor(t=0,e=0,i=0,s=1){Ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,v=(f+1)/2,E=(m+1)/2,T=(h+d)/4,C=(u+_)/4,I=(p+g)/4;return y>v&&y>E?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=T/i,r=C/i):v>E?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=T/s,r=I/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=C/r,s=I/r),this.set(i,s,r,e),this}let x=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(u-_)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Od extends Ts{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new tn(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Gl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wn extends Od{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class nu extends tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Fd extends tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gi{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Cn):Cn.fromBufferAttribute(r,o),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),yr.copy(i.boundingBox)),yr.applyMatrix4(t.matrixWorld),this.union(yr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ns),Mr.subVectors(this.max,Ns),ji.subVectors(t.a,Ns),Ki.subVectors(t.b,Ns),Zi.subVectors(t.c,Ns),li.subVectors(Ki,ji),ci.subVectors(Zi,Ki),Mi.subVectors(ji,Zi);let e=[0,-li.z,li.y,0,-ci.z,ci.y,0,-Mi.z,Mi.y,li.z,0,-li.x,ci.z,0,-ci.x,Mi.z,0,-Mi.x,-li.y,li.x,0,-ci.y,ci.x,0,-Mi.y,Mi.x,0];return!Yo(e,ji,Ki,Zi,Mr)||(e=[1,0,0,0,1,0,0,0,1],!Yo(e,ji,Ki,Zi,Mr))?!1:(Sr.crossVectors(li,ci),e=[Sr.x,Sr.y,Sr.z],Yo(e,ji,Ki,Zi,Mr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Yn=[new R,new R,new R,new R,new R,new R,new R,new R],Cn=new R,yr=new Gi,ji=new R,Ki=new R,Zi=new R,li=new R,ci=new R,Mi=new R,Ns=new R,Mr=new R,Sr=new R,Si=new R;function Yo(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Si.fromArray(n,r);const a=s.x*Math.abs(Si.x)+s.y*Math.abs(Si.y)+s.z*Math.abs(Si.z),l=t.dot(Si),c=e.dot(Si),h=i.dot(Si);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Bd=new Gi,Os=new R,jo=new R;class Wi{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Bd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Os.subVectors(t,this.center);const e=Os.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Os,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Os.copy(t.center).add(jo)),this.expandByPoint(Os.copy(t.center).sub(jo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const jn=new R,Ko=new R,br=new R,hi=new R,Zo=new R,Er=new R,Jo=new R;class No{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(jn.copy(this.origin).addScaledVector(this.direction,e),jn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ko.copy(t).add(e).multiplyScalar(.5),br.copy(e).sub(t).normalize(),hi.copy(this.origin).sub(Ko);const r=t.distanceTo(e)*.5,o=-this.direction.dot(br),a=hi.dot(this.direction),l=-hi.dot(br),c=hi.lengthSq(),h=Math.abs(1-o*o);let u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){const _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ko).addScaledVector(br,d),f}intersectSphere(t,e){jn.subVectors(t.center,this.origin);const i=jn.dot(this.direction),s=jn.dot(jn)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,jn)!==null}intersectTriangle(t,e,i,s,r){Zo.subVectors(e,t),Er.subVectors(i,t),Jo.crossVectors(Zo,Er);let o=this.direction.dot(Jo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hi.subVectors(this.origin,t);const l=a*this.direction.dot(Er.crossVectors(hi,Er));if(l<0)return null;const c=a*this.direction.dot(Zo.cross(hi));if(c<0||l+c>o)return null;const h=-a*hi.dot(Jo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ge{constructor(t,e,i,s,r,o,a,l,c,h,u,d,f,p,_,g){ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,f,p,_,g)}set(t,e,i,s,r,o,a,l,c,h,u,d,f,p,_,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ge().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Ji.setFromMatrixColumn(t,0).length(),r=1/Ji.setFromMatrixColumn(t,1).length(),o=1/Ji.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,p=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,p=c*h,_=c*u;e[0]=d+_*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,p=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,p=a*h,_=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-_*u}else if(t.order==="XZY"){const d=o*l,f=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zd,t,kd)}lookAt(t,e,i){const s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),ui.crossVectors(i,pn),ui.lengthSq()===0&&(Math.abs(i.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),ui.crossVectors(i,pn)),ui.normalize(),wr.crossVectors(pn,ui),s[0]=ui.x,s[4]=wr.x,s[8]=pn.x,s[1]=ui.y,s[5]=wr.y,s[9]=pn.y,s[2]=ui.z,s[6]=wr.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],_=i[6],g=i[10],m=i[14],x=i[3],y=i[7],v=i[11],E=i[15],T=s[0],C=s[4],I=s[8],b=s[12],S=s[1],D=s[5],F=s[9],G=s[13],K=s[2],W=s[6],q=s[10],N=s[14],P=s[3],V=s[7],Q=s[11],lt=s[15];return r[0]=o*T+a*S+l*K+c*P,r[4]=o*C+a*D+l*W+c*V,r[8]=o*I+a*F+l*q+c*Q,r[12]=o*b+a*G+l*N+c*lt,r[1]=h*T+u*S+d*K+f*P,r[5]=h*C+u*D+d*W+f*V,r[9]=h*I+u*F+d*q+f*Q,r[13]=h*b+u*G+d*N+f*lt,r[2]=p*T+_*S+g*K+m*P,r[6]=p*C+_*D+g*W+m*V,r[10]=p*I+_*F+g*q+m*Q,r[14]=p*b+_*G+g*N+m*lt,r[3]=x*T+y*S+v*K+E*P,r[7]=x*C+y*D+v*W+E*V,r[11]=x*I+y*F+v*q+E*Q,r[15]=x*b+y*G+v*N+E*lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],_=t[7],g=t[11],m=t[15];return p*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+_*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+g*(+e*c*u-e*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+m*(-s*a*h-e*l*u+e*a*d+s*o*u-i*o*d+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],_=t[13],g=t[14],m=t[15],x=u*g*c-_*d*c+_*l*f-a*g*f-u*l*m+a*d*m,y=p*d*c-h*g*c-p*l*f+o*g*f+h*l*m-o*d*m,v=h*_*c-p*u*c+p*a*f-o*_*f-h*a*m+o*u*m,E=p*u*l-h*_*l-p*a*d+o*_*d+h*a*g-o*u*g,T=e*x+i*y+s*v+r*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return t[0]=x*C,t[1]=(_*d*r-u*g*r-_*s*f+i*g*f+u*s*m-i*d*m)*C,t[2]=(a*g*r-_*l*r+_*s*c-i*g*c-a*s*m+i*l*m)*C,t[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*C,t[4]=y*C,t[5]=(h*g*r-p*d*r+p*s*f-e*g*f-h*s*m+e*d*m)*C,t[6]=(p*l*r-o*g*r-p*s*c+e*g*c+o*s*m-e*l*m)*C,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*C,t[8]=v*C,t[9]=(p*u*r-h*_*r-p*i*f+e*_*f+h*i*m-e*u*m)*C,t[10]=(o*_*r-p*a*r+p*i*c-e*_*c-o*i*m+e*a*m)*C,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*f-e*a*f)*C,t[12]=E*C,t[13]=(h*_*s-p*u*s+p*i*d-e*_*d-h*i*g+e*u*g)*C,t[14]=(p*a*s-o*_*s-p*i*l+e*_*l+o*i*g-e*a*g)*C,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*d+e*a*d)*C,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,_=o*h,g=o*u,m=a*u,x=l*c,y=l*h,v=l*u,E=i.x,T=i.y,C=i.z;return s[0]=(1-(_+m))*E,s[1]=(f+v)*E,s[2]=(p-y)*E,s[3]=0,s[4]=(f-v)*T,s[5]=(1-(d+m))*T,s[6]=(g+x)*T,s[7]=0,s[8]=(p+y)*C,s[9]=(g-x)*C,s[10]=(1-(d+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Ji.set(s[0],s[1],s[2]).length();const o=Ji.set(s[4],s[5],s[6]).length(),a=Ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Rn.copy(this);const c=1/r,h=1/o,u=1/a;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=u,Rn.elements[9]*=u,Rn.elements[10]*=u,e.setFromRotationMatrix(Rn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=zn,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s);let p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===zn)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Eo)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=zn,l=!1){const c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s);let p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===zn)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Eo)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ji=new R,Rn=new ge,zd=new R(0,0,0),kd=new R(1,1,1),ui=new R,wr=new R,pn=new R,Ec=new ge,wc=new Vi;class Gn{constructor(t=0,e=0,i=0,s=Gn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ec.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ec,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wc.setFromEuler(this),this.setFromQuaternion(wc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gn.DEFAULT_ORDER="XYZ";class Wl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Hd=0;const Tc=new R,Qi=new Vi,Kn=new ge,Tr=new R,Fs=new R,Vd=new R,Gd=new Vi,Ac=new R(1,0,0),Cc=new R(0,1,0),Rc=new R(0,0,1),Pc={type:"added"},Wd={type:"removed"},ts={type:"childadded",child:null},Qo={type:"childremoved",child:null};class Ce extends Ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ce.DEFAULT_UP.clone();const t=new R,e=new Gn,i=new Vi,s=new R(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new ne}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=Ce.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.premultiply(Qi),this}rotateX(t){return this.rotateOnAxis(Ac,t)}rotateY(t){return this.rotateOnAxis(Cc,t)}rotateZ(t){return this.rotateOnAxis(Rc,t)}translateOnAxis(t,e){return Tc.copy(t).applyQuaternion(this.quaternion),this.position.add(Tc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ac,t)}translateY(t){return this.translateOnAxis(Cc,t)}translateZ(t){return this.translateOnAxis(Rc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Tr.copy(t):Tr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(Fs,Tr,this.up):Kn.lookAt(Tr,Fs,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),Qi.setFromRotationMatrix(Kn),this.quaternion.premultiply(Qi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pc),ts.child=t,this.dispatchEvent(ts),ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wd),Qo.child=t,this.dispatchEvent(Qo),Qo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pc),ts.child=t,this.dispatchEvent(ts),ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,t,Vd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,Gd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Ce.DEFAULT_UP=new R(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Pn=new R,Zn=new R,ta=new R,Jn=new R,es=new R,ns=new R,Ic=new R,ea=new R,na=new R,ia=new R,sa=new Ue,ra=new Ue,oa=new Ue;class En{constructor(t=new R,e=new R,i=new R){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Pn.subVectors(t,e),s.cross(Pn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Pn.subVectors(s,e),Zn.subVectors(i,e),ta.subVectors(t,e);const o=Pn.dot(Pn),a=Pn.dot(Zn),l=Pn.dot(ta),c=Zn.dot(Zn),h=Zn.dot(ta),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Jn.x),l.addScaledVector(o,Jn.y),l.addScaledVector(a,Jn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return sa.setScalar(0),ra.setScalar(0),oa.setScalar(0),sa.fromBufferAttribute(t,e),ra.fromBufferAttribute(t,i),oa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(sa,r.x),o.addScaledVector(ra,r.y),o.addScaledVector(oa,r.z),o}static isFrontFacing(t,e,i,s){return Pn.subVectors(i,e),Zn.subVectors(t,e),Pn.cross(Zn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),Pn.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return En.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return En.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return En.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return En.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return En.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;es.subVectors(s,i),ns.subVectors(r,i),ea.subVectors(t,i);const l=es.dot(ea),c=ns.dot(ea);if(l<=0&&c<=0)return e.copy(i);na.subVectors(t,s);const h=es.dot(na),u=ns.dot(na);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(es,o);ia.subVectors(t,r);const f=es.dot(ia),p=ns.dot(ia);if(p>=0&&f<=p)return e.copy(r);const _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(ns,a);const g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Ic.subVectors(r,s),a=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(Ic,a);const m=1/(g+_+d);return o=_*m,a=d*m,e.copy(i).addScaledVector(es,o).addScaledVector(ns,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Ar={h:0,s:0,l:0};function aa(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Et{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=i,le.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=le.workingColorSpace){if(t=Rd(t,1),e=se(e,0,1),i=se(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=aa(o,r,t+1/3),this.g=aa(o,r,t),this.b=aa(o,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=$e){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){const i=iu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return le.workingToColorSpace(Je.copy(this),t),Math.round(se(Je.r*255,0,255))*65536+Math.round(se(Je.g*255,0,255))*256+Math.round(se(Je.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(Je.copy(this),e);const i=Je.r,s=Je.g,r=Je.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=$e){le.workingToColorSpace(Je.copy(this),t);const e=Je.r,i=Je.g,s=Je.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(Ar);const i=Go(di.h,Ar.h,e),s=Go(di.s,Ar.s,e),r=Go(di.l,Ar.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Je=new Et;Et.NAMES=iu;let Xd=0;class vi extends Ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=si(),this.name="",this.type="Material",this.blending=ps,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=La,this.blendDst=Da,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$i,this.stencilZFail=$i,this.stencilZPass=$i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ps&&(i.blending=this.blending),this.side!==_i&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==La&&(i.blendSrc=this.blendSrc),this.blendDst!==Da&&(i.blendDst=this.blendDst),this.blendEquation!==Li&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==vs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$i&&(i.stencilFail=this.stencilFail),this.stencilZFail!==$i&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==$i&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class un extends vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Fe=new R,Cr=new nt;let qd=0;class Ke{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=_l,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Cr.fromBufferAttribute(this,e),Cr.applyMatrix3(t),this.setXY(e,Cr.x,Cr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=On(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ve(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=On(e,this.array)),e}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=On(e,this.array)),e}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=On(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=On(e,this.array)),e}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array),s=ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array),s=ve(s,this.array),r=ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==_l&&(t.usage=this.usage),t}}class su extends Ke{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class ru extends Ke{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class te extends Ke{constructor(t,e,i){super(new Float32Array(t),e,i)}}let $d=0;const yn=new ge,la=new Ce,is=new R,mn=new Gi,Bs=new Gi,Xe=new R;class Se extends Ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(eu(t)?ru:su)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ne().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,i){return yn.makeTranslation(t,e,i),this.applyMatrix4(yn),this}scale(t,e,i){return yn.makeScale(t,e,i),this.applyMatrix4(yn),this}lookAt(t){return la.lookAt(t),la.updateMatrix(),this.applyMatrix4(la.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new te(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const i=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Bs.setFromBufferAttribute(a),this.morphTargetsRelative?(Xe.addVectors(mn.min,Bs.min),mn.expandByPoint(Xe),Xe.addVectors(mn.max,Bs.max),mn.expandByPoint(Xe)):(mn.expandByPoint(Bs.min),mn.expandByPoint(Bs.max))}mn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Xe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Xe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Xe.fromBufferAttribute(a,c),l&&(is.fromBufferAttribute(t,c),Xe.add(is)),s=Math.max(s,i.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ke(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new R,l[I]=new R;const c=new R,h=new R,u=new R,d=new nt,f=new nt,p=new nt,_=new R,g=new R;function m(I,b,S){c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,S),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,b),p.fromBufferAttribute(r,S),h.sub(c),u.sub(c),f.sub(d),p.sub(d);const D=1/(f.x*p.y-p.x*f.y);isFinite(D)&&(_.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(D),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(D),a[I].add(_),a[b].add(_),a[S].add(_),l[I].add(g),l[b].add(g),l[S].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let I=0,b=x.length;I<b;++I){const S=x[I],D=S.start,F=S.count;for(let G=D,K=D+F;G<K;G+=3)m(t.getX(G+0),t.getX(G+1),t.getX(G+2))}const y=new R,v=new R,E=new R,T=new R;function C(I){E.fromBufferAttribute(s,I),T.copy(E);const b=a[I];y.copy(b),y.sub(E.multiplyScalar(E.dot(b))).normalize(),v.crossVectors(T,b);const D=v.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,D)}for(let I=0,b=x.length;I<b;++I){const S=x[I],D=S.start,F=S.count;for(let G=D,K=D+F;G<K;G+=3)C(t.getX(G+0)),C(t.getX(G+1)),C(t.getX(G+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ke(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new R,r=new R,o=new R,a=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let d=0,f=t.count;d<f;d+=3){const p=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,p=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Ke(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Se,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Lc=new ge,bi=new No,Rr=new Wi,Dc=new R,Pr=new R,Ir=new R,Lr=new R,ca=new R,Dr=new R,Uc=new R,Ur=new R;class kt extends Ce{constructor(t=new Se,e=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Dr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(ca.fromBufferAttribute(u,t),o?Dr.addScaledVector(ca,h):Dr.addScaledVector(ca.sub(e),h))}e.add(Dr)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Rr.copy(i.boundingSphere),Rr.applyMatrix4(r),bi.copy(t.ray).recast(t.near),!(Rr.containsPoint(bi.origin)===!1&&(bi.intersectSphere(Rr,Dc)===null||bi.origin.distanceToSquared(Dc)>(t.far-t.near)**2))&&(Lc.copy(r).invert(),bi.copy(t.ray).applyMatrix4(Lc),!(i.boundingBox!==null&&bi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,bi)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){const g=d[p],m=o[g.materialIndex],x=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=x,E=y;v<E;v+=3){const T=a.getX(v),C=a.getX(v+1),I=a.getX(v+2);s=Nr(this,m,t,i,c,h,u,T,C,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){const x=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);s=Nr(this,o,t,i,c,h,u,x,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){const g=d[p],m=o[g.materialIndex],x=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=x,E=y;v<E;v+=3){const T=v,C=v+1,I=v+2;s=Nr(this,m,t,i,c,h,u,T,C,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){const x=g,y=g+1,v=g+2;s=Nr(this,o,t,i,c,h,u,x,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Yd(n,t,e,i,s,r,o,a){let l;if(t.side===ln?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===_i,a),l===null)return null;Ur.copy(a),Ur.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Ur);return c<e.near||c>e.far?null:{distance:c,point:Ur.clone(),object:n}}function Nr(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Pr),n.getVertexPosition(l,Ir),n.getVertexPosition(c,Lr);const h=Yd(n,t,e,i,Pr,Ir,Lr,Uc);if(h){const u=new R;En.getBarycoord(Uc,Pr,Ir,Lr,u),s&&(h.uv=En.getInterpolatedAttribute(s,a,l,c,u,new nt)),r&&(h.uv1=En.getInterpolatedAttribute(r,a,l,c,u,new nt)),o&&(h.normal=En.getInterpolatedAttribute(o,a,l,c,u,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new R,materialIndex:0};En.getNormal(Pr,Ir,Lr,d.normal),h.face=d,h.barycoord=u}return h}class oi extends Se{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function p(_,g,m,x,y,v,E,T,C,I,b){const S=v/C,D=E/I,F=v/2,G=E/2,K=T/2,W=C+1,q=I+1;let N=0,P=0;const V=new R;for(let Q=0;Q<q;Q++){const lt=Q*D-G;for(let it=0;it<W;it++){const ot=it*S-F;V[_]=ot*x,V[g]=lt*y,V[m]=K,c.push(V.x,V.y,V.z),V[_]=0,V[g]=0,V[m]=T>0?1:-1,h.push(V.x,V.y,V.z),u.push(it/C),u.push(1-Q/I),N+=1}}for(let Q=0;Q<I;Q++)for(let lt=0;lt<C;lt++){const it=d+lt+W*Q,ot=d+lt+W*(Q+1),Rt=d+(lt+1)+W*(Q+1),Dt=d+(lt+1)+W*Q;l.push(it,ot,Dt),l.push(ot,Rt,Dt),P+=6}a.addGroup(f,P,b),f+=P,d+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ss(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function on(n){const t={};for(let e=0;e<n.length;e++){const i=Ss(n[e]);for(const s in i)t[s]=i[s]}return t}function jd(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ou(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}const rr={clone:Ss,merge:on};var Kd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class He extends vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kd,this.fragmentShader=Zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ss(t.uniforms),this.uniformsGroups=jd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class au extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const fi=new R,Nc=new nt,Oc=new nt;class bn extends au{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=vl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Vo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vl*2*Math.atan(Math.tan(Vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fi.x,fi.y).multiplyScalar(-t/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fi.x,fi.y).multiplyScalar(-t/fi.z)}getViewSize(t,e){return this.getViewBounds(t,Nc,Oc),e.subVectors(Oc,Nc)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Vo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ss=-90,rs=1;class Jd extends Ce{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new bn(ss,rs,t,e);s.layers=this.layers,this.add(s);const r=new bn(ss,rs,t,e);r.layers=this.layers,this.add(r);const o=new bn(ss,rs,t,e);o.layers=this.layers,this.add(o);const a=new bn(ss,rs,t,e);a.layers=this.layers,this.add(a);const l=new bn(ss,rs,t,e);l.layers=this.layers,this.add(l);const c=new bn(ss,rs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===zn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Eo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class lu extends tn{constructor(t=[],e=xs,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Qd extends wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new lu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oi(5,5,5),r=new He({name:"CubemapFromEquirect",uniforms:Ss(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:ii});r.uniforms.tEquirect.value=e;const o=new kt(s,r),a=e.minFilter;return e.minFilter===Oi&&(e.minFilter=Fn),new Jd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class ce extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tf={type:"move"};class ha{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,i),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(tf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ce;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Xl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Et(t),this.density=e}clone(){return new Xl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ef extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class nf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=_l,this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const rn=new R;class To{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=On(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ve(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=On(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=On(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=On(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=On(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array),s=ve(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array),s=ve(s,this.array),r=ve(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new To(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ql extends vi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let os;const zs=new R,as=new R,ls=new R,cs=new nt,ks=new nt,cu=new ge,Or=new R,Hs=new R,Fr=new R,Fc=new nt,ua=new nt,Bc=new nt;class hu extends Ce{constructor(t=new ql){if(super(),this.isSprite=!0,this.type="Sprite",os===void 0){os=new Se;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new nf(e,5);os.setIndex([0,1,2,0,2,3]),os.setAttribute("position",new To(i,3,0,!1)),os.setAttribute("uv",new To(i,2,3,!1))}this.geometry=os,this.material=t,this.center=new nt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),as.setFromMatrixScale(this.matrixWorld),cu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ls.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&as.multiplyScalar(-ls.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;Br(Or.set(-.5,-.5,0),ls,o,as,s,r),Br(Hs.set(.5,-.5,0),ls,o,as,s,r),Br(Fr.set(.5,.5,0),ls,o,as,s,r),Fc.set(0,0),ua.set(1,0),Bc.set(1,1);let a=t.ray.intersectTriangle(Or,Hs,Fr,!1,zs);if(a===null&&(Br(Hs.set(-.5,.5,0),ls,o,as,s,r),ua.set(0,1),a=t.ray.intersectTriangle(Or,Fr,Hs,!1,zs),a===null))return;const l=t.ray.origin.distanceTo(zs);l<t.near||l>t.far||e.push({distance:l,point:zs.clone(),uv:En.getInterpolation(zs,Or,Hs,Fr,Fc,ua,Bc,new nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Br(n,t,e,i,s,r){cs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ks.x=r*cs.x-s*cs.y,ks.y=s*cs.x+r*cs.y):ks.copy(cs),n.copy(t),n.x+=ks.x,n.y+=ks.y,n.applyMatrix4(cu)}class sf extends tn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=_n,h=_n,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zc extends Ke{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const hs=new ge,kc=new ge,zr=[],Hc=new Gi,rf=new ge,Vs=new kt,Gs=new Wi;class Ei extends kt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,rf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,hs),Hc.copy(t.boundingBox).applyMatrix4(hs),this.boundingBox.union(Hc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,hs),Gs.copy(t.boundingSphere).applyMatrix4(hs),this.boundingSphere.union(Gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Vs.geometry=this.geometry,Vs.material=this.material,Vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gs.copy(this.boundingSphere),Gs.applyMatrix4(i),t.ray.intersectsSphere(Gs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,hs),kc.multiplyMatrices(i,hs),Vs.matrixWorld=kc,Vs.raycast(t,zr);for(let o=0,a=zr.length;o<a;o++){const l=zr[o];l.instanceId=r,l.object=this,e.push(l)}zr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new zc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new sf(new Float32Array(s*this.count),s,this.count,zl,Bn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const da=new R,of=new R,af=new ne;class Pi{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=da.subVectors(i,e).cross(of.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(da),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||af.getNormalMatrix(t),s=this.coplanarPoint(da).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const wi=new Wi,lf=new nt(.5,.5),kr=new R;class $l{constructor(t=new Pi,e=new Pi,i=new Pi,s=new Pi,r=new Pi,o=new Pi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=zn,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],_=r[9],g=r[10],m=r[11],x=r[12],y=r[13],v=r[14],E=r[15];if(s[0].setComponents(c-o,f-h,m-p,E-x).normalize(),s[1].setComponents(c+o,f+h,m+p,E+x).normalize(),s[2].setComponents(c+a,f+u,m+_,E+y).normalize(),s[3].setComponents(c-a,f-u,m-_,E-y).normalize(),i)s[4].setComponents(l,d,g,v).normalize(),s[5].setComponents(c-l,f-d,m-g,E-v).normalize();else if(s[4].setComponents(c-l,f-d,m-g,E-v).normalize(),e===zn)s[5].setComponents(c+l,f+d,m+g,E+v).normalize();else if(e===Eo)s[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(t){wi.center.set(0,0,0);const e=lf.distanceTo(t.center);return wi.radius=.7071067811865476+e,wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(kr.x=s.normal.x>0?t.max.x:t.min.x,kr.y=s.normal.y>0?t.max.y:t.min.y,kr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(kr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class xl extends vi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ao=new R,Co=new R,Vc=new ge,Ws=new No,Hr=new Wi,fa=new R,Gc=new R;class cf extends Ce{constructor(t=new Se,e=new xl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Ao.fromBufferAttribute(e,s-1),Co.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Ao.distanceTo(Co);t.setAttribute("lineDistance",new te(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Hr.copy(i.boundingSphere),Hr.applyMatrix4(s),Hr.radius+=r,t.ray.intersectsSphere(Hr)===!1)return;Vc.copy(s).invert(),Ws.copy(t.ray).applyMatrix4(Vc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=f,g=p-1;_<g;_+=c){const m=h.getX(_),x=h.getX(_+1),y=Vr(this,t,Ws,l,m,x,_);y&&e.push(y)}if(this.isLineLoop){const _=h.getX(p-1),g=h.getX(f),m=Vr(this,t,Ws,l,_,g,p-1);m&&e.push(m)}}else{const f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let _=f,g=p-1;_<g;_+=c){const m=Vr(this,t,Ws,l,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){const _=Vr(this,t,Ws,l,p-1,f,p-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Vr(n,t,e,i,s,r,o){const a=n.geometry.attributes.position;if(Ao.fromBufferAttribute(a,s),Co.fromBufferAttribute(a,r),e.distanceSqToSegment(Ao,Co,fa,Gc)>i)return;fa.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(fa);if(!(c<t.near||c>t.far))return{distance:c,point:Gc.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}class Ro extends vi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Wc=new ge,yl=new No,Gr=new Wi,Wr=new R;class Ml extends Ce{constructor(t=new Se,e=new Ro){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Gr.copy(i.boundingSphere),Gr.applyMatrix4(s),Gr.radius+=r,t.ray.intersectsSphere(Gr)===!1)return;Wc.copy(s).invert(),yl.copy(t.ray).applyMatrix4(Wc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,_=f;p<_;p++){const g=c.getX(p);Wr.fromBufferAttribute(u,g),Xc(Wr,g,l,s,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,_=f;p<_;p++)Wr.fromBufferAttribute(u,p),Xc(Wr,p,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Xc(n,t,e,i,s,r,o){const a=yl.distanceSqToPoint(n);if(a<e){const l=new R;yl.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class As extends tn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class uu extends tn{constructor(t,e,i=zi,s,r,o,a=_n,l=_n,c,h=nr,u=1){if(h!==nr&&h!==ir)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class du extends tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Yl extends Se{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new R,h=new nt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(a,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ve extends Se{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let p=0;const _=[],g=i/2;let m=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(f,2));function x(){const v=new R,E=new R;let T=0;const C=(e-t)/i;for(let I=0;I<=r;I++){const b=[],S=I/r,D=S*(e-t)+t;for(let F=0;F<=s;F++){const G=F/s,K=G*l+a,W=Math.sin(K),q=Math.cos(K);E.x=D*W,E.y=-S*i+g,E.z=D*q,u.push(E.x,E.y,E.z),v.set(W,C,q).normalize(),d.push(v.x,v.y,v.z),f.push(G,1-S),b.push(p++)}_.push(b)}for(let I=0;I<s;I++)for(let b=0;b<r;b++){const S=_[b][I],D=_[b+1][I],F=_[b+1][I+1],G=_[b][I+1];(t>0||b!==0)&&(h.push(S,D,G),T+=3),(e>0||b!==r-1)&&(h.push(D,F,G),T+=3)}c.addGroup(m,T,0),m+=T}function y(v){const E=p,T=new nt,C=new R;let I=0;const b=v===!0?t:e,S=v===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,g*S,0),d.push(0,S,0),f.push(.5,.5),p++;const D=p;for(let F=0;F<=s;F++){const K=F/s*l+a,W=Math.cos(K),q=Math.sin(K);C.x=b*q,C.y=g*S,C.z=b*W,u.push(C.x,C.y,C.z),d.push(0,S,0),T.x=W*.5+.5,T.y=q*.5*S+.5,f.push(T.x,T.y),p++}for(let F=0;F<s;F++){const G=E+F,K=D+F;v===!0?h.push(K,K+1,G):h.push(K+1,K,G),I+=3}c.addGroup(m,I,v===!0?1:2),m+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ve(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Cs extends Ve{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Cs(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class hr extends Se{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const y=new R,v=new R,E=new R;for(let T=0;T<e.length;T+=3)f(e[T+0],y),f(e[T+1],v),f(e[T+2],E),l(y,v,E,x)}function l(x,y,v,E){const T=E+1,C=[];for(let I=0;I<=T;I++){C[I]=[];const b=x.clone().lerp(v,I/T),S=y.clone().lerp(v,I/T),D=T-I;for(let F=0;F<=D;F++)F===0&&I===T?C[I][F]=b:C[I][F]=b.clone().lerp(S,F/D)}for(let I=0;I<T;I++)for(let b=0;b<2*(T-I)-1;b++){const S=Math.floor(b/2);b%2===0?(d(C[I][S+1]),d(C[I+1][S]),d(C[I][S])):(d(C[I][S+1]),d(C[I+1][S+1]),d(C[I+1][S]))}}function c(x){const y=new R;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(x),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){const x=new R;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];const v=g(x)/2/Math.PI+.5,E=m(x)/Math.PI+.5;o.push(v,1-E)}p(),u()}function u(){for(let x=0;x<o.length;x+=6){const y=o[x+0],v=o[x+2],E=o[x+4],T=Math.max(y,v,E),C=Math.min(y,v,E);T>.9&&C<.1&&(y<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),E<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,y){const v=x*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function p(){const x=new R,y=new R,v=new R,E=new R,T=new nt,C=new nt,I=new nt;for(let b=0,S=0;b<r.length;b+=9,S+=6){x.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),T.set(o[S+0],o[S+1]),C.set(o[S+2],o[S+3]),I.set(o[S+4],o[S+5]),E.copy(x).add(y).add(v).divideScalar(3);const D=g(E);_(T,S+0,x,D),_(C,S+2,y,D),_(I,S+4,v,D)}}function _(x,y,v,E){E<0&&x.x===1&&(o[y]=x.x-1),v.x===0&&v.z===0&&(o[y]=E/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hr(t.vertices,t.indices,t.radius,t.details)}}class jl extends hr{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new jl(t.radius,t.detail)}}class Wn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new nt:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new R,s=[],r=[],o=[],a=new R,l=new ge;for(let f=0;f<=t;f++){const p=f/t;s[f]=this.getTangentAt(p,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(se(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(se(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Kl extends Wn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new nt){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class hf extends Kl{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Zl(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const Xr=new R,pa=new Zl,ma=new Zl,ga=new Zl;class fu extends Wn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new R){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Xr.subVectors(s[0],s[1]).add(s[0]),c=Xr);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Xr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Xr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),pa.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,_,g),ma.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,_,g),ga.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(pa.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ma.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ga.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(pa.calc(l),ma.calc(l),ga.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function qc(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function uf(n,t){const e=1-n;return e*e*t}function df(n,t){return 2*(1-n)*n*t}function ff(n,t){return n*n*t}function Js(n,t,e,i){return uf(n,t)+df(n,e)+ff(n,i)}function pf(n,t){const e=1-n;return e*e*e*t}function mf(n,t){const e=1-n;return 3*e*e*n*t}function gf(n,t){return 3*(1-n)*n*n*t}function _f(n,t){return n*n*n*t}function Qs(n,t,e,i,s){return pf(n,t)+mf(n,e)+gf(n,i)+_f(n,s)}class pu extends Wn{constructor(t=new nt,e=new nt,i=new nt,s=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new nt){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Qs(t,s.x,r.x,o.x,a.x),Qs(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class vf extends Wn{constructor(t=new R,e=new R,i=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new R){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Qs(t,s.x,r.x,o.x,a.x),Qs(t,s.y,r.y,o.y,a.y),Qs(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class mu extends Wn{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xf extends Wn{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gu extends Wn{constructor(t=new nt,e=new nt,i=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new nt){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Js(t,s.x,r.x,o.x),Js(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yf extends Wn{constructor(t=new R,e=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new R){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Js(t,s.x,r.x,o.x),Js(t,s.y,r.y,o.y),Js(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _u extends Wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(qc(a,l.x,c.x,h.x,u.x),qc(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new nt().fromArray(s))}return this}}var Sl=Object.freeze({__proto__:null,ArcCurve:hf,CatmullRomCurve3:fu,CubicBezierCurve:pu,CubicBezierCurve3:vf,EllipseCurve:Kl,LineCurve:mu,LineCurve3:xf,QuadraticBezierCurve:gu,QuadraticBezierCurve3:yf,SplineCurve:_u});class Mf extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sl[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Sl[s.type]().fromJSON(s))}return this}}class bl extends Mf{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new mu(this.currentPoint.clone(),new nt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new gu(this.currentPoint.clone(),new nt(t,e),new nt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new pu(this.currentPoint.clone(),new nt(t,e),new nt(i,s),new nt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new _u(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){const c=new Kl(t,e,i,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class vu extends bl{constructor(t){super(t),this.uuid=si(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new bl().fromJSON(s))}return this}}function Sf(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=xu(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Af(n,t,r,e)),n.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=e;d<s;d+=e){const f=n[d],p=n[d+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return or(r,o,e,a,l,c,0),o}function xu(n,t,e,i,s){let r;if(s===Bf(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=$c(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=$c(o/i|0,n[o],n[o+1],r);return r&&bs(r,r.next)&&(lr(r),r=r.next),r}function ki(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(bs(e,e.next)||Le(e.prev,e,e.next)===0)){if(lr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function or(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Lf(n,i,s,r);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(r?Ef(n,i,s,r):bf(n)){t.push(l.i,n.i,c.i),lr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=wf(ki(n),t),or(n,t,e,i,s,r,2)):o===2&&Tf(n,t,e,i,s,r):or(ki(n),t,e,i,s,r,1);break}}}function bf(n){const t=n.prev,e=n,i=n.next;if(Le(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c);let p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&js(s,a,r,l,o,c,p.x,p.y)&&Le(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ef(n,t,e,i){const s=n.prev,r=n,o=n.next;if(Le(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(h,u,d),_=Math.max(a,l,c),g=Math.max(h,u,d),m=El(f,p,t,e,i),x=El(_,g,t,e,i);let y=n.prevZ,v=n.nextZ;for(;y&&y.z>=m&&v&&v.z<=x;){if(y.x>=f&&y.x<=_&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&js(a,h,l,u,c,d,y.x,y.y)&&Le(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=f&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&js(a,h,l,u,c,d,v.x,v.y)&&Le(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=_&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&js(a,h,l,u,c,d,y.x,y.y)&&Le(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=x;){if(v.x>=f&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&js(a,h,l,u,c,d,v.x,v.y)&&Le(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function wf(n,t){let e=n;do{const i=e.prev,s=e.next.next;!bs(i,s)&&Mu(i,e,e.next,s)&&ar(i,s)&&ar(s,i)&&(t.push(i.i,e.i,s.i),lr(e),lr(e.next),e=n=s),e=e.next}while(e!==n);return ki(e)}function Tf(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Nf(o,a)){let l=Su(o,a);o=ki(o,o.next),l=ki(l,l.next),or(o,t,e,i,s,r,0),or(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Af(n,t,e,i){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=xu(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Uf(c))}s.sort(Cf);for(let r=0;r<s.length;r++)e=Rf(s[r],e);return e}function Cf(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Rf(n,t){const e=Pf(n,t);if(!e)return t;const i=Su(e,n);return ki(i,i.next),ki(e,e.next)}function Pf(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,o;if(bs(n,e))return e;do{if(bs(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&yu(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){const u=Math.abs(s-e.y)/(i-e.x);ar(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&If(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function If(n,t){return Le(n.prev,n,t.prev)<0&&Le(t.next,n,n.next)<0}function Lf(n,t,e,i){let s=n;do s.z===0&&(s.z=El(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Df(s)}function Df(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function El(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Uf(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function yu(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function js(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&yu(n,t,e,i,s,r,o,a)}function Nf(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Of(n,t)&&(ar(n,t)&&ar(t,n)&&Ff(n,t)&&(Le(n.prev,n,t.prev)||Le(n,t.prev,t))||bs(n,t)&&Le(n.prev,n,n.next)>0&&Le(t.prev,t,t.next)>0)}function Le(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function bs(n,t){return n.x===t.x&&n.y===t.y}function Mu(n,t,e,i){const s=$r(Le(n,t,e)),r=$r(Le(n,t,i)),o=$r(Le(e,i,n)),a=$r(Le(e,i,t));return!!(s!==r&&o!==a||s===0&&qr(n,e,t)||r===0&&qr(n,i,t)||o===0&&qr(e,n,i)||a===0&&qr(e,t,i))}function qr(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function $r(n){return n>0?1:n<0?-1:0}function Of(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Mu(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ar(n,t){return Le(n.prev,n,n.next)<0?Le(n,t,n.next)>=0&&Le(n,n.prev,t)>=0:Le(n,t,n.prev)<0||Le(n,n.next,t)<0}function Ff(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Su(n,t){const e=wl(n.i,n.x,n.y),i=wl(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function $c(n,t,e,i){const s=wl(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function lr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function wl(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bf(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class zf{static triangulate(t,e,i=2){return Sf(t,e,i)}}class ds{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return ds.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];Yc(t),jc(i,t);let o=t.length;e.forEach(Yc);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,jc(i,e[l]);const a=zf.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Yc(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function jc(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Jl extends Se{constructor(t=new vu([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new te(s,3)),this.setAttribute("uv",new te(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:kf;let y,v=!1,E,T,C,I;m&&(y=m.getSpacedPoints(h),v=!0,d=!1,E=m.computeFrenetFrames(h,!1),T=new R,C=new R,I=new R),d||(g=0,f=0,p=0,_=0);const b=a.extractPoints(c);let S=b.shape;const D=b.holes;if(!ds.isClockWise(S)){S=S.reverse();for(let st=0,et=D.length;st<et;st++){const tt=D[st];ds.isClockWise(tt)&&(D[st]=tt.reverse())}}function G(st){const tt=10000000000000001e-36;let H=st[0];for(let ft=1;ft<=st.length;ft++){const ct=ft%st.length,ut=st[ct],Wt=ut.x-H.x,Yt=ut.y-H.y,A=Wt*Wt+Yt*Yt,M=Math.max(Math.abs(ut.x),Math.abs(ut.y),Math.abs(H.x),Math.abs(H.y)),k=tt*M*M;if(A<=k){st.splice(ct,1),ft--;continue}H=ut}}G(S),D.forEach(G);const K=D.length,W=S;for(let st=0;st<K;st++){const et=D[st];S=S.concat(et)}function q(st,et,tt){return et||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(et,tt)}const N=S.length;function P(st,et,tt){let H,ft,ct;const ut=st.x-et.x,Wt=st.y-et.y,Yt=tt.x-st.x,A=tt.y-st.y,M=ut*ut+Wt*Wt,k=ut*A-Wt*Yt;if(Math.abs(k)>Number.EPSILON){const Y=Math.sqrt(M),at=Math.sqrt(Yt*Yt+A*A),Z=et.x-Wt/Y,Ut=et.y+ut/Y,xt=tt.x-A/at,Nt=tt.y+Yt/at,It=((xt-Z)*A-(Nt-Ut)*Yt)/(ut*A-Wt*Yt);H=Z+ut*It-st.x,ft=Ut+Wt*It-st.y;const dt=H*H+ft*ft;if(dt<=2)return new nt(H,ft);ct=Math.sqrt(dt/2)}else{let Y=!1;ut>Number.EPSILON?Yt>Number.EPSILON&&(Y=!0):ut<-Number.EPSILON?Yt<-Number.EPSILON&&(Y=!0):Math.sign(Wt)===Math.sign(A)&&(Y=!0),Y?(H=-Wt,ft=ut,ct=Math.sqrt(M)):(H=ut,ft=Wt,ct=Math.sqrt(M/2))}return new nt(H/ct,ft/ct)}const V=[];for(let st=0,et=W.length,tt=et-1,H=st+1;st<et;st++,tt++,H++)tt===et&&(tt=0),H===et&&(H=0),V[st]=P(W[st],W[tt],W[H]);const Q=[];let lt,it=V.concat();for(let st=0,et=K;st<et;st++){const tt=D[st];lt=[];for(let H=0,ft=tt.length,ct=ft-1,ut=H+1;H<ft;H++,ct++,ut++)ct===ft&&(ct=0),ut===ft&&(ut=0),lt[H]=P(tt[H],tt[ct],tt[ut]);Q.push(lt),it=it.concat(lt)}let ot;if(g===0)ot=ds.triangulateShape(W,D);else{const st=[],et=[];for(let tt=0;tt<g;tt++){const H=tt/g,ft=f*Math.cos(H*Math.PI/2),ct=p*Math.sin(H*Math.PI/2)+_;for(let ut=0,Wt=W.length;ut<Wt;ut++){const Yt=q(W[ut],V[ut],ct);yt(Yt.x,Yt.y,-ft),H===0&&st.push(Yt)}for(let ut=0,Wt=K;ut<Wt;ut++){const Yt=D[ut];lt=Q[ut];const A=[];for(let M=0,k=Yt.length;M<k;M++){const Y=q(Yt[M],lt[M],ct);yt(Y.x,Y.y,-ft),H===0&&A.push(Y)}H===0&&et.push(A)}}ot=ds.triangulateShape(st,et)}const Rt=ot.length,Dt=p+_;for(let st=0;st<N;st++){const et=d?q(S[st],it[st],Dt):S[st];v?(C.copy(E.normals[0]).multiplyScalar(et.x),T.copy(E.binormals[0]).multiplyScalar(et.y),I.copy(y[0]).add(C).add(T),yt(I.x,I.y,I.z)):yt(et.x,et.y,0)}for(let st=1;st<=h;st++)for(let et=0;et<N;et++){const tt=d?q(S[et],it[et],Dt):S[et];v?(C.copy(E.normals[st]).multiplyScalar(tt.x),T.copy(E.binormals[st]).multiplyScalar(tt.y),I.copy(y[st]).add(C).add(T),yt(I.x,I.y,I.z)):yt(tt.x,tt.y,u/h*st)}for(let st=g-1;st>=0;st--){const et=st/g,tt=f*Math.cos(et*Math.PI/2),H=p*Math.sin(et*Math.PI/2)+_;for(let ft=0,ct=W.length;ft<ct;ft++){const ut=q(W[ft],V[ft],H);yt(ut.x,ut.y,u+tt)}for(let ft=0,ct=D.length;ft<ct;ft++){const ut=D[ft];lt=Q[ft];for(let Wt=0,Yt=ut.length;Wt<Yt;Wt++){const A=q(ut[Wt],lt[Wt],H);v?yt(A.x,A.y+y[h-1].y,y[h-1].x+tt):yt(A.x,A.y,u+tt)}}}j(),J();function j(){const st=s.length/3;if(d){let et=0,tt=N*et;for(let H=0;H<Rt;H++){const ft=ot[H];Mt(ft[2]+tt,ft[1]+tt,ft[0]+tt)}et=h+g*2,tt=N*et;for(let H=0;H<Rt;H++){const ft=ot[H];Mt(ft[0]+tt,ft[1]+tt,ft[2]+tt)}}else{for(let et=0;et<Rt;et++){const tt=ot[et];Mt(tt[2],tt[1],tt[0])}for(let et=0;et<Rt;et++){const tt=ot[et];Mt(tt[0]+N*h,tt[1]+N*h,tt[2]+N*h)}}i.addGroup(st,s.length/3-st,0)}function J(){const st=s.length/3;let et=0;vt(W,et),et+=W.length;for(let tt=0,H=D.length;tt<H;tt++){const ft=D[tt];vt(ft,et),et+=ft.length}i.addGroup(st,s.length/3-st,1)}function vt(st,et){let tt=st.length;for(;--tt>=0;){const H=tt;let ft=tt-1;ft<0&&(ft=st.length-1);for(let ct=0,ut=h+g*2;ct<ut;ct++){const Wt=N*ct,Yt=N*(ct+1),A=et+H+Wt,M=et+ft+Wt,k=et+ft+Yt,Y=et+H+Yt;Gt(A,M,k,Y)}}}function yt(st,et,tt){l.push(st),l.push(et),l.push(tt)}function Mt(st,et,tt){Jt(st),Jt(et),Jt(tt);const H=s.length/3,ft=x.generateTopUV(i,s,H-3,H-2,H-1);L(ft[0]),L(ft[1]),L(ft[2])}function Gt(st,et,tt,H){Jt(st),Jt(et),Jt(H),Jt(et),Jt(tt),Jt(H);const ft=s.length/3,ct=x.generateSideWallUV(i,s,ft-6,ft-3,ft-2,ft-1);L(ct[0]),L(ct[1]),L(ct[3]),L(ct[1]),L(ct[2]),L(ct[3])}function Jt(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function L(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Hf(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Sl[s.type]().fromJSON(s)),new Jl(i,t.options)}}const kf={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new nt(r,o),new nt(a,l),new nt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],_=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new nt(o,1-l),new nt(c,1-u),new nt(d,1-p),new nt(_,1-m)]:[new nt(a,1-l),new nt(h,1-u),new nt(f,1-p),new nt(g,1-m)]}};function Hf(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ql extends hr{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ql(t.radius,t.detail)}}class tc extends Se{constructor(t=[new nt(0,-.5),new nt(.5,0),new nt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=se(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,u=new R,d=new nt,f=new R,p=new R,_=new R;let g=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-g,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let x=0;x<=e;x++){const y=i+x*h*s,v=Math.sin(y),E=Math.cos(y);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*v,u.y=t[T].y,u.z=t[T].x*E,o.push(u.x,u.y,u.z),d.x=x/e,d.y=T/(t.length-1),a.push(d.x,d.y);const C=l[3*T+0]*v,I=l[3*T+1],b=l[3*T+0]*E;c.push(C,I,b)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){const v=y+x*t.length,E=v,T=v+t.length,C=v+t.length+1,I=v+1;r.push(E,T,I),r.push(C,I,T)}this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("uv",new te(a,2)),this.setAttribute("normal",new te(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tc(t.points,t.segments,t.phiStart,t.phiLength)}}class Po extends hr{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Po(t.radius,t.detail)}}class Xi extends Se{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],_=[],g=[];for(let m=0;m<h;m++){const x=m*d-o;for(let y=0;y<c;y++){const v=y*u-r;p.push(v,-x,0),_.push(0,0,1),g.push(y/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){const y=x+c*m,v=x+c*(m+1),E=x+1+c*(m+1),T=x+1+c*m;f.push(y,v,T),f.push(v,E,T)}this.setIndex(f),this.setAttribute("position",new te(p,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xi(t.width,t.height,t.widthSegments,t.heightSegments)}}class Hi extends Se{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/s,f=new R,p=new nt;for(let _=0;_<=s;_++){for(let g=0;g<=i;g++){const m=r+g/i*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let _=0;_<s;_++){const g=_*(i+1);for(let m=0;m<i;m++){const x=m+g,y=x,v=x+i+1,E=x+i+2,T=x+1;a.push(y,v,T),a.push(v,E,T)}}this.setIndex(a),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hi(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ai extends Se{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new R,d=new R,f=[],p=[],_=[],g=[];for(let m=0;m<=i;m++){const x=[],y=m/i;let v=0;m===0&&o===0?v=.5/e:m===i&&l===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){const T=E/e;u.x=-t*Math.cos(s+T*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+T*r)*Math.sin(o+y*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(T+v,1-y),x.push(c++)}h.push(x)}for(let m=0;m<i;m++)for(let x=0;x<e;x++){const y=h[m][x+1],v=h[m][x],E=h[m+1][x],T=h[m+1][x+1];(m!==0||o>0)&&f.push(y,v,T),(m!==i-1||l<Math.PI)&&f.push(v,E,T)}this.setIndex(f),this.setAttribute("position",new te(p,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ai(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class gs extends Se{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new R,u=new R,d=new R;for(let f=0;f<=i;f++)for(let p=0;p<=s;p++){const _=p/s*r,g=f/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let p=1;p<=s;p++){const _=(s+1)*f+p-1,g=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,x=(s+1)*f+p;o.push(_,g,x),o.push(g,m,x)}this.setIndex(o),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Vf extends He{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ye extends vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qh,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Gf extends vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Wf extends vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class ec extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Xf extends ec{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const _a=new ge,Kc=new R,Zc=new R;class qf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $l,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Kc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Kc),Zc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zc),e.updateMatrixWorld(),_a.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_a,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(_a)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class nc extends au{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class $f extends qf{constructor(){super(new nc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Jc extends ec{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new $f}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Yf extends ec{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class jf extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Kf{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const Qc=new ge;class Zf{constructor(t,e,i=0,s=1/0){this.ray=new No(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Wl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Qc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qc),this}intersectObject(t,e=!0,i=[]){return Tl(t,this,i,e),i.sort(th),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Tl(t[s],this,i,e);return i.sort(th),i}}function th(n,t){return n.distance-t.distance}function Tl(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)Tl(r[o],t,e,!0)}}function eh(n,t,e,i){const s=Jf(i);switch(e){case Kh:return n*t;case zl:return n*t/s.components*s.byteLength;case kl:return n*t/s.components*s.byteLength;case Jh:return n*t*2/s.components*s.byteLength;case Hl:return n*t*2/s.components*s.byteLength;case Zh:return n*t*3/s.components*s.byteLength;case In:return n*t*4/s.components*s.byteLength;case Vl:return n*t*4/s.components*s.byteLength;case uo:case fo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case po:case mo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wa:case qa:return Math.max(n,16)*Math.max(t,8)/4;case Ga:case Xa:return Math.max(n,8)*Math.max(t,8)/2;case $a:case Ya:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Za:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case tl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case el:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case nl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case il:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case sl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case rl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ol:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case al:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ll:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case cl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case hl:case ul:case dl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case fl:case pl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ml:case gl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Jf(n){switch(n){case Vn:case qh:return{byteLength:1,components:1};case tr:case $h:case Hn:return{byteLength:2,components:1};case Fl:case Bl:return{byteLength:2,components:4};case zi:case Ol:case Bn:return{byteLength:4,components:1};case Yh:case jh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ll}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ll);function bu(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Qf(n){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){const p=u[d],_=u[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){const _=u[f];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var tp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ep=`#ifdef USE_ALPHAHASH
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
#endif`,np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ip=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,op=`#ifdef USE_AOMAP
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
#endif`,ap=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lp=`#ifdef USE_BATCHING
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
#endif`,cp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,up=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fp=`#ifdef USE_IRIDESCENCE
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
#endif`,pp=`#ifdef USE_BUMPMAP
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
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,bp=`#define PI 3.141592653589793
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
} // validated`,Ep=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wp=`vec3 transformedNormal = objectNormal;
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
#endif`,Tp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ap=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ip=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Dp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Up=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Op=`#ifdef USE_ENVMAP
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
#endif`,Fp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hp=`#ifdef USE_GRADIENTMAP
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
}`,Vp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xp=`uniform bool receiveShadow;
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
#endif`,qp=`#ifdef USE_ENVMAP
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
#endif`,$p=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zp=`PhysicalMaterial material;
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
#endif`,Jp=`struct PhysicalMaterial {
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
}`,Qp=`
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
#endif`,t0=`#if defined( RE_IndirectDiffuse )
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
#endif`,e0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,a0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,c0=`#if defined( USE_POINTS_UV )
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
#endif`,h0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,u0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,d0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,f0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,p0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m0=`#ifdef USE_MORPHTARGETS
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
#endif`,g0=`#ifdef USE_MORPHTARGETS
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
vec3 nonPerturbedNormal = normal;`,v0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,x0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,S0=`#ifdef USE_NORMALMAP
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
#endif`,b0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,C0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,R0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,U0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,N0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,B0=`float getShadowMask() {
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
}`,z0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,k0=`#ifdef USE_SKINNING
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
#endif`,H0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V0=`#ifdef USE_SKINNING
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
#endif`,G0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,X0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$0=`#ifdef USE_TRANSMISSION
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
#endif`,Y0=`#ifdef USE_TRANSMISSION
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Q0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tm=`uniform sampler2D t2D;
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
}`,em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rm=`#include <common>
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
}`,om=`#if DEPTH_PACKING == 3200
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
}`,am=`#define DISTANCE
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
}`,lm=`#define DISTANCE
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
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`uniform float scale;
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
}`,dm=`uniform vec3 diffuse;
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
}`,fm=`#include <common>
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
}`,pm=`uniform vec3 diffuse;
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
}`,mm=`#define LAMBERT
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
}`,gm=`#define LAMBERT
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
}`,vm=`#define MATCAP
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
}`,xm=`#define NORMAL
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
}`,ym=`#define NORMAL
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
}`,Mm=`#define PHONG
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
}`,Sm=`#define PHONG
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
}`,bm=`#define STANDARD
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
}`,Em=`#define STANDARD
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
}`,wm=`#define TOON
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
}`,Tm=`#define TOON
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
}`,Am=`uniform float size;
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Rm=`#include <common>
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
}`,Pm=`uniform vec3 color;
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
}`,Im=`uniform float rotation;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:tp,alphahash_pars_fragment:ep,alphamap_fragment:np,alphamap_pars_fragment:ip,alphatest_fragment:sp,alphatest_pars_fragment:rp,aomap_fragment:op,aomap_pars_fragment:ap,batching_pars_vertex:lp,batching_vertex:cp,begin_vertex:hp,beginnormal_vertex:up,bsdfs:dp,iridescence_fragment:fp,bumpmap_pars_fragment:pp,clipping_planes_fragment:mp,clipping_planes_pars_fragment:gp,clipping_planes_pars_vertex:_p,clipping_planes_vertex:vp,color_fragment:xp,color_pars_fragment:yp,color_pars_vertex:Mp,color_vertex:Sp,common:bp,cube_uv_reflection_fragment:Ep,defaultnormal_vertex:wp,displacementmap_pars_vertex:Tp,displacementmap_vertex:Ap,emissivemap_fragment:Cp,emissivemap_pars_fragment:Rp,colorspace_fragment:Pp,colorspace_pars_fragment:Ip,envmap_fragment:Lp,envmap_common_pars_fragment:Dp,envmap_pars_fragment:Up,envmap_pars_vertex:Np,envmap_physical_pars_fragment:qp,envmap_vertex:Op,fog_vertex:Fp,fog_pars_vertex:Bp,fog_fragment:zp,fog_pars_fragment:kp,gradientmap_pars_fragment:Hp,lightmap_pars_fragment:Vp,lights_lambert_fragment:Gp,lights_lambert_pars_fragment:Wp,lights_pars_begin:Xp,lights_toon_fragment:$p,lights_toon_pars_fragment:Yp,lights_phong_fragment:jp,lights_phong_pars_fragment:Kp,lights_physical_fragment:Zp,lights_physical_pars_fragment:Jp,lights_fragment_begin:Qp,lights_fragment_maps:t0,lights_fragment_end:e0,logdepthbuf_fragment:n0,logdepthbuf_pars_fragment:i0,logdepthbuf_pars_vertex:s0,logdepthbuf_vertex:r0,map_fragment:o0,map_pars_fragment:a0,map_particle_fragment:l0,map_particle_pars_fragment:c0,metalnessmap_fragment:h0,metalnessmap_pars_fragment:u0,morphinstance_vertex:d0,morphcolor_vertex:f0,morphnormal_vertex:p0,morphtarget_pars_vertex:m0,morphtarget_vertex:g0,normal_fragment_begin:_0,normal_fragment_maps:v0,normal_pars_fragment:x0,normal_pars_vertex:y0,normal_vertex:M0,normalmap_pars_fragment:S0,clearcoat_normal_fragment_begin:b0,clearcoat_normal_fragment_maps:E0,clearcoat_pars_fragment:w0,iridescence_pars_fragment:T0,opaque_fragment:A0,packing:C0,premultiplied_alpha_fragment:R0,project_vertex:P0,dithering_fragment:I0,dithering_pars_fragment:L0,roughnessmap_fragment:D0,roughnessmap_pars_fragment:U0,shadowmap_pars_fragment:N0,shadowmap_pars_vertex:O0,shadowmap_vertex:F0,shadowmask_pars_fragment:B0,skinbase_vertex:z0,skinning_pars_vertex:k0,skinning_vertex:H0,skinnormal_vertex:V0,specularmap_fragment:G0,specularmap_pars_fragment:W0,tonemapping_fragment:X0,tonemapping_pars_fragment:q0,transmission_fragment:$0,transmission_pars_fragment:Y0,uv_pars_fragment:j0,uv_pars_vertex:K0,uv_vertex:Z0,worldpos_vertex:J0,background_vert:Q0,background_frag:tm,backgroundCube_vert:em,backgroundCube_frag:nm,cube_vert:im,cube_frag:sm,depth_vert:rm,depth_frag:om,distanceRGBA_vert:am,distanceRGBA_frag:lm,equirect_vert:cm,equirect_frag:hm,linedashed_vert:um,linedashed_frag:dm,meshbasic_vert:fm,meshbasic_frag:pm,meshlambert_vert:mm,meshlambert_frag:gm,meshmatcap_vert:_m,meshmatcap_frag:vm,meshnormal_vert:xm,meshnormal_frag:ym,meshphong_vert:Mm,meshphong_frag:Sm,meshphysical_vert:bm,meshphysical_frag:Em,meshtoon_vert:wm,meshtoon_frag:Tm,points_vert:Am,points_frag:Cm,shadow_vert:Rm,shadow_frag:Pm,sprite_vert:Im,sprite_frag:Lm},bt={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Un={basic:{uniforms:on([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:on([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Et(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:on([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:on([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:on([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Et(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:on([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:on([bt.points,bt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:on([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:on([bt.common,bt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:on([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:on([bt.sprite,bt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:on([bt.common,bt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:on([bt.lights,bt.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Un.physical={uniforms:on([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const Yr={r:0,b:0,g:0},Ti=new Gn,Dm=new ge;function Um(n,t,e,i,s,r,o){const a=new Et(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function p(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function _(y){let v=!1;const E=p(y);E===null?m(a,l):E&&E.isColor&&(m(E,1),v=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,v){const E=p(v);E&&(E.isCubeTexture||E.mapping===Uo)?(h===void 0&&(h=new kt(new oi(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:Ss(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ti.copy(v.backgroundRotation),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Dm.makeRotationFromEuler(Ti)),h.material.toneMapped=le.getTransfer(E.colorSpace)!==pe,(u!==E||d!==E.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,f=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new kt(new Xi(2,2),new He({name:"BackgroundMaterial",uniforms:Ss(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=le.getTransfer(E.colorSpace)!==pe,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=E,d=E.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,v){y.getRGB(Yr,ou(n)),i.buffers.color.setClear(Yr.r,Yr.g,Yr.b,v,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:_,addToRenderList:g,dispose:x}}function Nm(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(S,D,F,G,K){let W=!1;const q=u(G,F,D);r!==q&&(r=q,c(r.object)),W=f(S,G,F,K),W&&p(S,G,F,K),K!==null&&t.update(K,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,v(S,D,F,G),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,D,F){const G=F.wireframe===!0;let K=i[S.id];K===void 0&&(K={},i[S.id]=K);let W=K[D.id];W===void 0&&(W={},K[D.id]=W);let q=W[G];return q===void 0&&(q=d(l()),W[G]=q),q}function d(S){const D=[],F=[],G=[];for(let K=0;K<e;K++)D[K]=0,F[K]=0,G[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:G,object:S,attributes:{},index:null}}function f(S,D,F,G){const K=r.attributes,W=D.attributes;let q=0;const N=F.getAttributes();for(const P in N)if(N[P].location>=0){const Q=K[P];let lt=W[P];if(lt===void 0&&(P==="instanceMatrix"&&S.instanceMatrix&&(lt=S.instanceMatrix),P==="instanceColor"&&S.instanceColor&&(lt=S.instanceColor)),Q===void 0||Q.attribute!==lt||lt&&Q.data!==lt.data)return!0;q++}return r.attributesNum!==q||r.index!==G}function p(S,D,F,G){const K={},W=D.attributes;let q=0;const N=F.getAttributes();for(const P in N)if(N[P].location>=0){let Q=W[P];Q===void 0&&(P==="instanceMatrix"&&S.instanceMatrix&&(Q=S.instanceMatrix),P==="instanceColor"&&S.instanceColor&&(Q=S.instanceColor));const lt={};lt.attribute=Q,Q&&Q.data&&(lt.data=Q.data),K[P]=lt,q++}r.attributes=K,r.attributesNum=q,r.index=G}function _(){const S=r.newAttributes;for(let D=0,F=S.length;D<F;D++)S[D]=0}function g(S){m(S,0)}function m(S,D){const F=r.newAttributes,G=r.enabledAttributes,K=r.attributeDivisors;F[S]=1,G[S]===0&&(n.enableVertexAttribArray(S),G[S]=1),K[S]!==D&&(n.vertexAttribDivisor(S,D),K[S]=D)}function x(){const S=r.newAttributes,D=r.enabledAttributes;for(let F=0,G=D.length;F<G;F++)D[F]!==S[F]&&(n.disableVertexAttribArray(F),D[F]=0)}function y(S,D,F,G,K,W,q){q===!0?n.vertexAttribIPointer(S,D,F,K,W):n.vertexAttribPointer(S,D,F,G,K,W)}function v(S,D,F,G){_();const K=G.attributes,W=F.getAttributes(),q=D.defaultAttributeValues;for(const N in W){const P=W[N];if(P.location>=0){let V=K[N];if(V===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(V=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(V=S.instanceColor)),V!==void 0){const Q=V.normalized,lt=V.itemSize,it=t.get(V);if(it===void 0)continue;const ot=it.buffer,Rt=it.type,Dt=it.bytesPerElement,j=Rt===n.INT||Rt===n.UNSIGNED_INT||V.gpuType===Ol;if(V.isInterleavedBufferAttribute){const J=V.data,vt=J.stride,yt=V.offset;if(J.isInstancedInterleavedBuffer){for(let Mt=0;Mt<P.locationSize;Mt++)m(P.location+Mt,J.meshPerAttribute);S.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Mt=0;Mt<P.locationSize;Mt++)g(P.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let Mt=0;Mt<P.locationSize;Mt++)y(P.location+Mt,lt/P.locationSize,Rt,Q,vt*Dt,(yt+lt/P.locationSize*Mt)*Dt,j)}else{if(V.isInstancedBufferAttribute){for(let J=0;J<P.locationSize;J++)m(P.location+J,V.meshPerAttribute);S.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let J=0;J<P.locationSize;J++)g(P.location+J);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let J=0;J<P.locationSize;J++)y(P.location+J,lt/P.locationSize,Rt,Q,lt*Dt,lt/P.locationSize*J*Dt,j)}}else if(q!==void 0){const Q=q[N];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(P.location,Q);break;case 3:n.vertexAttrib3fv(P.location,Q);break;case 4:n.vertexAttrib4fv(P.location,Q);break;default:n.vertexAttrib1fv(P.location,Q)}}}}x()}function E(){I();for(const S in i){const D=i[S];for(const F in D){const G=D[F];for(const K in G)h(G[K].object),delete G[K];delete D[F]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;const D=i[S.id];for(const F in D){const G=D[F];for(const K in G)h(G[K].object),delete G[K];delete D[F]}delete i[S.id]}function C(S){for(const D in i){const F=i[D];if(F[S.id]===void 0)continue;const G=F[S.id];for(const K in G)h(G[K].object),delete G[K];delete F[S.id]}}function I(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function Om(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let p=0;for(let _=0;_<u;_++)p+=h[_]*d[_];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Fm(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==In&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const I=C===Hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Vn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Bn&&!I)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=p>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:E,maxSamples:T}}function Bm(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new Pi,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{const x=r?0:i,y=x*4;let v=m.clippingState||null;l.value=v,v=h(p,d,y,f);for(let E=0;E!==y;++E)v[E]=e[E];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=l.value,p!==!0||g===null){const m=f+_*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,v=f;y!==_;++y,v+=4)o.copy(u[y]).applyMatrix4(x,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function zm(n){let t=new WeakMap;function e(o,a){return a===Mo?o.mapping=xs:a===Ha&&(o.mapping=ys),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Mo||a===Ha)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Qd(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const fs=4,nh=[.125,.215,.35,.446,.526,.582],Di=20,va=new nc,ih=new Et;let xa=null,ya=0,Ma=0,Sa=!1;const Ii=(1+Math.sqrt(5))/2,us=1/Ii,sh=[new R(-Ii,us,0),new R(Ii,us,0),new R(-us,0,Ii),new R(us,0,Ii),new R(0,Ii,-us),new R(0,Ii,us),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],km=new R;class Al{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=km}=r;xa=this._renderer.getRenderTarget(),ya=this._renderer.getActiveCubeFace(),Ma=this._renderer.getActiveMipmapLevel(),Sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ah(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=oh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xa,ya,Ma),this._renderer.xr.enabled=Sa,t.scissorTest=!1,jr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===xs||t.mapping===ys?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xa=this._renderer.getRenderTarget(),ya=this._renderer.getActiveCubeFace(),Ma=this._renderer.getActiveMipmapLevel(),Sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:Hn,format:In,colorSpace:Ms,depthBuffer:!1},s=rh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rh(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hm(r)),this._blurMaterial=Vm(r,t,e)}return s}_compileMaterial(t){const e=new kt(this._lodPlanes[0],t);this._renderer.compile(e,va)}_sceneToCubeUV(t,e,i,s,r){const l=new bn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(ih),u.toneMapping=mi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new un({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),g=new kt(new oi,_);let m=!1;const x=t.background;x?x.isColor&&(_.color.copy(x),t.background=null,m=!0):(_.color.copy(ih),m=!0);for(let y=0;y<6;y++){const v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));const E=this._cubeSize;jr(s,v*E,y>2?E:0,E,E),u.setRenderTarget(s),m&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=x}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===xs||t.mapping===ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ah()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=oh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new kt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;jr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,va)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=sh[(s-r-1)%sh.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new kt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Di-1),_=r/p,g=isFinite(r)?1+Math.floor(h*_):Di;g>Di&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Di}`);const m=[];let x=0;for(let C=0;C<Di;++C){const I=C/_,b=Math.exp(-I*I/2);m.push(b),C===0?x+=b:C<g&&(x+=2*b)}for(let C=0;C<m.length;C++)m[C]=m[C]/x;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=p,d.mipInt.value=y-i;const v=this._sizeLods[s],E=3*v*(s>y-fs?s-y+fs:0),T=4*(this._cubeSize-v);jr(e,E,T,3*v,2*v),l.setRenderTarget(e),l.render(u,va)}}function Hm(n){const t=[],e=[],i=[];let s=n;const r=n-fs+1+nh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-fs?l=nh[o-n+fs-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,_=3,g=2,m=1,x=new Float32Array(_*p*f),y=new Float32Array(g*p*f),v=new Float32Array(m*p*f);for(let T=0;T<f;T++){const C=T%3*2/3-1,I=T>2?0:-1,b=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];x.set(b,_*p*T),y.set(d,g*p*T);const S=[T,T,T,T,T,T];v.set(S,m*p*T)}const E=new Se;E.setAttribute("position",new Ke(x,_)),E.setAttribute("uv",new Ke(y,g)),E.setAttribute("faceIndex",new Ke(v,m)),t.push(E),s>fs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function rh(n,t,e){const i=new wn(n,t,e);return i.texture.mapping=Uo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function jr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Vm(n,t,e){const i=new Float32Array(Di),s=new R(0,1,0);return new He({name:"SphericalGaussianBlur",defines:{n:Di,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ic(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function oh(){return new He({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ic(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function ah(){return new He({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function ic(){return`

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
	`}function Gm(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Mo||l===Ha,h=l===xs||l===ys;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Al(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Al(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Wm(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&sr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Xm(n,t,e,i){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],n.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,p=u.attributes.position;let _=0;if(f!==null){const x=f.array;_=f.version;for(let y=0,v=x.length;y<v;y+=3){const E=x[y+0],T=x[y+1],C=x[y+2];d.push(E,T,T,C,C,E)}}else if(p!==void 0){const x=p.array;_=p.version;for(let y=0,v=x.length/3-1;y<v;y+=3){const E=y+0,T=y+1,C=y+2;d.push(E,T,T,C,C,E)}}else return;const g=new(eu(d)?ru:su)(d,1);g.version=_;const m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function qm(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function c(d,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,d*o,p),e.update(f,i,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,i,1)}function u(d,f,p,_){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],_[m]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,p);let m=0;for(let x=0;x<p;x++)m+=f[x]*_[x];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function $m(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Ym(n,t,e){const i=new WeakMap,s=new Ue;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==u){let S=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",S)};var f=S;d!==void 0&&d.texture.dispose();const p=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let v=0;p===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let E=a.attributes.position.count*v,T=1;E>t.maxTextureSize&&(T=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const C=new Float32Array(E*T*4*u),I=new nu(C,E,T,u);I.type=Bn,I.needsUpdate=!0;const b=v*4;for(let D=0;D<u;D++){const F=m[D],G=x[D],K=y[D],W=E*T*4*D;for(let q=0;q<F.count;q++){const N=q*b;p===!0&&(s.fromBufferAttribute(F,q),C[W+N+0]=s.x,C[W+N+1]=s.y,C[W+N+2]=s.z,C[W+N+3]=0),_===!0&&(s.fromBufferAttribute(G,q),C[W+N+4]=s.x,C[W+N+5]=s.y,C[W+N+6]=s.z,C[W+N+7]=0),g===!0&&(s.fromBufferAttribute(K,q),C[W+N+8]=s.x,C[W+N+9]=s.y,C[W+N+10]=s.z,C[W+N+11]=K.itemSize===4?s.w:1)}}d={count:u,texture:I,size:new nt(E,T)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const _=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function jm(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Eu=new tn,lh=new uu(1,1),wu=new nu,Tu=new Fd,Au=new lu,ch=[],hh=[],uh=new Float32Array(16),dh=new Float32Array(9),fh=new Float32Array(4);function Rs(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=ch[s];if(r===void 0&&(r=new Float32Array(s),ch[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ge(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function We(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Oo(n,t){let e=hh[t];e===void 0&&(e=new Int32Array(t),hh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Km(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Zm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2fv(this.addr,t),We(e,t)}}function Jm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;n.uniform3fv(this.addr,t),We(e,t)}}function Qm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4fv(this.addr,t),We(e,t)}}function tg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;fh.set(i),n.uniformMatrix2fv(this.addr,!1,fh),We(e,i)}}function eg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;dh.set(i),n.uniformMatrix3fv(this.addr,!1,dh),We(e,i)}}function ng(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;uh.set(i),n.uniformMatrix4fv(this.addr,!1,uh),We(e,i)}}function ig(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function sg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2iv(this.addr,t),We(e,t)}}function rg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3iv(this.addr,t),We(e,t)}}function og(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4iv(this.addr,t),We(e,t)}}function ag(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function lg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2uiv(this.addr,t),We(e,t)}}function cg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3uiv(this.addr,t),We(e,t)}}function hg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4uiv(this.addr,t),We(e,t)}}function ug(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(lh.compareFunction=tu,r=lh):r=Eu,e.setTexture2D(t||r,s)}function dg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Tu,s)}function fg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Au,s)}function pg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||wu,s)}function mg(n){switch(n){case 5126:return Km;case 35664:return Zm;case 35665:return Jm;case 35666:return Qm;case 35674:return tg;case 35675:return eg;case 35676:return ng;case 5124:case 35670:return ig;case 35667:case 35671:return sg;case 35668:case 35672:return rg;case 35669:case 35673:return og;case 5125:return ag;case 36294:return lg;case 36295:return cg;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return dg;case 35680:case 36300:case 36308:case 36293:return fg;case 36289:case 36303:case 36311:case 36292:return pg}}function gg(n,t){n.uniform1fv(this.addr,t)}function _g(n,t){const e=Rs(t,this.size,2);n.uniform2fv(this.addr,e)}function vg(n,t){const e=Rs(t,this.size,3);n.uniform3fv(this.addr,e)}function xg(n,t){const e=Rs(t,this.size,4);n.uniform4fv(this.addr,e)}function yg(n,t){const e=Rs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Mg(n,t){const e=Rs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Sg(n,t){const e=Rs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function bg(n,t){n.uniform1iv(this.addr,t)}function Eg(n,t){n.uniform2iv(this.addr,t)}function wg(n,t){n.uniform3iv(this.addr,t)}function Tg(n,t){n.uniform4iv(this.addr,t)}function Ag(n,t){n.uniform1uiv(this.addr,t)}function Cg(n,t){n.uniform2uiv(this.addr,t)}function Rg(n,t){n.uniform3uiv(this.addr,t)}function Pg(n,t){n.uniform4uiv(this.addr,t)}function Ig(n,t,e){const i=this.cache,s=t.length,r=Oo(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Eu,r[o])}function Lg(n,t,e){const i=this.cache,s=t.length,r=Oo(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Tu,r[o])}function Dg(n,t,e){const i=this.cache,s=t.length,r=Oo(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Au,r[o])}function Ug(n,t,e){const i=this.cache,s=t.length,r=Oo(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||wu,r[o])}function Ng(n){switch(n){case 5126:return gg;case 35664:return _g;case 35665:return vg;case 35666:return xg;case 35674:return yg;case 35675:return Mg;case 35676:return Sg;case 5124:case 35670:return bg;case 35667:case 35671:return Eg;case 35668:case 35672:return wg;case 35669:case 35673:return Tg;case 5125:return Ag;case 36294:return Cg;case 36295:return Rg;case 36296:return Pg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ig;case 35679:case 36299:case 36307:return Lg;case 35680:case 36300:case 36308:case 36293:return Dg;case 36289:case 36303:case 36311:case 36292:return Ug}}class Og{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=mg(e.type)}}class Fg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ng(e.type)}}class Bg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const ba=/(\w+)(\])?(\[|\.)?/g;function ph(n,t){n.seq.push(t),n.map[t.id]=t}function zg(n,t,e){const i=n.name,s=i.length;for(ba.lastIndex=0;;){const r=ba.exec(i),o=ba.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ph(e,c===void 0?new Og(a,n,t):new Fg(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Bg(a),ph(e,u)),e=u}}}class go{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);zg(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function mh(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const kg=37297;let Hg=0;function Vg(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const gh=new ne;function Gg(n){le._getMatrix(gh,le.workingColorSpace,n);const t=`mat3( ${gh.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(n)){case bo:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function _h(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Vg(n.getShaderSource(t),a)}else return r}function Wg(n,t){const e=Gg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Xg(n,t){let e;switch(t){case zh:e="Linear";break;case kh:e="Reinhard";break;case Hh:e="Cineon";break;case Nl:e="ACESFilmic";break;case Gh:e="AgX";break;case Wh:e="Neutral";break;case Vh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Kr=new R;function qg(){le.getLuminanceCoefficients(Kr);const n=Kr.x.toFixed(4),t=Kr.y.toFixed(4),e=Kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $g(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ks).join(`
`)}function Yg(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function jg(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ks(n){return n!==""}function vh(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Kg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cl(n){return n.replace(Kg,Jg)}const Zg=new Map;function Jg(n,t){let e=ie[t];if(e===void 0){const i=Zg.get(t);if(i!==void 0)e=ie[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Cl(e)}const Qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yh(n){return n.replace(Qg,t1)}function t1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mh(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function e1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Dl?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ul?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ti&&(t="SHADOWMAP_TYPE_VSM"),t}function n1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case xs:case ys:t="ENVMAP_TYPE_CUBE";break;case Uo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function i1(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ys&&(t="ENVMAP_MODE_REFRACTION"),t}function s1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Bh:t="ENVMAP_BLENDING_MULTIPLY";break;case gd:t="ENVMAP_BLENDING_MIX";break;case _d:t="ENVMAP_BLENDING_ADD";break}return t}function r1(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function o1(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=e1(e),c=n1(e),h=i1(e),u=s1(e),d=r1(e),f=$g(e),p=Yg(r),_=s.createProgram();let g,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ks).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ks).join(`
`),m.length>0&&(m+=`
`)):(g=[Mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ks).join(`
`),m=[Mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?ie.tonemapping_pars_fragment:"",e.toneMapping!==mi?Xg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,Wg("linearToOutputTexel",e.outputColorSpace),qg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ks).join(`
`)),o=Cl(o),o=vh(o,e),o=xh(o,e),a=Cl(a),a=vh(a,e),a=xh(a,e),o=yh(o),a=yh(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=x+g+o,v=x+m+a,E=mh(s,s.VERTEX_SHADER,y),T=mh(s,s.FRAGMENT_SHADER,v);s.attachShader(_,E),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(D){if(n.debug.checkShaderErrors){const F=s.getProgramInfoLog(_)||"",G=s.getShaderInfoLog(E)||"",K=s.getShaderInfoLog(T)||"",W=F.trim(),q=G.trim(),N=K.trim();let P=!0,V=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(P=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,E,T);else{const Q=_h(s,E,"vertex"),lt=_h(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+W+`
`+Q+`
`+lt)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(q===""||N==="")&&(V=!1);V&&(D.diagnostics={runnable:P,programLog:W,vertexShader:{log:q,prefix:g},fragmentShader:{log:N,prefix:m}})}s.deleteShader(E),s.deleteShader(T),I=new go(s,_),b=jg(s,_)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,kg)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=T,this}let a1=0;class l1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new c1(t),e.set(t,i)),i}}class c1{constructor(t){this.id=a1++,this.code=t,this.usedTimes=0}}function h1(n,t,e,i,s,r,o){const a=new Wl,l=new l1,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,S,D,F,G){const K=F.fog,W=G.geometry,q=b.isMeshStandardMaterial?F.environment:null,N=(b.isMeshStandardMaterial?e:t).get(b.envMap||q),P=N&&N.mapping===Uo?N.image.height:null,V=p[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const Q=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,lt=Q!==void 0?Q.length:0;let it=0;W.morphAttributes.position!==void 0&&(it=1),W.morphAttributes.normal!==void 0&&(it=2),W.morphAttributes.color!==void 0&&(it=3);let ot,Rt,Dt,j;if(V){const ue=Un[V];ot=ue.vertexShader,Rt=ue.fragmentShader}else ot=b.vertexShader,Rt=b.fragmentShader,l.update(b),Dt=l.getVertexShaderID(b),j=l.getFragmentShaderID(b);const J=n.getRenderTarget(),vt=n.state.buffers.depth.getReversed(),yt=G.isInstancedMesh===!0,Mt=G.isBatchedMesh===!0,Gt=!!b.map,Jt=!!b.matcap,L=!!N,st=!!b.aoMap,et=!!b.lightMap,tt=!!b.bumpMap,H=!!b.normalMap,ft=!!b.displacementMap,ct=!!b.emissiveMap,ut=!!b.metalnessMap,Wt=!!b.roughnessMap,Yt=b.anisotropy>0,A=b.clearcoat>0,M=b.dispersion>0,k=b.iridescence>0,Y=b.sheen>0,at=b.transmission>0,Z=Yt&&!!b.anisotropyMap,Ut=A&&!!b.clearcoatMap,xt=A&&!!b.clearcoatNormalMap,Nt=A&&!!b.clearcoatRoughnessMap,It=k&&!!b.iridescenceMap,dt=k&&!!b.iridescenceThicknessMap,At=Y&&!!b.sheenColorMap,jt=Y&&!!b.sheenRoughnessMap,Ht=!!b.specularMap,wt=!!b.specularColorMap,ee=!!b.specularIntensityMap,O=at&&!!b.transmissionMap,gt=at&&!!b.thicknessMap,St=!!b.gradientMap,Lt=!!b.alphaMap,pt=b.alphaTest>0,rt=!!b.alphaHash,Bt=!!b.extensions;let Qt=mi;b.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Qt=n.toneMapping);const be={shaderID:V,shaderType:b.type,shaderName:b.name,vertexShader:ot,fragmentShader:Rt,defines:b.defines,customVertexShaderID:Dt,customFragmentShaderID:j,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Mt,batchingColor:Mt&&G._colorsTexture!==null,instancing:yt,instancingColor:yt&&G.instanceColor!==null,instancingMorph:yt&&G.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Ms,alphaToCoverage:!!b.alphaToCoverage,map:Gt,matcap:Jt,envMap:L,envMapMode:L&&N.mapping,envMapCubeUVHeight:P,aoMap:st,lightMap:et,bumpMap:tt,normalMap:H,displacementMap:d&&ft,emissiveMap:ct,normalMapObjectSpace:H&&b.normalMapType===Md,normalMapTangentSpace:H&&b.normalMapType===Qh,metalnessMap:ut,roughnessMap:Wt,anisotropy:Yt,anisotropyMap:Z,clearcoat:A,clearcoatMap:Ut,clearcoatNormalMap:xt,clearcoatRoughnessMap:Nt,dispersion:M,iridescence:k,iridescenceMap:It,iridescenceThicknessMap:dt,sheen:Y,sheenColorMap:At,sheenRoughnessMap:jt,specularMap:Ht,specularColorMap:wt,specularIntensityMap:ee,transmission:at,transmissionMap:O,thicknessMap:gt,gradientMap:St,opaque:b.transparent===!1&&b.blending===ps&&b.alphaToCoverage===!1,alphaMap:Lt,alphaTest:pt,alphaHash:rt,combine:b.combine,mapUv:Gt&&_(b.map.channel),aoMapUv:st&&_(b.aoMap.channel),lightMapUv:et&&_(b.lightMap.channel),bumpMapUv:tt&&_(b.bumpMap.channel),normalMapUv:H&&_(b.normalMap.channel),displacementMapUv:ft&&_(b.displacementMap.channel),emissiveMapUv:ct&&_(b.emissiveMap.channel),metalnessMapUv:ut&&_(b.metalnessMap.channel),roughnessMapUv:Wt&&_(b.roughnessMap.channel),anisotropyMapUv:Z&&_(b.anisotropyMap.channel),clearcoatMapUv:Ut&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:xt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Nt&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:At&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:jt&&_(b.sheenRoughnessMap.channel),specularMapUv:Ht&&_(b.specularMap.channel),specularColorMapUv:wt&&_(b.specularColorMap.channel),specularIntensityMapUv:ee&&_(b.specularIntensityMap.channel),transmissionMapUv:O&&_(b.transmissionMap.channel),thicknessMapUv:gt&&_(b.thicknessMap.channel),alphaMapUv:Lt&&_(b.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(H||Yt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!W.attributes.uv&&(Gt||Lt),fog:!!K,useFog:b.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:vt,skinning:G.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:it,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Qt,decodeVideoTexture:Gt&&b.map.isVideoTexture===!0&&le.getTransfer(b.map.colorSpace)===pe,decodeVideoTextureEmissive:ct&&b.emissiveMap.isVideoTexture===!0&&le.getTransfer(b.emissiveMap.colorSpace)===pe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ke,flipSided:b.side===ln,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Bt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&b.extensions.multiDraw===!0||Mt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return be.vertexUv1s=c.has(1),be.vertexUv2s=c.has(2),be.vertexUv3s=c.has(3),c.clear(),be}function m(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const D in b.defines)S.push(D),S.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(x(S,b),y(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function x(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function y(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){const S=p[b.type];let D;if(S){const F=Un[S];D=rr.clone(F.uniforms)}else D=b.uniforms;return D}function E(b,S){let D;for(let F=0,G=h.length;F<G;F++){const K=h[F];if(K.cacheKey===S){D=K,++D.usedTimes;break}}return D===void 0&&(D=new o1(n,S,b,r),h.push(D)),D}function T(b){if(--b.usedTimes===0){const S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function C(b){l.remove(b)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:E,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:I}}function u1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function d1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Sh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function bh(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,p,_,g){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:_,group:g},n[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=_,m.group=g),t++,m}function a(u,d,f,p,_,g){const m=o(u,d,f,p,_,g);f.transmission>0?i.push(m):f.transparent===!0?s.push(m):e.push(m)}function l(u,d,f,p,_,g){const m=o(u,d,f,p,_,g);f.transmission>0?i.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||d1),i.length>1&&i.sort(d||Sh),s.length>1&&s.sort(d||Sh)}function h(){for(let u=t,d=n.length;u<d;u++){const f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function f1(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new bh,n.set(i,[o])):s>=r.length?(o=new bh,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function p1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Et};break;case"SpotLight":e={position:new R,direction:new R,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new R,halfWidth:new R,halfHeight:new R};break}return n[t.id]=e,e}}}function m1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let g1=0;function _1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function v1(n){const t=new p1,e=m1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new R);const s=new R,r=new ge,o=new ge;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,p=0,_=0,g=0,m=0,x=0,y=0,v=0,E=0,T=0,C=0;c.sort(_1);for(let b=0,S=c.length;b<S;b++){const D=c[b],F=D.color,G=D.intensity,K=D.distance,W=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=F.r*G,u+=F.g*G,d+=F.b*G;else if(D.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(D.sh.coefficients[q],G);C++}else if(D.isDirectionalLight){const q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const N=D.shadow,P=e.get(D);P.shadowIntensity=N.intensity,P.shadowBias=N.bias,P.shadowNormalBias=N.normalBias,P.shadowRadius=N.radius,P.shadowMapSize=N.mapSize,i.directionalShadow[f]=P,i.directionalShadowMap[f]=W,i.directionalShadowMatrix[f]=D.shadow.matrix,x++}i.directional[f]=q,f++}else if(D.isSpotLight){const q=t.get(D);q.position.setFromMatrixPosition(D.matrixWorld),q.color.copy(F).multiplyScalar(G),q.distance=K,q.coneCos=Math.cos(D.angle),q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),q.decay=D.decay,i.spot[_]=q;const N=D.shadow;if(D.map&&(i.spotLightMap[E]=D.map,E++,N.updateMatrices(D),D.castShadow&&T++),i.spotLightMatrix[_]=N.matrix,D.castShadow){const P=e.get(D);P.shadowIntensity=N.intensity,P.shadowBias=N.bias,P.shadowNormalBias=N.normalBias,P.shadowRadius=N.radius,P.shadowMapSize=N.mapSize,i.spotShadow[_]=P,i.spotShadowMap[_]=W,v++}_++}else if(D.isRectAreaLight){const q=t.get(D);q.color.copy(F).multiplyScalar(G),q.halfWidth.set(D.width*.5,0,0),q.halfHeight.set(0,D.height*.5,0),i.rectArea[g]=q,g++}else if(D.isPointLight){const q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),q.distance=D.distance,q.decay=D.decay,D.castShadow){const N=D.shadow,P=e.get(D);P.shadowIntensity=N.intensity,P.shadowBias=N.bias,P.shadowNormalBias=N.normalBias,P.shadowRadius=N.radius,P.shadowMapSize=N.mapSize,P.shadowCameraNear=N.camera.near,P.shadowCameraFar=N.camera.far,i.pointShadow[p]=P,i.pointShadowMap[p]=W,i.pointShadowMatrix[p]=D.shadow.matrix,y++}i.point[p]=q,p++}else if(D.isHemisphereLight){const q=t.get(D);q.skyColor.copy(D.color).multiplyScalar(G),q.groundColor.copy(D.groundColor).multiplyScalar(G),i.hemi[m]=q,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const I=i.hash;(I.directionalLength!==f||I.pointLength!==p||I.spotLength!==_||I.rectAreaLength!==g||I.hemiLength!==m||I.numDirectionalShadows!==x||I.numPointShadows!==y||I.numSpotShadows!==v||I.numSpotMaps!==E||I.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+E-T,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,I.directionalLength=f,I.pointLength=p,I.spotLength=_,I.rectAreaLength=g,I.hemiLength=m,I.numDirectionalShadows=x,I.numPointShadows=y,I.numSpotShadows=v,I.numSpotMaps=E,I.numLightProbes=C,i.version=g1++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0;const g=h.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){const y=c[m];if(y.isDirectionalLight){const v=i.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(y.isSpotLight){const v=i.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(y.isRectAreaLight){const v=i.rectArea[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){const v=i.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:i}}function Eh(n){const t=new v1(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function x1(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Eh(n),t.set(s,[a])):r>=o.length?(a=new Eh(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const y1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M1=`uniform sampler2D shadow_pass;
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
}`;function S1(n,t,e){let i=new $l;const s=new nt,r=new nt,o=new Ue,a=new Gf({depthPacking:yd}),l=new Wf,c={},h=e.maxTextureSize,u={[_i]:ln,[ln]:_i,[ke]:ke},d=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:y1,fragmentShader:M1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new Se;p.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new kt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dl;let m=this.type;this.render=function(T,C,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const b=n.getRenderTarget(),S=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),F=n.state;F.setBlending(ii),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const G=m!==ti&&this.type===ti,K=m===ti&&this.type!==ti;for(let W=0,q=T.length;W<q;W++){const N=T[W],P=N.shadow;if(P===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);const V=P.getFrameExtents();if(s.multiply(V),r.copy(P.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,P.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,P.mapSize.y=r.y)),P.map===null||G===!0||K===!0){const lt=this.type!==ti?{minFilter:_n,magFilter:_n}:{};P.map!==null&&P.map.dispose(),P.map=new wn(s.x,s.y,lt),P.map.texture.name=N.name+".shadowMap",P.camera.updateProjectionMatrix()}n.setRenderTarget(P.map),n.clear();const Q=P.getViewportCount();for(let lt=0;lt<Q;lt++){const it=P.getViewport(lt);o.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),F.viewport(o),P.updateMatrices(N,lt),i=P.getFrustum(),v(C,I,P.camera,N,this.type)}P.isPointLightShadow!==!0&&this.type===ti&&x(P,I),P.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(b,S,D)};function x(T,C){const I=t.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new wn(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(C,null,I,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(C,null,I,f,_,null)}function y(T,C,I,b){let S=null;const D=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)S=D;else if(S=I.isPointLight===!0?l:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const F=S.uuid,G=C.uuid;let K=c[F];K===void 0&&(K={},c[F]=K);let W=K[G];W===void 0&&(W=S.clone(),K[G]=W,C.addEventListener("dispose",E)),S=W}if(S.visible=C.visible,S.wireframe=C.wireframe,b===ti?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:u[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const F=n.properties.get(S);F.light=I}return S}function v(T,C,I,b,S){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===ti)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);const G=t.update(T),K=T.material;if(Array.isArray(K)){const W=G.groups;for(let q=0,N=W.length;q<N;q++){const P=W[q],V=K[P.materialIndex];if(V&&V.visible){const Q=y(T,V,b,S);T.onBeforeShadow(n,T,C,I,G,Q,P),n.renderBufferDirect(I,null,G,Q,T,P),T.onAfterShadow(n,T,C,I,G,Q,P)}}}else if(K.visible){const W=y(T,K,b,S);T.onBeforeShadow(n,T,C,I,G,W,null),n.renderBufferDirect(I,null,G,W,T,null),T.onAfterShadow(n,T,C,I,G,W,null)}}const F=T.children;for(let G=0,K=F.length;G<K;G++)v(F[G],C,I,b,S)}function E(T){T.target.removeEventListener("dispose",E);for(const I in c){const b=c[I],S=T.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const b1={[Ua]:Na,[Oa]:za,[Fa]:ka,[vs]:Ba,[Na]:Ua,[za]:Oa,[ka]:Fa,[Ba]:vs};function E1(n,t){function e(){let O=!1;const gt=new Ue;let St=null;const Lt=new Ue(0,0,0,0);return{setMask:function(pt){St!==pt&&!O&&(n.colorMask(pt,pt,pt,pt),St=pt)},setLocked:function(pt){O=pt},setClear:function(pt,rt,Bt,Qt,be){be===!0&&(pt*=Qt,rt*=Qt,Bt*=Qt),gt.set(pt,rt,Bt,Qt),Lt.equals(gt)===!1&&(n.clearColor(pt,rt,Bt,Qt),Lt.copy(gt))},reset:function(){O=!1,St=null,Lt.set(-1,0,0,0)}}}function i(){let O=!1,gt=!1,St=null,Lt=null,pt=null;return{setReversed:function(rt){if(gt!==rt){const Bt=t.get("EXT_clip_control");rt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),gt=rt;const Qt=pt;pt=null,this.setClear(Qt)}},getReversed:function(){return gt},setTest:function(rt){rt?J(n.DEPTH_TEST):vt(n.DEPTH_TEST)},setMask:function(rt){St!==rt&&!O&&(n.depthMask(rt),St=rt)},setFunc:function(rt){if(gt&&(rt=b1[rt]),Lt!==rt){switch(rt){case Ua:n.depthFunc(n.NEVER);break;case Na:n.depthFunc(n.ALWAYS);break;case Oa:n.depthFunc(n.LESS);break;case vs:n.depthFunc(n.LEQUAL);break;case Fa:n.depthFunc(n.EQUAL);break;case Ba:n.depthFunc(n.GEQUAL);break;case za:n.depthFunc(n.GREATER);break;case ka:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Lt=rt}},setLocked:function(rt){O=rt},setClear:function(rt){pt!==rt&&(gt&&(rt=1-rt),n.clearDepth(rt),pt=rt)},reset:function(){O=!1,St=null,Lt=null,pt=null,gt=!1}}}function s(){let O=!1,gt=null,St=null,Lt=null,pt=null,rt=null,Bt=null,Qt=null,be=null;return{setTest:function(ue){O||(ue?J(n.STENCIL_TEST):vt(n.STENCIL_TEST))},setMask:function(ue){gt!==ue&&!O&&(n.stencilMask(ue),gt=ue)},setFunc:function(ue,$n,Dn){(St!==ue||Lt!==$n||pt!==Dn)&&(n.stencilFunc(ue,$n,Dn),St=ue,Lt=$n,pt=Dn)},setOp:function(ue,$n,Dn){(rt!==ue||Bt!==$n||Qt!==Dn)&&(n.stencilOp(ue,$n,Dn),rt=ue,Bt=$n,Qt=Dn)},setLocked:function(ue){O=ue},setClear:function(ue){be!==ue&&(n.clearStencil(ue),be=ue)},reset:function(){O=!1,gt=null,St=null,Lt=null,pt=null,rt=null,Bt=null,Qt=null,be=null}}}const r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],p=null,_=!1,g=null,m=null,x=null,y=null,v=null,E=null,T=null,C=new Et(0,0,0),I=0,b=!1,S=null,D=null,F=null,G=null,K=null;const W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,N=0;const P=n.getParameter(n.VERSION);P.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(P)[1]),q=N>=1):P.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),q=N>=2);let V=null,Q={};const lt=n.getParameter(n.SCISSOR_BOX),it=n.getParameter(n.VIEWPORT),ot=new Ue().fromArray(lt),Rt=new Ue().fromArray(it);function Dt(O,gt,St,Lt){const pt=new Uint8Array(4),rt=n.createTexture();n.bindTexture(O,rt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Bt=0;Bt<St;Bt++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(gt,0,n.RGBA,1,1,Lt,0,n.RGBA,n.UNSIGNED_BYTE,pt):n.texImage2D(gt+Bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pt);return rt}const j={};j[n.TEXTURE_2D]=Dt(n.TEXTURE_2D,n.TEXTURE_2D,1),j[n.TEXTURE_CUBE_MAP]=Dt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[n.TEXTURE_2D_ARRAY]=Dt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),j[n.TEXTURE_3D]=Dt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(n.DEPTH_TEST),o.setFunc(vs),tt(!1),H(mc),J(n.CULL_FACE),st(ii);function J(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function vt(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function yt(O,gt){return u[O]!==gt?(n.bindFramebuffer(O,gt),u[O]=gt,O===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=gt),O===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=gt),!0):!1}function Mt(O,gt){let St=f,Lt=!1;if(O){St=d.get(gt),St===void 0&&(St=[],d.set(gt,St));const pt=O.textures;if(St.length!==pt.length||St[0]!==n.COLOR_ATTACHMENT0){for(let rt=0,Bt=pt.length;rt<Bt;rt++)St[rt]=n.COLOR_ATTACHMENT0+rt;St.length=pt.length,Lt=!0}}else St[0]!==n.BACK&&(St[0]=n.BACK,Lt=!0);Lt&&n.drawBuffers(St)}function Gt(O){return p!==O?(n.useProgram(O),p=O,!0):!1}const Jt={[Li]:n.FUNC_ADD,[Qu]:n.FUNC_SUBTRACT,[td]:n.FUNC_REVERSE_SUBTRACT};Jt[ed]=n.MIN,Jt[nd]=n.MAX;const L={[id]:n.ZERO,[sd]:n.ONE,[rd]:n.SRC_COLOR,[La]:n.SRC_ALPHA,[ud]:n.SRC_ALPHA_SATURATE,[cd]:n.DST_COLOR,[ad]:n.DST_ALPHA,[od]:n.ONE_MINUS_SRC_COLOR,[Da]:n.ONE_MINUS_SRC_ALPHA,[hd]:n.ONE_MINUS_DST_COLOR,[ld]:n.ONE_MINUS_DST_ALPHA,[dd]:n.CONSTANT_COLOR,[fd]:n.ONE_MINUS_CONSTANT_COLOR,[pd]:n.CONSTANT_ALPHA,[md]:n.ONE_MINUS_CONSTANT_ALPHA};function st(O,gt,St,Lt,pt,rt,Bt,Qt,be,ue){if(O===ii){_===!0&&(vt(n.BLEND),_=!1);return}if(_===!1&&(J(n.BLEND),_=!0),O!==Ju){if(O!==g||ue!==b){if((m!==Li||v!==Li)&&(n.blendEquation(n.FUNC_ADD),m=Li,v=Li),ue)switch(O){case ps:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gn:n.blendFunc(n.ONE,n.ONE);break;case gc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _c:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ps:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case gc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _c:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}x=null,y=null,E=null,T=null,C.set(0,0,0),I=0,g=O,b=ue}return}pt=pt||gt,rt=rt||St,Bt=Bt||Lt,(gt!==m||pt!==v)&&(n.blendEquationSeparate(Jt[gt],Jt[pt]),m=gt,v=pt),(St!==x||Lt!==y||rt!==E||Bt!==T)&&(n.blendFuncSeparate(L[St],L[Lt],L[rt],L[Bt]),x=St,y=Lt,E=rt,T=Bt),(Qt.equals(C)===!1||be!==I)&&(n.blendColor(Qt.r,Qt.g,Qt.b,be),C.copy(Qt),I=be),g=O,b=!1}function et(O,gt){O.side===ke?vt(n.CULL_FACE):J(n.CULL_FACE);let St=O.side===ln;gt&&(St=!St),tt(St),O.blending===ps&&O.transparent===!1?st(ii):st(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);const Lt=O.stencilWrite;a.setTest(Lt),Lt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ct(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):vt(n.SAMPLE_ALPHA_TO_COVERAGE)}function tt(O){S!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),S=O)}function H(O){O!==Ku?(J(n.CULL_FACE),O!==D&&(O===mc?n.cullFace(n.BACK):O===Zu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):vt(n.CULL_FACE),D=O}function ft(O){O!==F&&(q&&n.lineWidth(O),F=O)}function ct(O,gt,St){O?(J(n.POLYGON_OFFSET_FILL),(G!==gt||K!==St)&&(n.polygonOffset(gt,St),G=gt,K=St)):vt(n.POLYGON_OFFSET_FILL)}function ut(O){O?J(n.SCISSOR_TEST):vt(n.SCISSOR_TEST)}function Wt(O){O===void 0&&(O=n.TEXTURE0+W-1),V!==O&&(n.activeTexture(O),V=O)}function Yt(O,gt,St){St===void 0&&(V===null?St=n.TEXTURE0+W-1:St=V);let Lt=Q[St];Lt===void 0&&(Lt={type:void 0,texture:void 0},Q[St]=Lt),(Lt.type!==O||Lt.texture!==gt)&&(V!==St&&(n.activeTexture(St),V=St),n.bindTexture(O,gt||j[O]),Lt.type=O,Lt.texture=gt)}function A(){const O=Q[V];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function M(){try{n.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Y(){try{n.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function at(){try{n.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ut(){try{n.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function xt(){try{n.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Nt(){try{n.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function It(){try{n.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function dt(){try{n.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function At(O){ot.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),ot.copy(O))}function jt(O){Rt.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),Rt.copy(O))}function Ht(O,gt){let St=c.get(gt);St===void 0&&(St=new WeakMap,c.set(gt,St));let Lt=St.get(O);Lt===void 0&&(Lt=n.getUniformBlockIndex(gt,O.name),St.set(O,Lt))}function wt(O,gt){const Lt=c.get(gt).get(O);l.get(gt)!==Lt&&(n.uniformBlockBinding(gt,Lt,O.__bindingPointIndex),l.set(gt,Lt))}function ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},V=null,Q={},u={},d=new WeakMap,f=[],p=null,_=!1,g=null,m=null,x=null,y=null,v=null,E=null,T=null,C=new Et(0,0,0),I=0,b=!1,S=null,D=null,F=null,G=null,K=null,ot.set(0,0,n.canvas.width,n.canvas.height),Rt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:vt,bindFramebuffer:yt,drawBuffers:Mt,useProgram:Gt,setBlending:st,setMaterial:et,setFlipSided:tt,setCullFace:H,setLineWidth:ft,setPolygonOffset:ct,setScissorTest:ut,activeTexture:Wt,bindTexture:Yt,unbindTexture:A,compressedTexImage2D:M,compressedTexImage3D:k,texImage2D:It,texImage3D:dt,updateUBOMapping:Ht,uniformBlockBinding:wt,texStorage2D:xt,texStorage3D:Nt,texSubImage2D:Y,texSubImage3D:at,compressedTexSubImage2D:Z,compressedTexSubImage3D:Ut,scissor:At,viewport:jt,reset:ee}}function w1(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,M){return f?new OffscreenCanvas(A,M):wo("canvas")}function _(A,M,k){let Y=1;const at=Yt(A);if((at.width>k||at.height>k)&&(Y=k/Math.max(at.width,at.height)),Y<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const Z=Math.floor(Y*at.width),Ut=Math.floor(Y*at.height);u===void 0&&(u=p(Z,Ut));const xt=M?p(Z,Ut):u;return xt.width=Z,xt.height=Ut,xt.getContext("2d").drawImage(A,0,0,Z,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+Z+"x"+Ut+")."),xt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),A;return A}function g(A){return A.generateMipmaps}function m(A){n.generateMipmap(A)}function x(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(A,M,k,Y,at=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Z=M;if(M===n.RED&&(k===n.FLOAT&&(Z=n.R32F),k===n.HALF_FLOAT&&(Z=n.R16F),k===n.UNSIGNED_BYTE&&(Z=n.R8)),M===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.R8UI),k===n.UNSIGNED_SHORT&&(Z=n.R16UI),k===n.UNSIGNED_INT&&(Z=n.R32UI),k===n.BYTE&&(Z=n.R8I),k===n.SHORT&&(Z=n.R16I),k===n.INT&&(Z=n.R32I)),M===n.RG&&(k===n.FLOAT&&(Z=n.RG32F),k===n.HALF_FLOAT&&(Z=n.RG16F),k===n.UNSIGNED_BYTE&&(Z=n.RG8)),M===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RG8UI),k===n.UNSIGNED_SHORT&&(Z=n.RG16UI),k===n.UNSIGNED_INT&&(Z=n.RG32UI),k===n.BYTE&&(Z=n.RG8I),k===n.SHORT&&(Z=n.RG16I),k===n.INT&&(Z=n.RG32I)),M===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),k===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),k===n.UNSIGNED_INT&&(Z=n.RGB32UI),k===n.BYTE&&(Z=n.RGB8I),k===n.SHORT&&(Z=n.RGB16I),k===n.INT&&(Z=n.RGB32I)),M===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),k===n.UNSIGNED_INT&&(Z=n.RGBA32UI),k===n.BYTE&&(Z=n.RGBA8I),k===n.SHORT&&(Z=n.RGBA16I),k===n.INT&&(Z=n.RGBA32I)),M===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),M===n.RGBA){const Ut=at?bo:le.getTransfer(Y);k===n.FLOAT&&(Z=n.RGBA32F),k===n.HALF_FLOAT&&(Z=n.RGBA16F),k===n.UNSIGNED_BYTE&&(Z=Ut===pe?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(A,M){let k;return A?M===null||M===zi||M===er?k=n.DEPTH24_STENCIL8:M===Bn?k=n.DEPTH32F_STENCIL8:M===tr&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===zi||M===er?k=n.DEPTH_COMPONENT24:M===Bn?k=n.DEPTH_COMPONENT32F:M===tr&&(k=n.DEPTH_COMPONENT16),k}function E(A,M){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==_n&&A.minFilter!==Fn?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function T(A){const M=A.target;M.removeEventListener("dispose",T),I(M),M.isVideoTexture&&h.delete(M)}function C(A){const M=A.target;M.removeEventListener("dispose",C),S(M)}function I(A){const M=i.get(A);if(M.__webglInit===void 0)return;const k=A.source,Y=d.get(k);if(Y){const at=Y[M.__cacheKey];at.usedTimes--,at.usedTimes===0&&b(A),Object.keys(Y).length===0&&d.delete(k)}i.remove(A)}function b(A){const M=i.get(A);n.deleteTexture(M.__webglTexture);const k=A.source,Y=d.get(k);delete Y[M.__cacheKey],o.memory.textures--}function S(A){const M=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(M.__webglFramebuffer[Y]))for(let at=0;at<M.__webglFramebuffer[Y].length;at++)n.deleteFramebuffer(M.__webglFramebuffer[Y][at]);else n.deleteFramebuffer(M.__webglFramebuffer[Y]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[Y])}else{if(Array.isArray(M.__webglFramebuffer))for(let Y=0;Y<M.__webglFramebuffer.length;Y++)n.deleteFramebuffer(M.__webglFramebuffer[Y]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Y=0;Y<M.__webglColorRenderbuffer.length;Y++)M.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[Y]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const k=A.textures;for(let Y=0,at=k.length;Y<at;Y++){const Z=i.get(k[Y]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(k[Y])}i.remove(A)}let D=0;function F(){D=0}function G(){const A=D;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),D+=1,A}function K(A){const M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function W(A,M){const k=i.get(A);if(A.isVideoTexture&&ut(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){const Y=A.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(k,A,M);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+M)}function q(A,M){const k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){j(k,A,M);return}e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+M)}function N(A,M){const k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){j(k,A,M);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+M)}function P(A,M){const k=i.get(A);if(A.version>0&&k.__version!==A.version){J(k,A,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+M)}const V={[So]:n.REPEAT,[Ni]:n.CLAMP_TO_EDGE,[Va]:n.MIRRORED_REPEAT},Q={[_n]:n.NEAREST,[vd]:n.NEAREST_MIPMAP_NEAREST,[xr]:n.NEAREST_MIPMAP_LINEAR,[Fn]:n.LINEAR,[Ho]:n.LINEAR_MIPMAP_NEAREST,[Oi]:n.LINEAR_MIPMAP_LINEAR},lt={[Sd]:n.NEVER,[Cd]:n.ALWAYS,[bd]:n.LESS,[tu]:n.LEQUAL,[Ed]:n.EQUAL,[Ad]:n.GEQUAL,[wd]:n.GREATER,[Td]:n.NOTEQUAL};function it(A,M){if(M.type===Bn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Fn||M.magFilter===Ho||M.magFilter===xr||M.magFilter===Oi||M.minFilter===Fn||M.minFilter===Ho||M.minFilter===xr||M.minFilter===Oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,V[M.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,V[M.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,V[M.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Q[M.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Q[M.minFilter]),M.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,lt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===_n||M.minFilter!==xr&&M.minFilter!==Oi||M.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ot(A,M){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",T));const Y=M.source;let at=d.get(Y);at===void 0&&(at={},d.set(Y,at));const Z=K(M);if(Z!==A.__cacheKey){at[Z]===void 0&&(at[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),at[Z].usedTimes++;const Ut=at[A.__cacheKey];Ut!==void 0&&(at[A.__cacheKey].usedTimes--,Ut.usedTimes===0&&b(M)),A.__cacheKey=Z,A.__webglTexture=at[Z].texture}return k}function Rt(A,M,k){return Math.floor(Math.floor(A/k)/M)}function Dt(A,M,k,Y){const Z=A.updateRanges;if(Z.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,k,Y,M.data);else{Z.sort((dt,At)=>dt.start-At.start);let Ut=0;for(let dt=1;dt<Z.length;dt++){const At=Z[Ut],jt=Z[dt],Ht=At.start+At.count,wt=Rt(jt.start,M.width,4),ee=Rt(At.start,M.width,4);jt.start<=Ht+1&&wt===ee&&Rt(jt.start+jt.count-1,M.width,4)===wt?At.count=Math.max(At.count,jt.start+jt.count-At.start):(++Ut,Z[Ut]=jt)}Z.length=Ut+1;const xt=n.getParameter(n.UNPACK_ROW_LENGTH),Nt=n.getParameter(n.UNPACK_SKIP_PIXELS),It=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let dt=0,At=Z.length;dt<At;dt++){const jt=Z[dt],Ht=Math.floor(jt.start/4),wt=Math.ceil(jt.count/4),ee=Ht%M.width,O=Math.floor(Ht/M.width),gt=wt,St=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),n.pixelStorei(n.UNPACK_SKIP_ROWS,O),e.texSubImage2D(n.TEXTURE_2D,0,ee,O,gt,St,k,Y,M.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,xt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Nt),n.pixelStorei(n.UNPACK_SKIP_ROWS,It)}}function j(A,M,k){let Y=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Y=n.TEXTURE_3D);const at=ot(A,M),Z=M.source;e.bindTexture(Y,A.__webglTexture,n.TEXTURE0+k);const Ut=i.get(Z);if(Z.version!==Ut.__version||at===!0){e.activeTexture(n.TEXTURE0+k);const xt=le.getPrimaries(le.workingColorSpace),Nt=M.colorSpace===ei?null:le.getPrimaries(M.colorSpace),It=M.colorSpace===ei||xt===Nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let dt=_(M.image,!1,s.maxTextureSize);dt=Wt(M,dt);const At=r.convert(M.format,M.colorSpace),jt=r.convert(M.type);let Ht=y(M.internalFormat,At,jt,M.colorSpace,M.isVideoTexture);it(Y,M);let wt;const ee=M.mipmaps,O=M.isVideoTexture!==!0,gt=Ut.__version===void 0||at===!0,St=Z.dataReady,Lt=E(M,dt);if(M.isDepthTexture)Ht=v(M.format===ir,M.type),gt&&(O?e.texStorage2D(n.TEXTURE_2D,1,Ht,dt.width,dt.height):e.texImage2D(n.TEXTURE_2D,0,Ht,dt.width,dt.height,0,At,jt,null));else if(M.isDataTexture)if(ee.length>0){O&&gt&&e.texStorage2D(n.TEXTURE_2D,Lt,Ht,ee[0].width,ee[0].height);for(let pt=0,rt=ee.length;pt<rt;pt++)wt=ee[pt],O?St&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,wt.width,wt.height,At,jt,wt.data):e.texImage2D(n.TEXTURE_2D,pt,Ht,wt.width,wt.height,0,At,jt,wt.data);M.generateMipmaps=!1}else O?(gt&&e.texStorage2D(n.TEXTURE_2D,Lt,Ht,dt.width,dt.height),St&&Dt(M,dt,At,jt)):e.texImage2D(n.TEXTURE_2D,0,Ht,dt.width,dt.height,0,At,jt,dt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){O&&gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Lt,Ht,ee[0].width,ee[0].height,dt.depth);for(let pt=0,rt=ee.length;pt<rt;pt++)if(wt=ee[pt],M.format!==In)if(At!==null)if(O){if(St)if(M.layerUpdates.size>0){const Bt=eh(wt.width,wt.height,M.format,M.type);for(const Qt of M.layerUpdates){const be=wt.data.subarray(Qt*Bt/wt.data.BYTES_PER_ELEMENT,(Qt+1)*Bt/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,Qt,wt.width,wt.height,1,At,be)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,wt.width,wt.height,dt.depth,At,wt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pt,Ht,wt.width,wt.height,dt.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?St&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,wt.width,wt.height,dt.depth,At,jt,wt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,pt,Ht,wt.width,wt.height,dt.depth,0,At,jt,wt.data)}else{O&&gt&&e.texStorage2D(n.TEXTURE_2D,Lt,Ht,ee[0].width,ee[0].height);for(let pt=0,rt=ee.length;pt<rt;pt++)wt=ee[pt],M.format!==In?At!==null?O?St&&e.compressedTexSubImage2D(n.TEXTURE_2D,pt,0,0,wt.width,wt.height,At,wt.data):e.compressedTexImage2D(n.TEXTURE_2D,pt,Ht,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?St&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,wt.width,wt.height,At,jt,wt.data):e.texImage2D(n.TEXTURE_2D,pt,Ht,wt.width,wt.height,0,At,jt,wt.data)}else if(M.isDataArrayTexture)if(O){if(gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Lt,Ht,dt.width,dt.height,dt.depth),St)if(M.layerUpdates.size>0){const pt=eh(dt.width,dt.height,M.format,M.type);for(const rt of M.layerUpdates){const Bt=dt.data.subarray(rt*pt/dt.data.BYTES_PER_ELEMENT,(rt+1)*pt/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,rt,dt.width,dt.height,1,At,jt,Bt)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,At,jt,dt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ht,dt.width,dt.height,dt.depth,0,At,jt,dt.data);else if(M.isData3DTexture)O?(gt&&e.texStorage3D(n.TEXTURE_3D,Lt,Ht,dt.width,dt.height,dt.depth),St&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,At,jt,dt.data)):e.texImage3D(n.TEXTURE_3D,0,Ht,dt.width,dt.height,dt.depth,0,At,jt,dt.data);else if(M.isFramebufferTexture){if(gt)if(O)e.texStorage2D(n.TEXTURE_2D,Lt,Ht,dt.width,dt.height);else{let pt=dt.width,rt=dt.height;for(let Bt=0;Bt<Lt;Bt++)e.texImage2D(n.TEXTURE_2D,Bt,Ht,pt,rt,0,At,jt,null),pt>>=1,rt>>=1}}else if(ee.length>0){if(O&&gt){const pt=Yt(ee[0]);e.texStorage2D(n.TEXTURE_2D,Lt,Ht,pt.width,pt.height)}for(let pt=0,rt=ee.length;pt<rt;pt++)wt=ee[pt],O?St&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,At,jt,wt):e.texImage2D(n.TEXTURE_2D,pt,Ht,At,jt,wt);M.generateMipmaps=!1}else if(O){if(gt){const pt=Yt(dt);e.texStorage2D(n.TEXTURE_2D,Lt,Ht,pt.width,pt.height)}St&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,At,jt,dt)}else e.texImage2D(n.TEXTURE_2D,0,Ht,At,jt,dt);g(M)&&m(Y),Ut.__version=Z.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function J(A,M,k){if(M.image.length!==6)return;const Y=ot(A,M),at=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+k);const Z=i.get(at);if(at.version!==Z.__version||Y===!0){e.activeTexture(n.TEXTURE0+k);const Ut=le.getPrimaries(le.workingColorSpace),xt=M.colorSpace===ei?null:le.getPrimaries(M.colorSpace),Nt=M.colorSpace===ei||Ut===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);const It=M.isCompressedTexture||M.image[0].isCompressedTexture,dt=M.image[0]&&M.image[0].isDataTexture,At=[];for(let rt=0;rt<6;rt++)!It&&!dt?At[rt]=_(M.image[rt],!0,s.maxCubemapSize):At[rt]=dt?M.image[rt].image:M.image[rt],At[rt]=Wt(M,At[rt]);const jt=At[0],Ht=r.convert(M.format,M.colorSpace),wt=r.convert(M.type),ee=y(M.internalFormat,Ht,wt,M.colorSpace),O=M.isVideoTexture!==!0,gt=Z.__version===void 0||Y===!0,St=at.dataReady;let Lt=E(M,jt);it(n.TEXTURE_CUBE_MAP,M);let pt;if(It){O&&gt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,ee,jt.width,jt.height);for(let rt=0;rt<6;rt++){pt=At[rt].mipmaps;for(let Bt=0;Bt<pt.length;Bt++){const Qt=pt[Bt];M.format!==In?Ht!==null?O?St&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt,0,0,Qt.width,Qt.height,Ht,Qt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt,ee,Qt.width,Qt.height,0,Qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt,0,0,Qt.width,Qt.height,Ht,wt,Qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt,ee,Qt.width,Qt.height,0,Ht,wt,Qt.data)}}}else{if(pt=M.mipmaps,O&&gt){pt.length>0&&Lt++;const rt=Yt(At[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,ee,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(dt){O?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,At[rt].width,At[rt].height,Ht,wt,At[rt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,ee,At[rt].width,At[rt].height,0,Ht,wt,At[rt].data);for(let Bt=0;Bt<pt.length;Bt++){const be=pt[Bt].image[rt].image;O?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt+1,0,0,be.width,be.height,Ht,wt,be.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt+1,ee,be.width,be.height,0,Ht,wt,be.data)}}else{O?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Ht,wt,At[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,ee,Ht,wt,At[rt]);for(let Bt=0;Bt<pt.length;Bt++){const Qt=pt[Bt];O?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt+1,0,0,Ht,wt,Qt.image[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt+1,ee,Ht,wt,Qt.image[rt])}}}g(M)&&m(n.TEXTURE_CUBE_MAP),Z.__version=at.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function vt(A,M,k,Y,at,Z){const Ut=r.convert(k.format,k.colorSpace),xt=r.convert(k.type),Nt=y(k.internalFormat,Ut,xt,k.colorSpace),It=i.get(M),dt=i.get(k);if(dt.__renderTarget=M,!It.__hasExternalTextures){const At=Math.max(1,M.width>>Z),jt=Math.max(1,M.height>>Z);at===n.TEXTURE_3D||at===n.TEXTURE_2D_ARRAY?e.texImage3D(at,Z,Nt,At,jt,M.depth,0,Ut,xt,null):e.texImage2D(at,Z,Nt,At,jt,0,Ut,xt,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),ct(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,at,dt.__webglTexture,0,ft(M)):(at===n.TEXTURE_2D||at>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,at,dt.__webglTexture,Z),e.bindFramebuffer(n.FRAMEBUFFER,null)}function yt(A,M,k){if(n.bindRenderbuffer(n.RENDERBUFFER,A),M.depthBuffer){const Y=M.depthTexture,at=Y&&Y.isDepthTexture?Y.type:null,Z=v(M.stencilBuffer,at),Ut=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=ft(M);ct(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xt,Z,M.width,M.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,xt,Z,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Z,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ut,n.RENDERBUFFER,A)}else{const Y=M.textures;for(let at=0;at<Y.length;at++){const Z=Y[at],Ut=r.convert(Z.format,Z.colorSpace),xt=r.convert(Z.type),Nt=y(Z.internalFormat,Ut,xt,Z.colorSpace),It=ft(M);k&&ct(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,It,Nt,M.width,M.height):ct(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,It,Nt,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Nt,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Mt(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=i.get(M.depthTexture);Y.__renderTarget=M,(!Y.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),W(M.depthTexture,0);const at=Y.__webglTexture,Z=ft(M);if(M.depthTexture.format===nr)ct(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0);else if(M.depthTexture.format===ir)ct(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function Gt(A){const M=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){const Y=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Y){const at=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Y.removeEventListener("dispose",at)};Y.addEventListener("dispose",at),M.__depthDisposeCallback=at}M.__boundDepthTexture=Y}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const Y=A.texture.mipmaps;Y&&Y.length>0?Mt(M.__webglFramebuffer[0],A):Mt(M.__webglFramebuffer,A)}else if(k){M.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[Y]),M.__webglDepthbuffer[Y]===void 0)M.__webglDepthbuffer[Y]=n.createRenderbuffer(),yt(M.__webglDepthbuffer[Y],A,!1);else{const at=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,Z)}}else{const Y=A.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),yt(M.__webglDepthbuffer,A,!1);else{const at=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,Z)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Jt(A,M,k){const Y=i.get(A);M!==void 0&&vt(Y.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Gt(A)}function L(A){const M=A.texture,k=i.get(A),Y=i.get(M);A.addEventListener("dispose",C);const at=A.textures,Z=A.isWebGLCubeRenderTarget===!0,Ut=at.length>1;if(Ut||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=M.version,o.memory.textures++),Z){k.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer[xt]=[];for(let Nt=0;Nt<M.mipmaps.length;Nt++)k.__webglFramebuffer[xt][Nt]=n.createFramebuffer()}else k.__webglFramebuffer[xt]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer=[];for(let xt=0;xt<M.mipmaps.length;xt++)k.__webglFramebuffer[xt]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Ut)for(let xt=0,Nt=at.length;xt<Nt;xt++){const It=i.get(at[xt]);It.__webglTexture===void 0&&(It.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&ct(A)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let xt=0;xt<at.length;xt++){const Nt=at[xt];k.__webglColorRenderbuffer[xt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[xt]);const It=r.convert(Nt.format,Nt.colorSpace),dt=r.convert(Nt.type),At=y(Nt.internalFormat,It,dt,Nt.colorSpace,A.isXRRenderTarget===!0),jt=ft(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,jt,At,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,k.__webglColorRenderbuffer[xt])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),yt(k.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),it(n.TEXTURE_CUBE_MAP,M);for(let xt=0;xt<6;xt++)if(M.mipmaps&&M.mipmaps.length>0)for(let Nt=0;Nt<M.mipmaps.length;Nt++)vt(k.__webglFramebuffer[xt][Nt],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Nt);else vt(k.__webglFramebuffer[xt],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);g(M)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let xt=0,Nt=at.length;xt<Nt;xt++){const It=at[xt],dt=i.get(It);let At=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(At=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(At,dt.__webglTexture),it(At,It),vt(k.__webglFramebuffer,A,It,n.COLOR_ATTACHMENT0+xt,At,0),g(It)&&m(At)}e.unbindTexture()}else{let xt=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(xt=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(xt,Y.__webglTexture),it(xt,M),M.mipmaps&&M.mipmaps.length>0)for(let Nt=0;Nt<M.mipmaps.length;Nt++)vt(k.__webglFramebuffer[Nt],A,M,n.COLOR_ATTACHMENT0,xt,Nt);else vt(k.__webglFramebuffer,A,M,n.COLOR_ATTACHMENT0,xt,0);g(M)&&m(xt),e.unbindTexture()}A.depthBuffer&&Gt(A)}function st(A){const M=A.textures;for(let k=0,Y=M.length;k<Y;k++){const at=M[k];if(g(at)){const Z=x(A),Ut=i.get(at).__webglTexture;e.bindTexture(Z,Ut),m(Z),e.unbindTexture()}}}const et=[],tt=[];function H(A){if(A.samples>0){if(ct(A)===!1){const M=A.textures,k=A.width,Y=A.height;let at=n.COLOR_BUFFER_BIT;const Z=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ut=i.get(A),xt=M.length>1;if(xt)for(let It=0;It<M.length;It++)e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer);const Nt=A.texture.mipmaps;Nt&&Nt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let It=0;It<M.length;It++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(at|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(at|=n.STENCIL_BUFFER_BIT)),xt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[It]);const dt=i.get(M[It]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,dt,0)}n.blitFramebuffer(0,0,k,Y,0,0,k,Y,at,n.NEAREST),l===!0&&(et.length=0,tt.length=0,et.push(n.COLOR_ATTACHMENT0+It),A.depthBuffer&&A.resolveDepthBuffer===!1&&(et.push(Z),tt.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,tt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,et))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xt)for(let It=0;It<M.length;It++){e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[It]);const dt=i.get(M[It]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,dt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const M=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function ft(A){return Math.min(s.maxSamples,A.samples)}function ct(A){const M=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ut(A){const M=o.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function Wt(A,M){const k=A.colorSpace,Y=A.format,at=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==Ms&&k!==ei&&(le.getTransfer(k)===pe?(Y!==In||at!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),M}function Yt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=F,this.setTexture2D=W,this.setTexture2DArray=q,this.setTexture3D=N,this.setTextureCube=P,this.rebindTextures=Jt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=H,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=ct}function T1(n,t){function e(i,s=ei){let r;const o=le.getTransfer(s);if(i===Vn)return n.UNSIGNED_BYTE;if(i===Fl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Bl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Yh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===jh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===qh)return n.BYTE;if(i===$h)return n.SHORT;if(i===tr)return n.UNSIGNED_SHORT;if(i===Ol)return n.INT;if(i===zi)return n.UNSIGNED_INT;if(i===Bn)return n.FLOAT;if(i===Hn)return n.HALF_FLOAT;if(i===Kh)return n.ALPHA;if(i===Zh)return n.RGB;if(i===In)return n.RGBA;if(i===nr)return n.DEPTH_COMPONENT;if(i===ir)return n.DEPTH_STENCIL;if(i===zl)return n.RED;if(i===kl)return n.RED_INTEGER;if(i===Jh)return n.RG;if(i===Hl)return n.RG_INTEGER;if(i===Vl)return n.RGBA_INTEGER;if(i===uo||i===fo||i===po||i===mo)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ga||i===Wa||i===Xa||i===qa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$a||i===Ya||i===ja)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$a||i===Ya)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ja)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ka||i===Za||i===Ja||i===Qa||i===tl||i===el||i===nl||i===il||i===sl||i===rl||i===ol||i===al||i===ll||i===cl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ka)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Za)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ja)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===tl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===el)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===il)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ol)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===al)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ll)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hl||i===ul||i===dl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===hl)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fl||i===pl||i===ml||i===gl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===fl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ml)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===er?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const A1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C1=`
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

}`;class R1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new du(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new He({vertexShader:A1,fragmentShader:C1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new kt(new Xi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class P1 extends Ts{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null;const _=typeof XRWebGLBinding<"u",g=new R1,m={},x=e.getContextAttributes();let y=null,v=null;const E=[],T=[],C=new nt;let I=null;const b=new bn;b.viewport=new Ue;const S=new bn;S.viewport=new Ue;const D=[b,S],F=new jf;let G=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let J=E[j];return J===void 0&&(J=new ha,E[j]=J),J.getTargetRaySpace()},this.getControllerGrip=function(j){let J=E[j];return J===void 0&&(J=new ha,E[j]=J),J.getGripSpace()},this.getHand=function(j){let J=E[j];return J===void 0&&(J=new ha,E[j]=J),J.getHandSpace()};function W(j){const J=T.indexOf(j.inputSource);if(J===-1)return;const vt=E[J];vt!==void 0&&(vt.update(j.inputSource,j.frame,c||o),vt.dispatchEvent({type:j.type,data:j.inputSource}))}function q(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",N);for(let j=0;j<E.length;j++){const J=T[j];J!==null&&(T[j]=null,E[j].disconnect(J))}G=null,K=null,g.reset();for(const j in m)delete m[j];t.setRenderTarget(y),f=null,d=null,u=null,s=null,v=null,Dt.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",q),s.addEventListener("inputsourceschange",N),x.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(C),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,yt=null,Mt=null;x.depth&&(Mt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=x.stencil?ir:nr,yt=x.stencil?er:zi);const Gt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Gt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new wn(d.textureWidth,d.textureHeight,{format:In,type:Vn,depthTexture:new uu(d.textureWidth,d.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const vt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new wn(f.framebufferWidth,f.framebufferHeight,{format:In,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Dt.setContext(s),Dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function N(j){for(let J=0;J<j.removed.length;J++){const vt=j.removed[J],yt=T.indexOf(vt);yt>=0&&(T[yt]=null,E[yt].disconnect(vt))}for(let J=0;J<j.added.length;J++){const vt=j.added[J];let yt=T.indexOf(vt);if(yt===-1){for(let Gt=0;Gt<E.length;Gt++)if(Gt>=T.length){T.push(vt),yt=Gt;break}else if(T[Gt]===null){T[Gt]=vt,yt=Gt;break}if(yt===-1)break}const Mt=E[yt];Mt&&Mt.connect(vt)}}const P=new R,V=new R;function Q(j,J,vt){P.setFromMatrixPosition(J.matrixWorld),V.setFromMatrixPosition(vt.matrixWorld);const yt=P.distanceTo(V),Mt=J.projectionMatrix.elements,Gt=vt.projectionMatrix.elements,Jt=Mt[14]/(Mt[10]-1),L=Mt[14]/(Mt[10]+1),st=(Mt[9]+1)/Mt[5],et=(Mt[9]-1)/Mt[5],tt=(Mt[8]-1)/Mt[0],H=(Gt[8]+1)/Gt[0],ft=Jt*tt,ct=Jt*H,ut=yt/(-tt+H),Wt=ut*-tt;if(J.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Wt),j.translateZ(ut),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Mt[10]===-1)j.projectionMatrix.copy(J.projectionMatrix),j.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Yt=Jt+ut,A=L+ut,M=ft-Wt,k=ct+(yt-Wt),Y=st*L/A*Yt,at=et*L/A*Yt;j.projectionMatrix.makePerspective(M,k,Y,at,Yt,A),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function lt(j,J){J===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(J.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let J=j.near,vt=j.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(vt=g.depthFar)),F.near=S.near=b.near=J,F.far=S.far=b.far=vt,(G!==F.near||K!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),G=F.near,K=F.far),F.layers.mask=j.layers.mask|6,b.layers.mask=F.layers.mask&3,S.layers.mask=F.layers.mask&5;const yt=j.parent,Mt=F.cameras;lt(F,yt);for(let Gt=0;Gt<Mt.length;Gt++)lt(Mt[Gt],yt);Mt.length===2?Q(F,b,S):F.projectionMatrix.copy(b.projectionMatrix),it(j,F,yt)};function it(j,J,vt){vt===null?j.matrix.copy(J.matrixWorld):(j.matrix.copy(vt.matrixWorld),j.matrix.invert(),j.matrix.multiply(J.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(J.projectionMatrix),j.projectionMatrixInverse.copy(J.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=vl*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(j){return m[j]};let ot=null;function Rt(j,J){if(h=J.getViewerPose(c||o),p=J,h!==null){const vt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let yt=!1;vt.length!==F.cameras.length&&(F.cameras.length=0,yt=!0);for(let L=0;L<vt.length;L++){const st=vt[L];let et=null;if(f!==null)et=f.getViewport(st);else{const H=u.getViewSubImage(d,st);et=H.viewport,L===0&&(t.setRenderTargetTextures(v,H.colorTexture,H.depthStencilTexture),t.setRenderTarget(v))}let tt=D[L];tt===void 0&&(tt=new bn,tt.layers.enable(L),tt.viewport=new Ue,D[L]=tt),tt.matrix.fromArray(st.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(st.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(et.x,et.y,et.width,et.height),L===0&&(F.matrix.copy(tt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),yt===!0&&F.cameras.push(tt)}const Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();const L=u.getDepthInformation(vt[0]);L&&L.isValid&&L.texture&&g.init(L,s.renderState)}if(Mt&&Mt.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let L=0;L<vt.length;L++){const st=vt[L].camera;if(st){let et=m[st];et||(et=new du,m[st]=et);const tt=u.getCameraImage(st);et.sourceTexture=tt}}}}for(let vt=0;vt<E.length;vt++){const yt=T[vt],Mt=E[vt];yt!==null&&Mt!==void 0&&Mt.update(yt,J,c||o)}ot&&ot(j,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),p=null}const Dt=new bu;Dt.setAnimationLoop(Rt),this.setAnimationLoop=function(j){ot=j},this.dispose=function(){}}}const Ai=new Gn,I1=new ge;function L1(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,ou(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,x,y,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,x,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ln&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ln&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const x=t.get(m),y=x.envMap,v=x.envMapRotation;y&&(g.envMap.value=y,Ai.copy(v),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),g.envMapRotation.value.setFromMatrix4(I1.makeRotationFromEuler(Ai)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,x){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ln&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){const x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function D1(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){const v=y.program;i.uniformBlockBinding(x,v)}function c(x,y){let v=s[x.id];v===void 0&&(p(x),v=h(x),s[x.id]=v,x.addEventListener("dispose",g));const E=y.program;i.updateUBOMapping(x,E);const T=t.render.frame;r[x.id]!==T&&(d(x),r[x.id]=T)}function h(x){const y=u();x.__bindingPointIndex=y;const v=n.createBuffer(),E=x.__size,T=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,E,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const y=s[x.id],v=x.uniforms,E=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let T=0,C=v.length;T<C;T++){const I=Array.isArray(v[T])?v[T]:[v[T]];for(let b=0,S=I.length;b<S;b++){const D=I[b];if(f(D,T,b,E)===!0){const F=D.__offset,G=Array.isArray(D.value)?D.value:[D.value];let K=0;for(let W=0;W<G.length;W++){const q=G[W],N=_(q);typeof q=="number"||typeof q=="boolean"?(D.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,F+K,D.__data)):q.isMatrix3?(D.__data[0]=q.elements[0],D.__data[1]=q.elements[1],D.__data[2]=q.elements[2],D.__data[3]=0,D.__data[4]=q.elements[3],D.__data[5]=q.elements[4],D.__data[6]=q.elements[5],D.__data[7]=0,D.__data[8]=q.elements[6],D.__data[9]=q.elements[7],D.__data[10]=q.elements[8],D.__data[11]=0):(q.toArray(D.__data,K),K+=N.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(x,y,v,E){const T=x.value,C=y+"_"+v;if(E[C]===void 0)return typeof T=="number"||typeof T=="boolean"?E[C]=T:E[C]=T.clone(),!0;{const I=E[C];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return E[C]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function p(x){const y=x.uniforms;let v=0;const E=16;for(let C=0,I=y.length;C<I;C++){const b=Array.isArray(y[C])?y[C]:[y[C]];for(let S=0,D=b.length;S<D;S++){const F=b[S],G=Array.isArray(F.value)?F.value:[F.value];for(let K=0,W=G.length;K<W;K++){const q=G[K],N=_(q),P=v%E,V=P%N.boundary,Q=P+V;v+=V,Q!==0&&E-Q<N.storage&&(v+=E-Q),F.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=N.storage}}}const T=v%E;return T>0&&(v+=E-T),x.__size=v,x.__cache={},this}function _(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function g(x){const y=x.target;y.removeEventListener("dispose",g);const v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(const x in s)n.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}class U1{constructor(t={}){const{canvas:e=Pd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const p=new Uint32Array(4),_=new Int32Array(4);let g=null,m=null;const x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let E=!1;this._outputColorSpace=$e;let T=0,C=0,I=null,b=-1,S=null;const D=new Ue,F=new Ue;let G=null;const K=new Et(0);let W=0,q=e.width,N=e.height,P=1,V=null,Q=null;const lt=new Ue(0,0,q,N),it=new Ue(0,0,q,N);let ot=!1;const Rt=new $l;let Dt=!1,j=!1;const J=new ge,vt=new R,yt=new Ue,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Gt=!1;function Jt(){return I===null?P:1}let L=i;function st(w,B){return e.getContext(w,B)}try{const w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ll}`),e.addEventListener("webglcontextlost",St,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),L===null){const B="webgl2";if(L=st(B,w),L===null)throw st(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let et,tt,H,ft,ct,ut,Wt,Yt,A,M,k,Y,at,Z,Ut,xt,Nt,It,dt,At,jt,Ht,wt,ee;function O(){et=new Wm(L),et.init(),Ht=new T1(L,et),tt=new Fm(L,et,t,Ht),H=new E1(L,et),tt.reversedDepthBuffer&&d&&H.buffers.depth.setReversed(!0),ft=new $m(L),ct=new u1,ut=new w1(L,et,H,ct,tt,Ht,ft),Wt=new zm(v),Yt=new Gm(v),A=new Qf(L),wt=new Nm(L,A),M=new Xm(L,A,ft,wt),k=new jm(L,M,A,ft),dt=new Ym(L,tt,ut),xt=new Bm(ct),Y=new h1(v,Wt,Yt,et,tt,wt,xt),at=new L1(v,ct),Z=new f1,Ut=new x1(et),It=new Um(v,Wt,Yt,H,k,f,l),Nt=new S1(v,k,tt),ee=new D1(L,ft,tt,H),At=new Om(L,et,ft),jt=new qm(L,et,ft),ft.programs=Y.programs,v.capabilities=tt,v.extensions=et,v.properties=ct,v.renderLists=Z,v.shadowMap=Nt,v.state=H,v.info=ft}O();const gt=new P1(v,L);this.xr=gt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const w=et.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=et.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(w){w!==void 0&&(P=w,this.setSize(q,N,!1))},this.getSize=function(w){return w.set(q,N)},this.setSize=function(w,B,X=!0){if(gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=w,N=B,e.width=Math.floor(w*P),e.height=Math.floor(B*P),X===!0&&(e.style.width=w+"px",e.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(q*P,N*P).floor()},this.setDrawingBufferSize=function(w,B,X){q=w,N=B,P=X,e.width=Math.floor(w*X),e.height=Math.floor(B*X),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(D)},this.getViewport=function(w){return w.copy(lt)},this.setViewport=function(w,B,X,$){w.isVector4?lt.set(w.x,w.y,w.z,w.w):lt.set(w,B,X,$),H.viewport(D.copy(lt).multiplyScalar(P).round())},this.getScissor=function(w){return w.copy(it)},this.setScissor=function(w,B,X,$){w.isVector4?it.set(w.x,w.y,w.z,w.w):it.set(w,B,X,$),H.scissor(F.copy(it).multiplyScalar(P).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(w){H.setScissorTest(ot=w)},this.setOpaqueSort=function(w){V=w},this.setTransparentSort=function(w){Q=w},this.getClearColor=function(w){return w.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,X=!0){let $=0;if(w){let z=!1;if(I!==null){const mt=I.texture.format;z=mt===Vl||mt===Hl||mt===kl}if(z){const mt=I.texture.type,Tt=mt===Vn||mt===zi||mt===tr||mt===er||mt===Fl||mt===Bl,Ot=It.getClearColor(),Pt=It.getClearAlpha(),$t=Ot.r,Kt=Ot.g,Xt=Ot.b;Tt?(p[0]=$t,p[1]=Kt,p[2]=Xt,p[3]=Pt,L.clearBufferuiv(L.COLOR,0,p)):(_[0]=$t,_[1]=Kt,_[2]=Xt,_[3]=Pt,L.clearBufferiv(L.COLOR,0,_))}else $|=L.COLOR_BUFFER_BIT}B&&($|=L.DEPTH_BUFFER_BIT),X&&($|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),It.dispose(),Z.dispose(),Ut.dispose(),ct.dispose(),Wt.dispose(),Yt.dispose(),k.dispose(),wt.dispose(),ee.dispose(),Y.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",Dn),gt.removeEventListener("sessionend",cc),xi.stop()};function St(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const w=ft.autoReset,B=Nt.enabled,X=Nt.autoUpdate,$=Nt.needsUpdate,z=Nt.type;O(),ft.autoReset=w,Nt.enabled=B,Nt.autoUpdate=X,Nt.needsUpdate=$,Nt.type=z}function pt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function rt(w){const B=w.target;B.removeEventListener("dispose",rt),Bt(B)}function Bt(w){Qt(w),ct.remove(w)}function Qt(w){const B=ct.get(w).programs;B!==void 0&&(B.forEach(function(X){Y.releaseProgram(X)}),w.isShaderMaterial&&Y.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,X,$,z,mt){B===null&&(B=Mt);const Tt=z.isMesh&&z.matrixWorld.determinant()<0,Ot=Wu(w,B,X,$,z);H.setMaterial($,Tt);let Pt=X.index,$t=1;if($.wireframe===!0){if(Pt=M.getWireframeAttribute(X),Pt===void 0)return;$t=2}const Kt=X.drawRange,Xt=X.attributes.position;let oe=Kt.start*$t,_e=(Kt.start+Kt.count)*$t;mt!==null&&(oe=Math.max(oe,mt.start*$t),_e=Math.min(_e,(mt.start+mt.count)*$t)),Pt!==null?(oe=Math.max(oe,0),_e=Math.min(_e,Pt.count)):Xt!=null&&(oe=Math.max(oe,0),_e=Math.min(_e,Xt.count));const De=_e-oe;if(De<0||De===1/0)return;wt.setup(z,$,Ot,X,Pt);let Ee,xe=At;if(Pt!==null&&(Ee=A.get(Pt),xe=jt,xe.setIndex(Ee)),z.isMesh)$.wireframe===!0?(H.setLineWidth($.wireframeLinewidth*Jt()),xe.setMode(L.LINES)):xe.setMode(L.TRIANGLES);else if(z.isLine){let qt=$.linewidth;qt===void 0&&(qt=1),H.setLineWidth(qt*Jt()),z.isLineSegments?xe.setMode(L.LINES):z.isLineLoop?xe.setMode(L.LINE_LOOP):xe.setMode(L.LINE_STRIP)}else z.isPoints?xe.setMode(L.POINTS):z.isSprite&&xe.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)sr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))xe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const qt=z._multiDrawStarts,Re=z._multiDrawCounts,he=z._multiDrawCount,dn=Pt?A.get(Pt).bytesPerElement:1,qi=ct.get($).currentProgram.getUniforms();for(let fn=0;fn<he;fn++)qi.setValue(L,"_gl_DrawID",fn),xe.render(qt[fn]/dn,Re[fn])}else if(z.isInstancedMesh)xe.renderInstances(oe,De,z.count);else if(X.isInstancedBufferGeometry){const qt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Re=Math.min(X.instanceCount,qt);xe.renderInstances(oe,De,Re)}else xe.render(oe,De)};function be(w,B,X){w.transparent===!0&&w.side===ke&&w.forceSinglePass===!1?(w.side=ln,w.needsUpdate=!0,vr(w,B,X),w.side=_i,w.needsUpdate=!0,vr(w,B,X),w.side=ke):vr(w,B,X)}this.compile=function(w,B,X=null){X===null&&(X=w),m=Ut.get(X),m.init(B),y.push(m),X.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),w!==X&&w.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),m.setupLights();const $=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const mt=z.material;if(mt)if(Array.isArray(mt))for(let Tt=0;Tt<mt.length;Tt++){const Ot=mt[Tt];be(Ot,X,z),$.add(Ot)}else be(mt,X,z),$.add(mt)}),m=y.pop(),$},this.compileAsync=function(w,B,X=null){const $=this.compile(w,B,X);return new Promise(z=>{function mt(){if($.forEach(function(Tt){ct.get(Tt).currentProgram.isReady()&&$.delete(Tt)}),$.size===0){z(w);return}setTimeout(mt,10)}et.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let ue=null;function $n(w){ue&&ue(w)}function Dn(){xi.stop()}function cc(){xi.start()}const xi=new bu;xi.setAnimationLoop($n),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(w){ue=w,gt.setAnimationLoop(w),w===null?xi.stop():xi.start()},gt.addEventListener("sessionstart",Dn),gt.addEventListener("sessionend",cc),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(B),B=gt.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,B,I),m=Ut.get(w,y.length),m.init(B),y.push(m),J.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Rt.setFromProjectionMatrix(J,zn,B.reversedDepth),j=this.localClippingEnabled,Dt=xt.init(this.clippingPlanes,j),g=Z.get(w,x.length),g.init(),x.push(g),gt.enabled===!0&&gt.isPresenting===!0){const mt=v.xr.getDepthSensingMesh();mt!==null&&zo(mt,B,-1/0,v.sortObjects)}zo(w,B,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(V,Q),Gt=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,Gt&&It.addToRenderList(g,w),this.info.render.frame++,Dt===!0&&xt.beginShadows();const X=m.state.shadowsArray;Nt.render(X,w,B),Dt===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=g.opaque,z=g.transmissive;if(m.setupLights(),B.isArrayCamera){const mt=B.cameras;if(z.length>0)for(let Tt=0,Ot=mt.length;Tt<Ot;Tt++){const Pt=mt[Tt];uc($,z,w,Pt)}Gt&&It.render(w);for(let Tt=0,Ot=mt.length;Tt<Ot;Tt++){const Pt=mt[Tt];hc(g,w,Pt,Pt.viewport)}}else z.length>0&&uc($,z,w,B),Gt&&It.render(w),hc(g,w,B);I!==null&&C===0&&(ut.updateMultisampleRenderTarget(I),ut.updateRenderTargetMipmap(I)),w.isScene===!0&&w.onAfterRender(v,w,B),wt.resetDefaultState(),b=-1,S=null,y.pop(),y.length>0?(m=y[y.length-1],Dt===!0&&xt.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function zo(w,B,X,$){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Rt.intersectsSprite(w)){$&&yt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(J);const Tt=k.update(w),Ot=w.material;Ot.visible&&g.push(w,Tt,Ot,X,yt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Rt.intersectsObject(w))){const Tt=k.update(w),Ot=w.material;if($&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),yt.copy(w.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),yt.copy(Tt.boundingSphere.center)),yt.applyMatrix4(w.matrixWorld).applyMatrix4(J)),Array.isArray(Ot)){const Pt=Tt.groups;for(let $t=0,Kt=Pt.length;$t<Kt;$t++){const Xt=Pt[$t],oe=Ot[Xt.materialIndex];oe&&oe.visible&&g.push(w,Tt,oe,X,yt.z,Xt)}}else Ot.visible&&g.push(w,Tt,Ot,X,yt.z,null)}}const mt=w.children;for(let Tt=0,Ot=mt.length;Tt<Ot;Tt++)zo(mt[Tt],B,X,$)}function hc(w,B,X,$){const z=w.opaque,mt=w.transmissive,Tt=w.transparent;m.setupLightsView(X),Dt===!0&&xt.setGlobalState(v.clippingPlanes,X),$&&H.viewport(D.copy($)),z.length>0&&_r(z,B,X),mt.length>0&&_r(mt,B,X),Tt.length>0&&_r(Tt,B,X),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function uc(w,B,X,$){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[$.id]===void 0&&(m.state.transmissionRenderTarget[$.id]=new wn(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Hn:Vn,minFilter:Oi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));const mt=m.state.transmissionRenderTarget[$.id],Tt=$.viewport||D;mt.setSize(Tt.z*v.transmissionResolutionScale,Tt.w*v.transmissionResolutionScale);const Ot=v.getRenderTarget(),Pt=v.getActiveCubeFace(),$t=v.getActiveMipmapLevel();v.setRenderTarget(mt),v.getClearColor(K),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),Gt&&It.render(X);const Kt=v.toneMapping;v.toneMapping=mi;const Xt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),m.setupLightsView($),Dt===!0&&xt.setGlobalState(v.clippingPlanes,$),_r(w,X,$),ut.updateMultisampleRenderTarget(mt),ut.updateRenderTargetMipmap(mt),et.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let _e=0,De=B.length;_e<De;_e++){const Ee=B[_e],xe=Ee.object,qt=Ee.geometry,Re=Ee.material,he=Ee.group;if(Re.side===ke&&xe.layers.test($.layers)){const dn=Re.side;Re.side=ln,Re.needsUpdate=!0,dc(xe,X,$,qt,Re,he),Re.side=dn,Re.needsUpdate=!0,oe=!0}}oe===!0&&(ut.updateMultisampleRenderTarget(mt),ut.updateRenderTargetMipmap(mt))}v.setRenderTarget(Ot,Pt,$t),v.setClearColor(K,W),Xt!==void 0&&($.viewport=Xt),v.toneMapping=Kt}function _r(w,B,X){const $=B.isScene===!0?B.overrideMaterial:null;for(let z=0,mt=w.length;z<mt;z++){const Tt=w[z],Ot=Tt.object,Pt=Tt.geometry,$t=Tt.group;let Kt=Tt.material;Kt.allowOverride===!0&&$!==null&&(Kt=$),Ot.layers.test(X.layers)&&dc(Ot,B,X,Pt,Kt,$t)}}function dc(w,B,X,$,z,mt){w.onBeforeRender(v,B,X,$,z,mt),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(v,B,X,$,w,mt),z.transparent===!0&&z.side===ke&&z.forceSinglePass===!1?(z.side=ln,z.needsUpdate=!0,v.renderBufferDirect(X,B,$,z,w,mt),z.side=_i,z.needsUpdate=!0,v.renderBufferDirect(X,B,$,z,w,mt),z.side=ke):v.renderBufferDirect(X,B,$,z,w,mt),w.onAfterRender(v,B,X,$,z,mt)}function vr(w,B,X){B.isScene!==!0&&(B=Mt);const $=ct.get(w),z=m.state.lights,mt=m.state.shadowsArray,Tt=z.state.version,Ot=Y.getParameters(w,z.state,mt,B,X),Pt=Y.getProgramCacheKey(Ot);let $t=$.programs;$.environment=w.isMeshStandardMaterial?B.environment:null,$.fog=B.fog,$.envMap=(w.isMeshStandardMaterial?Yt:Wt).get(w.envMap||$.environment),$.envMapRotation=$.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,$t===void 0&&(w.addEventListener("dispose",rt),$t=new Map,$.programs=$t);let Kt=$t.get(Pt);if(Kt!==void 0){if($.currentProgram===Kt&&$.lightsStateVersion===Tt)return pc(w,Ot),Kt}else Ot.uniforms=Y.getUniforms(w),w.onBeforeCompile(Ot,v),Kt=Y.acquireProgram(Ot,Pt),$t.set(Pt,Kt),$.uniforms=Ot.uniforms;const Xt=$.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Xt.clippingPlanes=xt.uniform),pc(w,Ot),$.needsLights=qu(w),$.lightsStateVersion=Tt,$.needsLights&&(Xt.ambientLightColor.value=z.state.ambient,Xt.lightProbe.value=z.state.probe,Xt.directionalLights.value=z.state.directional,Xt.directionalLightShadows.value=z.state.directionalShadow,Xt.spotLights.value=z.state.spot,Xt.spotLightShadows.value=z.state.spotShadow,Xt.rectAreaLights.value=z.state.rectArea,Xt.ltc_1.value=z.state.rectAreaLTC1,Xt.ltc_2.value=z.state.rectAreaLTC2,Xt.pointLights.value=z.state.point,Xt.pointLightShadows.value=z.state.pointShadow,Xt.hemisphereLights.value=z.state.hemi,Xt.directionalShadowMap.value=z.state.directionalShadowMap,Xt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Xt.spotShadowMap.value=z.state.spotShadowMap,Xt.spotLightMatrix.value=z.state.spotLightMatrix,Xt.spotLightMap.value=z.state.spotLightMap,Xt.pointShadowMap.value=z.state.pointShadowMap,Xt.pointShadowMatrix.value=z.state.pointShadowMatrix),$.currentProgram=Kt,$.uniformsList=null,Kt}function fc(w){if(w.uniformsList===null){const B=w.currentProgram.getUniforms();w.uniformsList=go.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function pc(w,B){const X=ct.get(w);X.outputColorSpace=B.outputColorSpace,X.batching=B.batching,X.batchingColor=B.batchingColor,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.instancingMorph=B.instancingMorph,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function Wu(w,B,X,$,z){B.isScene!==!0&&(B=Mt),ut.resetTextureUnits();const mt=B.fog,Tt=$.isMeshStandardMaterial?B.environment:null,Ot=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ms,Pt=($.isMeshStandardMaterial?Yt:Wt).get($.envMap||Tt),$t=$.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Kt=!!X.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Xt=!!X.morphAttributes.position,oe=!!X.morphAttributes.normal,_e=!!X.morphAttributes.color;let De=mi;$.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(De=v.toneMapping);const Ee=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,xe=Ee!==void 0?Ee.length:0,qt=ct.get($),Re=m.state.lights;if(Dt===!0&&(j===!0||w!==S)){const sn=w===S&&$.id===b;xt.setState($,w,sn)}let he=!1;$.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==Re.state.version||qt.outputColorSpace!==Ot||z.isBatchedMesh&&qt.batching===!1||!z.isBatchedMesh&&qt.batching===!0||z.isBatchedMesh&&qt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&qt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&qt.instancing===!1||!z.isInstancedMesh&&qt.instancing===!0||z.isSkinnedMesh&&qt.skinning===!1||!z.isSkinnedMesh&&qt.skinning===!0||z.isInstancedMesh&&qt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&qt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&qt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&qt.instancingMorph===!1&&z.morphTexture!==null||qt.envMap!==Pt||$.fog===!0&&qt.fog!==mt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==xt.numPlanes||qt.numIntersection!==xt.numIntersection)||qt.vertexAlphas!==$t||qt.vertexTangents!==Kt||qt.morphTargets!==Xt||qt.morphNormals!==oe||qt.morphColors!==_e||qt.toneMapping!==De||qt.morphTargetsCount!==xe)&&(he=!0):(he=!0,qt.__version=$.version);let dn=qt.currentProgram;he===!0&&(dn=vr($,B,z));let qi=!1,fn=!1,Us=!1;const Pe=dn.getUniforms(),vn=qt.uniforms;if(H.useProgram(dn.program)&&(qi=!0,fn=!0,Us=!0),$.id!==b&&(b=$.id,fn=!0),qi||S!==w){H.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Pe.setValue(L,"projectionMatrix",w.projectionMatrix),Pe.setValue(L,"viewMatrix",w.matrixWorldInverse);const hn=Pe.map.cameraPosition;hn!==void 0&&hn.setValue(L,vt.setFromMatrixPosition(w.matrixWorld)),tt.logarithmicDepthBuffer&&Pe.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Pe.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,fn=!0,Us=!0)}if(z.isSkinnedMesh){Pe.setOptional(L,z,"bindMatrix"),Pe.setOptional(L,z,"bindMatrixInverse");const sn=z.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Pe.setValue(L,"boneTexture",sn.boneTexture,ut))}z.isBatchedMesh&&(Pe.setOptional(L,z,"batchingTexture"),Pe.setValue(L,"batchingTexture",z._matricesTexture,ut),Pe.setOptional(L,z,"batchingIdTexture"),Pe.setValue(L,"batchingIdTexture",z._indirectTexture,ut),Pe.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&Pe.setValue(L,"batchingColorTexture",z._colorsTexture,ut));const xn=X.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&dt.update(z,X,dn),(fn||qt.receiveShadow!==z.receiveShadow)&&(qt.receiveShadow=z.receiveShadow,Pe.setValue(L,"receiveShadow",z.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(vn.envMap.value=Pt,vn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&B.environment!==null&&(vn.envMapIntensity.value=B.environmentIntensity),fn&&(Pe.setValue(L,"toneMappingExposure",v.toneMappingExposure),qt.needsLights&&Xu(vn,Us),mt&&$.fog===!0&&at.refreshFogUniforms(vn,mt),at.refreshMaterialUniforms(vn,$,P,N,m.state.transmissionRenderTarget[w.id]),go.upload(L,fc(qt),vn,ut)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(go.upload(L,fc(qt),vn,ut),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Pe.setValue(L,"center",z.center),Pe.setValue(L,"modelViewMatrix",z.modelViewMatrix),Pe.setValue(L,"normalMatrix",z.normalMatrix),Pe.setValue(L,"modelMatrix",z.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const sn=$.uniformsGroups;for(let hn=0,ko=sn.length;hn<ko;hn++){const yi=sn[hn];ee.update(yi,dn),ee.bind(yi,dn)}}return dn}function Xu(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function qu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(w,B,X){const $=ct.get(w);$.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),ct.get(w.texture).__webglTexture=B,ct.get(w.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:X,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){const X=ct.get(w);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0};const $u=L.createFramebuffer();this.setRenderTarget=function(w,B=0,X=0){I=w,T=B,C=X;let $=!0,z=null,mt=!1,Tt=!1;if(w){const Pt=ct.get(w);if(Pt.__useDefaultFramebuffer!==void 0)H.bindFramebuffer(L.FRAMEBUFFER,null),$=!1;else if(Pt.__webglFramebuffer===void 0)ut.setupRenderTarget(w);else if(Pt.__hasExternalTextures)ut.rebindTextures(w,ct.get(w.texture).__webglTexture,ct.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Xt=w.depthTexture;if(Pt.__boundDepthTexture!==Xt){if(Xt!==null&&ct.has(Xt)&&(w.width!==Xt.image.width||w.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ut.setupDepthRenderbuffer(w)}}const $t=w.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Tt=!0);const Kt=ct.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Kt[B])?z=Kt[B][X]:z=Kt[B],mt=!0):w.samples>0&&ut.useMultisampledRTT(w)===!1?z=ct.get(w).__webglMultisampledFramebuffer:Array.isArray(Kt)?z=Kt[X]:z=Kt,D.copy(w.viewport),F.copy(w.scissor),G=w.scissorTest}else D.copy(lt).multiplyScalar(P).floor(),F.copy(it).multiplyScalar(P).floor(),G=ot;if(X!==0&&(z=$u),H.bindFramebuffer(L.FRAMEBUFFER,z)&&$&&H.drawBuffers(w,z),H.viewport(D),H.scissor(F),H.setScissorTest(G),mt){const Pt=ct.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+B,Pt.__webglTexture,X)}else if(Tt){const Pt=B;for(let $t=0;$t<w.textures.length;$t++){const Kt=ct.get(w.textures[$t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+$t,Kt.__webglTexture,X,Pt)}}else if(w!==null&&X!==0){const Pt=ct.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Pt.__webglTexture,X)}b=-1},this.readRenderTargetPixels=function(w,B,X,$,z,mt,Tt,Ot=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=ct.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Tt!==void 0&&(Pt=Pt[Tt]),Pt){H.bindFramebuffer(L.FRAMEBUFFER,Pt);try{const $t=w.textures[Ot],Kt=$t.format,Xt=$t.type;if(!tt.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-$&&X>=0&&X<=w.height-z&&(w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ot),L.readPixels(B,X,$,z,Ht.convert(Kt),Ht.convert(Xt),mt))}finally{const $t=I!==null?ct.get(I).__webglFramebuffer:null;H.bindFramebuffer(L.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(w,B,X,$,z,mt,Tt,Ot=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=ct.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Tt!==void 0&&(Pt=Pt[Tt]),Pt)if(B>=0&&B<=w.width-$&&X>=0&&X<=w.height-z){H.bindFramebuffer(L.FRAMEBUFFER,Pt);const $t=w.textures[Ot],Kt=$t.format,Xt=$t.type;if(!tt.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const oe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,oe),L.bufferData(L.PIXEL_PACK_BUFFER,mt.byteLength,L.STREAM_READ),w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ot),L.readPixels(B,X,$,z,Ht.convert(Kt),Ht.convert(Xt),0);const _e=I!==null?ct.get(I).__webglFramebuffer:null;H.bindFramebuffer(L.FRAMEBUFFER,_e);const De=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Id(L,De,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,oe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,mt),L.deleteBuffer(oe),L.deleteSync(De),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,X=0){const $=Math.pow(2,-X),z=Math.floor(w.image.width*$),mt=Math.floor(w.image.height*$),Tt=B!==null?B.x:0,Ot=B!==null?B.y:0;ut.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,Tt,Ot,z,mt),H.unbindTexture()};const Yu=L.createFramebuffer(),ju=L.createFramebuffer();this.copyTextureToTexture=function(w,B,X=null,$=null,z=0,mt=null){mt===null&&(z!==0?(sr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),mt=z,z=0):mt=0);let Tt,Ot,Pt,$t,Kt,Xt,oe,_e,De;const Ee=w.isCompressedTexture?w.mipmaps[mt]:w.image;if(X!==null)Tt=X.max.x-X.min.x,Ot=X.max.y-X.min.y,Pt=X.isBox3?X.max.z-X.min.z:1,$t=X.min.x,Kt=X.min.y,Xt=X.isBox3?X.min.z:0;else{const xn=Math.pow(2,-z);Tt=Math.floor(Ee.width*xn),Ot=Math.floor(Ee.height*xn),w.isDataArrayTexture?Pt=Ee.depth:w.isData3DTexture?Pt=Math.floor(Ee.depth*xn):Pt=1,$t=0,Kt=0,Xt=0}$!==null?(oe=$.x,_e=$.y,De=$.z):(oe=0,_e=0,De=0);const xe=Ht.convert(B.format),qt=Ht.convert(B.type);let Re;B.isData3DTexture?(ut.setTexture3D(B,0),Re=L.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ut.setTexture2DArray(B,0),Re=L.TEXTURE_2D_ARRAY):(ut.setTexture2D(B,0),Re=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,B.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,B.unpackAlignment);const he=L.getParameter(L.UNPACK_ROW_LENGTH),dn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),qi=L.getParameter(L.UNPACK_SKIP_PIXELS),fn=L.getParameter(L.UNPACK_SKIP_ROWS),Us=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ee.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ee.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,$t),L.pixelStorei(L.UNPACK_SKIP_ROWS,Kt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Xt);const Pe=w.isDataArrayTexture||w.isData3DTexture,vn=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){const xn=ct.get(w),sn=ct.get(B),hn=ct.get(xn.__renderTarget),ko=ct.get(sn.__renderTarget);H.bindFramebuffer(L.READ_FRAMEBUFFER,hn.__webglFramebuffer),H.bindFramebuffer(L.DRAW_FRAMEBUFFER,ko.__webglFramebuffer);for(let yi=0;yi<Pt;yi++)Pe&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ct.get(w).__webglTexture,z,Xt+yi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ct.get(B).__webglTexture,mt,De+yi)),L.blitFramebuffer($t,Kt,Tt,Ot,oe,_e,Tt,Ot,L.DEPTH_BUFFER_BIT,L.NEAREST);H.bindFramebuffer(L.READ_FRAMEBUFFER,null),H.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||w.isRenderTargetTexture||ct.has(w)){const xn=ct.get(w),sn=ct.get(B);H.bindFramebuffer(L.READ_FRAMEBUFFER,Yu),H.bindFramebuffer(L.DRAW_FRAMEBUFFER,ju);for(let hn=0;hn<Pt;hn++)Pe?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,xn.__webglTexture,z,Xt+hn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,xn.__webglTexture,z),vn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,sn.__webglTexture,mt,De+hn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,sn.__webglTexture,mt),z!==0?L.blitFramebuffer($t,Kt,Tt,Ot,oe,_e,Tt,Ot,L.COLOR_BUFFER_BIT,L.NEAREST):vn?L.copyTexSubImage3D(Re,mt,oe,_e,De+hn,$t,Kt,Tt,Ot):L.copyTexSubImage2D(Re,mt,oe,_e,$t,Kt,Tt,Ot);H.bindFramebuffer(L.READ_FRAMEBUFFER,null),H.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else vn?w.isDataTexture||w.isData3DTexture?L.texSubImage3D(Re,mt,oe,_e,De,Tt,Ot,Pt,xe,qt,Ee.data):B.isCompressedArrayTexture?L.compressedTexSubImage3D(Re,mt,oe,_e,De,Tt,Ot,Pt,xe,Ee.data):L.texSubImage3D(Re,mt,oe,_e,De,Tt,Ot,Pt,xe,qt,Ee):w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,mt,oe,_e,Tt,Ot,xe,qt,Ee.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,mt,oe,_e,Ee.width,Ee.height,xe,Ee.data):L.texSubImage2D(L.TEXTURE_2D,mt,oe,_e,Tt,Ot,xe,qt,Ee);L.pixelStorei(L.UNPACK_ROW_LENGTH,he),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,dn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,qi),L.pixelStorei(L.UNPACK_SKIP_ROWS,fn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Us),mt===0&&B.generateMipmaps&&L.generateMipmap(Re),H.unbindTexture()},this.initRenderTarget=function(w){ct.get(w).__webglFramebuffer===void 0&&ut.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ut.setTextureCube(w,0):w.isData3DTexture?ut.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ut.setTexture2DArray(w,0):ut.setTexture2D(w,0),H.unbindTexture()},this.resetState=function(){T=0,C=0,I=null,H.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}}const _o={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ps{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const N1=new nc(-1,1,1,-1,0,1);class O1 extends Se{constructor(){super(),this.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new te([0,2,0,0,2,0],2))}}const F1=new O1;class sc{constructor(t){this._mesh=new kt(F1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,N1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class B1 extends Ps{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof He?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=rr.clone(t.uniforms),this.material=new He({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new sc(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class wh extends Ps{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class z1 extends Ps{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class k1{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new nt);this._width=i.width,this._height=i.height,e=new wn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Hn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new B1(_o),this.copyPass.material.blending=ii,this.clock=new Kf}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}wh!==void 0&&(o instanceof wh?i=!0:o instanceof z1&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new nt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class H1 extends Ps{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Et}render(t,e,i){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const V1={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Et(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Es extends Ps{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new nt(t.x,t.y):new nt(256,256),this.clearColor=new Et(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new wn(r,o,{type:Hn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new wn(r,o,{type:Hn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new wn(r,o,{type:Hn});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=V1;this.highPassUniforms=rr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new He({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new nt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=rr.clone(_o.uniforms),this.blendMaterial=new He({uniforms:this.copyUniforms,vertexShader:_o.vertexShader,fragmentShader:_o.fragmentShader,blending:gn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Et,this._oldClearAlpha=1,this._basic=new un,this._fsQuad=new sc(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new nt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Es.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Es.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new He({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new nt(.5,.5)},direction:{value:new nt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(t){return new He({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Es.BlurDirectionX=new nt(1,0);Es.BlurDirectionY=new nt(0,1);const Zr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class G1 extends Ps{constructor(){super(),this.uniforms=rr.clone(Zr.uniforms),this.material=new Vf({name:Zr.name,uniforms:this.uniforms,vertexShader:Zr.vertexShader,fragmentShader:Zr.fragmentShader}),this._fsQuad=new sc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},le.getTransfer(this._outputColorSpace)===pe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===zh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===kh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Hh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Nl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Gh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Wh?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Vh&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function rc(n,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count;let o=0;const a=Object.keys(n.attributes),l={},c={},h=[],u=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let x=0,y=a.length;x<y;x++){const v=a[x],E=n.attributes[v];l[v]=new E.constructor(new E.array.constructor(E.count*E.itemSize),E.itemSize,E.normalized);const T=n.morphAttributes[v];T&&(c[v]||(c[v]=[]),T.forEach((C,I)=>{const b=new C.array.constructor(C.count*C.itemSize);c[v][I]=new C.constructor(b,C.itemSize,C.normalized)}))}const f=t*.5,p=Math.log10(1/t),_=Math.pow(10,p),g=f*_;for(let x=0;x<r;x++){const y=i?i.getX(x):x;let v="";for(let E=0,T=a.length;E<T;E++){const C=a[E],I=n.getAttribute(C),b=I.itemSize;for(let S=0;S<b;S++)v+=`${~~(I[u[S]](y)*_+g)},`}if(v in e)h.push(e[v]);else{for(let E=0,T=a.length;E<T;E++){const C=a[E],I=n.getAttribute(C),b=n.morphAttributes[C],S=I.itemSize,D=l[C],F=c[C];for(let G=0;G<S;G++){const K=u[G],W=d[G];if(D[W](o,I[K](y)),b)for(let q=0,N=b.length;q<N;q++)F[q][W](o,b[q][K](y))}}e[v]=o,h.push(o),o++}}const m=n.clone();for(const x in n.attributes){const y=l[x];if(m.setAttribute(x,new y.constructor(y.array.slice(0,o*y.itemSize),y.itemSize,y.normalized)),x in c)for(let v=0;v<c[x].length;v++){const E=c[x][v];m.morphAttributes[x][v]=new E.constructor(E.array.slice(0,o*E.itemSize),E.itemSize,E.normalized)}}return m.setIndex(h),m}function W1(n,t,e){let i=Math.imul(n|0,374761393)+Math.imul(t|0,668265263)+Math.imul(e|0,1442695041);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967295}function me(n,t,e,i,s=.5,r=1,o=1){const a=new Float32Array(n*n);let l=1,c=0,h=t;for(let u=0;u<e;u++){const d=Math.max(2,Math.min(256,Math.round(h*r))),f=Math.max(2,Math.min(256,Math.round(h*o))),p=new Float32Array(d*f);for(let _=0;_<f;_++)for(let g=0;g<d;g++)p[_*d+g]=W1(g,_,i+u*977);for(let _=0;_<n;_++){const g=_/n*f,m=Math.floor(g),x=m%f,y=(x+1)%f,v=g-m,E=v*v*(3-2*v),T=x*d,C=y*d,I=_*n;for(let b=0;b<n;b++){const S=b/n*d,D=Math.floor(S),F=D%d,G=(F+1)%d,K=S-D,W=K*K*(3-2*K),q=p[T+F],N=p[T+G],P=p[C+F],V=p[C+G],Q=(q+(N-q)*W)*(1-E)+(P+(V-P)*W)*E;a[I+b]+=Q*l}}c+=l,l*=s,h*=2}for(let u=0;u<a.length;u++)a[u]/=c;return a}const Oe=n=>n<0?0:n>1?1:n,cn=(n,t,e)=>{const i=Oe((e-n)/(t-n));return i*i*(3-2*i)},re=n=>Math.max(0,Math.min(255,Math.round(n*255)));function nn(n,t){const e=document.createElement("canvas");return e.width=n,e.height=t,e}function fe(n,{srgb:t=!1,repeat:e=1,aniso:i=8}={}){const s=new As(n);return s.wrapS=s.wrapT=So,Array.isArray(e)?s.repeat.set(e[0],e[1]):s.repeat.set(e,e),t&&(s.colorSpace=$e),s.anisotropy=i,s.needsUpdate=!0,s}function Xn(n,t,e){const i=nn(t,t),s=i.getContext("2d"),r=s.createImageData(t,t);for(let o=0;o<t;o++){const a=(o-1+t)%t,l=(o+1)%t;for(let c=0;c<t;c++){const h=(c-1+t)%t,u=(c+1)%t,d=(n[o*t+u]-n[o*t+h])*e,f=(n[l*t+c]-n[a*t+c])*e,p=1/Math.sqrt(d*d+f*f+1),_=(o*t+c)*4;r.data[_]=re(-d*p*.5+.5),r.data[_+1]=re(f*p*.5+.5),r.data[_+2]=re(p*.5+.5),r.data[_+3]=255}}return s.putImageData(r,0,0),i}function qn(n,t,e,i){const s=nn(t,t),r=s.getContext("2d"),o=r.createImageData(t,t);for(let a=0;a<n.length;a++){const l=re(e+(i-e)*Oe(n[a]));o.data[a*4]=l,o.data[a*4+1]=l,o.data[a*4+2]=l,o.data[a*4+3]=255}return r.putImageData(o,0,0),s}function X1(n,t,e,i,s,r,o,a){n.strokeStyle=o,n.lineWidth=a,n.lineCap="round";const l=[e],c=[i],h=20;e<h?l.push(e+t):e>t-h&&l.push(e-t),i<h?c.push(i+t):i>t-h&&c.push(i-t);for(const u of l)for(const d of c)n.beginPath(),n.moveTo(e+u,i+d),n.lineTo(s+u,r+d),n.stroke()}function Is(n){let t=n>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}let Jr=null;function q1(){if(Jr)return Jr;const n=512,t=me(n,4,4,101),e=me(n,18,4,217),i=me(n,72,2,331),s=new Float32Array(n*n);for(let u=0;u<s.length;u++)s[u]=t[u]*.42+e[u]*.34+i[u]*.24;const r=nn(n,n),o=r.getContext("2d"),a=o.createImageData(n,n);for(let u=0;u<n;u++)for(let d=0;d<n;d++){const f=u*n+d,p=s[f],_=t[f],g=e[f],m=i[f];let x=.8+p*.17+(g-.5)*.07,y=.82+p*.15+(m-.5)*.05,v=.74+p*.15+(_-.5)*.05;if(_>.61){const T=cn(.61,.92,_)*.35;x+=T*.1,y+=T*.04,v-=T*.08}if(g<.36){const T=cn(.36,.12,g)*.4;x-=T*.26,y-=T*.24,v-=T*.2}const E=f*4;a.data[E]=re(x),a.data[E+1]=re(y),a.data[E+2]=re(v),a.data[E+3]=255}o.putImageData(a,0,0);const l=Is(9917);for(let u=0;u<11e3;u++){const d=l()*n,f=l()*n,p=3+l()*10,_=Math.PI*.5+(l()-.5)*1.15,g=165+l()*85,m=l();let x;m<.5?x=`rgba(${Math.round(g*.86)},${Math.round(g)},${Math.round(g*.7)},${.2+l()*.32})`:m<.8?x=`rgba(${Math.round(g*.95)},${Math.round(g*.98)},${Math.round(g*.78)},${.16+l()*.3})`:x=`rgba(${Math.round(g*.62)},${Math.round(g*.56)},${Math.round(g*.42)},${.2+l()*.28})`,X1(o,n,d,f,d+Math.cos(_)*p,f+Math.sin(_)*p,x,.65+l()*1.25)}for(let u=0;u<420;u++){const d=l()*n,f=l()*n,p=.8+l()*2.1,_=120+l()*80,g=l();o.fillStyle=`rgba(${Math.round(_+g*22)},${Math.round(_+g*12)},${Math.round(_*.86)},${.35+l()*.3})`;for(const m of[0,d<6?n:0,d>n-6?-n:0])for(const x of[0,f<6?n:0,f>n-6?-n:0])(m||x)&&!(m===0||x===0)||(o.beginPath(),o.arc(d+m,f+x,p,0,Math.PI*2),o.fill())}const c=new Float32Array(n*n);for(let u=0;u<c.length;u++)c[u]=.78+t[u]*.1+i[u]*.12;const h=40;return Jr={map:fe(r,{srgb:!0,repeat:h,aniso:8}),normalMap:fe(Xn(s,n,34),{repeat:h,aniso:8}),roughnessMap:fe(qn(c,n,.7,1),{repeat:h,aniso:4})},Jr}let Qr=null;function Cu(){if(Qr)return Qr;const n=256,t=me(n,4,4,71),e=me(n,20,3,83),i=me(n,80,1,97),s=new Float32Array(n*n),r=new Float32Array(n*n),o=nn(n,n),a=o.getContext("2d"),l=a.createImageData(n,n);for(let h=0;h<s.length;h++){const u=t[h]*.45+e[h]*.33+i[h]*.22;s[h]=u;let d=.84+t[h]*.1+(e[h]-.5)*.09+(i[h]-.5)*.05;e[h]<.3&&(d-=cn(.3,.12,e[h])*.16),d=Oe(d);const f=h*4;l.data[f]=re(d),l.data[f+1]=re(d*.995),l.data[f+2]=re(d*.985),l.data[f+3]=255,r[h]=Oe(.34+(t[h]-.5)*.3+(e[h]-.5)*.24+(e[h]<.3?.18:0))}a.putImageData(l,0,0);const c=Is(773);for(let h=0;h<90;h++){const u=c()*n,d=c()*n,f=5+c()*26,p=c()*Math.PI*2;a.strokeStyle=`rgba(245,245,240,${.05+c()*.13})`,a.lineWidth=.5+c()*.8,a.beginPath(),a.moveTo(u,d),a.lineTo(u+Math.cos(p)*f,d+Math.sin(p)*f),a.stroke()}for(let h=0;h<160;h++){const u=c()*n,d=c()*n;a.fillStyle=`rgba(40,34,28,${.18+c()*.3})`,a.beginPath(),a.arc(u,d,.4+c()*1.3,0,Math.PI*2),a.fill()}for(let h=0;h<26;h++){const u=c()*n,d=c()*n,f=8+c()*34,p=a.createLinearGradient(u,d,u,d+f);p.addColorStop(0,"rgba(35,28,20,0.22)"),p.addColorStop(1,"rgba(35,28,20,0)"),a.fillStyle=p,a.fillRect(u,d,1.4+c()*2.4,f)}return Qr={map:fe(o,{srgb:!0,repeat:1,aniso:8}),normalMap:fe(Xn(s,n,11),{repeat:1,aniso:8}),roughnessMap:fe(qn(r,n,0,1),{repeat:1,aniso:4})},Qr}let to=null;function Ru(){if(to)return to;const n=256,t=me(n,5,3,137,.55,.28,2.6),e=me(n,40,2,149,.5,1.4,.7),i=new Float32Array(n*n),s=new Float32Array(n*n),r=nn(n,n),o=r.getContext("2d"),a=o.createImageData(n,n);for(let c=0;c<i.length;c++){const h=t[c]*.68+e[c]*.32;i[c]=h;let u=.79+t[c]*.19+(e[c]-.5)*.07;u=Oe(u);const d=c*4;a.data[d]=re(u),a.data[d+1]=re(u),a.data[d+2]=re(u*1.01),a.data[d+3]=255,s[c]=Oe(.23+t[c]*.24+(e[c]-.5)*.14)}o.putImageData(a,0,0);const l=Is(139);for(let c=0;c<140;c++){const h=l()*n,u=l()*n,d=10+l()*46,f=(l()-.5)*.35;o.strokeStyle=`rgba(${l()>.5?"255,255,250":"45,48,52"},${.06+l()*.15})`,o.lineWidth=.4+l()*.9,o.beginPath(),o.moveTo(h,u),o.lineTo(h+Math.cos(f)*d,u+Math.sin(f)*d),o.stroke()}return to={map:fe(r,{srgb:!0,repeat:1,aniso:8}),normalMap:fe(Xn(i,n,9),{repeat:1,aniso:8}),roughnessMap:fe(qn(s,n,0,1),{repeat:1,aniso:4})},to}let eo=null;function $1(){if(eo)return eo;const n=256,t=me(n,4,4,281),e=me(n,18,3,293),i=me(n,70,2,307),s=new Float32Array(n*n),r=new Float32Array(n*n),o=nn(n,n),a=o.getContext("2d"),l=a.createImageData(n,n);for(let h=0;h<s.length;h++){const u=t[h]*.42+e[h]*.34+i[h]*.24;s[h]=u;let d=.6+t[h]*.26+(e[h]-.5)*.14+(i[h]-.5)*.1;i[h]<.28&&(d-=cn(.28,.08,i[h])*.22),t[h]>.72&&(d+=cn(.72,.95,t[h])*.1),d=Oe(d);const f=h*4;l.data[f]=re(d*1),l.data[f+1]=re(d*.99),l.data[f+2]=re(d*.96),l.data[f+3]=255,r[h]=Oe(.8+t[h]*.12+i[h]*.08)}a.putImageData(l,0,0);const c=Is(311);for(let h=0;h<16;h++){let u=c()*n,d=c()*n,f=c()*Math.PI*2;a.strokeStyle=`rgba(40,38,34,${.16+c()*.16})`,a.lineWidth=.5+c()*.7,a.beginPath(),a.moveTo(u,d);for(let p=0;p<9;p++)f+=(c()-.5)*.9,u+=Math.cos(f)*(5+c()*8),d+=Math.sin(f)*(5+c()*8),a.lineTo(u,d);a.stroke()}for(let h=0;h<40;h++){const u=c()*n,d=c()*n,f=6+c()*22,p=a.createRadialGradient(u,d,0,u,d,f);p.addColorStop(0,"rgba(45,42,36,0.16)"),p.addColorStop(1,"rgba(45,42,36,0)"),a.fillStyle=p,a.fillRect(u-f,d-f,f*2,f*2)}return eo={map:fe(o,{srgb:!0,repeat:1,aniso:8}),normalMap:fe(Xn(s,n,22),{repeat:1,aniso:8}),roughnessMap:fe(qn(r,n,0,1),{repeat:1,aniso:4})},eo}let no=null;function Y1(){if(no)return no;const n=256,t=me(n,12,3,409),e=me(n,48,2,419),i=new Float32Array(n*n),s=new Float32Array(n*n),r=nn(n,n),o=r.getContext("2d"),a=o.createImageData(n,n);for(let l=0;l<n;l++)for(let c=0;c<n;c++){const h=l*n+c,u=(c+l)%64,d=u<32?1:0,f=Math.min(u%32,32-u%32)/2.5,p=Oe(Math.min(1,f)),_=cn(.58,.86,t[h])*.6+cn(.7,.92,e[h])*.36;let g=d?.075:.84,m=d?.08:.63,x=d?.09:.14;g=g*(1-_)+.38*_,m=m*(1-_)+.36*_,x=x*(1-_)+.32*_;const y=.86+(e[h]-.5)*.2+(t[h]-.5)*.1;g*=y,m*=y,x*=y,i[h]=.5+(d?-.22:.2)*p+(e[h]-.5)*.18,s[h]=Oe(.42+_*.32+(t[h]-.5)*.2);const v=h*4;a.data[v]=re(g),a.data[v+1]=re(m),a.data[v+2]=re(x),a.data[v+3]=255}return o.putImageData(a,0,0),no={map:fe(r,{srgb:!0,repeat:1,aniso:8}),normalMap:fe(Xn(i,n,18),{repeat:1,aniso:8}),roughnessMap:fe(qn(s,n,0,1),{repeat:1,aniso:4})},no}let io=null;function Pu(){if(io)return io;const n=256,t=me(n,60,2,523),e=me(n,10,3,541),i=new Float32Array(n*n),s=new Float32Array(n*n),r=nn(n,n),o=r.getContext("2d"),a=o.createImageData(n,n);for(let l=0;l<n;l++)for(let c=0;c<n;c++){const h=l*n+c,u=(l+(1-Math.abs(c/n-.5)*2)*10)%32,d=u<14?cn(0,2.5,u)*cn(14,11.5,u):0,f=t[h]*.6+e[h]*.4;i[h]=d*.72+f*.28;let p=.085+d*.075+(f-.5)*.055;e[h]>.7&&(p+=cn(.7,.92,e[h])*.07),p=Oe(p);const _=h*4;a.data[_]=re(p),a.data[_+1]=re(p*1.02),a.data[_+2]=re(p*1.06),a.data[_+3]=255,s[h]=Oe(.74+(1-d)*.08+(f-.5)*.16+(e[h]>.7?.08:0))}return o.putImageData(a,0,0),io={map:fe(r,{srgb:!0,repeat:[1,1],aniso:8}),normalMap:fe(Xn(i,n,62),{repeat:[1,1],aniso:8}),roughnessMap:fe(qn(s,n,0,1),{repeat:[1,1],aniso:4})},io}let so=null;function j1(){if(so)return so;const n=256,t=me(n,5,4,601,.55,2.7,.32),e=me(n,22,3,613,.5,2,.5),i=me(n,6,3,631),s=new Float32Array(n*n),r=new Float32Array(n*n),o=nn(n,n),a=o.getContext("2d"),l=a.createImageData(n,n);for(let c=0;c<s.length;c++){const u=1-Math.abs(t[c]-.5)*2*.72+(e[c]-.5)*.42;s[c]=Oe(u);const d=Oe(.5+u*.5);let f=.2+d*.36,p=.155+d*.29,_=.11+d*.2;if(i[c]>.68){const m=cn(.68,.9,i[c])*.45;f=f*(1-m)+.44*m,p=p*(1-m)+.5*m,_=_*(1-m)+.36*m}const g=c*4;l.data[g]=re(f),l.data[g+1]=re(p),l.data[g+2]=re(_),l.data[g+3]=255,r[c]=Oe(.84+(1-u)*.12+(e[c]-.5)*.08)}return a.putImageData(l,0,0),so={map:fe(o,{srgb:!0,repeat:[1,2],aniso:8}),normalMap:fe(Xn(s,n,46),{repeat:[1,2],aniso:8}),roughnessMap:fe(qn(r,n,0,1),{repeat:[1,2],aniso:4})},so}let ro=null;function K1(){if(ro)return ro;const n=256,t=me(n,5,4,701),e=me(n,22,3,719),i=me(n,68,2,733),s=new Float32Array(n*n),r=new Float32Array(n*n),o=nn(n,n),a=o.getContext("2d"),l=a.createImageData(n,n);for(let h=0;h<s.length;h++){const d=cn(.28,.72,e[h])*.68+i[h]*.32;s[h]=d;const f=.5+d*.5,p=h*4;l.data[p]=re(f*.9),l.data[p+1]=re(f),l.data[p+2]=re(f*.78),l.data[p+3]=255,r[h]=Oe(.72+(1-d)*.18+(t[h]-.5)*.1)}a.putImageData(l,0,0);const c=Is(751);for(let h=0;h<2400;h++){const u=c()*n,d=c()*n,f=1.2+c()*3.4,p=.8+c()*2,_=c()*Math.PI,g=c();a.fillStyle=g>.55?`rgba(235,255,215,${.1+c()*.18})`:`rgba(40,58,28,${.12+c()*.18})`,a.save(),a.translate(u,d),a.rotate(_),a.beginPath(),a.ellipse(0,0,f,p,0,0,Math.PI*2),a.fill(),a.restore()}return ro={map:fe(o,{srgb:!0,repeat:[2,2],aniso:8}),normalMap:fe(Xn(s,n,38),{repeat:[2,2],aniso:8}),roughnessMap:fe(qn(r,n,0,1),{repeat:[2,2],aniso:4})},ro}let oo=null;function Iu(){if(oo)return oo;const n=256,t=me(n,4,4,809),e=me(n,14,3,823),i=me(n,52,2,839),s=me(n,6,4,853),r=new Float32Array(n*n),o=new Float32Array(n*n),a=nn(n,n),l=a.getContext("2d"),c=l.createImageData(n,n);for(let h=0;h<r.length;h++){const d=(1-Math.abs(s[h]-.5)*2)*.45+e[h]*.33+i[h]*.22;r[h]=d;const f=Oe(.56+d*.44),p=h*4;c.data[p]=re(f*1),c.data[p+1]=re(f*.98),c.data[p+2]=re(f*.92),c.data[p+3]=255,o[h]=Oe(.82+(1-d)*.14+(t[h]-.5)*.08)}return l.putImageData(c,0,0),oo={map:fe(a,{srgb:!0,repeat:1,aniso:8}),normalMap:fe(Xn(r,n,42),{repeat:1,aniso:8}),roughnessMap:fe(qn(o,n,0,1),{repeat:1,aniso:4})},oo}let ao=null;function Z1(){if(ao)return ao;const n=256,t=me(n,5,4,907,.55,.32,2.7),e=me(n,24,3,919),i=new Float32Array(n*n),s=new Float32Array(n*n),r=nn(n,n),o=r.getContext("2d"),a=o.createImageData(n,n);for(let l=0;l<i.length;l++){const c=Math.sin(t[l]*30)*.5+.5,h=t[l]*.45+e[l]*.3+c*.25;i[l]=h;const u=Oe(.56+h*.44),d=t[l],f=l*4;a.data[f]=re(u*(.92+d*.1)),a.data[f+1]=re(u*(.82+d*.05)),a.data[f+2]=re(u*(.68+d*.02)),a.data[f+3]=255,s[l]=Oe(.86+(1-h)*.1)}return o.putImageData(a,0,0),ao={map:fe(r,{srgb:!0,repeat:[2,2],aniso:8}),normalMap:fe(Xn(i,n,30),{repeat:[2,2],aniso:8}),roughnessMap:fe(qn(s,n,0,1),{repeat:[2,2],aniso:4})},ao}function Ea(n=1){const i=me(256,5,5,n*37+11),s=me(256,14,3,n*53+29),r=nn(512,256),o=r.getContext("2d"),a=o.createImageData(512,256);for(let c=0;c<256;c++)for(let h=0;h<512;h++){const u=Math.floor(h/512*255),d=Math.floor(c/256*255),f=i[d*256+u],p=s[d*256+u],_=(h/512-.5)/.47,g=(c/256-.58)/.34,m=1-cn(.32,1.08,Math.hypot(_,g)),x=f*.72+p*.28,y=cn(.43,.66,x)*m,v=cn(.45,.78,x+(.5-c/256)*.5);let E=.63+v*.36,T=.69+v*.3,C=.79+v*.19;const I=Oe(y*.94),b=(c*512+h)*4;a.data[b]=re(E),a.data[b+1]=re(T),a.data[b+2]=re(C),a.data[b+3]=re(I)}o.putImageData(a,0,0);const l=new As(r);return l.colorSpace=$e,l.anisotropy=4,l.needsUpdate=!0,l}let wa=null;function J1(){if(wa)return wa;const n=256,t=256,e=nn(n,t),i=e.getContext("2d");i.clearRect(0,0,n,t);const s=Is(4711);for(let a=0;a<42;a++){const l=n*.5+(s()-.5)*n*.5,c=t*(.42+s()*.52),h=(s()-.5)*n*.62,u=3+s()*5.5,d=(s()-.5)*n*.35,f=l+h,p=t-c,_=l+h*.35+d,g=t-c*.62,m=78+s()*34,x=32+s()*26,y=30+s()*28,v=i.createLinearGradient(0,t,0,p);v.addColorStop(0,`hsl(${m-8}, ${x}%, ${y-12}%)`),v.addColorStop(.55,`hsl(${m}, ${x}%, ${y+4}%)`),v.addColorStop(1,`hsl(${m+14}, ${x+12}%, ${y+20}%)`),i.fillStyle=v,i.beginPath(),i.moveTo(l-u,t),i.quadraticCurveTo(_-u*.55,g,f,p),i.quadraticCurveTo(_+u*.55,g,l+u,t),i.closePath(),i.fill(),s()>.82&&(i.fillStyle=`hsla(${m+18}, ${x+15}%, ${y+34}%, 0.9)`,i.beginPath(),i.ellipse(f,p+4,2.2+s()*1.8,6+s()*5,h*.004,0,Math.PI*2),i.fill())}const r=i.createLinearGradient(0,t-30,0,t);r.addColorStop(0,"rgba(35,45,20,0)"),r.addColorStop(1,"rgba(30,38,18,0.55)"),i.fillStyle=r,i.fillRect(0,t-30,n,30);const o=new As(e);return o.colorSpace=$e,o.anisotropy=4,o.premultiplyAlpha=!1,o.needsUpdate=!0,wa=o,o}function Q1(n){if(!n)return null;const t=512,e=256,i=nn(t,e),s=i.getContext("2d"),r=s.createLinearGradient(0,0,0,e);r.addColorStop(0,"#2a5c9e"),r.addColorStop(.28,"#5f96ca"),r.addColorStop(.46,"#b7d5e6"),r.addColorStop(.5,"#e8e2cd"),r.addColorStop(.53,"#8d9983"),r.addColorStop(.72,"#4d5d3f"),r.addColorStop(1,"#2c3628"),s.fillStyle=r,s.fillRect(0,0,t,e);const o=new R(-32,50,30).normalize(),a=(Math.atan2(o.z,o.x)/(Math.PI*2)+.5)*t,l=(.5-Math.asin(o.y)/Math.PI)*e,c=s.createRadialGradient(a,l,0,a,l,t*.42);c.addColorStop(0,"rgba(255,244,214,0.95)"),c.addColorStop(.08,"rgba(255,225,170,0.7)"),c.addColorStop(.3,"rgba(255,196,130,0.22)"),c.addColorStop(1,"rgba(255,196,130,0)"),s.fillStyle=c,s.fillRect(0,0,t,e);const h=s.createRadialGradient(a,l,0,a,l,t*.035);h.addColorStop(0,"rgba(255,255,248,1)"),h.addColorStop(.35,"rgba(255,246,224,0.95)"),h.addColorStop(1,"rgba(255,230,190,0)"),s.fillStyle=h,s.beginPath(),s.arc(a,l,t*.04,0,Math.PI*2),s.fill();const u=s.createLinearGradient(0,e*.54,t,e);u.addColorStop(0,"rgba(20,30,20,0.0)"),u.addColorStop(1,"rgba(20,30,20,0.35)"),s.fillStyle=u,s.fillRect(0,e*.54,t,e*.46);const d=(a+t*.5)%t,f=s.createRadialGradient(d,e*.3,0,d,e*.3,t*.3);f.addColorStop(0,"rgba(190,220,255,0.32)"),f.addColorStop(1,"rgba(190,220,255,0)"),s.fillStyle=f,s.fillRect(0,0,t,e);const p=new As(i);p.mapping=Mo,p.colorSpace=$e;const _=new Al(n);_.compileEquirectangularShader();const g=_.fromEquirectangular(p);return p.dispose(),_.dispose(),g.texture}let Xs=null;function Lu(){if(Xs)return Xs;const n=128,t=nn(n,n),e=t.getContext("2d"),i=e.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);return i.addColorStop(0,"rgba(0,0,0,0.62)"),i.addColorStop(.45,"rgba(0,0,0,0.34)"),i.addColorStop(.8,"rgba(0,0,0,0.08)"),i.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=i,e.fillRect(0,0,n,n),Xs=new As(t),Xs.colorSpace=ei,Xs}function vo(n,t,e){return Math.max(t,Math.min(e,n))}function _s(n,t,e){return n+(t-n)*e}function Nn(n,t,e){const i=vo((e-n)/(t-n),0,1);return i*i*(3-2*i)}function oc(n){let t=n>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Zs(n,t){let e=Math.imul(n|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967295}function t_(n,t){const e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,o=s*s*(3-2*s),a=r*r*(3-2*r),l=Zs(e,i),c=Zs(e+1,i),h=Zs(e,i+1),u=Zs(e+1,i+1);return _s(_s(l,c,o),_s(h,u,o),a)}function Fi(n,t,e=4){let i=.5,s=1,r=0,o=0;for(let a=0;a<e;a++)r+=i*t_(n*s+a*17.3,t*s-a*9.1),o+=i,i*=.5,s*=2.03;return r/o}function ze(n,t){const e=Math.hypot(n,t),i=Nn(16,44,e),s=(Fi(n*.032+3.1,t*.032-1.7)-.5)*8.5+(Fi(n*.085-9.2,t*.085+4.4,3)-.5)*1.8,r=Math.pow(Nn(48,120,e),1.5)*(16+Fi(n*.018+9.2,t*.018-4.1)*11),o=(Fi(n*.32+11,t*.32+7,2)-.5)*.2;return i*(s+r)+o}const Io=new R(-32,50,30).normalize(),qe=(n,t=1.25)=>new Et(n).multiplyScalar(t),e_=[{id:"iron-a",type:"iron_ore",x:7.2,z:-5.8,purity:"Pure"},{id:"copper-a",type:"copper_ore",x:11.6,z:5.4,purity:"Normal"},{id:"limestone-a",type:"limestone",x:-8.6,z:4.8,purity:"Pure"},{id:"iron-b",type:"iron_ore",x:-11.6,z:-8.6,purity:"Normal"},{id:"coal-a",type:"coal",x:2.4,z:-14.6,purity:"Normal"},{id:"copper-b",type:"copper_ore",x:17.4,z:-7.4,purity:"Impure"}],n_={iron_ore:{rock:5663618,rock2:8229799,gem:12967152,emissive:1793426,ring:8379647,glow:7261183},copper_ore:{rock:8150858,rock2:11174756,gem:16753239,emissive:8532231,ring:16753229,glow:16751182},limestone:{rock:10195842,rock2:13813933,gem:16182482,emissive:4866866,ring:16770726,glow:16773840},coal:{rock:3159356,rock2:5067870,gem:16742959,emissive:9054726,ring:16747066,glow:16742959}},i_=new un({map:Lu(),color:0,transparent:!0,opacity:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,toneMapped:!1});function s_(n,t){const e=n_[n.type],i=oc(1337+t*71),s=new ce,r=ze(n.x,n.z);s.position.set(n.x,r,n.z);const o=Iu(),a=new Ye({color:qe(e.rock,1.28),map:o.map,normalMap:o.normalMap,roughnessMap:o.roughnessMap,normalScale:new nt(1.2,1.2),roughness:1,metalness:.08,envMapIntensity:.65}),l=new Ye({color:qe(e.rock2,1.22),map:o.map,normalMap:o.normalMap,roughnessMap:o.roughnessMap,normalScale:new nt(1,1),roughness:1,metalness:.1,envMapIntensity:.7}),c=new Ye({color:qe(e.gem,1.05),emissive:new Et(e.emissive),emissiveIntensity:.62,roughness:.12,metalness:.42,envMapIntensity:1.9,flatShading:!1}),h=new jl(1,1),u=new Po(1,1),d=new Cs(.3,1,6),f=new kt(new Xi(6.2,6.2),i_);f.rotation.x=-Math.PI/2,f.position.y=.03,f.renderOrder=1,s.add(f);const p=new kt(new Ve(2.1,2.48,.34,14),a);p.position.y=.02,p.rotation.y=i()*3,p.receiveShadow=!0,p.castShadow=!0,s.add(p);const _=[[-.9,.55,.3,1.15],[.9,.5,-.2,1],[.1,.75,-.85,1.05],[-.55,.42,-.95,.8],[.95,.38,.85,.8],[-1.15,.32,.95,.65],[.35,.3,1.15,.55]];for(const[I,b,S,D]of _){const F=new kt(i()>.5?h:u,i()>.45?a:l);F.position.set(I+(i()-.5)*.25,b*.72,S+(i()-.5)*.25),F.scale.set(D*(.95+i()*.3),b*(1.1+i()*.4),D*(.95+i()*.25)),F.rotation.set(i()*2,i()*3,i()*1.4),F.castShadow=!0,F.receiveShadow=!0,s.add(F)}for(let I=0;I<11;I++){const b=I/11*Math.PI*2+i()*.6,S=.3+i()*1.15,D=new kt(d,c),F=.5+i()*.95;D.scale.set(.55+i()*.45,F,.55+i()*.45),D.position.set(Math.cos(b)*S,.48+F*.3,Math.sin(b)*S),D.rotation.set((i()-.5)*.55,i()*3,(i()-.5)*.55),D.castShadow=!0,D.receiveShadow=!0,s.add(D)}const g=new un({color:e.ring,transparent:!0,opacity:.66,blending:gn,depthWrite:!1,side:ke}),m=new kt(new Hi(2.54,2.65,96),g);m.rotation.x=-Math.PI/2,m.position.y=.16,s.add(m);const x=g.clone();x.opacity=.3;const y=new kt(new Hi(2.84,2.88,64,1,0,Math.PI*.6),x);y.rotation.x=-Math.PI/2,y.position.y=.17,s.add(y);const v=new un({color:e.glow,transparent:!0,opacity:.72,blending:gn,depthWrite:!1}),E=new kt(new Ve(.03,.045,1.5,8),v);E.position.set(1.65,2.15,-1.1),s.add(E);const T=new kt(new Po(.14,1),v);T.position.set(1.65,2.98,-1.1),s.add(T);const C={id:n.id,type:n.type,purity:n.purity,x:n.x,z:n.z,y:r,group:s,ring:m,ringMat:g,ring2:y,ringMat2:x,beaconTip:T,beaconMat:v,occupiedBy:null,radius:2.1};return s.traverse(I=>{I.userData.nodeRef=C}),C}function r_(){const n=new ai(470,48,28),t=new He({side:ln,depthWrite:!1,fog:!1,toneMapped:!1,uniforms:{uZenith:{value:new Et(2120350)},uMid:{value:new Et(7252440)},uHorizon:{value:new Et(15392714)},uGround:{value:new Et(10135195)},uSun:{value:Io.clone()},uSunColor:{value:new Et(16773849)},uTime:{value:0}},vertexShader:`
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
      }`}),e=new kt(n,t);return e.renderOrder=-20,e.frustumCulled=!1,e}function o_(){const n=new ce,t=new ai(24,64,44),e=new He({fog:!1,toneMapped:!1,transparent:!0,depthWrite:!1,uniforms:{uA:{value:new Et(11062246)},uB:{value:new Et(4157343)},uC:{value:new Et(15324084)},uLight:{value:Io.clone()}},vertexShader:`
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
      }`}),i=new kt(t,e);n.add(i);const s=new Hi(31,47,96,1),r=new He({transparent:!0,side:ke,depthWrite:!1,fog:!1,toneMapped:!1,uniforms:{uCol:{value:new Et(14339304)}},vertexShader:"varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`varying vec2 vP; uniform vec3 uCol;
      void main(){ float r = length(vP); float t = (r - 31.0) / 16.0;
        float band = 0.35 + 0.45 * sin(t * 42.0) + 0.16 * sin(t * 88.0 + 1.3);
        float edge = smoothstep(0.0, 0.1, t) * smoothstep(1.0, 0.8, t);
        gl_FragColor = vec4(uCol, max(band, 0.0) * edge * 0.58); }`}),o=new kt(s,r);return o.rotation.set(-Math.PI/2+.42,.24,.32),n.add(o),n.userData.sphere=i,n.userData.ring=o,n}function Th(n,t,e){let i=new Ql(n,t);i=rc(i,1e-4);const s=i.attributes.position,r=new R;for(let o=0;o<s.count;o++){r.fromBufferAttribute(s,o);const a=r.clone().normalize(),l=1+.2*Math.sin(a.x*4.3+e)+.15*Math.sin(a.y*5.7+a.z*3.1+e*1.7)+.09*Math.sin(a.z*7.2+a.x*2.2+e*2.3);r.multiplyScalar(l),s.setXYZ(o,r.x,r.y,r.z)}return i.computeVertexNormals(),i.computeBoundingSphere(),i}function a_(n){let t=new Cs(1,1,14,5,!1);t=rc(t,1e-4);const e=t.attributes.position,i=new R;for(let s=0;s<e.count;s++){i.fromBufferAttribute(e,s);const r=i.y+.5,o=Math.atan2(i.z,i.x),a=Math.hypot(i.x,i.z),l=1+.2*Math.sin(o*3+r*7+n)+.12*Math.sin(o*5-r*11+n*2.1);i.x*=l,i.z*=l,i.y-=a*.14+Math.sin(o*4+n)*.025,e.setXYZ(s,i.x,i.y,i.z)}return t.computeVertexNormals(),t.computeBoundingSphere(),t}function l_(n){const t=[];for(let o=0;o<=14;o++){const a=o/14,l=1-.52*Nn(0,.74,a)-.46*Nn(.74,1,a);t.push(new nt(Math.max(.015,l),a))}let i=new tc(t,16);i=rc(i,1e-4);const s=i.attributes.position,r=new R;for(let o=0;o<s.count;o++){r.fromBufferAttribute(s,o);const a=Math.atan2(r.z,r.x),l=r.y,c=1+.12*Math.sin(l*21+n)+.09*Math.sin(a*3+n)+.06*Math.sin(a*7+l*9+n*2);r.x*=c,r.z*=c,s.setXYZ(o,r.x,r.y,r.z)}return i.computeVertexNormals(),i.computeBoundingSphere(),i}function c_(){const e=[],i=[],s=[],r=[],o=(l,c)=>{const h=e.length/3;e.push(-l*.5,0,-c*.5,l*.5,0,c*.5,l*.5,.8,c*.5,-l*.5,.8,-c*.5),i.push(0,0,1,0,1,1,0,1),r.push(0,1,0,0,1,0,0,1,0,0,1,0),s.push(h,h+1,h+2,h,h+2,h+3)};o(1,0),o(0,1),o(.7071,.7071);const a=new Se;return a.setAttribute("position",new te(e,3)),a.setAttribute("normal",new te(r,3)),a.setAttribute("uv",new te(i,2)),a.setIndex(s),a}function h_(){const e=new Xi(300,300,180,180);e.rotateX(-Math.PI/2);const i=e.attributes.position,s=new Float32Array(i.count*3),r=new Et(6064709),o=new Et(9808728),a=new Et(12560220),l=new Et(10128504),c=new Et(4091984),h=new Et(9073752),u=new Et;for(let _=0;_<i.count;_++){const g=i.getX(_),m=i.getZ(_),x=ze(g,m);i.setY(_,x);const y=Fi(g*.055+5.1,m*.055-2.4,3),v=Fi(g*.14-8.2,m*.14+6.3,3);u.copy(r).lerp(o,Nn(.3,.72,y)),u.lerp(c,Nn(.55,.8,Fi(g*.11+21,m*.11-14,2))*.5),u.lerp(a,Nn(.57,.78,v)*.55),u.lerp(h,Nn(9.5,5.2,Math.hypot(g,m))*.36);const E=ze(g+.9,m)-ze(g-.9,m),T=ze(g,m+.9)-ze(g,m-.9),C=Math.min(1,Math.hypot(E,T)*.75);u.lerp(l,Math.min(1,Nn(.35,.95,C)+Nn(4.5,16,x)*.85));const I=.9+(Zs(Math.floor(g*3.1),Math.floor(m*3.1))-.5)*.16;s[_*3]=u.r*I,s[_*3+1]=u.g*I,s[_*3+2]=u.b*I}e.setAttribute("color",new Ke(s,3)),e.computeVertexNormals();const d=q1(),f=new Ye({vertexColors:!0,map:d.map,normalMap:d.normalMap,roughnessMap:d.roughnessMap,normalScale:new nt(1.15,1.15),roughness:1,metalness:0,envMapIntensity:.35}),p=new kt(e,f);return p.receiveShadow=!0,p.name="terrain",p}function u_(n){const t=[],e=new ai(.2,12,8);e.scale(1.5,.8,1);const i=new Yl(.34,10);i.rotateX(-Math.PI/2);const s=new Ye({color:16761418,emissive:16747034,emissiveIntensity:.35,roughness:.45}),r=new un({color:16771535,transparent:!0,opacity:.45,side:ke,depthWrite:!1}),o=oc(4242);for(let a=0;a<11;a++){const l=new ce;l.add(new kt(e,s));const c=new kt(i,r);c.position.x=-.24,c.rotation.z=.25,l.add(c);const h=new kt(i,r);h.position.x=.24,h.rotation.z=-.25,l.add(h),l.scale.setScalar(.7+o()*.5);const u=13+o()*21,d=o()*Math.PI*2;l.userData={radius:u,ang:d,speed:(.07+o()*.1)*(o()>.5?1:-1),phase:o()*6,height:2.2+o()*4.2,cx:(o()-.5)*14,cz:(o()-.5)*14,wl:c,wr:h},n.add(l),t.push(l)}return t}function d_(n,t,e={}){const i=oc(20261228),s=!!e.lowPower,r=r_();n.add(r);const o=o_();o.position.set(64,72,-330),o.scale.setScalar(1.45),n.add(o);const a=new Se,l=[];for(let P=0;P<180;P++){const V=i()*Math.PI*2,Q=.25+i()*.72,lt=430;l.push(Math.cos(V)*Math.cos(Q)*lt,Math.sin(Q)*lt,Math.sin(V)*Math.cos(Q)*lt)}a.setAttribute("position",new te(l,3));const c=new Ml(a,new Ro({color:14674431,size:1,sizeAttenuation:!1,transparent:!0,opacity:.4,depthWrite:!1,fog:!1}));c.renderOrder=-19,n.add(c);const h=new Xf(12442111,6972744,.82);n.add(h);const u=new Yf(16771538,.16);n.add(u);const d=new Jc(16773330,3.45);d.position.copy(Io).multiplyScalar(90),d.target.position.set(0,0,0),d.castShadow=!0,s?d.shadow.mapSize.set(1024,1024):d.shadow.mapSize.set(2048,2048),d.shadow.camera.left=-38,d.shadow.camera.right=38,d.shadow.camera.top=38,d.shadow.camera.bottom=-38,d.shadow.camera.near=20,d.shadow.camera.far=180,d.shadow.bias=-28e-5,d.shadow.normalBias=.035,n.add(d),n.add(d.target);const f=new Jc(9354495,.42);f.position.set(38,20,-36),n.add(f),n.fog=new Xl(12834266,.0046),n.background=new Et(10274274);let p=null;t&&(p=Q1(t),n.environment=p,n.environmentIntensity=.95);const _=[Ea(1),Ea(2),Ea(3)],g=[],m=[[-150,92,-280,160,58,0],[86,108,-330,190,66,1],[235,82,-200,118,40,2],[-58,124,-400,200,72,2],[-265,98,-175,140,48,1],[175,100,-148,98,34,0],[22,136,-470,190,62,1],[-210,124,-350,160,54,0],[285,90,-84,128,44,2],[-132,88,85,112,36,2],[64,92,118,120,40,0]];for(const[P,V,Q,lt,it,ot]of m){const Rt=new ql({map:_[ot],transparent:!0,opacity:.86,depthWrite:!1,fog:!1,color:ot===1?16774890:16775922}),Dt=new hu(Rt);Dt.position.set(P,V,Q),Dt.scale.set(lt,it,1),Dt.renderOrder=-15,g.push(Dt),n.add(Dt)}const x=h_();n.add(x);const y=e_.map((P,V)=>s_(P,V));for(const P of y)n.add(P.group);const v=y.map(P=>({x:P.x,z:P.z,r:3.1})),E=(P,V,Q=0)=>{if(Math.hypot(P,V)<6.4+Q)return!1;for(const lt of v)if(Math.hypot(P-lt.x,V-lt.z)<lt.r+Q)return!1;return!0};{const lt=c_(),it=new Ye({map:J1(),alphaTest:.34,side:ke,roughness:.92,metalness:0,color:16777215,envMapIntensity:.45}),ot=new Ei(lt,it,3720),Rt=new Ce,Dt=[new Et(16056281),new Et(16777215),new Et(14872772),new Et(16774351),new Et(14215360)],j=[new Et(12113572),new Et(10930586),new Et(13229218),new Et(10469538)];let J=0,vt=0;for(;J<3720&&vt++<3e4;){const yt=J>=3300,Mt=3.6+Math.pow(i(),.7)*(yt?38:44),Gt=i()*Math.PI*2,Jt=Math.cos(Gt)*Mt,L=Math.sin(Gt)*Mt;if(!E(Jt,L,yt?.4:Mt<12?.6:-.4)||Math.abs(Jt)<2.6&&L>0&&L<14)continue;const st=yt?1.25+i()*.9:.62+i()*.82;Rt.position.set(Jt,ze(Jt,L)-.02,L),Rt.rotation.set(0,i()*6.28,0),Rt.scale.set(st*(yt?1.45:1),st*(yt?.72:.8+i()*.65),st*(yt?1.45:1)),Rt.updateMatrix(),ot.setMatrixAt(J,Rt.matrix);const et=yt?j:Dt;ot.setColorAt(J,et[Math.floor(i()*et.length)]),J++}ot.count=J,ot.instanceMatrix.needsUpdate=!0,ot.instanceColor&&(ot.instanceColor.needsUpdate=!0),ot.receiveShadow=!0,ot.castShadow=!1,ot.frustumCulled=!1,n.add(ot)}{const P=new ai(.2,10,8);P.scale(.85,1.15,.85);const V=new Ye({color:12255216,emissive:3137736,emissiveIntensity:1.15,roughness:.28,metalness:.05,envMapIntensity:1.2}),Q=new Ei(P,V,65),lt=new Ce;let it=0,ot=0;for(;it<65&&ot++<5e3;){const Rt=7+Math.pow(i(),.8)*34,Dt=i()*Math.PI*2,j=Math.cos(Dt)*Rt,J=Math.sin(Dt)*Rt;if(!E(j,J,.9))continue;const vt=ze(j,J),yt=.65+i()*.75;lt.position.set(j,vt+.26*yt,J),lt.rotation.set(i()*.3,i()*6,i()*.3),lt.scale.setScalar(yt),lt.updateMatrix(),Q.setMatrixAt(it,lt.matrix),it++}Q.count=it,Q.instanceMatrix.needsUpdate=!0,Q.castShadow=!1,Q.receiveShadow=!0,Q.frustumCulled=!1,n.add(Q)}{const V=Th(1,1,3.7),Q=Iu(),lt=new Ye({color:16777215,map:Q.map,normalMap:Q.normalMap,roughnessMap:Q.roughnessMap,normalScale:new nt(1.1,1.1),roughness:1,metalness:.04,envMapIntensity:.55}),it=new Ei(V,lt,115),ot=[qe(8354928,1.15),qe(10130051,1.15),qe(6714488,1.2),qe(10851453,1.1),qe(7897713,1.15)],Rt=new Ce;let Dt=0,j=0;for(;Dt<115&&j++<7e3;){const J=8.5+Math.pow(i(),.8)*42,vt=i()*Math.PI*2,yt=Math.cos(vt)*J,Mt=Math.sin(vt)*J;if(!E(yt,Mt,1.2))continue;const Gt=.35+Math.pow(i(),1.7)*1.9;Rt.position.set(yt,ze(yt,Mt)+Gt*.24,Mt),Rt.rotation.set(i()*3,i()*6,i()*3),Rt.scale.set(Gt*(.8+i()*.6),Gt*(.55+i()*.48),Gt*(.8+i()*.6)),Rt.updateMatrix(),it.setMatrixAt(Dt,Rt.matrix),it.setColorAt(Dt,ot[Math.floor(i()*ot.length)]),Dt++}it.count=Dt,it.castShadow=!0,it.receiveShadow=!0,it.frustumCulled=!1,it.instanceMatrix.needsUpdate=!0,it.instanceColor&&(it.instanceColor.needsUpdate=!0),n.add(it)}{const P=[],V=[[22.5,-8.5,1.15,0],[26,8,1,1],[-21.5,-11.5,1.2,0],[-25,10,1.05,1],[17.5,20,.95,0],[-18,22,1.1,0],[28,-22,1.25,1],[-30,-20,1.1,0],[12,-29,1.15,0],[-10,-30,1.25,1],[31,2,1.15,0],[-33,-2,1.3,1],[40,19,1.2,0],[-40,18,1.15,0],[38,-12,1.3,1],[-39,-15,1.2,1]];for(const[vt,yt,Mt,Gt]of V)P.push({x:vt,z:yt,s:Mt,kind:Gt,hue:i()});let Q=0;for(;P.length<62&&Q++<1200;){const vt=28+i()*42,yt=i()*Math.PI*2,Mt=Math.cos(yt)*vt,Gt=Math.sin(yt)*vt;E(Mt,Gt,2)&&P.push({x:Mt,z:Gt,s:.85+i()*.7,kind:i()<.48?0:1,hue:i()})}const lt=P.filter(vt=>vt.kind===0),it=P.filter(vt=>vt.kind===1),ot=new Ce,Rt=j1(),Dt=K1(),j=new Ye({color:qe(9072213,1.35),map:Rt.map,normalMap:Rt.normalMap,roughnessMap:Rt.roughnessMap,normalScale:new nt(1.15,1.15),roughness:1,metalness:0,envMapIntensity:.45}),J=new Ye({color:16777215,map:Dt.map,normalMap:Dt.normalMap,roughnessMap:Dt.roughnessMap,normalScale:new nt(1.15,1.15),roughness:1,metalness:0,envMapIntensity:.5});if(lt.length){const vt=new Ve(.14,.34,3.9,12,3);vt.translate(0,1.95,0);const yt=new Ei(vt,j,lt.length),Mt=5,Gt=Th(1.28,2,11.3),Jt=new Ei(Gt,J,lt.length*Mt),L=[qe(3116149,1.35),qe(3906391,1.3),qe(8018096,1.35),qe(4881842,1.35),qe(11818650,1.25)],st=[.3,.28,.17,.15,.1],et=H=>{let ft=0;for(let ct=0;ct<st.length;ct++)if(ft+=st[ct],H<ft)return L[ct];return L[0]},tt=[[0,3.55,0,1.12,1.02],[.96,3.02,.3,.86,.78],[-.92,3.12,-.34,.9,.82],[.22,3.08,-.98,.82,.76],[-.24,2.86,.98,.82,.74]];lt.forEach((H,ft)=>{const ct=ze(H.x,H.z);ot.position.set(H.x,ct,H.z),ot.rotation.set(0,H.hue*6.28,0),ot.scale.set(H.s,H.s,H.s),ot.updateMatrix(),yt.setMatrixAt(ft,ot.matrix);const ut=et(H.hue);for(let Wt=0;Wt<Mt;Wt++){const[Yt,A,M,k,Y]=tt[Wt],at=H.hue*6.28+Wt*2.2,Z=Math.cos(at),Ut=Math.sin(at),xt=H.x+(Yt*Z-M*Ut)*H.s,Nt=H.z+(Yt*Ut+M*Z)*H.s;ot.position.set(xt,ct+(A+(Wt-1)*.16)*H.s,Nt),ot.rotation.set(H.hue*2+Wt,at,.1*Wt),ot.scale.set(H.s*k,H.s*Y,H.s*k),ot.updateMatrix();const It=ft*Mt+Wt;Jt.setMatrixAt(It,ot.matrix);const dt=ut.clone().multiplyScalar(Wt===0?1.1:.92);Jt.setColorAt(It,dt)}}),yt.castShadow=!0,yt.receiveShadow=!0,Jt.castShadow=!0,Jt.receiveShadow=!0,yt.frustumCulled=!1,Jt.frustumCulled=!1,yt.instanceMatrix.needsUpdate=!0,Jt.instanceMatrix.needsUpdate=!0,Jt.instanceColor.needsUpdate=!0,n.add(yt,Jt)}if(it.length){const vt=new Ve(.11,.27,5.2,10,3);vt.translate(0,2.6,0);const yt=new Ei(vt,j,it.length),Mt=5,Gt=a_(2.4),Jt=[];for(let H=0;H<Mt;H++)Jt.push(new Ei(Gt,J,it.length));const L=[qe(2977362,1.32),qe(3504992,1.3),qe(5147220,1.28),qe(2842736,1.35)],st=[2.7,3.75,4.75,5.65,6.45],et=[1.95,1.8,1.6,1.38,1.05],tt=[1.38,1.15,.94,.72,.48];it.forEach((H,ft)=>{const ct=ze(H.x,H.z);ot.position.set(H.x,ct,H.z),ot.rotation.set(0,H.hue*6.28,0),ot.scale.set(H.s,H.s,H.s),ot.updateMatrix(),yt.setMatrixAt(ft,ot.matrix);for(let ut=0;ut<Mt;ut++)ot.position.set(H.x,ct+(st[ut]+et[ut]*.5)*H.s,H.z),ot.rotation.set(0,H.hue*5+ut*.7,0),ot.scale.set(H.s*tt[ut],H.s*et[ut],H.s*tt[ut]),ot.updateMatrix(),Jt[ut].setMatrixAt(ft,ot.matrix),Jt[ut].setColorAt(ft,L[(ft+ut)%L.length].clone().multiplyScalar(1-ut*.035))});for(const H of[yt,...Jt])H.castShadow=!0,H.receiveShadow=!0,H.frustumCulled=!1,H.instanceMatrix.needsUpdate=!0,H.instanceColor&&(H.instanceColor.needsUpdate=!0),n.add(H)}}{const P=Z1(),V=[16777215,15919318,14210760].map(lt=>new Ye({color:lt,map:P.map,normalMap:P.normalMap,roughnessMap:P.roughnessMap,normalScale:new nt(1.2,1.2),roughness:1,metalness:0,envMapIntensity:.3}));[[-58,-74,7,30],[-38,-92,9,24],[-78,-50,6,25],[58,-84,8,34],[80,-50,6,27],[22,-104,10,26],[-12,-112,8,23],[102,8,8,31],[-103,6,10,36],[88,52,7,25],[-86,60,9,29],[18,104,9,26],[54,98,8,23],[-52,96,11,27]].forEach(([lt,it,ot,Rt],Dt)=>{const j=l_(Dt*1.9),J=new kt(j,V[Dt%3]);J.scale.set(ot,Rt,ot*(.8+i()*.3)),J.position.set(lt,ze(lt,it)-3,it),J.rotation.y=i()*6,n.add(J)})}const T=85,C=new Se,I=new Float32Array(T*3),b=new Float32Array(T*3),S=[],D=new Et(11075567),F=new Et(16769946);for(let P=0;P<T;P++){const V=3+i()*26,Q=i()*Math.PI*2,lt=Math.cos(Q)*V,it=Math.sin(Q)*V*.85,ot=ze(lt,it)+1.2+i()*6;S.push([lt,ot,it,i()*6.28,.4+i()*.8]),I.set([lt,ot,it],P*3);const Rt=i()<.72?D:F;b.set([Rt.r,Rt.g,Rt.b],P*3)}C.setAttribute("position",new Ke(I,3)),C.setAttribute("color",new Ke(b,3));const G=new Ml(C,new Ro({size:.12,vertexColors:!0,transparent:!0,opacity:.62,blending:gn,depthWrite:!1,sizeAttenuation:!0}));n.add(G);const K=u_(n),W=g.map(P=>({obj:P,baseX:P.position.x}));function q(P){const V=P==="high",Q=P==="low";d.castShadow=!Q,d.shadow.mapSize.set(V?2048:1024,V?2048:1024),d.shadow.map&&(d.shadow.map.dispose(),d.shadow.map=null),d.shadow.needsUpdate=!0,n.fog.density=V?.0046:P==="medium"?.0049:.0054,n.environmentIntensity=V?.95:.82}function N(P,V,Q){r.position.copy(Q.position),r.material.uniforms.uTime.value=V,d.target.position.set(Q.position.x,ze(Q.position.x,Q.position.z),Q.position.z),d.position.copy(d.target.position).addScaledVector(Io,90),d.target.updateMatrixWorld(),d.updateMatrixWorld(),c.position.copy(Q.position),o.rotation.y+=P*.006,o.userData.ring.rotation.z+=P*.012;for(const it of W)it.obj.position.x=it.baseX+Math.sin(V*.012+it.baseX*.05)*14+V*.22;for(const it of y){const ot=.52+Math.sin(V*2.2+it.x)*.2;it.ringMat.opacity=it.occupiedBy?.24:ot,it.ringMat2.opacity=it.occupiedBy?.1:ot*.5,it.ring.rotation.z=V*.25,it.ring2.rotation.z=-V*.35,it.beaconTip.position.y=2.98+Math.sin(V*2.6+it.z)*.07,it.beaconTip.rotation.y=V*1.4,it.beaconMat.opacity=it.occupiedBy?.26:.62+Math.sin(V*2.2+it.x)*.16}const lt=C.attributes.position.array;for(let it=0;it<T;it++){const[ot,Rt,Dt,j,J]=S[it];lt[it*3]=ot+Math.sin(V*.22*J+j)*.9,lt[it*3+1]=Rt+Math.sin(V*.5*J+j*2)*.55,lt[it*3+2]=Dt+Math.cos(V*.18*J+j)*.9}C.attributes.position.needsUpdate=!0;for(const it of K){const ot=it.userData;ot.ang+=P*ot.speed;const Rt=ot.cx+Math.cos(ot.ang)*ot.radius,Dt=ot.cz+Math.sin(ot.ang)*ot.radius,j=ze(Rt,Dt)+ot.height+Math.sin(V*1.3+ot.phase)*.6;it.position.set(Rt,j,Dt),it.rotation.y=-ot.ang+(ot.speed>0?0:Math.PI);const J=Math.sin(V*9+ot.phase)*.55;ot.wl.rotation.z=.25+J,ot.wr.rotation.z=-.25-J}}return{sky:r,planet:o,stars:c,sun:d,hemi:h,terrain:x,nodes:y,spires:[],critters:K,environment:p,update:N,setQuality:q}}const qs=new R;function Mn(n,t,e,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;qs.copy(t),qs[i]=0,qs.normalize();const c=.5*o/(o+a),h=1-qs.angleTo(n)/l;return Math.sign(qs[e])===1?h*c:a/(o+a)+c+c*(1-h)}class ac extends oi{constructor(t=1,e=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new R,c=new R,h=new R(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,_=new R,g=.5/o;for(let m=0,x=0;m<u.length;m+=3,x+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/p)){case 0:_.set(1,0,0),f[x+0]=Mn(_,c,"z","y",r,i),f[x+1]=1-Mn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),f[x+0]=1-Mn(_,c,"z","y",r,i),f[x+1]=1-Mn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),f[x+0]=1-Mn(_,c,"x","z",r,t),f[x+1]=Mn(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),f[x+0]=1-Mn(_,c,"x","z",r,t),f[x+1]=1-Mn(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),f[x+0]=1-Mn(_,c,"x","y",r,t),f[x+1]=1-Mn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),f[x+0]=Mn(_,c,"x","y",r,t),f[x+1]=1-Mn(_,c,"y","x",r,e);break}}static fromJSON(t){return new ac(t.width,t.height,t.depth,t.segments,t.radius)}}const Zt={miner:{name:"MINER MK.1",short:"MINER",power:5,radius:1.6,grid:2,cost:{iron_plate:4,concrete:6},desc:"Extracts the resource below it. Must sit on a resource node.",inputs:[],output:{x:0,y:1.42,z:1.78}},smelter:{name:"SMELTER",short:"SMELTER",power:4,radius:1.8,grid:2,cost:{iron_plate:3,concrete:4},desc:"Auto-smelts ore into ingots, or limestone into concrete.",inputs:[{x:0,y:1.05,z:-1.66}],output:{x:0,y:1.05,z:1.66}},constructor:{name:"CONSTRUCTOR",short:"CONSTRUCTOR",power:4,radius:1.8,grid:2,cost:{iron_plate:4,iron_rod:4},desc:"Crafts basic parts. Pick a recipe in the build bar.",inputs:[{x:0,y:1.05,z:-1.7}],output:{x:0,y:1.05,z:1.7}},assembler:{name:"ASSEMBLER",short:"ASSEMBLER",power:10,radius:2.15,grid:2,cost:{iron_plate:6,iron_rod:6,wire:4},desc:"Combines two components into advanced parts.",inputs:[{x:-.85,y:1.1,z:-1.92},{x:.85,y:1.1,z:-1.92}],output:{x:0,y:1.1,z:1.92}},storage:{name:"STORAGE",short:"STORAGE",power:0,radius:1.65,grid:2,cost:{concrete:6,iron_rod:2},desc:"Buffers up to 120 items. Works as a pass-through container.",inputs:[{x:0,y:1.15,z:-1.4}],output:{x:0,y:1.15,z:1.4}},pole:{name:"POWER POLE",short:"POLE",power:0,radius:.7,grid:2,cost:{iron_rod:2,concrete:1},desc:"Extends the HUB power field by 13 m. Chain poles together.",inputs:[],output:null},hub:{name:"HUB",short:"HUB",power:0,radius:4.8,grid:0,cost:{},desc:"Orbital delivery point and 120 MW power source.",inputs:[{x:0,y:1.38,z:4.22}],output:null},conveyor:{name:"CONVEYOR BELT",short:"CONVEYOR",power:0,radius:0,grid:0,cost:{iron_plate:2},desc:"Tap a source machine, then a target machine to link them."}},f_=["miner","smelter","constructor","assembler","storage","pole","conveyor","demolish"],Ct={orange:15890970,orangeHi:16749368,orangeDark:11883534,orangeDeep:8141324,dark:2304046,darker:1382685,steel:8885152,steelDark:5068899,light:13884128,concrete:10065550,concreteDark:7171175,belt:1843236,rail:15901215},Ta=new Map,p_=new Set([Ct.orange,Ct.orangeHi,Ct.orangeDark,Ct.orangeDeep,Ct.dark,Ct.darker,Ct.light,15002093,1843495,4608606,3357765]),m_=new Set([Ct.steel,Ct.steelDark]),g_=new Set([Ct.concrete,Ct.concreteDark,10723738,7697518]);function __(n){return p_.has(n)?"paint":m_.has(n)?"metal":g_.has(n)?"concrete":n===Ct.rail?"hazard":n===Ct.belt?"rubber":null}function zt(n,t={}){const e=n+"|"+JSON.stringify(t);if(Ta.has(e))return Ta.get(e);const{roughness:i=.55,metalness:s=.25,smooth:r=!1,...o}=t,l=r||o.map||o.emissive!==void 0?null:__(n),c=l==="paint"?Cu():l==="metal"?Ru():l==="concrete"?$1():l==="hazard"?Y1():l==="rubber"?Pu():null,h={color:l==="hazard"?16777215:n,roughness:c?1:i,metalness:s,...o};if(c){const d=l==="metal"?.58:l==="rubber"?1.25:l==="concrete"?1.05:.36;h.map=c.map,h.normalMap=c.normalMap,h.roughnessMap=c.roughnessMap,h.normalScale=new nt(d,d),h.envMapIntensity=o.envMapIntensity??(l==="metal"?1.25:.95)}const u=new Ye(h);return Ta.set(e,u),u}function Me(n,t=2.2,e=1118481){return zt(e,{emissive:n,emissiveIntensity:t,roughness:.3,metalness:.2})}function U(n,t,e,i,s,r=0,o=0,a=0,l=0,c=0,h=0){const u=Math.min(.045,Math.min(t,e,i)*.22),d=u>.003?new ac(t,e,i,3,u):new oi(t,e,i),f=new kt(d,s);return f.position.set(r,o,a),f.rotation.set(c,l,h),f.castShadow=!0,f.receiveShadow=!0,n.add(f),f}function _t(n,t,e,i,s,r,o=0,a=0,l=0,c=0,h=0,u=0){const d=s<=6?s:s<=8?20:Math.max(20,Math.round(s*1.8)),f=new kt(new Ve(t,e,i,d),r);return f.position.set(o,a,l),f.rotation.set(c,h,u),f.castShadow=!0,f.receiveShadow=!0,n.add(f),f}function Te(n,t,e,i=0,s=0,r=0,o=1,a=1,l=1,c=20){const h=new kt(new ai(t,Math.max(c,16),Math.max(12,c-4)),e);return h.position.set(i,s,r),h.scale.set(o,a,l),h.castShadow=!0,h.receiveShadow=!0,n.add(h),h}function ye(n,t,e,i,s=0,r=0,o=0,a=0,l=0,c=0,h=10,u=40){const d=new kt(new gs(t,e,Math.max(h,8),Math.max(u,27)),i);return d.position.set(s,r,o),d.rotation.set(a,l,c),d.castShadow=!0,d.receiveShadow=!0,n.add(d),d}function Vt(n,t,e,i,s,r=10){const o=new R(...t),l=new R(...e).clone().sub(o),c=l.length(),h=new kt(new Ve(i,i,c,Math.max(r,10)),s);return h.position.copy(o).addScaledVector(l,.5),h.quaternion.setFromUnitVectors(new R(0,1,0),l.normalize()),h.castShadow=!0,h.receiveShadow=!0,n.add(h),h}function Lo(n,t,e,i,s,r,o,a,l=0,c=0,h=0){const u=new vu,d=i*4;for(let g=0;g<d;g++){const m=g/d*Math.PI*2,x=g%4===0||g%4===1?1:.78,y=t*x,v=Math.cos(m)*y,E=Math.sin(m)*y;g===0?u.moveTo(v,E):u.lineTo(v,E)}u.closePath();const f=new bl;f.absarc(0,0,t*.34,0,Math.PI*2,!0),u.holes.push(f);const p=new Jl(u,{depth:e,bevelEnabled:!0,bevelSegments:2,bevelSize:Math.min(.018,e*.25),bevelThickness:.015,curveSegments:6});p.translate(0,0,-e/2);const _=new kt(p,s);return _.position.set(r,o,a),_.rotation.set(l,c,h),_.castShadow=!0,_.receiveShadow=!0,n.add(_),_}function je(n,t,e,i,s,r,o,a=.045,l=.06,c=0,h=0,u=0){const d=new ce;d.position.set(s,r,o),d.rotation.set(c,h,u);for(let f=0;f<e;f++){const p=f/e*Math.PI*2,_=new kt(new Ve(a,a,l,6),i);_.position.set(Math.cos(p)*t,0,Math.sin(p)*t),_.castShadow=!0,d.add(_)}return n.add(d),d}function Du(n,t,e,i,s,r,o,a,l=7){U(n,t,e,.07,o,i,s,r);for(let c=0;c<l;c++){const h=s-e*.38+c/Math.max(1,l-1)*e*.76;U(n,t*.8,Math.max(.025,e/l*.42),.05,a,i,h,r+.045,0,.35)}}function gi(n,t,e,i,s=1.1,r=.9){const o=t[0],a=t[1],l=e[0],c=e[1],h=t[2],u=Math.hypot(l-o,c-a),d=Math.max(1,Math.round(u/s));for(let f=0;f<=d;f++){const p=f/d,_=o+(l-o)*p,g=a+(c-a)*p;Vt(n,[_,h,g],[_,h+r,g],.025,i,8)}Vt(n,[o,h+r,a],[l,h+r,c],.032,i,10),Vt(n,[o,h+r*.52,a],[l,h+r*.52,c],.022,i,8)}function ur(n,t,e,i,s,r,o=.4,a=8){for(const l of[-o/2,o/2])Vt(n,[t+l,i,e],[t+l,s,e],.025,r,8);for(let l=1;l<a;l++){const c=i+l/a*(s-i);Vt(n,[t-o/2,c,e],[t+o/2,c,e],.022,r,8)}}function Tn(n,t,e,i,s,r){Vt(n,t,e,i,s,12);const o=new R(...t),l=new R(...e).clone().sub(o),c=l.length();if(c<.25)return;l.normalize();const h=new Vi().setFromUnitVectors(new R(0,1,0),l);for(const u of[.12,.5,.88]){const d=new kt(new Ve(i*1.45,i*1.45,i*1.1,12),r||s);d.position.copy(o).addScaledVector(l,c*u),d.quaternion.copy(h),d.castShadow=!0,n.add(d)}}const v_=new un({map:Lu(),color:0,transparent:!0,opacity:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,toneMapped:!1});function Uu(n,t,e=1){const i=new Xi(t*2.05,t*2.05*e),s=new kt(i,v_);return s.rotation.x=-Math.PI/2,s.position.y=.028,s.renderOrder=1,s.userData.isDecal=!0,s.name="contactShadow",n.add(s),s}function Ln(n,t,e,i,s,r){const o=zt(Ct.darker,{roughness:.45,metalness:.7}),a=zt(Ct.steelDark,{roughness:.4,metalness:.75});U(n,.66,.54,.3,a,t,e,i-s*.04);const c=Me(r?16747308:4184319,2,1184274);ye(n,.19,.055,c,t,e,i+s*.12,0,0,0,7,16),_t(n,.16,.16,.16,12,o,t,e,i+s*.045,Math.PI/2);const h=new kt(new Cs(.075,.13,4),c);h.position.set(t,e,i+s*.2),h.rotation.x=s>0?Math.PI/2:-Math.PI/2,n.add(h);const u=zt(Ct.rail,{roughness:.6,metalness:.2});U(n,.12,.08,.12,u,t-.24,e+.23,i-s*.12),U(n,.12,.08,.12,u,t+.24,e+.23,i-s*.12)}function Ls(n,t,e,i,s,r){const o=zt(Ct.rail,{roughness:.6,metalness:.2});U(n,t,.06,e,o,i,s,r)}function x_(){const n=new ce,t=zt(Ct.orange,{roughness:.44,metalness:.35}),e=zt(Ct.orangeDark,{roughness:.5,metalness:.35}),i=zt(Ct.dark,{roughness:.5,metalness:.65}),s=zt(Ct.steel,{roughness:.35,metalness:.78}),r=zt(Ct.light,{roughness:.45,metalness:.4});U(n,2.5,.36,2.9,i,0,.34,0),U(n,.42,.46,3.1,s,-1.02,.26,0),U(n,.42,.46,3.1,s,1.02,.26,0),U(n,2.9,.16,.4,t,0,.42,1.38),U(n,1.72,1.32,1.72,t,0,1.2,-.42),U(n,1.86,.2,1.86,i,0,1.9,-.42),U(n,1.5,.14,.1,r,0,1.52,.46),U(n,.08,.7,.9,zt(Ct.orangeDark),-.9,1.15,-.35),U(n,.08,.7,.9,zt(Ct.orangeDark),.9,1.15,-.35);for(let h=0;h<4;h++)U(n,.52,.05,.06,i,.25,1.05+h*.14,.46);U(n,.24,1.8,.24,i,-.62,1.55,.72),U(n,.24,1.8,.24,i,.62,1.55,.72),U(n,1.6,.24,.34,s,0,2.42,.72),U(n,1.2,.16,.28,t,0,2.6,.72);const o=new ce;o.position.set(0,1.55,.92),n.add(o),_t(o,.3,.42,.95,8,s,0,.35,0);const a=new kt(new Cs(.4,.9,24),s);a.position.y=-.55,a.rotation.x=Math.PI,a.castShadow=!0,o.add(a);for(let h=0;h<5;h++)ye(o,.33-h*.058,.028,i,0,-.2-h*.145,0,Math.PI/2,0,0,8,28);ye(o,.46,.07,t,0,.42,0,Math.PI/2,0,0,8,36),_t(n,.62,.68,.2,16,i,0,1.16,.92,Math.PI/2,0,0),je(n,.5,10,s,0,1.16,1.03,.035,.05,Math.PI/2,0,0);const l=Me(6479103,2.2,793122);_t(n,.08,.1,.22,16,i,.5,2.12,-.9),Te(n,.095,l,.5,2.28,-.9,1,1,1,16),Ln(n,0,1.42,1.6,1,!0),U(n,.72,.36,.7,i,0,1.25,1.42,0,.35),Ls(n,.62,.2,0,1.46,1.33);for(const h of[-1.02,1.02])for(const u of[-1.35,1.35])_t(n,.3,.36,.18,20,i,h,.13,u),je(n,.2,6,s,h,.235,u);U(n,2.45,.12,.22,i,0,.26,-.95),U(n,2.45,.12,.22,i,0,.26,.95);for(const h of[-1,1]){U(n,.05,.85,1.25,e,h*.89,1.22,-.38);for(let u=0;u<3;u++)U(n,.05,.04,1.1,s,h*.925,.98+u*.22,-.38);Vt(n,[h*.96,1.78,-.86],[h*.96,1.78,-.42],.025,s,8),Vt(n,[h*.96,1.78,-.42],[h*.9,1.78,-.42],.02,s,8)}je(n,.36,8,s,0,1.92,-.42,.042,.05),Du(n,.74,.5,.42,1.28,.455,i,i,6);for(const h of[-.78,.78])for(const u of[.66,1.78])_t(n,.045,.045,.06,12,s,h,u,.77,Math.PI/2);Vt(n,[-.62,1.75,.72],[.62,2.32,.72],.035,s,10),Vt(n,[.62,1.75,.72],[-.62,2.32,.72],.035,s,10),Vt(n,[-.62,1.55,.52],[-.62,2.42,.72],.032,i,10),Vt(n,[.62,1.55,.52],[.62,2.42,.72],.032,i,10);for(const h of[-1,1])_t(n,.09,.09,.95,18,s,h*.42,1.72,.72),_t(n,.13,.13,.16,18,i,h*.42,2.2,.72),_t(n,.13,.13,.16,18,i,h*.42,1.26,.72);Tn(n,[-.82,1.5,.3],[-.82,2.32,.58],.028,s,i),Tn(n,[.82,1.5,.3],[.82,2.32,.58],.028,s,i),_t(n,.2,.2,.1,24,i,0,2.78,.72,0,0,Math.PI/2),je(n,.12,6,s,.06,2.78,.72,.022,.05,0,0,Math.PI/2),Lo(n,.34,.12,10,s,-.42,1.22,.52,0,0,0),gi(n,[-.78,-1.18,1.92],[.78,-1.18,1.92],s,.9,.62),gi(n,[-.78,.22,1.92],[-.78,-1.18,1.92],s,.8,.62),gi(n,[.78,.22,1.92],[.78,-1.18,1.92],s,.8,.62),ur(n,-.87,-1.16,.4,1.86,s,.34,6),_t(n,.1,.12,.16,16,i,-.55,2,.38,Math.PI/2,0,0);const c=Me(16773320,2,2828832);return Te(n,.08,c,-.55,2,.47,1,1,.7,14),Vt(n,[.72,2,-1.1],[.72,2.9,-1.1],.012,s,8),Te(n,.04,l,.72,2.92,-1.1,1,1,1,12),n.userData.anim=(h,u,d)=>{u&&(o.rotation.y+=h*7,o.position.y=1.55+Math.sin(d*11)*.045),l.emissiveIntensity=1.5+Math.sin(d*(u?8:2))*.8},n}function y_(){const n=new ce,t=zt(Ct.orange,{roughness:.44,metalness:.35}),e=zt(Ct.orangeDark,{roughness:.5,metalness:.35}),i=zt(Ct.dark,{roughness:.5,metalness:.65}),s=zt(Ct.steel,{roughness:.38,metalness:.78}),r=zt(Ct.concreteDark,{roughness:.9,metalness:.05});U(n,2.9,.42,2.9,r,0,.21,0),U(n,2.24,1.95,2.24,i,0,1.42,0),U(n,.16,1.5,1.8,t,-1.18,1.45,0),U(n,.16,1.5,1.8,t,1.18,1.45,0),U(n,2.5,.26,2.5,e,0,2.5,0),U(n,2.6,.1,2.6,s,0,2.32,0);for(const h of[-1.1,1.1])for(const u of[-1.1,1.1])U(n,.2,2,.2,s,h,1.42,u);U(n,1.42,.82,.14,zt(Ct.darker),0,1.72,1.15);const o=Me(16738840,2.8,3805188);U(n,1.12,.56,.08,o,0,1.72,1.23),U(n,.08,.58,.1,i,-.3,1.72,1.26),U(n,.08,.58,.1,i,.3,1.72,1.26),Ls(n,2.1,.14,0,2.66,1.14),_t(n,.42,.52,1.5,10,i,-.58,3.24,-.48),ye(n,.44,.08,t,-.58,3.98,-.48,Math.PI/2,0,0,6,16),_t(n,.48,.48,.14,10,s,-.58,3.45,-.48),_t(n,.18,.2,.9,8,s,.65,3.02,-.45),_t(n,.26,.2,.18,8,t,.65,3.5,-.45);const a=[],l=new ai(.36,16,12);for(let h=0;h<5;h++){const u=new kt(l,new un({color:14673379,transparent:!0,opacity:0,depthWrite:!1}));u.position.set(-.58,4.1,-.48),n.add(u),a.push(u)}Ln(n,0,1.05,1.6,1,!0),Ln(n,0,1.05,-1.6,-1,!1),_t(n,.09,.09,1.6,20,s,1.3,1.8,0,Math.PI/2,0,0),_t(n,.09,.09,.55,20,s,1.3,1.52,.55),U(n,2.62,.14,2.62,r,0,.07,0);for(const h of[-1.28,1.28])for(const u of[-1.28,1.28])_t(n,.11,.13,.12,16,s,h,.48,u),je(n,.07,4,i,h,.56,u,.02,.03);for(const h of[.86,1.72,2.14]){U(n,2.42,.1,2.42,s,0,h,0);for(const u of[-1.16,1.16])for(const d of[-.85,-.3,.3,.85])_t(n,.035,.035,.06,10,i,u,h,d,0,0,Math.PI/2)}for(const h of[-1,1]){for(let u=0;u<8;u++)U(n,.12,1.15,.08,s,h*1.46,1.45,-.72+u*.2);U(n,.16,.12,1.78,i,h*1.46,2.04,0),U(n,.16,.12,1.78,i,h*1.46,.86,0),Tn(n,[h*1.46,2.04,-.86],[h*1.46,2.04,.86],.07,i,s),Tn(n,[h*1.46,.86,-.86],[h*1.46,.86,.86],.07,i,s),Vt(n,[h*1.46,.86,.86],[h*1.32,1.55,1.22],.06,s,12)}for(const h of[-.66,.66])for(const u of[1.4,2.04])_t(n,.05,.05,.07,12,s,h,u,1.24,Math.PI/2);U(n,1.62,.1,.12,s,0,2.19,1.2),U(n,1.62,.1,.12,s,0,1.25,1.2);const c=Me(16751164,1.8,3806724);for(const h of[-1,1])_t(n,.16,.2,.14,20,i,h*1.22,1.7,.65,0,0,Math.PI/2),_t(n,.1,.1,.05,18,c,h*1.31,1.7,.65,0,0,Math.PI/2);for(const h of[2.95,3.35,3.75,4.05])ye(n,.5-(h-2.95)*.03,.035,s,-.58,h,-.48,Math.PI/2,0,0,8,32);for(let h=0;h<4;h++){const u=h/4*Math.PI*2+.4;Vt(n,[-.58+Math.cos(u)*.44,3.95,-.48+Math.sin(u)*.44],[-.58+Math.cos(u)*.58,4.26,-.48+Math.sin(u)*.58],.035,i,8)}return _t(n,.62,.16,.2,28,i,-.58,4.32,-.48),ur(n,-.02,-.48,2.62,4.05,s,.26,6),_t(n,.16,.16,.08,20,s,-.62,.92,1.15,Math.PI/2),_t(n,.12,.12,.03,20,Me(16770736,.7,2763296),-.62,.92,1.2,Math.PI/2),gi(n,[-1.18,1.16,2.66],[1.18,1.16,2.66],s,.95,.5),_t(n,.3,.3,.26,24,i,.65,3.58,-.45),ye(n,.3,.035,s,.65,3.72,-.45,Math.PI/2,0,0,8,32),n.userData.anim=(h,u,d)=>{o.emissiveIntensity=u?2.4+Math.sin(d*9)*.5:.35;for(let f=0;f<a.length;f++){let p=(d*.3+f/a.length)%1;const _=a[f];_.position.set(-.58+Math.sin(p*5+f)*.22+p*.5,4.15+p*2.2,-.48+Math.cos(p*4+f)*.15-p*.35),_.scale.setScalar(.35+p*1.3),_.material.opacity=u?(1-p)*.46:Math.max(0,_.material.opacity-h*.5)}},n}function M_(){const n=new ce,t=zt(Ct.orange,{roughness:.44,metalness:.35}),e=zt(Ct.orangeDark,{roughness:.5,metalness:.35}),i=zt(Ct.dark,{roughness:.5,metalness:.65}),s=zt(Ct.steel,{roughness:.36,metalness:.8}),r=zt(Ct.darker,{roughness:.55,metalness:.6}),o=zt(Ct.rail,{roughness:.6,metalness:.2}),a=Me(4775167,1.6,728615);U(n,2.8,.36,2.9,i,0,.18,0);for(const d of[-1.08,1.08])for(const f of[-1.15,1.15])U(n,.24,2.05,.24,s,d,1.38,f),U(n,.28,.42,.28,t,d,.62,f);U(n,.14,1.34,1.95,t,-1.2,1.28,0),U(n,.14,1.34,1.95,e,1.2,1.28,0),U(n,.05,.8,1.1,i,-1.28,1.32,-.25);for(let d=0;d<5;d++)U(n,.06,.07,.9,s,-1.32,1.02+d*.15,-.25);U(n,.06,.62,.86,zt(Ct.darker),1.29,1.48,-.15),U(n,.03,.4,.62,a,1.33,1.48,-.15),U(n,2.72,.34,2.86,i,0,2.54,0),U(n,2.86,.16,3,t,0,2.76,0),U(n,1.5,.18,.26,e,0,2.92,-.9),U(n,.36,.16,.5,Me(6479103,2,990498),0,2.92,.94),Ls(n,1.9,.1,0,2.86,1.43);const l=new ce;l.position.set(0,1.62,.15),n.add(l),_t(n,.16,.16,.9,8,s,0,2.08,.15),U(l,.72,.34,.72,t,0,0,0),U(l,.5,.12,.5,s,0,-.22,0),U(l,.86,.26,.86,i,0,-.36,0),U(n,1.05,.28,.95,s,0,.5,.15),U(n,.8,.2,.74,e,0,.7,.15);const c=Lo(n,.4,.14,12,s,-.62,1.15,1.27),h=Lo(n,.28,.12,9,t,.62,1.15,1.27);_t(n,.11,.11,.12,16,i,-.62,1.15,1.32,Math.PI/2,0,0),_t(n,.08,.08,.12,16,i,.62,1.15,1.32,Math.PI/2,0,0),je(n,.08,4,i,-.62,1.15,1.39,.022,.04,Math.PI/2),U(n,2.2,.18,.16,o,0,.36,1.3),Ln(n,0,1.05,1.62,1,!0),Ln(n,0,1.05,-1.62,-1,!1);for(const d of[-1.2,1.2])for(const f of[-1.25,1.25])_t(n,.24,.3,.18,20,s,d,.09,f),je(n,.16,6,i,d,.19,f,.03,.04);Vt(n,[-1.08,.36,-1.15],[1.08,.36,1.15],.05,i,10),Vt(n,[1.08,.36,-1.15],[-1.08,.36,1.15],.05,i,10);for(const d of[-1.08,1.08])for(const f of[-1.15,1.15])U(n,.34,.34,.34,i,d,.5,f),je(n,.16,4,s,d,.69,f,.024,.04);for(const d of[-1.34,1.34])U(n,2.72,.1,.12,s,0,2.78,d);for(const d of[-1.36,1.36])U(n,.12,.1,2.92,s,d,2.78,0);for(const d of[-1.15,1.15])Vt(n,[d,2.46,-1.1],[d,2.86,1.1],.035,s,10),Vt(n,[d,2.86,-1.1],[d,2.46,1.1],.035,s,10);for(const d of[-.3,.3])_t(n,.055,.055,1.35,24,s,d,1.55,.38),_t(n,.09,.09,.14,20,i,d,2.25,.38),_t(n,.09,.09,.14,20,i,d,.85,.38);Tn(n,[.6,2.66,.3],[.4,1.98,.15],.03,s,i),Tn(n,[-.6,2.66,.3],[-.4,1.98,.15],.03,s,i),je(n,.3,8,s,0,2.28,.15,.04,.05),U(n,.95,.85,.26,i,0,1.35,-1.24);for(let d=0;d<6;d++)U(n,.08,.7,.12,s,-.36+d*.145,1.35,-1.39);ye(n,.24,.05,s,0,1.35,-1.4,0,0,0,10,32),_t(n,.2,.2,.06,24,r,0,1.35,-1.4,Math.PI/2,0,0);for(let d=0;d<4;d++){const f=d===0?Me(7208850,1.6,859922):s;_t(n,.045,.045,.05,12,f,1.35,1.33+(d>1?.1:0),-.4+d%2*.16+(d>1?.08:0),0,0,Math.PI/2)}Vt(n,[1.34,1.16,.12],[1.55,1.02,.16],.025,s,10),Te(n,.07,i,1.57,1,.16,1,1,1,16),Tn(n,[1.16,2.2,-1.2],[1.16,2.2,-.15],.035,i,s),gi(n,[-1.35,-1.4,2.9],[-1.35,1.4,2.9],s,1,.55),gi(n,[1.35,-1.4,2.9],[1.35,1.4,2.9],s,1,.55),ur(n,1.34,.55,.4,2.5,s,.34,7);const u=Me(16773583,2,2828832);for(const d of[-.85,.85])_t(n,.12,.16,.14,20,i,d,2.44,.75,.35,0,0),Te(n,.1,u,d,2.39,.81,1,.7,1,16);return n.userData.anim=(d,f,p)=>{f?(l.position.y=1.62+Math.sin(p*6.5)*.2,c.rotation.z+=d*2.8,h.rotation.z-=d*4.2,a.emissiveIntensity=1.7+Math.sin(p*5)*.5):(l.position.y+=(1.62-l.position.y)*Math.min(1,d*4),a.emissiveIntensity=.45)},n}function S_(){const n=new ce,t=zt(Ct.orange,{roughness:.44,metalness:.35}),e=zt(Ct.orangeDark,{roughness:.5,metalness:.35}),i=zt(Ct.dark,{roughness:.5,metalness:.65}),s=zt(Ct.steel,{roughness:.36,metalness:.8}),r=zt(Ct.light,{roughness:.45,metalness:.4}),o=Me(4775167,1.8,728615);U(n,3.7,.38,3.5,i,0,.19,0),U(n,3.45,.12,3.25,s,0,.43,0);for(const p of[-1.58,1.58]){U(n,.48,1.5,2.5,t,p,1.24,.05),U(n,.52,.22,2.6,e,p,.62,.05),U(n,.2,.85,1.15,i,p*1.1,1.35,.05);for(let _=0;_<4;_++)U(n,.06,.08,.9,s,p*1.19,1+_*.18,.05);U(n,.52,.2,2.6,e,p,2,.05)}U(n,2.9,2,.42,i,0,1.45,-1.42),U(n,2.5,.5,.14,t,0,2.06,-1.65),U(n,1.8,.3,.12,e,0,.8,1.55);for(const p of[-1.2,1.2])for(const _ of[-1.25,1.25])U(n,.2,2.22,.2,s,p,1.52,_);U(n,3.5,.34,3.1,s,0,2.72,0),U(n,3.25,.16,2.5,t,0,2.95,0),U(n,2.2,.18,1.5,i,0,3.06,0),U(n,.7,.2,.7,r,0,3.22,0),U(n,.48,.16,.48,o,0,3.35,0),U(n,.06,.08,2,o,-1.86,1.6,.05),U(n,.06,.08,2,o,1.86,1.6,.05),_t(n,.95,1.05,.24,12,i,0,.72,.12),_t(n,.78,.82,.1,12,s,0,.89,.12);const a=new ce;a.position.set(0,1.2,.12),n.add(a),_t(a,.42,.48,.38,8,t,0,0,0),ye(a,.5,.09,s,0,0,0,Math.PI/2,0,0,6,12),ye(a,.28,.07,o,0,.24,0,Math.PI/2,0,0,6,12),U(a,.22,.24,.22,r,0,.32,0);const l=p=>{const _=new ce;_.position.set(p*1.05,1.72,-.55),n.add(_),Te(_,.26,s,0,0,0,1,1,1,10),_t(_,.2,.28,.36,8,t,0,-.5,0);const g=new ce;g.position.y=-.18,_.add(g),U(g,.24,1.15,.3,r,0,-.48,.1,0,.45),U(g,.28,.3,.4,i,0,-.88,.44,0,.45);const m=new ce;return m.position.set(0,-.96,.55),g.add(m),Te(m,.2,t,0,0,0,1,1,1,8),U(m,.2,.86,.22,t,0,0,.4,0,Math.PI/2),U(m,.34,.2,.26,i,0,0,.88),U(m,.12,.26,.12,s,-.14,-.16,.96),U(m,.12,.26,.12,s,.14,-.16,.96),{base:_,upper:g,fore:m}},c=l(-1),h=l(1),u=Me(6479103,2,728615);_t(n,.06,.08,.5,8,i,-1.35,3.25,-1.1),Te(n,.12,u,-1.35,3.56,-1.1,1,1,1,8),Ln(n,-.85,1.1,-1.86,-1,!1),Ln(n,.85,1.1,-1.86,-1,!1),Ln(n,0,1.1,1.86,1,!0),Ls(n,1.5,.12,0,.45,1.68);for(const p of[-1.6,1.6])for(const _ of[-1.44,1.44])_t(n,.26,.32,.18,20,s,p,.09,_),je(n,.17,6,i,p,.19,_,.03,.04);for(const p of[-1,0,1])U(n,3.5,.12,.18,i,0,.3,p);for(const p of[-1.15,0,1.15])U(n,.18,.12,3.3,i,p,.3,0);for(const p of[-1,1]){for(let _=0;_<5;_++)U(n,.06,1.3,.09,e,p*1.83,1.22,-.9+_*.45);for(let _=0;_<5;_++)U(n,.05,.06,.78,s,p*1.86,.86+_*.1,.4);Vt(n,[p*1.9,1.55,-1.18],[p*1.9,1.55,-.92],.025,s,8),Vt(n,[p*1.9,1.55,-.92],[p*1.83,1.55,-.92],.02,s,8),_t(n,.035,.035,.16,14,s,p*1.9,1.6,-.86,0,0,0),_t(n,.035,.035,.16,14,s,p*1.9,1.6,.9,0,0,0)}for(const p of[-1.72,1.72])Vt(n,[p,1.85,-1.3],[p,2.68,1.3],.035,s,10),Vt(n,[p,2.68,-1.3],[p,1.85,1.3],.035,s,10);for(const p of[-1.3,1.3])U(n,.1,.1,2.9,s,p,2.5,0);U(n,2.8,.16,.22,i,0,2.42,-.62),U(n,.5,.3,.44,e,.35,2.32,-.62),_t(n,.1,.1,.12,20,s,.35,2.12,-.62,0,0,Math.PI/2),Vt(n,[.35,2.12,-.62],[.35,1.8,-.62],.018,s,8),Te(n,.07,s,.35,1.76,-.62,1,1,1,14),Lo(n,1.16,.1,28,s,0,.53,.12,Math.PI/2,0,0),_t(n,1.04,1.04,.08,32,i,0,.58,.12);for(let p=0;p<8;p++){const _=p/8*Math.PI*2;U(a,.08,.28,.2,s,Math.sin(_)*.5,0,Math.cos(_)*.5,_)}je(a,.34,8,s,0,.2,0,.035,.05),ye(a,.36,.045,e,0,-.17,0,Math.PI/2,0,0,8,32);for(const p of[c,h])je(p.base,.2,6,i,0,.12,0,.03,.04),_t(p.base,.14,.14,.12,20,i,0,.25,0),Vt(p.base,[.16,-.05,0],[.16,-.6,.3],.03,s,10),Te(p.fore,.14,s,0,0,.02,1,1,1,16),_t(p.fore,.06,.06,.95,20,i,0,0,.42,Math.PI/2,0,0),U(p.fore,.1,.24,.12,e,-.18,-.16,.96),U(p.fore,.1,.24,.12,e,0,-.16,.96),U(p.fore,.1,.24,.12,e,.18,-.16,.96);U(n,1.6,.8,.14,i,-.35,1.35,-1.68);const d=Me(6479103,1.6,728615);for(let p=0;p<3;p++)_t(n,.14,.14,.06,20,s,-.85+p*.45,1.48,-1.76,Math.PI/2),_t(n,.1,.1,.03,20,p===1?Me(7208850,1.6,859922):d,-.85+p*.45,1.48,-1.8,Math.PI/2);Tn(n,[1.05,1.55,-1.64],[1.45,2.5,-1.25],.045,i,s),Tn(n,[-1.05,1.55,-1.64],[-1.45,2.5,-1.25],.045,i,s),gi(n,[-1.7,-1.5,3],[-1.7,1.5,3],s,1,.55),gi(n,[1.7,-1.5,3],[1.7,1.5,3],s,1,.55),ur(n,-1.86,1.18,.4,2,s,.32,7);const f=Me(16773584,1.9,3025696);for(const p of[-.95,.95])_t(n,.11,.14,.16,20,i,p,2.5,1.4,.5,0,0),Te(n,.085,f,p,2.44,1.46,1,.7,1,16);return n.userData.anim=(p,_,g)=>{_?(a.rotation.y+=p*2.2,a.position.y=1.2+Math.sin(g*5)*.06,c.base.rotation.x=-.12+Math.sin(g*3.4)*.34,c.base.rotation.z=.18+Math.sin(g*2.3)*.15,h.base.rotation.x=-.12+Math.sin(g*3.4+2.2)*.34,h.base.rotation.z=-.18-Math.sin(g*2.6+1.1)*.15,c.fore.rotation.x=.2+Math.sin(g*4.2)*.25,h.fore.rotation.x=.2+Math.sin(g*4.2+1.8)*.25,u.emissiveIntensity=2+Math.sin(g*7)*.9):(c.base.rotation.x+=(-.35-c.base.rotation.x)*Math.min(1,p*3),h.base.rotation.x+=(-.35-h.base.rotation.x)*Math.min(1,p*3),u.emissiveIntensity=.5)},n}function b_(){const n=new ce,t=zt(Ct.orange,{roughness:.44,metalness:.35}),e=zt(Ct.dark,{roughness:.5,metalness:.65}),i=zt(Ct.steel,{roughness:.38,metalness:.78}),s=zt(4608606,{roughness:.62,metalness:.35}),r=zt(3357765,{roughness:.7,metalness:.3}),o=zt(Ct.light,{roughness:.45,metalness:.4});U(n,2.55,.32,2.55,e,0,.16,0),U(n,2.15,1.65,2.15,s,0,1.15,0);for(let l=-2;l<=2;l++)U(n,.12,1.6,.08,r,l*.38,1.15,1.09),U(n,.08,1.6,.12,r,1.09,1.15,l*.38);for(const l of[-1,1])for(const c of[-1,1])U(n,.2,1.82,.2,t,l*1.05,1.2,c*1.05);U(n,2.35,.2,2.35,t,0,2.08,0),U(n,1.75,.26,1.75,i,0,2.3,0),U(n,1.2,.12,1.2,e,0,2.48,0),Ls(n,1.5,.14,0,1.58,1.14),U(n,.8,.5,.08,zt(Ct.light),0,1.18,1.14),U(n,.55,.12,.09,t,0,1.28,1.17),U(n,.55,.09,.09,e,0,1.1,1.17);const a=Me(6479103,1.6,728615);U(n,.16,.1,.08,a,.86,2.3,.86),Ln(n,0,1.15,1.34,1,!0),Ln(n,0,1.15,-1.34,-1,!1);for(const l of[-1,1])for(const c of[-1,1])_t(n,.22,.28,.16,20,i,l*1.06,.08,c*1.06),U(n,.3,.28,.3,e,l*1.1,.55,c*1.1),U(n,.32,.08,.32,t,l*1.1,2.16,c*1.1);for(const l of[-.62,.62])U(n,.62,.2,.16,e,l,.14,1.3),U(n,.62,.2,.16,e,l,.14,-1.3);for(let l=-2;l<=2;l++)U(n,.12,1.6,.08,r,l*.38,1.15,-1.09),U(n,.08,1.6,.12,r,-1.09,1.15,l*.38);for(const l of[-.72,.72])_t(n,.035,.035,1.35,16,i,l,1.2,1.17),Vt(n,[l,1.1,1.17],[l+(l>0?-.14:.14),1.1,1.24],.028,i,8);for(const l of[.62,1.78])for(const c of[-1.06,1.06])U(n,.1,.24,.14,i,c,l,1.1);U(n,.55,.34,.05,o,-.55,1.88,1.14);for(let l=0;l<3;l++)U(n,.38,.035,.03,e,-.55,1.96-l*.08,1.18);Du(n,.8,.5,0,1.88,-1.14,e,r,6),Tn(n,[1.16,1.78,.3],[1.38,1.25,.3],.045,i,e),U(n,.32,.44,.18,e,1.14,1.86,.5),_t(n,.06,.06,.06,16,a,1.14,1.92,.6,Math.PI/2);for(let l=-2;l<=2;l++)U(n,.12,.1,1.72,r,l*.36,2.48,0);for(const l of[-.85,.85])for(const c of[-.6,.6])ye(n,.12,.035,i,l,2.58,c,Math.PI/2,0,0,8,24);return _t(n,.1,.12,.24,20,i,0,2.62,0),_t(n,.16,.16,.08,20,e,0,2.76,0),ur(n,.62,-1.16,.36,1.98,i,.32,6),n.userData.anim=(l,c,h)=>{a.emissiveIntensity=1.2+Math.sin(h*2.4)*.6},n}function E_(){const n=new ce,t=zt(Ct.dark,{roughness:.5,metalness:.65}),e=zt(Ct.steel,{roughness:.38,metalness:.78}),i=zt(Ct.orange,{roughness:.44,metalness:.35}),s=zt(Ct.concrete,{roughness:.9,metalness:.05}),r=zt(15002093,{roughness:.28,metalness:.05,smooth:!0,envMapIntensity:1.2}),o=Me(6479103,2.2,793122);_t(n,.52,.62,.28,28,s,0,.14,0),_t(n,.42,.48,.12,28,s,0,.34,0),U(n,.78,.08,.78,t,0,.42,0),je(n,.32,8,e,0,.48,0,.04,.05),_t(n,.075,.13,4.95,28,e,0,2.88,0);for(const a of[.95,1.7,2.55,3.4,4.2])ye(n,.14-(a-.95)*.012,.04,a===1.7||a===3.4?i:t,0,a,0,Math.PI/2,0,0,8,36);for(let a=0;a<8;a++){const l=a*Math.PI/4;Vt(n,[Math.cos(l)*.3,.46,Math.sin(l)*.3],[Math.cos(l)*.09,.98,Math.sin(l)*.09],.028,t,8)}for(let a=0;a<13;a++){const l=.72+a*.3,c=a%2?1:-1;Vt(n,[c*.07,l,0],[c*.28,l,0],.018,e,8),Te(n,.03,e,c*.29,l,0,1,1,1,12)}U(n,1.9,.13,.16,t,0,4.86,0),Vt(n,[-.86,4.79,0],[0,4.42,0],.035,e,10),Vt(n,[.86,4.79,0],[0,4.42,0],.035,e,10),Vt(n,[-.62,4.82,.05],[.62,4.82,-.05],.028,i,10);for(const a of[-.72,0,.72]){_t(n,.035,.035,.3,16,e,a,5.04,0);for(let l=0;l<4;l++)_t(n,.115-l*.012,.125-l*.012,.05,24,r,a,4.96+l*.075,0);_t(n,.05,.05,.12,16,e,a,5.22,0)}U(n,1.32,.11,.14,e,0,5.56,0),Vt(n,[-.58,5.52,0],[0,5.26,0],.028,e,10),Vt(n,[.58,5.52,0],[0,5.26,0],.028,e,10);for(const a of[-.52,.52])_t(n,.14,.1,.2,20,t,a,5.62,0),ye(n,.15,.03,e,a,5.53,0,Math.PI/2,0,0,8,32),Te(n,.16,o,a,5.76,0,1,.78,1,18),_t(n,.04,.06,.28,16,t,a,5.44,0);_t(n,.028,.04,.8,16,e,0,6.12,0),Te(n,.065,o,0,6.54,0,1,1,1,16),U(n,.42,.56,.32,t,0,1.96,.16),U(n,.32,.44,.04,e,0,1.96,.33),je(n,.17,4,e,0,1.86,.34,.025,.03,Math.PI/2),U(n,.26,.18,.05,o,0,2.12,.35);for(let a=0;a<3;a++)_t(n,.038,.038,.06,14,e,-.1+a*.1,1.82,.36,Math.PI/2);return Tn(n,[.16,2.2,.26],[.11,2.86,.12],.032,e,t),Tn(n,[-.16,2.2,.26],[-.11,1.5,.2],.032,t,e),U(n,.32,.36,.04,i,0,2.48,.17),U(n,.2,.06,.028,t,0,2.5,.19),U(n,.12,.06,.028,t,0,2.4,.19),n.userData.anim=(a,l,c)=>{o.emissiveIntensity=1.8+Math.sin(c*3)*.6},n}const Ah={miner:1.95,smelter:2.15,constructor:2.15,assembler:2.65,storage:1.95,pole:.85};function Nu(n){let t;switch(n){case"miner":t=x_();break;case"smelter":t=y_();break;case"constructor":t=M_();break;case"assembler":t=S_();break;case"storage":t=b_();break;case"pole":t=E_();break;default:t=new ce}return Ah[n]&&Uu(t,Ah[n]),t.userData.type=n,t}function w_(n){const t=Nu(n),e=[];t.traverse(s=>{s.userData.isDecal&&e.push(s)});for(const s of e)s.parent?.remove(s);const i=new Ye({color:7208864,emissive:2873706,emissiveIntensity:.9,transparent:!0,opacity:.58,depthWrite:!1,roughness:.35,metalness:.1});return t.traverse(s=>{s.isMesh&&(s.material=i,s.castShadow=!1,s.receiveShadow=!1,s.renderOrder=6)}),t.userData.anim=null,t.userData.ghostMat=i,t}function T_(n,t){const e=n.userData.ghostMat;e&&(e.color.setHex(t?7208864:16735050),e.emissive.setHex(t?2873706:16722714))}function A_(n,t){const e=document.createElement("canvas");e.width=512,e.height=128;const i=e.getContext("2d");i.fillStyle="rgba(8,12,16,0.82)";const s=14,r=8,o=10,a=496,l=108;i.beginPath(),i.moveTo(r+s,o),i.lineTo(r+a-26,o),i.lineTo(r+a,o+26),i.lineTo(r+a,o+l-s),i.lineTo(r+a-s,o+l),i.lineTo(r+s,o+l),i.lineTo(r,o+l-s),i.lineTo(r,o+s),i.closePath(),i.fill(),i.strokeStyle="rgba(255,140,50,0.9)",i.lineWidth=3,i.stroke(),i.fillStyle="#ff8c36",i.fillRect(24,32,8,64),i.fillStyle="#ffffff",i.font='900 62px "Arial Black", Impact, sans-serif',i.textBaseline="middle",i.fillText("HUB",48,54),i.fillStyle="#ff9a45",i.font="700 22px Arial, sans-serif",i.fillText(t,50,96);const c=new As(e);c.colorSpace=$e,c.anisotropy=4;const h=new ql({map:c,transparent:!0,depthWrite:!1,depthTest:!1,fog:!1}),u=new hu(h);return u.scale.set(5.6,1.4,1),u.renderOrder=20,u}function C_(){const n=new ce;Uu(n,6.1);const t=zt(Ct.orange,{roughness:.42,metalness:.38}),e=zt(Ct.orange,{roughness:.36,metalness:.5,smooth:!0,envMapIntensity:1.15}),i=zt(Ct.light,{roughness:.3,metalness:.55,smooth:!0,envMapIntensity:1.4}),s=zt(Ct.orangeHi,{roughness:.4,metalness:.35}),r=zt(Ct.orangeDark,{roughness:.5,metalness:.35}),o=zt(Ct.dark,{roughness:.48,metalness:.68}),a=zt(Ct.darker,{roughness:.55,metalness:.6}),l=zt(Ct.steel,{roughness:.36,metalness:.8});zt(Ct.light,{roughness:.45,metalness:.4});const c=zt(10723738,{roughness:.92,metalness:.02}),h=zt(7697518,{roughness:.95,metalness:.02}),u=zt(Ct.rail,{roughness:.6,metalness:.2}),d=Me(5037311,.9,533039);_t(n,5,5.15,.24,48,h,0,.05,0),_t(n,4.6,4.7,.36,48,c,0,.3,0),_t(n,4.82,4.86,.06,48,h,0,.46,0),ye(n,4.42,.07,t,0,.5,0,Math.PI/2,0,0,6,48),ye(n,3.6,.035,u,0,.5,0,Math.PI/2,0,0,6,48);for(let N=0;N<12;N++){const P=N/12*Math.PI*2;U(n,.55,.06,.16,N%2?u:a,Math.sin(P)*4.05,.51,Math.cos(P)*4.05,P)}const f=Me(16747050,2.2,2757380);for(let N=0;N<8;N++){const P=N/8*Math.PI*2+Math.PI/8;U(n,.34,.12,.14,f,Math.sin(P)*4.6,.54,Math.cos(P)*4.6,P)}_t(n,2.5,2.7,.42,8,o,0,.66,0),_t(n,2.15,2.35,.36,8,l,0,1.02,0),_t(n,1.85,2.05,.5,8,a,0,1.4,0),_t(n,1.22,1.75,3.5,10,e,0,3.3,0),_t(n,1.5,1.73,.26,8,l,0,2.26,0),ye(n,1.54,.055,s,0,2.42,0,Math.PI/2,0,0,6,32),_t(n,1.33,1.47,.2,8,r,0,4.92,0),Te(n,1.24,i,0,5.22,0,1,1.05,1,24),ye(n,.98,.13,d,0,5.42,0,Math.PI/2,0,0,8,32),ye(n,1.14,.05,t,0,5.05,0,Math.PI/2,0,0,6,32);const p=Me(5430527,1.2,533039);for(const N of[-.62,0,.62])U(n,N===0?.52:.44,.62,.1,p,Math.sin(N)*1.56,3.7,Math.cos(N)*1.56,N),U(n,N===0?.64:.56,.74,.06,a,Math.sin(N)*(1.56-.045),3.7,Math.cos(N)*(1.56-.045),N);U(n,.84,1.25,.15,a,0,2,1.69),U(n,.62,1.02,.09,r,0,2,1.77),U(n,.1,.3,.08,u,.2,2,1.83);for(const N of[-1,1])for(const P of[-1,1])Vt(n,[N*1.25,1.65,P*1.25],[N*2.85,.58,P*2.85],.14,o,8),Vt(n,[N*1.55,.72,P*1.55],[N*2.6,.58,P*2.6],.1,l,8),_t(n,.42,.5,.2,10,o,N*2.85,.58,P*2.85),_t(n,.24,.3,.16,8,t,N*2.85,.72,P*2.85);U(n,1.15,1.05,1.65,t,2.65,1.08,.35,.55),U(n,1.17,.14,1.67,o,2.65,1.24,.35,.55),U(n,1.17,.14,1.67,u,2.65,1.08,.35,.55),U(n,.95,.85,1.25,l,-2.6,1.05,-.2,-.45),U(n,.97,.12,1.27,r,-2.6,1.25,-.2,-.45),Vt(n,[-2.15,.55,-2.2],[-2.15,7.2,-2.2],.075,o,6),U(n,1.15,.08,.08,l,-2.15,6.2,-2.2),U(n,.75,.08,.08,l,-2.15,6.65,-2.2);const _=Me(16734774,2.4,2754564);Te(n,.16,_,-2.15,7.3,-2.2,1,1,1,10),Vt(n,[-2.02,5.26,-2.1],[-1.85,5.55,-1.95],.06,o,12);const g=new kt(new ai(.72,36,22,0,Math.PI*2,0,Math.PI*.38),l);g.position.set(-1.85,5.55,-1.95),g.rotation.set(1.05,.5,-.4),g.castShadow=!0,g.receiveShadow=!0,n.add(g),Te(n,.09,o,-2.02,5.86,-1.64,1,1,1,16);for(let N=0;N<3;N++){const P=N/3*Math.PI*2;Vt(n,[-1.85+Math.cos(P)*.36,5.55+Math.sin(P)*.36,-1.95+.08],[-2.02,5.86,-1.64],.018,l,8)}_t(n,.05,.07,1.9,6,o,.25,7.05,.1);const m=Me(16742954,2.6,2756612);Te(n,.14,m,.25,8.06,.1,1,1,1,10),ye(n,.35,.035,t,.25,7.7,.1,Math.PI/2,0,0,5,16),U(n,1.75,.95,1.25,o,0,.92,3.72),U(n,1.9,.2,1.4,t,0,1.44,3.72),U(n,1,.55,.12,a,0,1.05,4.36),Ln(n,0,1.38,4.15,1,!0),Ls(n,1.25,.16,0,1.55,4.32);for(let N=0;N<24;N++){const P=N/24*Math.PI*2;U(n,.035,.02,1.72,h,Math.sin(P)*3.48,.492,Math.cos(P)*3.48,P)}je(n,4.36,36,l,0,.5,0,.055,.045),ye(n,3,.035,h,0,.492,0,Math.PI/2,0,0,8,96);{const V=[];for(let Q=0;Q<=22;Q++){const lt=.34+Q/22*(Math.PI*2-.68),it=Math.sin(lt)*4.55,ot=Math.cos(lt)*4.55;if(V.push([it,ot]),Vt(n,[it,.5,ot],[it,1.05,ot],.028,l,8),Q>0){const Rt=V[Q-1];Vt(n,[Rt[0],1.05,Rt[1]],[it,1.05,ot],.032,l,10),Vt(n,[Rt[0],.8,Rt[1]],[it,.8,ot],.02,l,8)}}}for(let N=0;N<12;N++){const P=N/12*Math.PI*2;Vt(n,[Math.sin(P)*2.52,.56,Math.cos(P)*2.52],[Math.sin(P)*2.32,1.22,Math.cos(P)*2.32],.06,o,10)}ye(n,2.42,.06,l,0,.92,0,Math.PI/2,0,0,8,72);for(let N=0;N<6;N++){const P=N/6*Math.PI*2+.3;_t(n,.085,.085,1.4,18,l,Math.sin(P)*2,1,Math.cos(P)*2,0,0,.35*Math.cos(P))}for(let N=0;N<12;N++){const P=N/12*Math.PI*2;U(n,.07,3.15,.09,r,Math.sin(P)*1.52,3.28,Math.cos(P)*1.52,P,0,0)}for(const[N,P]of[[2.62,1.6],[3.42,1.49],[4.3,1.4]])ye(n,P,.04,l,0,N,0,Math.PI/2,0,0,8,64);for(const N of[1.42,-1.42]){const P=Math.sin(N)*1.53,V=Math.cos(N)*1.53;U(n,.78,.95,.14,o,P,3.3,V,N),U(n,.6,.72,.06,r,P*1.05,3.3,V*1.05,N),je(n,.34,4,l,P*1.08,3.3,V*1.08,.035,.05,Math.PI/2,N,0)}for(let N=0;N<4;N++){const P=N/4*Math.PI*2+Math.PI/4,V=Math.sin(P)*1.66,Q=Math.cos(P)*1.66;U(n,.46,.42,.34,o,V,2.42,Q,P),_t(n,.13,.2,.22,20,l,V*1.14,2.3,Q*1.14,0,0,0),_t(n,.09,.16,.06,20,Me(8381183,1.4,662050),V*1.19,2.18,Q*1.19)}ye(n,.48,.1,l,0,6.36,0,Math.PI/2,0,0,12,56),ye(n,.7,.05,t,0,6.06,0,Math.PI/2,0,0,8,56);for(let N=0;N<4;N++){const P=N/4*Math.PI*2+Math.PI/4,V=Math.sin(P)*1.25,Q=Math.cos(P)*1.25;U(n,.3,.26,.26,o,V,5.02,Q,P),_t(n,.06,.11,.16,16,l,V*1.14,5.02,Q*1.14,0,0,.6*Math.sin(P))}Te(n,.22,l,.72,4.88,.62,1,.7,1,20),Te(n,.18,d,.72,4.88,.78,1,.7,.5,18);for(const N of[-1,1])for(const P of[-1,1])Te(n,.22,o,N*1.25,1.65,P*1.25,1,1,1,20),Vt(n,[N*1.25,1.82,P*1.25],[N*2.85,.74,P*2.85],.06,l,12),je(n,.31,8,l,N*2.85,.69,P*2.85,.04,.05),U(n,.62,.07,.24,u,N*2.65,.66,P*2.65,Math.atan2(N,P));for(let N=0;N<5;N++)U(n,1.18,.08,.07,r,2.65,.72+N*.2,1.08,.55);U(n,.92,.58,1.15,r,2.62,1.94,.34,.55),U(n,.96,.1,1.19,l,2.62,2.22,.34,.55),U(n,1,.2,1.3,o,-2.6,.56,-.2,-.45),U(n,.98,.14,1.28,u,-2.6,1.35,-.2,-.45);for(const N of[5.4,6.2,6.9]){const P=N<6?.42:.3;Vt(n,[-2.15-P,N,-2.2],[-2.15+P,N,-2.2],.03,l,10),Vt(n,[-2.15,N,-2.2-P],[-2.15,N,-2.2+P],.03,l,10)}Vt(n,[-2.56,5.4,-2.2],[-2.15,6.2,-2.2],.022,l,8),Vt(n,[-1.74,5.4,-2.2],[-2.15,6.2,-2.2],.022,l,8),Vt(n,[-2.42,6.2,-2.2],[-2.15,6.9,-2.2],.022,l,8),Vt(n,[-1.88,6.2,-2.2],[-2.15,6.9,-2.2],.022,l,8),Te(n,.1,l,-2.15,6,-2.2,1,1,1,16);for(let N=0;N<7;N++)_t(n,.11,.11,1.3,20,l,0,1.56,3.22+N*.19,0,0,Math.PI/2);for(const N of[-1.06,1.06])U(n,.1,.34,1.5,o,N,1.58,3.76);U(n,.42,1.15,.36,o,1.5,.78,3.9,-.35),U(n,.3,.26,.05,Me(6479103,1.5,728615),1.58,1.08,4.06,-.35),je(n,.15,4,l,1.5,1.3,3.86,.025,.04);for(const N of[-1.04,1.04])Vt(n,[N,1.5,4.18],[N,2.15,4.18],.045,l,10),Vt(n,[N,2.15,4.18],[N*.85,2.28,3.2],.045,l,10);U(n,2.25,.09,1.15,r,0,2.3,3.72),U(n,2.3,.05,1.2,l,0,2.36,3.72);const x=Me(16756832,2,2757380);U(n,.55,.05,.2,x,0,2.25,3.55);const y=new un({color:16751173,transparent:!0,opacity:.55,blending:gn,depthWrite:!1,side:ke}),v=new kt(new gs(2.25,.028,10,128),y);v.rotation.x=Math.PI/2,v.position.y=4.45,n.add(v);const E=new kt(new gs(2.55,.02,10,128,Math.PI*.72),y.clone());E.rotation.x=Math.PI/2,E.position.y=4.7,n.add(E);const T=new kt(new gs(1.95,.018,10,96,Math.PI*.5),y.clone());T.rotation.x=Math.PI/2,T.position.y=4.2,n.add(T);const C=new He({transparent:!0,depthWrite:!1,blending:gn,side:ke,fog:!1,toneMapped:!1,uniforms:{uTime:{value:0},uColor:{value:new Et(16756832)},uStrength:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`varying vec2 vUv; uniform float uTime; uniform vec3 uColor; uniform float uStrength;
      void main(){
        float fade = pow(1.0 - vUv.y, 1.8) * smoothstep(0.0, 0.015, vUv.y);
        float bands = 0.62 + 0.38 * sin(vUv.y * 110.0 - uTime * 5.0);
        float edge = 0.55 + 0.45 * sin(vUv.x * 6.2831 * 2.0 + uTime * 0.7);
        gl_FragColor = vec4(uColor * (0.8 + edge * 0.5), fade * bands * 0.72 * uStrength);
      }`}),I=new Ve(.11,.11,110,32,1,!0),b=new kt(I,C);b.position.set(.25,5.2+55,.1),n.add(b);const S=C.clone();S.uniforms.uColor.value=new Et(16742954),S.uniforms.uStrength.value=.35;const D=new kt(new Ve(.55,.42,110,40,1,!0),S);D.position.copy(b.position),n.add(D);const F=new un({color:16748346,transparent:!0,opacity:.2,blending:gn,depthWrite:!1}),G=new kt(new Ve(1.1,.7,18,40,1,!0),F);G.position.set(.25,5.2+9,.1),n.add(G);const K=A_("HUB","ORBITAL ELEVATOR // DELIVERY POINT");K.position.set(0,9.4,0),n.add(K);let W=0;const q={pulse:0};return n.userData.anim=(N,P,V)=>{v.rotation.z=V*.35,E.rotation.z=-V*.5,T.rotation.z=V*.7,y.opacity=.42+Math.sin(V*2.4)*.15,C.uniforms.uTime.value=V,S.uniforms.uTime.value=V*.7,C.uniforms.uStrength.value=1+q.pulse*3+W*4,S.uniforms.uStrength.value=.35+q.pulse*1.5+W*2,_.emissiveIntensity=1.6+Math.sin(V*3.6)*1,m.emissiveIntensity=2+Math.sin(V*4.4+1)*.9,q.pulse=Math.max(0,q.pulse-N*2.2),W=Math.max(0,W-N*.25),K.position.y=9.4+Math.sin(V*1.2)*.12;const Q=1+q.pulse*.04+W*.08;K.scale.set(5.6*Q,1.4*Q,1)},n.userData.pulse=()=>{q.pulse=1},n.userData.launch=()=>{W=1},n.userData.state=q,n.userData.beam=b,n}function R_(){const n=new ce,t=zt(Ct.orange,{roughness:.5,metalness:.25}),e=zt(Ct.orangeDark,{roughness:.55,metalness:.3}),i=zt(1843495,{roughness:.6,metalness:.45}),s=zt(15002093,{roughness:.4,metalness:.35,smooth:!0,envMapIntensity:1.15}),r=zt(Ct.steel,{roughness:.35,metalness:.8}),o=Me(3134719,1.1,465959),a=Me(16742938,2.2,1903106),l=new ce;n.add(l),U(l,.66,.2,.42,i,0,.9,0),U(l,.16,.22,.46,e,-.35,.9,0),U(l,.16,.22,.46,e,.35,.9,0);const c=v=>{const E=new ce;return E.position.set(v*.22,.9,0),l.add(E),U(E,.26,.48,.3,i,0,-.25,0),U(E,.28,.16,.34,t,0,-.1,.02),U(E,.22,.44,.26,t,0,-.66,.02),U(E,.24,.16,.28,s,0,-.45,.04),U(E,.27,.16,.44,i,0,-.9,.07),U(E,.27,.1,.16,s,0,-.83,.18),E},h=c(-1),u=c(1),d=new ce;d.position.y=.98,l.add(d),U(d,.7,.62,.44,t,0,.32,0),U(d,.76,.14,.48,i,0,.03,0),U(d,.48,.28,.08,s,0,.4,.24),U(d,.34,.1,.09,e,0,.28,.26),ye(d,.24,.075,i,0,.64,0,Math.PI/2,0,0,6,14),U(d,.56,.62,.26,i,0,.33,-.33),U(d,.48,.14,.3,r,0,.66,-.33),U(d,.12,.3,.05,a,-.16,.38,-.48),U(d,.12,.3,.05,a,.16,.38,-.48),U(d,.36,.08,.05,a,0,.15,-.48),_t(d,.025,.025,.55,5,r,.25,.85,-.38),U(d,.26,.2,.42,s,-.49,.57,0),U(d,.26,.2,.42,s,.49,.57,0),U(d,.08,.22,.34,t,-.62,.55,0),U(d,.08,.22,.34,t,.62,.55,0);const f=v=>{const E=new ce;return E.position.set(v*.5,.54,0),d.add(E),U(E,.2,.4,.24,t,0,-.18,0),U(E,.17,.12,.26,i,0,-.38,0),U(E,.18,.34,.22,i,0,-.56,.02),U(E,.22,.14,.28,s,0,-.78,.04),E},p=f(-1),_=f(1),g=new ce;g.position.set(0,.86,0),d.add(g),Te(g,.27,s,0,0,0,1,1.02,1.02,16),U(g,.36,.15,.12,o,0,.02,.2),U(g,.4,.07,.14,i,0,.11,.2),U(g,.12,.1,.1,t,0,-.12,.23),U(g,.06,.1,.2,t,.25,.08,0),U(g,.06,.1,.2,t,-.25,.08,0),Te(d,.07,a,-.49,.68,.1,1,1,1,8);let m=0,x=0,y=0;return n.userData.update=(v,{moving:E,speedNorm:T,grounded:C,verticalVel:I,time:b})=>{x+=((E&&C?1:0)-x)*Math.min(1,v*10),y+=((C?0:1)-y)*Math.min(1,v*9),m+=v*(5.2+T*5.5)*(E?1:.25);const S=Math.sin(m)*.68*x,D=Math.cos(m)*.4*x;h.rotation.x=S+y*.35,u.rotation.x=-S-y*.15,p.rotation.x=-S*.75-y*.65,_.rotation.x=S*.75-y*.45,p.rotation.z=.08+y*.35,_.rotation.z=-.08-y*.35,l.position.y=Math.abs(Math.sin(m))*.045*x+Math.sin(b*1.8)*.012*(1-x),d.rotation.x=.07*x+(I<-1?.1:0)-(I>1?.06:0),d.rotation.y=D*.45,g.rotation.x=-.04*x,o.emissiveIntensity=.95+Math.sin(b*3.2)*.18,a.emissiveIntensity=1.8+Math.sin(b*5.1)*.5},n}function Ch(n,t,e,i,s=40){const r=[],o=[],a=[],l=[],c=new R(0,1,0),h=new R,u=new R,d=new R;for(let p=0;p<=s;p++){const _=p/s;n.getPointAt(_,u),n.getTangentAt(_,d),h.crossVectors(d,c),h.lengthSq()<1e-5?h.set(1,0,0):h.normalize();const g=u.x+h.x*e,m=u.y+i,x=u.z+h.z*e;if(r.push(g-h.x*t,m,x-h.z*t,g+h.x*t,m,x+h.z*t),o.push(0,1,0,0,1,0),a.push(0,_*8,1,_*8),p<s){const y=p*2;l.push(y,y+2,y+1,y+1,y+2,y+3)}}const f=new Se;return f.setAttribute("position",new te(r,3)),f.setAttribute("normal",new te(o,3)),f.setAttribute("uv",new te(a,2)),f.setIndex(l),f}const Aa=Pu(),P_=new Ye({color:2764339,map:Aa.map,normalMap:Aa.normalMap,roughnessMap:Aa.roughnessMap,roughness:1,metalness:.08,normalScale:new nt(1.3,1.3),envMapIntensity:.7,side:ke}),Ca=Cu(),Rh=new Ye({color:Ct.rail,map:Ca.map,normalMap:Ca.normalMap,roughnessMap:Ca.roughnessMap,roughness:1,metalness:.3,normalScale:new nt(.6,.6),envMapIntensity:1,side:ke}),Ra=Ru(),Ci=new Ye({color:5397865,map:Ra.map,normalMap:Ra.normalMap,roughnessMap:Ra.roughnessMap,roughness:1,metalness:.72,normalScale:new nt(.8,.8),envMapIntensity:1.2});function I_(n,t,e,i,s){const r=[],o=[],a=[],l=[],c=new R(0,1,0),h=new R,u=new R,d=new R;for(let p=0;p<=s;p++){const _=p/s;n.getPointAt(_,u),n.getTangentAt(_,d),h.crossVectors(d,c),h.lengthSq()<1e-5?h.set(1,0,0):h.normalize();const g=u.x+h.x*t,m=u.z+h.z*t;r.push(g,u.y+e,m,g,u.y+i,m);const x=h.x*Math.sign(t),y=h.z*Math.sign(t);if(o.push(x,0,y,x,0,y),a.push(_*8,0,_*8,1),p<s){const v=p*2;l.push(v,v+2,v+1,v+1,v+2,v+3)}}const f=new Se;return f.setAttribute("position",new te(r,3)),f.setAttribute("normal",new te(o,3)),f.setAttribute("uv",new te(a,2)),f.setIndex(l),f.computeVertexNormals(),f}function L_(n,t){const e=new ce,i=Math.max(24,Math.min(96,Math.round(t*6))),s=new kt(Ch(n,.44,0,0,i),P_);s.receiveShadow=!0,e.add(s);for(const p of[-1,1]){const _=new kt(Ch(n,.065,p*.5,.07,i),Rh);_.castShadow=!1,e.add(_);const g=new kt(I_(n,p*.53,-.07,.1,i),Ci);g.castShadow=!0,g.receiveShadow=!0,e.add(g)}const r=new R(0,1,0),o=new R,a=new R,l=new R,c=new Vi,h=new R(0,1,0),u=new Ve(.075,.075,.84,18),d=Math.max(4,Math.round(t/1.15));for(let p=1;p<d;p++){const _=p/d;n.getPointAt(_,a),n.getTangentAt(_,l),o.crossVectors(l,r),o.lengthSq()<1e-5?o.set(1,0,0):o.normalize();const g=new kt(u,Ci);g.position.set(a.x,a.y-.085,a.z),c.setFromUnitVectors(h,o),g.quaternion.copy(c),e.add(g)}for(const p of[.015,.985]){n.getPointAt(p,a),n.getTangentAt(p,l),o.crossVectors(l,r),o.lengthSq()<1e-5?o.set(1,0,0):o.normalize();const _=new kt(new Ve(.13,.13,.92,24),Ci);_.position.set(a.x,a.y-.09,a.z),_.quaternion.setFromUnitVectors(h,o),_.castShadow=!0,e.add(_)}const f=Math.max(1,Math.floor(t/3));for(let p=1;p<=f;p++){const _=p/(f+1);n.getPointAt(_,a),n.getTangentAt(_,l),o.crossVectors(l,r),o.lengthSq()<1e-5?o.set(1,0,0):o.normalize();const g=Math.max(.35,a.y+.34),m=a.y-g;for(const y of[-1,1]){const v=a.x+o.x*y*.36,E=a.z+o.z*y*.36;Vt(e,[a.x+o.x*y*.18,a.y-.06,a.z+o.z*y*.18],[v,m+.03,E],.05,Ci,12);const T=new kt(new Ve(.17,.2,.07,20),Ci);T.position.set(v,m+.035,E),T.castShadow=!0,T.receiveShadow=!0,e.add(T);const C=new kt(new Ve(.06,.06,.09,12),Rh);C.position.set(v,m+.075,E),e.add(C)}const x=a.y-g*.52;Vt(e,[a.x+o.x*.26,x,a.z+o.z*.26],[a.x-o.x*.26,x,a.z-o.z*.26],.035,Ci,12),U(e,.12,.1,.12,Ci,a.x,a.y-.16,a.z,Math.atan2(o.x,o.z))}return e}function D_(){const n=new ce;n.name="hand-tool";const t=f=>new Ye(f),e=t({color:Ct.orange,roughness:.42,metalness:.35}),i=t({color:Ct.orangeDark,roughness:.5,metalness:.4}),s=t({color:1843495,roughness:.55,metalness:.5}),r=t({color:10135476,roughness:.3,metalness:.85}),o=t({color:5068899,roughness:.4,metalness:.75}),a=t({color:661536,emissive:3593983,emissiveIntensity:1.2,roughness:.3,metalness:.2}),l=t({color:660504,emissive:7333631,emissiveIntensity:2,roughness:.25,metalness:.1});U(n,.15,.15,.4,e,0,0,-.08),U(n,.16,.07,.3,s,0,-.065,-.06),U(n,.12,.05,.2,i,0,.085,-.1),U(n,.05,.035,.24,a,0,.115,-.1),U(n,.13,.13,.12,o,0,0,.16),U(n,.1,.02,.02,e,0,.045,.225),U(n,.1,.02,.02,e,0,0,.225),_t(n,.062,.072,.34,14,o,0,0,-.4,Math.PI/2,0,0);for(let f=0;f<4;f++)ye(n,.074,.015,f===0?e:r,0,0,-.27-f*.085,0,0,0,8,22);ye(n,.068,.016,l,0,0,-.575,0,0,0,8,24);const c=new ce;c.position.set(0,0,-.585),n.add(c),_t(c,.03,.058,.2,10,r,0,0,-.1,Math.PI/2,0,0),_t(c,.006,.03,.08,8,r,0,0,-.23,Math.PI/2,0,0);for(let f=0;f<3;f++){const p=f/3*Math.PI*2;U(c,.022,.02,.16,o,Math.cos(p)*.035,Math.sin(p)*.035,-.1,0,0,p)}Te(c,.028,l,0,0,-.275,1,1,1,12);const h=new ce;h.position.set(0,-.11,.02),h.rotation.x=-.28,n.add(h),U(h,.09,.2,.11,s,0,-.08,0),U(h,.1,.035,.12,e,0,-.005,0),U(h,.07,.03,.08,r,0,-.185,0),U(n,.14,.13,.19,i,.015,-.15,.17,0,.22,0),U(n,.15,.045,.2,r,.015,-.085,.17,0,.22,0),U(n,.155,.05,.06,s,.015,-.15,.09,0,.22,0),n.traverse(f=>{f.isMesh&&(f.castShadow=!1,f.receiveShadow=!1,f.frustumCulled=!1,f.renderOrder=1e3,f.material.depthTest=!1,f.material.depthWrite=!1,f.material.toneMapped=!0)}),n.renderOrder=1e3;let u=0,d=0;return n.userData.update=(f,{mining:p=!1,time:_=0,speed:g=0}={})=>{u+=((p?1:0)-u)*Math.min(1,f*14),d+=f*(2+g*9);const m=Math.cos(d)*.012*g,x=Math.abs(Math.sin(d))*.015*g+Math.sin(_*1.6)*.006,y=u*Math.sin(_*58)*.006,v=u*Math.cos(_*47)*.005;n.position.set(.33+m+y-u*.035,-.3+x+v-u*.012,-.56+u*.035),n.rotation.set(-.05+Math.sin(_*1.2)*.014+u*.05+v,-.14+Math.cos(d*.5)*.02*g+u*.04,.08+Math.sin(d)*.015*g-u*.055+y),c.rotation.z+=f*(1.2+u*34),l.emissiveIntensity=1.9+u*(2.6+Math.sin(_*42)*.9),a.emissiveIntensity=1+u*2},n.userData.update(0,{mining:!1,time:0,speed:0}),n}function Ph(n){return new fu(n,!1,"centripetal",.5)}const ae={iron_ore:{name:"Iron Ore",short:"Fe",color:"#71869b",raw:!0,desc:"Raw ferrous ore. Smelt into iron ingots."},copper_ore:{name:"Copper Ore",short:"Cu",color:"#d9793f",raw:!0,desc:"Raw copper ore. Smelt into copper ingots."},limestone:{name:"Limestone",short:"Ls",color:"#d8cda9",raw:!0,desc:"Crush or smelt into concrete."},coal:{name:"Coal",short:"C",color:"#2b3036",raw:!0,desc:"Carbon-rich fuel. Reserved for future power."},iron_ingot:{name:"Iron Ingot",short:"Ing",color:"#cbd5df",raw:!1,desc:"Smelted iron. Used for plates, rods and more."},copper_ingot:{name:"Copper Ingot",short:"Cui",color:"#f59a52",raw:!1,desc:"Smelted copper. Used for wire."},concrete:{name:"Concrete",short:"Con",color:"#b3b0a4",raw:!1,desc:"Building material for foundations and machines."},iron_plate:{name:"Iron Plate",short:"Plt",color:"#aab6c3",raw:!1,desc:"Core building part. Used in almost everything."},iron_rod:{name:"Iron Rod",short:"Rod",color:"#dde3e9",raw:!1,desc:"Structural part for poles, frames and rotors."},screw:{name:"Screws",short:"Scr",color:"#98a3ae",raw:!1,desc:"Fasteners for reinforced plates and rotors."},wire:{name:"Copper Wire",short:"Wir",color:"#e3a25c",raw:!1,desc:"Drawn copper wire. Used in advanced components."},reinforced_plate:{name:"Reinforced Plate",short:"RPl",color:"#7e8fa1",raw:!1,desc:"Pressed plate with screw reinforcement."},rotor:{name:"Rotor",short:"Rot",color:"#b9c5d3",raw:!1,desc:"Spinning component for smart plating."},smart_plating:{name:"Smart Plating",short:"Smt",color:"#3f8cff",raw:!1,desc:"Adaptive orbital coating. Phase I delivery part."},modular_frame:{name:"Modular Frame",short:"Frm",color:"#d8a03d",raw:!1,desc:"Heavy structural frame."}},kn=[{id:"iron_ingot",name:"Iron Ingot",in:{iron_ore:1},out:{iron_ingot:1},time:2.2},{id:"copper_ingot",name:"Copper Ingot",in:{copper_ore:1},out:{copper_ingot:1},time:2},{id:"concrete",name:"Concrete",in:{limestone:1},out:{concrete:1},time:2.4}],xo=[{id:"iron_plate",name:"Iron Plate",in:{iron_ingot:1},out:{iron_plate:1},time:1.6,blurb:"1 Ingot → 1 Plate"},{id:"iron_rod",name:"Iron Rod",in:{iron_ingot:1},out:{iron_rod:1},time:1.4,blurb:"1 Ingot → 1 Rod"},{id:"screw",name:"Screws",in:{iron_rod:1},out:{screw:4},time:1.2,blurb:"1 Rod → 4 Screws"},{id:"wire",name:"Copper Wire",in:{copper_ingot:1},out:{wire:2},time:1.2,blurb:"1 Ingot → 2 Wire"}],yo=[{id:"reinforced_plate",name:"Reinforced Plate",in:{iron_plate:2,screw:4},out:{reinforced_plate:1},time:5,blurb:"2 Plates + 4 Screws"},{id:"rotor",name:"Rotor",in:{iron_rod:2,screw:4},out:{rotor:1},time:4.4,blurb:"2 Rods + 4 Screws"},{id:"smart_plating",name:"Smart Plating",in:{reinforced_plate:1,rotor:1},out:{smart_plating:1},time:5.6,blurb:"1 Reinforced Plate + 1 Rotor"},{id:"modular_frame",name:"Modular Frame",in:{reinforced_plate:3,iron_rod:6},out:{modular_frame:1},time:8,blurb:"3 Reinforced Plates + 6 Rods"}],Fo={smelter:kn,constructor:xo,assembler:yo};function an(n,t){return(Fo[n]||[]).find(e=>e.id===t)||null}function U_(n){if(!n)return null;if(n.type==="smelter"){if(n.crafting&&n.recipeId)return an("smelter",n.recipeId);for(const t of kn)if(Object.keys(t.in).every(e=>(n.inputs[e]||0)>=t.in[e]))return t;return null}return n.type==="constructor"||n.type==="assembler"?an(n.type,n.recipeId)||Fo[n.type][0]:null}function Ou(n){if(!n)return null;if(n.type==="smelter"){const t=U_(n);if(t)return t;for(const e of kn)if(Object.keys(e.in).some(i=>(n.inputs[i]||0)>0))return e;return kn[0]}return n.type==="constructor"||n.type==="assembler"?an(n.type,n.recipeId)||Fo[n.type][0]:null}const lc=12,Do=24,Rl=16,Pl=120,dr=[{id:"drill",name:"PIONEER DRILL",kind:"hand",unlocks:[],desc:"Hand-held mining drill. Doubles hand-mining speed and pops bonus ore.",cost:{iron_ore:2,concrete:4}},{id:"miner_rig",name:"MINER RIG",unlocks:["miner"],desc:"Automated mining rig. Unlocks the MINER building for hands-free extraction.",cost:{iron_ore:4,concrete:2}},{id:"smelter_kit",name:"SMELTER KIT",unlocks:["smelter"],desc:"Unlocks the SMELTER building, which turns raw ore into ingots and concrete.",cost:{iron_ore:2,concrete:4}},{id:"belt_kit",name:"CONVEYOR KIT",unlocks:["conveyor"],desc:"Unlocks CONVEYOR BELTS for linking machines and shipping to the HUB.",cost:{iron_ore:2,concrete:2}},{id:"constructor_kit",name:"CONSTRUCTOR KIT",unlocks:["constructor"],desc:"Unlocks the CONSTRUCTOR building for pressing plates, rods, screws and wire.",cost:{iron_ore:4,iron_rod:2}},{id:"power_kit",name:"POWER + STORAGE KIT",unlocks:["pole","storage"],desc:"Unlocks POWER POLES and STORAGE containers for a bigger factory grid.",cost:{iron_ore:2,concrete:2}},{id:"assembler_kit",name:"ASSEMBLER KIT",unlocks:["assembler"],desc:"Unlocks the ASSEMBLER building for advanced components like Smart Plating.",cost:{iron_plate:4,iron_rod:2,concrete:4}}];function Fu(n){return dr.find(t=>t.id===n)||null}function lo(n){return dr.find(t=>t.unlocks?.includes(n))||null}const Ne=[{tag:"SURVIVOR START",title:"Mine 4 Iron Ore by Hand",desc:"You only have the HUB and your salvage cutter. Walk to the glowing blue iron node and tap MINE (or tap the node) to harvest 4 Iron Ore.",target:4,reward:{iron_plate:4,concrete:4},progress:n=>Math.min(4,n.stats.mined?.iron_ore||0)},{tag:"TOOL UP",title:"Craft the Pioneer Drill",desc:"Tap the HUB to open its FABRICATOR and craft the Pioneer Drill. It doubles hand-mining speed.",target:1,reward:{iron_plate:4,concrete:4},progress:n=>n.crafted?.drill?1:0},{tag:"AUTOMATION TECH",title:"Craft the Miner Rig",desc:"Mine enough Iron Ore, then craft the Miner Rig at the HUB FABRICATOR to unlock automated MINERs.",target:1,reward:{iron_plate:4,iron_rod:4},progress:n=>n.crafted?.miner_rig?1:0},{tag:"FIRST MACHINE",title:"Deploy an Automated Miner",desc:"Tap BUILD, pick MINER and place it on a glowing iron node. Hands-free extraction begins!",target:1,reward:{iron_plate:2,concrete:4},progress:n=>Math.min(1,n.buildings.filter(t=>t.type==="miner").length)},{tag:"SMELTING TECH",title:"Craft the Smelter Kit",desc:"Mine 2 Iron Ore and craft the Smelter Kit at the HUB to unlock the SMELTER.",target:1,reward:{iron_plate:4,concrete:4},progress:n=>n.crafted?.smelter_kit?1:0},{tag:"LOGISTICS TECH",title:"Craft the Conveyor Kit",desc:"Mine 2 Iron Ore and craft the Conveyor Kit at the HUB to unlock conveyor belts.",target:1,reward:{iron_plate:4},progress:n=>n.crafted?.belt_kit?1:0},{tag:"FIRST SMELT",title:"Link Miner → Smelter",desc:"Place a Smelter, then choose BELT and tap the Miner, then the Smelter.",target:1,reward:{iron_rod:4,concrete:4},progress:n=>n.belts.some(t=>Ih(n,t.sourceId)?.type==="miner"&&Ih(n,t.targetId)?.type==="smelter")?1:0},{tag:"LINE ROLLING",title:"Produce 10 Iron Ingots",desc:"Keep the Smelter powered and fed. It turns Iron Ore into Iron Ingots automatically.",target:10,reward:{iron_plate:6,concrete:6,wire:4},progress:n=>Math.min(10,n.stats.produced.iron_ingot||0)},{tag:"CONSTRUCTION TECH",title:"Craft the Constructor Kit",desc:"Mine 4 Iron Ore and craft the Constructor Kit at the HUB to unlock the CONSTRUCTOR.",target:1,reward:{iron_plate:6,iron_rod:4},progress:n=>n.crafted?.constructor_kit?1:0},{tag:"PLATE PRESS",title:"Build a Constructor",desc:"Place a CONSTRUCTOR and set its recipe to IRON PLATE. Link the Smelter to it.",target:1,reward:{concrete:8,iron_rod:4},progress:n=>Math.min(1,n.buildings.filter(t=>t.type==="constructor").length)},{tag:"STOCKPILE",title:"Produce 8 Iron Plates",desc:"A Constructor turns Iron Ingots into Iron Plates. Feed it ingots by belt or by hand.",target:8,reward:{iron_plate:4,wire:4,concrete:4,reinforced_plate:2,rotor:2},progress:n=>Math.min(8,n.stats.produced.iron_plate||0)},{tag:"POWER TECH",title:"Craft the Power Kit",desc:"Mine 2 Iron Ore and craft the Power + Storage Kit at the HUB to unlock POWER POLES and STORAGE.",target:1,reward:{iron_plate:4,iron_rod:4},progress:n=>n.crafted?.power_kit?1:0},{tag:"ASSEMBLY TECH",title:"Craft the Assembler Kit",desc:"Craft the Assembler Kit at the HUB FABRICATOR to unlock the ASSEMBLER.",target:1,reward:{concrete:6,wire:4},progress:n=>n.crafted?.assembler_kit?1:0},{tag:"AUTOMATE THE HUB",title:"Build an Assembler",desc:"Place the ASSEMBLER. It combines two components into advanced parts.",target:1,reward:{iron_plate:6,iron_rod:4,reinforced_plate:2,rotor:4},progress:n=>Math.min(1,n.buildings.filter(t=>t.type==="assembler").length)},{tag:"ORBITAL SHIPMENT",title:"Ship 2 Smart Plating",desc:"Set the Assembler to SMART PLATING. Feed it 1 Reinforced Plate + 1 Rotor per cycle, then link its output to the HUB.",target:2,reward:{},progress:n=>Math.min(2,n.hubDelivered.smart_plating||0)}];function Ih(n,t){return t==="hub"?{type:"hub"}:n.buildings.find(e=>e.id===t)}const co="satisfy-mobile-save-v1",N_=3.4,Bu=.95,Lh=17,Dh=13,Ri=22,O_=4.95,Pa=6.2,F_=.4,B_=2.2,Ui=64;function Qe(n){let t=0;for(const e in n)t+=n[e]||0;return t}function zu(n){for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return n}function z_(n,t,e){return n+zu(t-n)*e}const k_=new oi(.34,.3,.34);new oi(.25,.24,.25);const Ia=new Map;function H_(n){if(!Ia.has(n)){const t=new Et(ae[n]?.color||"#cccccc"),e=n==="smart_plating"?new Et(1857023):t.clone().multiplyScalar(.18);Ia.set(n,new Ye({color:t,emissive:e,emissiveIntensity:n==="smart_plating"?.9:.35,roughness:.45,metalness:.35}))}return Ia.get(n)}class ku{constructor({scene:t,world:e,camera:i,domElement:s}){this.scene=t,this.world=e,this.camera=i,this.domElement=s,this.heightAt=ze,this.ui=null,this.audio=null,this.mode="explore",this.started=!1,this.simTime=0,this.raycaster=new Zf,this.raycaster.far=300,this.state=this.freshState(),this.player={x:.4,z:11.3,y:ze(.4,11.3),vx:0,vz:0,vy:0,grounded:!0,facing:Math.PI,moving:!1,speed:0},this.cursor=new R(.4,0,11.3),this.ghostRot=0,this.ghost=null,this.ghostPlan=null,this.linkSource=null,this.inspected=null,this.hub={id:"hub",type:"hub",x:0,z:0,y:ze(0,0),rot:0,inputs:{},output:{},powered:!0,power:0,status:"hub",inputsTotal:0,outputTotal:0},this.hub.group=C_(),this.hub.group.position.set(0,this.hub.y,0),this.hub.group.traverse(l=>{l.userData.owner=this.hub}),t.add(this.hub.group),this.hub.group.updateMatrixWorld(!0),this.playerModel=R_(),this.playerModel.visible=!1,t.add(this.playerModel),this.playerModel.position.set(this.player.x,this.player.y,this.player.z),this.playerModel.rotation.y=this.player.facing,i.parent||t.add(i),this.viewTool=D_(),this.viewTool.visible=!1,i.add(this.viewTool),this.mine={target:null,progress:0,active:!1,autoUntil:0,holdStart:0,sparkTimer:0,hitTimer:0,pulse:0,lastYield:0},this.aimNode=null,this.mineHeld=!1,this._tapNode=null,this._dir=new R,this._v1=new R,this._v2=new R,this._v3=new R,this._beamStart=new R,this._beamDir=new R,this._up=new R(0,1,0);{const l=new Se,c=new Float32Array(Ui*3);for(let d=0;d<Ui;d++)c[d*3+1]=-999;l.setAttribute("position",new Ke(c,3));const h=new Ro({color:16766090,size:.17,transparent:!0,opacity:.95,depthWrite:!1,blending:gn,sizeAttenuation:!0}),u=new Ml(l,h);u.frustumCulled=!1,u.visible=!1,t.add(u),this.mineSparks={points:u,pos:c,mat:h,vel:Array.from({length:Ui},()=>({x:0,y:0,z:0})),life:new Float32Array(Ui),maxLife:new Float32Array(Ui),head:0}}{new Se().setAttribute("position",new Ke(new Float32Array(6),3));const c=new un({color:9431551,transparent:!0,opacity:.8,blending:gn,depthWrite:!1});this.mineBeam=new kt(new Ve(.022,.022,1,6),c),this.mineBeam.frustumCulled=!1,this.mineBeam.visible=!1,this.mineBeam.renderOrder=4,t.add(this.mineBeam)}this.powerLines=new ce,this.powerLines.name="power-lines",t.add(this.powerLines);const r=new Hi(.92,1,64),o=new un({color:16751173,transparent:!0,opacity:.9,side:ke,blending:gn,depthWrite:!1});this.selectRing=new kt(r,o),this.selectRing.rotation.x=-Math.PI/2,this.selectRing.visible=!1,this.selectRing.renderOrder=3,t.add(this.selectRing);const a=new un({color:7208864,transparent:!0,opacity:.5,side:ke,depthWrite:!1,blending:gn});this.ghostPad=new kt(new Hi(.86,1,48),a),this.ghostPad.rotation.x=-Math.PI/2,this.ghostPad.visible=!1,this.ghostPad.renderOrder=3,t.add(this.ghostPad),this.padPulse=0,this.dirty=!1,this.saveTimer=0,this.objTimer=0,this.hudTimer=0,this.victoryTimer=-1,this.victoryShown=!1,this.lastHubToast=-10,this.phaseFlash=0,this.loadSave(),this.recomputePower(),this.started&&this.enterExplore(!0)}freshState(){const t={};for(const e of Object.keys(ae))t[e]=0;return Object.assign(t,{iron_plate:16,iron_rod:12,concrete:24,wire:8}),{version:4,stage:0,freeplay:!1,nextId:1,inventory:t,tools:[],crafted:{},buildings:[],belts:[],hubDelivered:{},stats:{produced:{},delivered:{},mined:{},links:0,placed:0,demolished:0},player:{x:.4,z:11.3,facing:Math.PI},tool:"demolish",recipeSel:{constructor:"iron_plate",assembler:"reinforced_plate"},ghostRot:0}}serialize(){const t=this.state;return{version:4,stage:t.stage,freeplay:t.freeplay,nextId:t.nextId,inventory:{...t.inventory},hubDelivered:{...t.hubDelivered},tools:[...t.tools||[]],crafted:{...t.crafted||{}},stats:{produced:{...t.stats.produced},delivered:{...t.stats.delivered},mined:{...t.stats.mined||{}},links:t.stats.links,placed:t.stats.placed,demolished:t.stats.demolished},player:{x:this.player.x,z:this.player.z,facing:this.player.facing},tool:t.tool,recipeSel:{...t.recipeSel},ghostRot:this.ghostRot,buildings:t.buildings.map(e=>({id:e.id,type:e.type,x:e.x,z:e.z,rot:e.rot,recipeId:e.recipeId||null,nodeId:e.nodeId||null,inputs:{...e.inputs},output:{...e.output},crafting:!!e.crafting,progress:e.progress||0})),belts:t.belts.map(e=>({id:e.id,sourceId:e.sourceId,targetId:e.targetId,inputIndex:e.inputIndex||0}))}}save(){if(this.started)try{localStorage.setItem(co,JSON.stringify(this.serialize())),this.dirty=!1}catch{}}markDirty(){this.dirty=!0,this.saveTimer=.8}hasSave(){try{return!!localStorage.getItem(co)}catch{return!1}}loadSave(){let t=null;try{const e=localStorage.getItem(co);e&&(t=JSON.parse(e))}catch{t=null}if(!t||t.version!==3&&t.version!==4)return this.applyPlayerFromState(),!1;try{const e=this.freshState(),i={...e.inventory};for(const l of Object.keys(i))i[l]=Number(t.inventory?.[l])||0;const s=t.version===3,r=vo(Number(t.stage)||0,0,7),o=s?[]:[...new Set((t.tools||[]).filter(l=>Zt[l]))],a={...e,version:4,stage:s?0:vo(Number(t.stage)||0,0,Ne.length),freeplay:!!t.freeplay,nextId:Number(t.nextId)||1,inventory:i,tools:o,crafted:s?{}:{...t.crafted||{}},hubDelivered:{...t.hubDelivered||{}},stats:{produced:{...t.stats?.produced||{}},delivered:{...t.stats?.delivered||{}},mined:{...t.stats?.mined||{}},links:Number(t.stats?.links)||0,placed:Number(t.stats?.placed)||0,demolished:Number(t.stats?.demolished)||0},recipeSel:{...e.recipeSel,...t.recipeSel||{}},tool:t.tool||"demolish",buildings:[],belts:[]};this.state=a,this.ghostRot=Number(t.ghostRot)||0;for(const l of this.world.nodes)l.occupiedBy=null;for(const l of t.buildings||[])!Zt[l.type]||l.type==="hub"||!this.spawnBuilding({id:l.id,type:l.type,x:l.x,z:l.z,rot:l.rot,recipeId:l.recipeId,nodeId:l.nodeId,inputs:l.inputs,output:l.output,crafting:l.crafting,progress:l.progress},{silent:!0})||(a.nextId=Math.max(a.nextId,(Number(l.id)||0)+1));for(const l of t.belts||[]){const c=this.machineById(l.sourceId),h=this.machineById(l.targetId);!c||!h||!Zt[c.type]?.output||!Zt[h.type]?.inputs?.length||(this.createBelt(c,h,{id:l.id,inputIndex:l.inputIndex||0}),a.nextId=Math.max(a.nextId,(Number(l.id)||0)+1))}return s&&this.migrateLegacySave(r,!!t.freeplay),a.player=t.player||e.player,this.applyPlayerFromState(),!0}catch(e){return console.warn("Failed to load save, starting fresh.",e),this.state=this.freshState(),this.applyPlayerFromState(),!1}}migrateLegacySave(t,e){const i=this.state,s=l=>{i.tools.includes(l)||i.tools.push(l)},r=l=>{i.crafted[l]=!0};if((t>=1||i.buildings.length)&&(r("drill"),r("miner_rig"),s("miner")),(t>=2||i.belts.length)&&(r("smelter_kit"),r("belt_kit"),s("smelter"),s("conveyor")),t>=3&&(r("constructor_kit"),s("constructor")),t>=4&&(r("power_kit"),s("pole"),s("storage")),t>=5&&(r("assembler_kit"),s("assembler")),e||t>=6)for(const l of dr){r(l.id);for(const c of l.unlocks||[])s(c)}if(i.freeplay||e){i.stage=Ne.length,i.freeplay=!0;return}if(t<=0){i.stage=i.buildings.length?3:0;return}const o={1:6,2:7,3:8,4:10,5:13,6:14};i.stage=o[t]??0;let a=0;for(;i.stage<Ne.length&&a++<Ne.length&&Ne[i.stage].progress(i)>=Ne[i.stage].target;)i.stage++;i.stage>=Ne.length&&(i.freeplay=!0)}applyPlayerFromState(){const t=this.state.player||{x:.4,z:11.3,facing:Math.PI};this.player.x=Number(t.x)||0,this.player.z=Number(t.z)||11.3,this.player.y=this.heightAt(this.player.x,this.player.z),this.player.facing=Number(t.facing)||Math.PI,this.player.vx=this.player.vz=this.player.vy=0,this.player.grounded=!0,this.cursor.set(this.player.x,0,this.player.z),this.playerModel.position.set(this.player.x,this.player.y,this.player.z),this.playerModel.rotation.y=this.player.facing}start(){this.started||(this.started=!0,this.mode="explore",this.ensureToolState(),this.recomputePower(),this.checkObjectives(!0),this.refreshUi(),this.save())}resetGame(){try{localStorage.removeItem(co)}catch{}window.location.reload()}count(t){return this.state.inventory[t]||0}canAfford(t){return Object.entries(t).every(([e,i])=>this.count(e)>=i)}pay(t){for(const[e,i]of Object.entries(t))this.state.inventory[e]=this.count(e)-i}refund(t,e=!0){for(const[i,s]of Object.entries(t)){const r=e?s:Math.max(1,Math.floor(s*.5));this.state.inventory[i]=this.count(i)+r}}addItems(t){for(const[e,i]of Object.entries(t))this.state.inventory[e]=this.count(e)+i}costText(t){return Object.entries(t).map(([e,i])=>`${i} ${ae[e]?.name||e}`).join(", ")}machineById(t){return t==="hub"?this.hub:this.state.buildings.find(e=>e.id===t)||null}specOf(t){return Zt[t?.type]||null}forwardOf(t){return{x:Math.sin(t.rot||0),z:Math.cos(t.rot||0)}}portWorld(t,e){const i=Math.cos(t.rot||0),s=Math.sin(t.rot||0);return new R(t.x+e.x*i+e.z*s,t.y+e.y,t.z-e.x*s+e.z*i)}nodeById(t){return this.world.nodes.find(e=>e.id===t)||null}nodeOccupied(t){return t?this.state.buildings.some(e=>e.type==="miner"&&e.nodeId===t.id):!0}starterNode(t,e,i=26){const s=this.world.nodes.filter(h=>!this.nodeOccupied(h)&&Math.hypot(h.x-t,h.z-e)<=i);if(!s.length)return null;const o=this.state.buildings.some(h=>h.type==="miner"&&this.nodeById(h.nodeId)?.type==="iron_ore")?s:s.filter(h=>h.type==="iron_ore"),a=o.length?o:s;let l=null,c=1/0;for(const h of a){const u=(h.x-t)**2+(h.z-e)**2;u<c&&(c=u,l=h)}return l}nearestNode(t,e,i=1/0,s=!1){let r=null,o=i*i;for(const a of this.world.nodes){if(s&&this.nodeOccupied(a))continue;const l=(a.x-t)**2+(a.z-e)**2;l<o&&(o=l,r=a)}return r}spawnBuilding(t,e={}){const i=Zt[t.type];if(!i||!i.grid)return null;const s={id:Number(t.id)||this.state.nextId++,type:t.type,x:Number(t.x)||0,z:Number(t.z)||0,rot:Number(t.rot)||0,y:this.heightAt(Number(t.x)||0,Number(t.z)||0),nodeId:t.nodeId||null,recipeId:t.type==="constructor"?t.recipeId||this.state.recipeSel.constructor||"iron_plate":t.type==="assembler"?t.recipeId||this.state.recipeSel.assembler||"reinforced_plate":t.type==="smelter"&&t.recipeId||null,inputs:{...t.inputs||{}},output:{...t.output||{}},crafting:!!t.crafting,progress:Number(t.progress)||0,power:i.power,powered:!1,overloaded:!1,working:!1,status:"idle",inputsTotal:0,outputTotal:0};if(s.type==="miner"&&s.nodeId){const r=this.nodeById(s.nodeId);r&&(r.occupiedBy=s.id)}return s.group=Nu(s.type),s.group.position.set(s.x,s.y,s.z),s.group.rotation.y=s.rot,s.group.traverse(r=>{r.userData.owner=s}),this.scene.add(s.group),s.group.updateMatrixWorld(!0),s.inputsTotal=Qe(s.inputs),s.outputTotal=Qe(s.output),this.state.buildings.push(s),s}computePlacement(t,e,i){const s=Zt[t.type];return i==="output"?this.portWorld(t,s.output):this.portWorld(t,s.inputs[e]||s.inputs[0])}computeBeltPath(t,e,i){const s=this.computePlacement(t,0,"output"),r=this.computePlacement(e,i||0,"input"),o=this.forwardOf(t),a=this.forwardOf(e),l=(v,E,T)=>new R(v,E,T),c=s.clone(),h=l(c.x+o.x*.95,c.y-.12,c.z+o.z*.95),u=l(c.x+o.x*2.1,0,c.z+o.z*2.1);u.y=Math.max(c.y-.35,this.heightAt(u.x,u.z)+.44);const d=l(r.x-a.x*2.2,0,r.z-a.z*2.2);d.y=Math.max(r.y-.35,this.heightAt(d.x,d.z)+.44);const f=l(r.x-a.x*.95,r.y-.12,r.z-a.z*.95),p=r.clone(),_=[c,h,u];u.distanceTo(d)>.7&&_.push(u.clone().lerp(d,.34),u.clone().lerp(d,.67)),_.push(d,f,p);const m=Ph(_),x=[],y=34;for(let v=0;v<=y;v++){const E=m.getPointAt(v/y);v>0&&v<y&&(E.y=Math.max(E.y,this.heightAt(E.x,E.z)+.36)),x.push(E)}return Ph(x)}createBelt(t,e,i={}){let s=i.inputIndex;if(s==null){const l=Zt[e.type].inputs.length;if(l>1){const c=new Set(this.state.belts.filter(u=>u.targetId===e.id).map(u=>u.inputIndex||0));let h=-1;for(let u=0;u<l;u++)if(!c.has(u)){h=u;break}if(h>=0)s=h;else{let u=1/0;s=0;for(let d=0;d<l;d++){const f=this.computePlacement(e,d,"input"),p=(f.x-t.x)**2+(f.z-t.z)**2;p<u&&(u=p,s=d)}}}else s=0}const r=this.computeBeltPath(t,e,s),o=Math.max(1.2,r.getLength()),a={id:i.id||this.state.nextId++,sourceId:t.id,targetId:e.id,inputIndex:s,items:[],curve:r,length:o,group:null};return a.group=L_(r,o),a.group.userData.beltId=a.id,a.group.traverse(l=>{l.userData.beltId=a.id}),this.scene.add(a.group),a.group.updateMatrixWorld(!0),this.state.belts.push(a),a}removeBelt(t,e=!1){this.scene.remove(t.group),t.group.traverse(s=>{s.isMesh&&s.geometry&&s.geometry.dispose()});const i=this.state.belts.indexOf(t);i>=0&&this.state.belts.splice(i,1),e&&(this.refund(Zt.conveyor.cost,!0),this.audio?.play("refund")),this.markDirty()}removeBuilding(t){if(t.type==="hub")return!1;for(const i of[...this.state.belts])(i.sourceId===t.id||i.targetId===t.id)&&this.removeBelt(i,!1);if(t.nodeId){const i=this.nodeById(t.nodeId);i&&i.occupiedBy===t.id&&(i.occupiedBy=null)}this.scene.remove(t.group),t.group.traverse(i=>{i.isMesh&&i.geometry&&i.geometry.dispose()});const e=this.state.buildings.indexOf(t);return e>=0&&this.state.buildings.splice(e,1),this.refund(Zt[t.type].cost,!0),this.state.stats.demolished++,this.linkSource===t&&(this.linkSource=null),this.inspected===t&&this.closeInspector(),this.recomputePower(),this.markDirty(),!0}recomputePower(){const t=this.hub,e=this.state.buildings.filter(u=>u.type==="pole");for(const u of e)u.powered=!1,u._powerParent=null;const i=[];let s=!0,r=0;for(;s&&r++<100;){s=!1;for(const u of e){if(u.powered)continue;if(Math.hypot(u.x-t.x,u.z-t.z)<=Lh-.01){u.powered=!0,u._powerParent=t,i.push(u),s=!0;continue}let d=null,f=Dh+.01;for(const p of i){const _=Math.hypot(u.x-p.x,u.z-p.z);_<=f&&(f=_,d=p)}d&&(u.powered=!0,u._powerParent=d,i.push(u),s=!0)}}const o=[{id:"hub",device:t,x:t.x,z:t.z,range:Lh}].concat(i.map(u=>({id:u.id,device:u,x:u.x,z:u.z,range:Dh})));let a=0;const l=this.state.buildings.filter(u=>u.type!=="pole"&&u.type!=="storage");for(const u of l)u._powerSource=null;for(const u of o)u.load=0;for(const u of l){let d=null,f=1/0;for(const p of o){const _=Math.hypot(u.x-p.x,u.z-p.z);_<=p.range&&_<f&&(f=_,d=p)}u._powerSource=d,d?(u.powered=!0,u.overloaded=!1,a+=u.power,d.load+=u.power):(u.powered=!1,u.overloaded=!1)}const c=120,h=a>c;if(h)for(const u of l)u.overloaded=!!u._powerSource,u.powered=!1;for(const u of this.state.buildings)u.type==="storage"&&(u.powered=!0,u.overloaded=!1);this.power={capacity:c,requested:a,draw:h?0:a,overloaded:h,sources:o,poweredPoles:i,consumers:l,connectedCount:l.filter(u=>u._powerSource).length},this.rebuildPowerLines()}rebuildPowerLines(){for(;this.powerLines.children.length;){const r=this.powerLines.children.pop();r.geometry&&r.geometry.dispose()}const t=new xl({color:7003391,transparent:!0,opacity:.65}),e=new xl({color:7003391,transparent:!0,opacity:.32}),i=(r,o,a,l)=>{const c=[];for(let d=0;d<=10;d++){const f=d/10;c.push(new R(_s(r.x,o.x,f),_s(r.y,o.y,f)-Math.sin(f*Math.PI)*l,_s(r.z,o.z,f)))}const h=new Se().setFromPoints(c),u=new cf(h,a);u.frustumCulled=!1,this.powerLines.add(u)},s=r=>{const o=r.x-this.hub.x,a=r.z-this.hub.z,l=Math.hypot(o,a)||1;return new R(this.hub.x+o/l*1.8,this.hub.y+4.9,this.hub.z+a/l*1.8)};for(const r of this.power?.poweredPoles||[]){const o=r._powerParent;o&&(o.type==="hub"?i(new R(r.x,r.y+5.2,r.z),s(r),t,.7):i(new R(r.x,r.y+5.2,r.z),new R(o.x,o.y+5.2,o.z),t,.55))}for(const r of this.power?.consumers||[]){const o=r._powerSource;if(!o)continue;const a=o.id==="hub"?s(r):new R(o.x,o.y+5,o.z),l=r.type==="assembler"?3.35:r.type==="smelter"?3.9:(r.type==="miner",2.45);i(new R(r.x,r.y+l,r.z),a,e,.35)}}allowFeedTypes(t){if(!t)return[];if(t.type==="smelter")return["iron_ore","copper_ore","limestone"];if(t.type==="constructor"||t.type==="assembler"){const e=Ou(t);return e?Object.keys(e.in):[]}return[]}recipeAccepts(t,e){if(!t)return!1;if(t.type==="hub"||t.type==="storage")return!0;if(t.type==="smelter")return kn.some(i=>e in i.in);if(t.type==="constructor"||t.type==="assembler"){const i=an(t.type,t.recipeId);return!!i&&e in i.in}return!1}canAcceptType(t,e){return t?t.type==="hub"||t.type==="storage"?!0:!(!this.recipeAccepts(t,e)||(t.inputs[e]||0)>=lc||Qe(t.inputs)>=Do):!1}acceptItem(t,e){return t?t.type==="hub"?(this.state.hubDelivered[e]=(this.state.hubDelivered[e]||0)+1,this.state.stats.delivered[e]=(this.state.stats.delivered[e]||0)+1,this.onHubDelivery(e),!0):t.type==="storage"?Qe(t.output)>=Pl?!1:(t.output[e]=(t.output[e]||0)+1,t.outputTotal=Qe(t.output),!0):this.canAcceptType(t,e)?(t.inputs[e]=(t.inputs[e]||0)+1,t.inputsTotal=Qe(t.inputs),!0):!1:!1}outputTypesFor(t){if(t.type==="hub"||t.type==="pole")return[];if(t.type==="storage"){const i=Object.keys(t.output).filter(s=>t.output[s]>0);return i.length?i:Object.keys(ae)}if(t.type==="miner"){const i=this.nodeById(t.nodeId);return i?[i.type]:[]}if(t.type==="smelter")return kn.map(i=>Object.keys(i.out)[0]);const e=an(t.type,t.recipeId);return e?Object.keys(e.out):[]}hasInputs(t,e){return Object.entries(t.in).every(([i,s])=>(e.inputs[i]||0)>=s)}outputRoom(t,e){let i=0;for(const s of Object.values(t.out))i+=s;return Qe(e.output)+i<=Rl}updateMachine(t,e,i){if(t.type==="pole"){t.working=!1,t.status=t.powered?"online":"no_power";return}if(t.type==="storage"){t.working=!1,t.status="storage",t.powered=!0;return}if(!t.powered){t.working=!1,t.status=t.overloaded?"low_power":"no_power";return}const s=t.type;if(s==="miner"){const o=this.nodeById(t.nodeId);if(G_(t)>=Rl){t.working=!1,t.status="output_full";return}t.working=!0,t.status="working",t.progress+=e,V_(t,o,this);return}if(!t.crafting){let o=null;if(s==="smelter"){for(const a of kn)if(this.hasInputs(a,t)&&this.outputRoom(a,t)){o=a;break}}else{const a=an(s,t.recipeId);a&&this.hasInputs(a,t)&&this.outputRoom(a,t)&&(o=a)}if(o){for(const[a,l]of Object.entries(o.in))t.inputs[a]-=l;t.inputsTotal=Qe(t.inputs),t.crafting=!0,t.recipeId=o.id,t.progress=0}else{if(t.working=!1,Qe(t.inputs)===0)t.status="no_input";else if(s==="smelter")t.status="wrong_input";else{const a=an(s,t.recipeId);a&&!this.hasInputs(a,t)?t.status="wrong_input":a&&!this.outputRoom(a,t)?t.status="output_full":t.status="blocked"}return}}const r=an(s,t.recipeId)||(s==="smelter"?kn[0]:null);if(!r){t.crafting=!1,t.working=!1,t.status="idle";return}if(t.working=!0,t.status="working",t.progress<r.time&&(t.progress=Math.min(r.time,t.progress+e)),t.progress>=r.time){if(!this.outputRoom(r,t)){t.working=!1,t.status="output_full";return}for(const[o,a]of Object.entries(r.out))t.output[o]=(t.output[o]||0)+a,this.state.stats.produced[o]=(this.state.stats.produced[o]||0)+a,this.onProduced(t,o,a);t.outputTotal=Qe(t.output),t.crafting=!1,t.progress=0,s==="smelter"&&(t.recipeId=null)}}pushOutputs(){for(const t of this.state.buildings){if(!t.powered&&t.type!=="storage"||t.type==="pole")continue;const e=this.state.belts.filter(i=>i.sourceId===t.id);if(e.length)for(const i of e){if(!W_(i))continue;const s=this.machineById(i.targetId);if(!s)continue;const r=Object.keys(t.output);let o=null;for(const a of r)if(!((t.output[a]||0)<=0)&&this.acceptCandidate(s,a)){o=a;break}o&&(t.output[o]--,t.type==="storage"&&(t.outputTotal=Qe(t.output)),this.addBeltItem(i,o))}}}acceptCandidate(t,e){return t?t.type==="hub"?!0:t.type==="storage"?Qe(t.output)<Pl:this.canAcceptType(t,e):!1}addBeltItem(t,e){const i=new kt(k_,H_(e));i.castShadow=!1,i.userData.beltId=t.id,t.group.add(i);const s={item:e,dist:0,mesh:i,spin:Math.random()*6};t.items.push(s),this.positionBeltItem(t,s,0)}positionBeltItem(t,e,i){const s=vo(e.dist/t.length,0,1),r=t.curve.getPointAt(s);e.mesh.position.set(r.x,r.y+.17,r.z),e.mesh.rotation.y+=i*.9+0,e.mesh.rotation.x=.15}updateBelts(t){for(const e of this.state.belts){const i=this.machineById(e.targetId);if(!i)continue;e.items.length>1&&e.items.sort((o,a)=>a.dist-o.dist);const s=[];let r=1/0;for(const o of e.items){let a=o.dist+N_*t;if(a>=e.length-.001){if(this.acceptItem(i,o.item)){e.group.remove(o.mesh);continue}a=e.length}const l=r-Bu;a>l&&(a=l),a<0&&(a=0),o.dist=a,r=a,s.push(o),this.positionBeltItem(e,o,t)}e.items=s}}}function V_(n,t,e){if(!t){n.working=!1,n.status="wrong_input";return}if(n.progress>=1.9){if(Qe(n.output)>=Rl){n.working=!1,n.status="output_full";return}n.output[t.type]=(n.output[t.type]||0)+1,n.outputTotal=Qe(n.output),e.state.stats.produced[t.type]=(e.state.stats.produced[t.type]||0)+1,e.onProduced(n,t.type,1),n.progress=0}}function G_(n){let t=0;for(const e in n.output)t+=n.output[e]||0;return t}function W_(n){if(!n.items.length)return!0;let t=1/0;for(const e of n.items)e.dist<t&&(t=e.dist);return t>=Bu}Object.assign(ku.prototype,{hasDrill(){return!!this.state.crafted?.drill},placementToolOrder(){return["miner","smelter","constructor","assembler","storage","pole"]},isToolUnlocked(n){return n==="demolish"?!0:Zt[n]?n==="conveyor"?!!(this.state.crafted?.belt_kit||this.state.tools?.includes("conveyor")):!!(this.state.tools?.includes(n)||lo(n)&&this.state.crafted?.[lo(n).id]):!1},firstPlacementTool(){return this.placementToolOrder().find(n=>this.isToolUnlocked(n))||null},hasUnlockedPlacement(){return!!this.firstPlacementTool()},ensureToolState(){Array.isArray(this.state.tools)||(this.state.tools=[]),this.state.crafted||(this.state.crafted={});for(const n of dr)if(this.state.crafted[n.id])for(const t of n.unlocks||[])this.state.tools.includes(t)||this.state.tools.push(t);this.state.recipeSel||(this.state.recipeSel={});for(const n of["constructor","assembler"])an(n,this.state.recipeSel[n])||(this.state.recipeSel[n]=Fo[n][0].id);this.isToolUnlocked(this.state.tool)||(this.state.tool=this.firstPlacementTool()||(this.isToolUnlocked("conveyor")?"conveyor":"demolish"))},craftTool(n){const t=Fu(n);if(!t)return!1;if(this.ensureToolState(),this.state.crafted[n])return this.ui?.toast("ALREADY FABRICATED",`${t.name} is already online.`,"info",1700),!1;if(!this.canAfford(t.cost))return this.audio?.play("error"),this.ui?.toast("NOT ENOUGH MATERIALS",`Need ${this.costText(t.cost)}.`,"warn",2400),!1;this.pay(t.cost),this.state.crafted[n]=!0;const e=[];for(const i of t.unlocks||[])this.state.tools.includes(i)||this.state.tools.push(i),e.push(Zt[i]?.name||i);return(this.state.tool==="demolish"||!this.isToolUnlocked(this.state.tool))&&(this.state.tool=this.firstPlacementTool()||(this.isToolUnlocked("conveyor")?"conveyor":"demolish")),this.hub.group.userData.pulse?.(),this.audio?.play("craft"),this.ui?.toast(`FABRICATED · ${t.name}`,e.length?`Unlocked: ${e.join(", ")}`:t.desc,"success",3200),this.checkObjectives(),this.refreshUi(),this.markDirty(),!0},miningDuration(n){const t=n?.purity==="Pure"?.86:n?.purity==="Impure"?1.14:1;return B_*t*(this.hasDrill()?.5:1)},nodeCenter(n,t=this._v2){return t.set(n.x,n.y+1.25,n.z)},findAimNode(){const n=this.camera;n.getWorldDirection(this._dir);const t=this.mineHeld||this.simTime<this.mine.autoUntil;let e=null,i=-1/0;for(const s of this.world.nodes){if(this.nodeOccupied(s))continue;const r=Math.hypot(s.x-this.player.x,s.z-this.player.z);if(r>Pa+.6)continue;this._v1.set(s.x,s.y+1.25,s.z).sub(n.position);const o=this._v1.length();if(o<.25)continue;const a=this._v1.dot(this._dir)/o,l=t&&r<=3.7;if(!l&&a<(t?.08:F_))continue;const c=a-r*.012+(l?.16:0)+(s===this.mine.target?.08:0);c>i&&(i=c,e=s)}return e},beginMiningHold(){if(!this.started||this.mode==="build"||this.ui?.isBlocked()||this.mineHeld)return;this.mineHeld=!0,this.mine.holdStart=this.simTime,this.mine.autoUntil=0;const n=this.findAimNode();n&&(this.mine.target!==n&&(this.mine.progress=0),this.mine.target=n,this.aimNode=n),this.audio?.unlock(),this.audio?.play("select")},endMiningHold(){if(!this.mineHeld)return;this.mineHeld=!1;const n=this.mine;if(n.target&&this.simTime-n.holdStart<.22){const t=Math.max(.15,this.miningDuration(n.target)-n.progress+.05);n.autoUntil=this.simTime+t}},startMiningNode(n){if(!n||!this.started||this.mode==="build")return!1;if(this.nodeOccupied(n))return this.ui?.toast("NODE OCCUPIED","This resource node already has an automated Miner.","warn",1900),!1;if(Math.hypot(n.x-this.player.x,n.z-this.player.z)>Pa+.8)return this.audio?.play("error"),this.ui?.toast("TOO FAR",`Move closer to the ${ae[n.type]?.name||"resource"} node, then tap MINE.`,"warn",2100),!1;const e=this.mine;return e.target!==n&&(e.progress=0),e.target=n,e.autoUntil=this.simTime+this.miningDuration(n)+.12,this.aimNode=n,this.audio?.unlock(),this.audio?.play("select"),!0},cancelMining(){this.mineHeld=!1;const n=this.mine;n.autoUntil=0,n.active=!1,n.progress=0,n.target=null,this.aimNode=null,this._tapNode=null},harvestNode(n){const t=n.type,e=this.hasDrill()&&Math.random()<.28,i=1+(e?1:0);this.state.inventory[t]=this.count(t)+i,this.state.stats.mined=this.state.stats.mined||{},this.state.stats.mined[t]=(this.state.stats.mined[t]||0)+i,this.mine.lastYield=i,this.mine.pulse=1,this.mine.hitTimer=.38,this.spawnMineSparks(this.nodeCenter(n,this._v2),e?22:12),this.audio?.play("mineHit"),this.ui?.pulseResource?.(t),this.ui?.miningGain?.(t,i,e),this.checkObjectives(),this.refreshUi(),this.markDirty()},spawnMineSparks(n,t=6){const e=this.mineSparks;e.points.visible=!0;for(let i=0;i<t;i++){const s=e.head;e.head=(e.head+1)%Ui;const r=Math.random()*Math.PI*2,o=Math.random()*.55;e.pos[s*3]=n.x+Math.cos(r)*o,e.pos[s*3+1]=n.y+(Math.random()-.35)*.7,e.pos[s*3+2]=n.z+Math.sin(r)*o,e.vel[s].x=Math.cos(r)*(.6+Math.random()*1.8),e.vel[s].y=1+Math.random()*2.8,e.vel[s].z=Math.sin(r)*(.6+Math.random()*1.8),e.life[s]=.35+Math.random()*.55,e.maxLife[s]=e.life[s]}e.points.geometry.attributes.position.needsUpdate=!0},updateMiningFx(n){const t=this.mineSparks;if(!t)return;let e=!1;for(let s=0;s<Ui;s++)if(!(t.life[s]<=0)){if(e=!0,t.life[s]-=n,t.life[s]<=0){t.pos[s*3+1]=-999;continue}t.vel[s].y-=8.5*n,t.pos[s*3]+=t.vel[s].x*n,t.pos[s*3+1]+=t.vel[s].y*n,t.pos[s*3+2]+=t.vel[s].z*n}t.points.visible=e,e&&(t.points.geometry.attributes.position.needsUpdate=!0);const i=this.mine;if(i.active&&i.target){const s=this.nodeCenter(i.target,this._v2);this.camera.getWorldDirection(this._dir);const r=this._v3.crossVectors(this._dir,this._up).normalize(),o=this._beamStart.copy(this.camera.position).addScaledVector(this._dir,.62).addScaledVector(r,.17).addScaledVector(this._up,-.18),a=this._beamDir.copy(s).sub(o),l=Math.max(.2,a.length());a.normalize(),this.mineBeam.visible=!0,this.mineBeam.position.copy(o).addScaledVector(a,l*.5),this.mineBeam.quaternion.setFromUnitVectors(this._up,a),this.mineBeam.scale.set(1,l,1),this.mineBeam.material.opacity=.5+Math.sin(this.simTime*46)*.18+i.progress*.12}else this.mineBeam.visible=!1},updateMining(n){const t=this.mine;if(!(this.started&&this.mode!=="build")){this.mineHeld=!1,t.active=!1,t.progress=0,t.autoUntil=0,this.aimNode=null,this.viewTool.visible=!1,this.mineBeam.visible=!1,this.updateMiningFx(n),this.ui?.updateMiningHUD?.(t,null,this);return}this.viewTool.visible=!0,this.viewTool.userData.update?.(n,{mining:t.active,time:this.simTime,speed:Math.min(1,(this.player.speed||0)/5.5)});const i=this.simTime,s=this.mineHeld||i<t.autoUntil;let r=this.findAimNode();if(t.target){const o=Math.hypot(t.target.x-this.player.x,t.target.z-this.player.z);(this.nodeOccupied(t.target)||o>Pa+1.2)&&(r===t.target&&(r=null),t.target=null,t.progress=0,t.autoUntil=0)}if(!s)t.target!==r&&(t.target=r,t.progress=0),t.active=!1,t.progress>0&&(t.progress=Math.max(0,t.progress-n*1.8)),this.aimNode=r;else if(!t.target&&r&&(t.target=r),this.aimNode=t.target||r,t.target){t.active||(t.active=!0,t.sparkTimer=0,t.hitTimer=0);const o=this.miningDuration(t.target);if(t.progress+=n,t.sparkTimer-=n,t.sparkTimer<=0&&(t.sparkTimer=.23,this.spawnMineSparks(this.nodeCenter(t.target,this._v2),2)),t.hitTimer-=n,t.hitTimer<=0&&(t.hitTimer=.38,this.audio?.play("mine")),t.progress>=o){const a=Math.min(.18,t.progress-o);t.progress=0,this.harvestNode(t.target),this.mineHeld?t.progress=a:(t.autoUntil=0,t.active=!1,t.progress=0)}}else t.active=!1;t.pulse>0&&(t.pulse=Math.max(0,t.pulse-n*3.2)),this.updateMiningFx(n),this.ui?.updateMiningHUD?.(t,this.aimNode,this)},enterBuild(n){if(!this.started)return;if(!this.hasUnlockedPlacement()){this.audio?.play("error"),this.ui?.toast("FABRICATOR LOCKED","Mine Iron Ore and craft the Miner Rig at the HUB to unlock your first machine.","warn",3200);return}this.cancelMining(),this.mode="build",this.cursor.set(this.player.x,0,this.player.z),this.ensureToolState();let t=null;n&&this.isToolUnlocked(n)&&(t=n),t||(this.placementToolOrder().includes(this.state.tool)&&this.isToolUnlocked(this.state.tool)?t=this.state.tool:t=this.firstPlacementTool()||(this.isToolUnlocked("conveyor")?"conveyor":"demolish")),this.selectTool(t,{fromEnter:!0}),this.ghost&&(this.ghost.visible=!0),this.ui?.buildUi&&this.ui.buildUi.classList.add("active"),this.ui?.onModeChange?.("build"),this.audio?.play("open"),this.inspected&&this.closeInspector()},enterExplore(n=!1){this.mode="explore",this.linkSource=null,this.cancelMining(),this.clearGhost(),this.ghostPad.visible=!1,this.closeInspector(),this.ui?.buildUi&&this.ui.buildUi.classList.remove("active"),this.ui?.onModeChange?.("explore"),n||this.audio?.play("close"),this.markDirty(),this.refreshUi()},selectTool(n,t={}){if(this.mode==="build"&&!(!Zt[n]&&n!=="demolish")){if(this.ensureToolState(),!this.isToolUnlocked(n)){const e=lo(n),i=Zt[n];this.audio?.play("error"),this.ui?.toast("TOOL LOCKED",e?`Craft ${e.name} at the HUB Fabricator to unlock ${i?.name||n}.`:"Craft this tool at the HUB Fabricator first.","warn",2400);return}if(this.state.tool=n,this.linkSource=null,this.inspected&&this.closeInspector(),n==="conveyor"||n==="demolish")this.clearGhost();else if((!this.ghost||this.ghost.userData.type!==n)&&(this.clearGhost(),this.ghost=w_(n),this.scene.add(this.ghost)),this.ghost.visible=!0,n==="miner"){const e=this.starterNode(this.player.x,this.player.z,26)||this.starterNode(this.cursor.x,this.cursor.z,26);e&&(this.cursor.set(e.x,0,e.z),this.ghostRot=Math.atan2(this.hub.x-e.x,this.hub.z-e.z))}this.updateGhost(),this.refreshUi(),this.markDirty()}},clearGhost(){this.ghost&&(this.scene.remove(this.ghost),this.ghost.traverse(n=>{n.isMesh&&n.geometry&&n.geometry.dispose()}),this.ghost=null),this.ghostPlan=null,this.ghostPad&&(this.ghostPad.visible=!1)},setBuildRecipe(n,t){n!=="constructor"&&n!=="assembler"||an(n,t)&&(this.state.recipeSel[n]=t,this.audio?.play("click"),this.refreshUi(),this.markDirty())},rotateGhost(){this.mode!=="build"||!this.ghost||(this.ghostRot=zu(this.ghostRot+Math.PI/2),this.state.ghostRot=this.ghostRot,this.updateGhost(),this.audio?.play("rotate"),this.ui?.pulseGhostButton?.("rotate"))},updateBuildCursor(n,t,e,i){if(!this.started||this.mode!=="build")return;const s=Math.hypot(t,e);if(s>.02){const r=Math.min(1,s)/s;t*=r,e*=r;const o=Math.sin(i),a=-Math.cos(i),l=Math.cos(i),c=Math.sin(i),h=l*t+o*e,u=c*t+a*e,d=9.2;this.cursor.x+=h*d*n,this.cursor.z+=u*d*n;const f=this.cursor.x-this.player.x,p=this.cursor.z-this.player.z,_=Math.hypot(f,p);_>Ri-.2&&(this.cursor.x=this.player.x+f/_*(Ri-.2),this.cursor.z=this.player.z+p/_*(Ri-.2))}this.updateGhost()},updateGhost(){if(this.mode!=="build"||!this.ghost||this.inspected){this.ghost&&(this.ghost.visible=!1),this.ghostPad&&(this.ghostPad.visible=!1),this.ghostPlan=null,this.ui?.onGhostUpdate?.(null);return}const n=this.ghost.userData.type,t=Zt[n];let e,i,s=!0,r="",o=null;const a=this.cursor;n==="miner"?(o=this.nearestNode(a.x,a.z,4.4),o?(e=o.x,i=o.z):(e=Math.round(a.x/2)*2,i=Math.round(a.z/2)*2)):(e=Math.round(a.x/2)*2,i=Math.round(a.z/2)*2);const l=Math.hypot(e-this.player.x,i-this.player.z);if(n==="miner"&&!o)s=!1,r="Place on a glowing resource node";else if(n==="miner"&&this.nodeOccupied(o))s=!1,r="This node already has a Miner";else if(l>Ri)s=!1,r="Out of build range — move closer";else if(Math.hypot(e,i)>48)s=!1,r="Outside the landing zone";else if(n!=="miner"){if(Math.hypot(e-this.hub.x,i-this.hub.z)<O_+t.radius&&(s=!1,r="Too close to the HUB"),s){for(const d of this.world.nodes)if(Math.hypot(e-d.x,i-d.z)<t.radius+2.15){s=!1,r="Clear the resource node first";break}}if(s)for(const d of this.state.buildings){const f=Zt[d.type];if(d.type==="miner"&&d.nodeId){const p=this.nodeById(d.nodeId);if(p&&Math.hypot(e-p.x,i-p.z)<t.radius+2.15){s=!1,r="Clear the resource node first";break}}else if(Math.hypot(e-d.x,i-d.z)<(t.radius+f.radius)*.88){s=!1,r="Space is occupied";break}}}if(s){for(const[d,f]of Object.entries(t.cost||{}))if(this.count(d)<f){s=!1,r=`Not enough ${ae[d]?.name||d}`;break}}const c=this.heightAt(e,i),h=this.ghostRot;this.ghost.visible=!0,this.ghost.position.set(e,c,i),this.ghost.rotation.y=h,T_(this.ghost,s);const u=n==="pole"?.55:n==="miner"?2.05:t.radius*.95;this.ghostPad.visible=!0,this.ghostPad.position.set(e,c+.07,i),this.ghostPad.scale.setScalar(u),this.ghostPad.material.color.setHex(s?7208864:16735050),this.ghostPad.material.opacity=.42+.16*Math.sin(this.simTime*4.2)+this.padPulse*.45,this.ghostPad.rotation.z=this.simTime*.35,this.ghostPlan={type:n,x:e,y:c,z:i,rot:h,node:o,valid:s,reason:r},this.ui?.onGhostUpdate?.(this.ghostPlan)},placeGhost(){if(this.mode!=="build"||!this.ghost)return this.ui?.toast("NO TOOL SELECTED","Pick a machine from the build bar first.","info",1800),!1;this.inspected&&this.closeInspector(),this.updateGhost();const n=this.ghostPlan;if(!n)return!1;if(!n.valid)return this.audio?.play("error"),this.ui?.toast("CANNOT PLACE",n.reason||"Invalid position","warn",1800),this.ui?.shakePlaceButton?.(),!1;const t=Zt[n.type],e=t.cost;this.pay(e);const i=this.spawnBuilding({type:n.type,x:n.x,z:n.z,rot:n.rot,nodeId:n.node?.id||null,recipeId:n.type==="constructor"?this.state.recipeSel.constructor:n.type==="assembler"?this.state.recipeSel.assembler:null});return i.y=n.y,i.group.position.y=n.y,this.state.stats.placed++,this.recomputePower(),this.padPulse=1,this.audio?.play("place"),this.ui?.pulseBuild?.(),this.ui?.toast(`${t.name} ONLINE`,`−${this.costText(e)}`,"success",1900),n.type!=="storage"&&!i.powered&&window.setTimeout(()=>{this.state.buildings.includes(i)&&!i.powered&&!this.power.overloaded&&this.ui?.toast("NO POWER","Place a POWER POLE within 13 m to connect this machine.","warn",3400)},900),n.type!=="miner"&&(this.state.ghostRot=this.ghostRot),this.updateGhost(),this.checkObjectives(),this.refreshUi(),this.markDirty(),!0},pickAt(n,t){const e=this.domElement.getBoundingClientRect();if(!e.width||!e.height)return{};const i=new nt((n-e.left)/e.width*2-1,-((t-e.top)/e.height)*2+1);this.raycaster.setFromCamera(i,this.camera);const s=[this.hub.group,...this.state.buildings.map(a=>a.group),...this.state.belts.map(a=>a.group),...this.world.nodes.map(a=>a.group)],r=this.raycaster.intersectObjects(s,!0);for(const a of r){if(!a.object.visible)continue;let l=a.object;for(;l;){if(l.userData.owner)return{device:l.userData.owner,point:a.point};if(l.userData.beltId!=null){const c=this.state.belts.find(h=>h.id===l.userData.beltId);if(c)return{belt:c,point:a.point}}if(l.userData.nodeRef)return{node:l.userData.nodeRef,point:a.point};l=l.parent}}const o=this.raycaster.intersectObject(this.world.terrain,!1)[0];return o?{terrain:!0,point:o.point}:{}},handleTap(n,t){if(!this.started)return;const e=this.pickAt(n,t);if(this.mode!=="build"){if(e.device){this.openInspector(e.device);return}if(e.node)if(this.nodeOccupied(e.node)){const i=this.state.buildings.find(s=>s.type==="miner"&&s.nodeId===e.node.id);i?this.openInspector(i):this.ui?.toast("NODE OCCUPIED","This node already has an automated Miner.","info",1700)}else this.startMiningNode(e.node);return}if(this.state.tool==="demolish"){e.device?e.device.id==="hub"?this.ui?.toast("HUB LOCKED","Orbital infrastructure cannot be demolished.","warn",1800):this.demolishDevice(e.device):e.belt&&(this.removeBelt(e.belt,!0),this.ui?.toast("CONVEYOR RECYCLED","+2 Iron Plates refunded","info",1600),this.refreshUi());return}if(this.state.tool==="conveyor"){e.device?this.handleLinkTap(e.device):e.terrain&&this.linkSource&&(this.linkSource=null,this.audio?.play("close"),this.ui?.toast("LINK CANCELLED","Tap a source machine to start a new conveyor.","info",1500),this.refreshUi());return}if(e.device){this.openInspector(e.device);return}if(e.terrain){this.cursor.x=e.point.x,this.cursor.z=e.point.z;const i=this.cursor.x-this.player.x,s=this.cursor.z-this.player.z,r=Math.hypot(i,s);r>Ri-.2&&(this.cursor.x=this.player.x+i/r*(Ri-.2),this.cursor.z=this.player.z+s/r*(Ri-.2)),this.updateGhost()}},openInspector(n){n&&(this.inspected=n,this.ui?.openInspector?.(n),this.audio?.play("click"),this.mode==="build"&&this.updateGhost())},closeInspector(){this.inspected&&(this.inspected=null,this.ui?.closeInspector?.(),this.mode==="build"&&this.ghost&&this.updateGhost())},beginLinkFrom(n){if(!n||!Zt[n.type]?.output){this.ui?.toast("NO OUTPUT PORT","This structure cannot start a conveyor.","warn",2e3);return}if(!this.isToolUnlocked("conveyor")){const e=lo("conveyor");this.audio?.play("error"),this.ui?.toast("CONVEYOR KIT REQUIRED",`Craft ${e?.name||"the Conveyor Kit"} at the HUB Fabricator to link machines.`,"warn",2600);return}this.mode!=="build"?this.enterBuild("conveyor"):this.selectTool("conveyor"),this.linkSource=n,this.closeInspector();const t=this.outputTypesFor(n).slice(0,3).map(e=>ae[e]?.name||e).join(" / ");this.ui?.toast("SELECT DESTINATION",`Tap a machine that accepts ${t}.`,"info",2600),this.refreshUi()},linkMachines(n,t){if(!n||!t)return{ok:!1,msg:"Pick two machines"};if(n===t)return{ok:!1,msg:"Pick a different destination"};const e=Zt[n.type],i=Zt[t.type];if(!e?.output)return{ok:!1,msg:`${e?.short||"Source"} has no output port`};if(!i?.inputs?.length)return{ok:!1,msg:`${i?.short||"Target"} has no input port`};if(this.state.belts.some(a=>a.sourceId===n.id&&a.targetId===t.id))return{ok:!1,msg:"These machines are already linked"};const s=this.outputTypesFor(n);if(!s.filter(a=>this.recipeAccepts(t,a)).length)return{ok:!1,msg:`${i.short} does not accept ${ae[s[0]]?.name||"that item"}`};if(!this.canAfford(Zt.conveyor.cost))return{ok:!1,msg:"Need 2 Iron Plates to build a conveyor"};this.pay(Zt.conveyor.cost),this.state.stats.links++;const o=this.createBelt(n,t);return this.audio?.play("belt"),this.markDirty(),this.refreshUi(),{ok:!0,belt:o}},handleLinkTap(n){if(!n)return;if(!this.linkSource){if(n.type==="pole"){this.ui?.toast("NO ITEM PORTS","Power poles only carry electricity.","warn",1800);return}if(!Zt[n.type]?.output){this.ui?.toast("NO OUTPUT PORT",`${Zt[n.type]?.short||"This structure"} has no output.`,"warn",1800);return}this.linkSource=n,this.audio?.play("select");const i=this.outputTypesFor(n).slice(0,3).map(s=>ae[s]?.name||s).join(" / ");this.ui?.toast("SOURCE SELECTED",`Now tap a destination for ${i} — or the HUB to ship.`,"info",2400),this.refreshUi();return}if(this.linkSource===n){this.linkSource=null,this.audio?.play("close"),this.ui?.toast("LINK CANCELLED","Tap a source machine to start again.","info",1400),this.refreshUi();return}const t=this.linkSource,e=this.linkMachines(t,n);if(!e.ok){this.audio?.play("error"),this.ui?.toast("LINK FAILED",e.msg,"warn",2200),Zt[n.type]?.output&&!this.state.belts.some(i=>i.sourceId===t.id&&i.targetId===n.id)&&(!Zt[n.type]?.inputs?.length||n.type==="pole")&&(this.linkSource=null),this.refreshUi();return}this.audio?.play("link"),this.ui?.toast("CONVEYOR LINKED",`${Zt[t.type].short} → ${Zt[n.type].short} · −2 Iron Plates`,"success",2e3),this.linkSource=Zt[n.type]?.output?n:null,this.checkObjectives(),this.refreshUi(),this.markDirty()},setRecipe(n,t){if(!n||n.type!=="constructor"&&n.type!=="assembler")return!1;const e=an(n.type,t);if(!e)return!1;if(n.recipeId===t)return!0;if(n.crafting){const s=an(n.type,n.recipeId);if(s)for(const[r,o]of Object.entries(s.in))n.inputs[r]=(n.inputs[r]||0)+o;n.crafting=!1,n.progress=0}let i=0;for(const[s,r]of Object.entries(n.inputs))r>0&&(this.state.inventory[s]=this.count(s)+r,i+=r);return n.inputs={},n.inputsTotal=0,n.recipeId=t,n.status="no_input",this.audio?.play("recipe"),this.ui?.toast(`${Zt[n.type].short} RECIPE SET`,`${e.name} — ${e.blurb}${i?" · inputs returned":""}`,"info",2400),this.refreshUi(),this.markDirty(),!0},feedMachine(n,t,e=1){if(!n||!this.allowFeedTypes(n).includes(t))return 0;let i=0;for(let s=0;s<e&&!(this.count(t)<=0||(n.inputs[t]||0)>=lc||Qe(n.inputs)>=Do);s++)this.state.inventory[t]--,n.inputs[t]=(n.inputs[t]||0)+1,i++;return i>0?(n.inputsTotal=Qe(n.inputs),this.audio?.play("feed"),this.markDirty(),this.refreshUi()):this.audio?.play("error"),i},demolishDevice(n){if(!n||n.id==="hub")return;const t=Zt[n.type],e=t.name,i=this.costText(t.cost);this.removeBuilding(n),this.audio?.play("demolish"),this.ui?.toast(`${e} RECYCLED`,`Refunded ${i}`,"info",2e3),this.refreshUi()},onProduced(n,t,e){this.ui?.pulseResource?.(t)},onHubDelivery(n){if(this.hub.group.userData.pulse?.(),this.audio?.play("delivery"),n==="smart_plating"&&!this.state.freeplay){const t=this.state.hubDelivered.smart_plating||0,e=Ne[Ne.length-1].target;this.ui?.toast("HUB RECEIVED SMART PLATING",`${Math.min(t,e)} / ${e} delivered to orbit`,"hub",2600)}else this.simTime-this.lastHubToast>1.5&&(this.lastHubToast=this.simTime,this.ui?.toast("HUB RECEIVED",`+1 ${ae[n]?.name||n} shipped`,"info",1400));this.checkObjectives()},checkObjectives(n=!1){if(!this.started)return!1;let t=!1,e=0;for(;!this.state.freeplay&&this.state.stage<Ne.length&&e++<4;){const i=Ne[this.state.stage];if(i.progress(this.state)<i.target)break;const s=Object.entries(i.reward||{}).map(([r,o])=>`+${o} ${ae[r]?.name||r}`).join(", ");this.addItems(i.reward||{}),this.state.stage++,t=!0,this.ui?.flashObjective?.(),this.audio?.play("objective"),this.state.stage>=Ne.length?this.completePhase():this.ui?.toast("OBJECTIVE COMPLETE",`${i.tag} ✓${s?`  Reward: ${s}`:""}`,"success",4200)}return t&&(this.refreshUi(),this.markDirty()),t},completePhase(){this.state.freeplay=!0,this.padPulse=1,this.victoryTimer=2.7,this.victoryShown=!1,this.hub.group.userData.launch?.(),this.audio?.play("victory"),this.ui?.celebrate?.(),this.ui?.toast("ORBITAL SHIPMENT AWAY","Phase I complete. Smart Plating is climbing the elevator beam!","success",5200),this.save()},refreshUi(){this.ui?.refreshHud?.(),this.ui?.refreshInspector?.(),this.ui?.syncBuildUi?.()},jumpPlayer(){!this.started||this.mode!=="explore"||this.player.grounded&&(this.player.vy=6.4,this.player.grounded=!1,this.audio?.play("jump"))},updatePlayer(n,t,e,i,s){const r=this.player;if(this.mode!=="explore"){r.vx+=(0-r.vx)*Math.min(1,n*12),r.vz+=(0-r.vz)*Math.min(1,n*12),r.speed=Math.hypot(r.vx,r.vz),r.moving=r.speed>.4,this.playerModel.position.set(r.x,r.y,r.z),this.playerModel.userData.update(n,{moving:r.moving,speedNorm:r.speed/5.4,grounded:r.grounded,verticalVel:r.vy,time:s});return}let o=Math.hypot(t,e);o>1&&(t/=o,e/=o,o=1);const a=Math.sin(i),l=-Math.cos(i),c=Math.cos(i),h=Math.sin(i),u=c*t+a*e,d=h*t+l*e,f=5.5,p=1-Math.exp(-n*(o>.05?13:16));r.vx+=(u*f-r.vx)*p,r.vz+=(d*f-r.vz)*p;let _=r.x+r.vx*n,g=r.z+r.vz*n;const m=Math.hypot(_,g);m>72&&(_=_/m*72,g=g/m*72);const x=this.resolveCollisions(_,g);r.x=x.x,r.z=x.z;const y=this.heightAt(r.x,r.z);if(r.grounded?(r.y+=(y-r.y)*Math.min(1,n*16),Math.abs(y-r.y)>1.2&&(r.y=y)):(r.vy-=19*n,r.y+=r.vy*n,r.y<=y&&(r.y=y,r.vy=0,r.grounded=!0,this.audio?.play("land"))),r.speed=Math.hypot(r.vx,r.vz),r.moving=r.speed>.45,r.moving){const v=Math.atan2(r.vx,r.vz);r.facing=z_(r.facing,v,1-Math.exp(-n*12))}this.playerModel.position.set(r.x,r.y,r.z),this.playerModel.rotation.y=r.facing,this.playerModel.userData.update(n,{moving:r.moving,speedNorm:Math.min(1,r.speed/f),grounded:r.grounded,verticalVel:r.vy,time:s})},resolveCollisions(n,t){const e=[{x:this.hub.x,z:this.hub.z,r:5.15}];for(const r of this.world.nodes)e.push({x:r.x,z:r.z,r:2.05});for(const r of this.state.buildings){let a=Zt[r.type].radius*.82;if(r.type==="pole"&&(a=.3),r.type==="miner"&&r.nodeId){const l=this.nodeById(r.nodeId);if(l){e.push({x:l.x,z:l.z,r:2.05});continue}}e.push({x:r.x,z:r.z,r:a+.35})}let i=n,s=t;for(let r=0;r<3;r++)for(const o of e){const a=i-o.x,l=s-o.z,c=Math.hypot(a,l);if(c<o.r){const h=o.r-c;c>1e-4?(i+=a/c*h,s+=l/c*h):i+=o.r}}return{x:i,z:s}},updateSelectionRing(n){let t=null,e=1.8;this.mode==="build"&&this.linkSource?(t=this.linkSource,e=t.id==="hub"?5.2:Zt[t.type].radius):this.inspected&&(t=this.inspected,e=t.id==="hub"?5.3:Zt[t.type].radius+.25),t?(this.selectRing.visible=!0,this.selectRing.position.set(t.x,this.heightAt(t.x,t.z)+.1,t.z),this.selectRing.scale.setScalar(e*1.2),this.selectRing.material.opacity=.6+.25*Math.sin(n*5),this.selectRing.rotation.z=n*.25):this.selectRing.visible=!1},updateAmbient(n,t){this.viewTool&&(this.viewTool.visible=!1),this.mineBeam&&(this.mineBeam.visible=!1),this.hub.group.userData.anim?.(n,!0,t);for(const e of this.state.buildings)e.group.userData.anim?.(n,!1,t);this.playerModel.userData.update(n,{moving:!1,speedNorm:0,grounded:!0,verticalVel:0,time:t}),this.updateSelectionRing(t)},update(n){this.simTime+=n,this.victoryTimer>0&&(this.victoryTimer-=n,this.victoryTimer<=0&&!this.victoryShown&&(this.victoryShown=!0,this.ui?.showVictory?.(this.victoryStats()))),this.padPulse>0&&(this.padPulse=Math.max(0,this.padPulse-n*2.6)),this.hub.group.userData.anim?.(n,!0,this.simTime);for(const t of this.state.buildings)this.updateMachine(t,n,this.simTime),t.group.userData.anim?.(n,t.working,this.simTime);this.pushOutputs(),this.updateBelts(n),this.updateSelectionRing(this.simTime),this.mode==="build"&&this.ghost&&this.updateGhost(),this.updateMining(n),this.objTimer-=n,this.objTimer<=0&&(this.objTimer=.25,this.checkObjectives()),this.hudTimer-=n,this.hudTimer<=0&&(this.hudTimer=.2,this.ui?.refreshHud?.(),this.inspected&&this.ui?.refreshInspector?.(),this.mode==="build"&&this.ui?.syncBuildUi?.()),this.dirty&&(this.saveTimer-=n,this.saveTimer<=0&&this.save()),this.ui?.updateWorldLabels&&this.ui.updateWorldLabels()},victoryStats(){const n=this.state,t=n.stats.produced;return{placed:n.buildings.length,links:n.belts.length,produced:Object.values(t).reduce((e,i)=>e+i,0),delivered:Object.values(n.hubDelivered).reduce((e,i)=>e+i,0),smart:n.hubDelivered.smart_plating||0}}});const ht=(n,t=document)=>t.querySelector(n),Uh=["iron_ore","iron_plate","concrete","iron_rod","reinforced_plate","smart_plating"],X_={low:"Fastest · shadows and bloom off, reduced resolution for smooth touch play.",medium:"Balanced · crisp shadows, light bloom and adaptive resolution.",high:"Best visuals · high-resolution soft shadows, full bloom and native resolution."},pi={miner:'<path d="M4 21h16M7 21V9l5-4 5 4v12"/><path d="M9 9h6M12 5v6"/><path d="m12 11-2.2 2.2L12 17l2.2-3.8L12 11Z"/><path d="M5.5 13h1.2M17.3 13h1.2"/>',smelter:'<path d="M5 21V8l4-3h6l4 3v13"/><path d="M5 21h14M8 11h8v6H8z"/><path d="M12 16.8c-1.5-1.1-1.5-2.7 0-4 1.5 1.3 1.5 2.9 0 4Z"/><path d="M15.5 5V2.8M18 5.6V3.5"/>',constructor:'<path d="M4 21h16M5 4h14v3.5H5zM7.5 7.5v4M16.5 7.5v4M9.5 8.5v3.5h5V8.5"/><path d="M8 14h8l1.4 4.5H6.6L8 14Z"/><path d="M12 14v4.5"/>',assembler:'<circle cx="12" cy="4.6" r="2.1"/><path d="M12 6.8v6.2M12 13 7 16M12 13l5 3"/><circle cx="6.4" cy="17.2" r="1.7"/><circle cx="17.6" cy="17.2" r="1.7"/><path d="M3 21h18M8 21v-2.2M16 21v-2.2"/>',storage:'<path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5v-9Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9M8 5.2l8 4.6M16 5.2 8 9.8"/>',pole:'<path d="M12 21V7M6 9.5h12M8 13h8M4 21h16"/><path d="M6 9.5V6M12 9.5V4.5M18 9.5V6"/><circle cx="6" cy="5" r="1"/><circle cx="12" cy="3.6" r="1"/><circle cx="18" cy="5" r="1"/>',conveyor:'<rect x="2.5" y="9.5" width="19" height="7" rx="3.5"/><circle cx="6.5" cy="13" r="1.5"/><circle cx="17.5" cy="13" r="1.5"/><path d="M9 6.5h6M12 3.5v3M9.5 13h5M12.5 11l2 2-2 2"/>',demolish:'<path d="M4 7h16M9.5 7V4h5v3M6 7l1 13h10l1-13M10 11v5.5M14 11v5.5"/><path d="m17 3 3 3M20 3l-3 3"/>'},q_={ore:'<path d="M12 3 20 8l-2 9-9 2-5-7 3-6 5-3Z" fill="var(--c)" stroke="rgba(255,255,255,.32)" stroke-width="1.2" stroke-linejoin="round"/><path d="m7 6 5 4 6-2M12 10l1 8" stroke="rgba(0,0,0,.3)" stroke-width="1.2" fill="none"/><path d="m10.5 5.5-1.8 4.3" stroke="rgba(255,255,255,.35)" stroke-width="1"/>',limestone:'<path d="M4 10 10 5l8 2 2 8-7 5-7-3-2-7Z" fill="var(--c)" stroke="rgba(255,255,255,.4)" stroke-width="1.2" stroke-linejoin="round"/><path d="m4 10 7 3 9-6M11 13l2 7M11 13l4-4" stroke="rgba(0,0,0,.24)" stroke-width="1.2" fill="none"/>',coal:'<path d="m5 16 1-7 5-4 6 2 3 7-4 6-7-1-4-3Z" fill="var(--c)" stroke="rgba(255,255,255,.32)" stroke-width="1.2" stroke-linejoin="round"/><path d="m7 11 4 3 6-2M11 14l1 5" stroke="rgba(255,255,255,.22)" stroke-width="1.2" fill="none"/>',ingot:'<path d="M5 14.5h13l2-5.5H7l-2 5.5Z" fill="var(--c)" stroke="rgba(255,255,255,.45)" stroke-width="1.2"/><path d="M5 14.5V18h13l2-3.5H5Z" fill="rgba(0,0,0,.28)"/><path d="M8 11.8h7" stroke="rgba(255,255,255,.45)" stroke-width="1.1"/>',plate:'<path d="m4 8.5 12-4.5 4 3L8 11.5l-4-3Z" fill="var(--c)" stroke="rgba(255,255,255,.4)" stroke-width="1.2"/><path d="m4 11.5 12-4.5 4 3-12 4.5-4-3Z" fill="rgba(0,0,0,.32)"/><path d="m4 14.5 12-4.5 4 3-12 4.5-4-3Z" fill="var(--c)" stroke="rgba(255,255,255,.34)" stroke-width="1.2"/>',rod:'<path d="M6.5 19 18 6.5" stroke="rgba(0,0,0,.4)" stroke-width="5.5" stroke-linecap="round"/><path d="M6 18.5 17.5 6" stroke="var(--c)" stroke-width="4.6" stroke-linecap="round"/><path d="M7 17.5 17.5 6.5" stroke="rgba(255,255,255,.45)" stroke-width="1.3" stroke-linecap="round"/><circle cx="18" cy="5.5" r="2.4" fill="var(--c)" stroke="rgba(255,255,255,.4)" stroke-width="1"/>',screw:'<circle cx="12" cy="12" r="8" fill="var(--c)" stroke="rgba(255,255,255,.4)" stroke-width="1.2"/><path d="M8 12a4 4 0 1 1 4 4M7.5 9.7h9M7.5 12h9M8.5 14.3h7" stroke="rgba(0,0,0,.45)" stroke-width="1.3" fill="none"/><circle cx="12" cy="12" r="1.2" fill="rgba(0,0,0,.45)"/>',wire:'<circle cx="8.5" cy="12" r="5" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="3.2"/><circle cx="8.2" cy="12" r="5" fill="none" stroke="var(--c)" stroke-width="2.7"/><circle cx="14" cy="12" r="5" fill="none" stroke="var(--c)" stroke-width="2.4"/><circle cx="14" cy="12" r="5" fill="none" stroke="rgba(255,255,255,.38)" stroke-width="1.1"/><path d="m18 8.2 3-2.2M18 15.8l3 2.2" stroke="var(--c)" stroke-width="2.2" stroke-linecap="round"/>',block:'<path d="M4 8 12 4l8 4v8l-8 4-8-4V8Z" fill="var(--c)" stroke="rgba(255,255,255,.35)" stroke-width="1.2" stroke-linejoin="round"/><path d="m4 8 8 4 8-4M12 12v8" stroke="rgba(0,0,0,.3)" stroke-width="1.2" fill="none"/><path d="M8 6v4M16 6v4" stroke="rgba(255,255,255,.34)" stroke-width="1.2"/><circle cx="8" cy="8" r=".7" fill="rgba(0,0,0,.3)"/>',reinforced:'<path d="m3 8 11-4 7 4v7l-11 5-7-5V8Z" fill="var(--c)" stroke="rgba(255,255,255,.4)" stroke-width="1.2" stroke-linejoin="round"/><path d="m6 9 8-3 4 3v5l-8 3-4-3V9Z" fill="rgba(0,0,0,.16)" stroke="rgba(0,0,0,.4)" stroke-width="1.3"/><circle cx="8.2" cy="10" r="1" fill="#fff" opacity=".9"/><circle cx="14.8" cy="8.6" r="1" fill="#fff" opacity=".9"/><circle cx="14.8" cy="13.4" r="1" fill="#fff" opacity=".9"/><circle cx="8.2" cy="14" r="1" fill="#fff" opacity=".9"/>',rotor:'<path d="M12 2.5v4.5M12 17v4.5M2.5 12H7M17 12h4.5M5.2 5.2l3.2 3.2M15.6 15.6l3.2 3.2M18.8 5.2l-3.2 3.2M8.4 15.6l-3.2 3.2" stroke="var(--c)" stroke-width="3.2" stroke-linecap="round"/><circle cx="12" cy="12" r="4.4" fill="var(--c)" stroke="rgba(0,0,0,.4)" stroke-width="1.3"/><circle cx="12" cy="12" r="1.8" fill="rgba(0,0,0,.4)"/>',smart:'<path d="M12 2 21 7v10l-9 5-9-5V7l9-5Z" fill="var(--c)" stroke="rgba(255,255,255,.55)" stroke-width="1.3"/><path d="M12 6 17 9v6l-5 3-5-3V9l5-3Z" fill="rgba(255,255,255,.2)" stroke="#b9e0ff" stroke-width="1.1"/><circle cx="12" cy="12" r="1.8" fill="#e5f5ff"/>',frame:'<rect x="4" y="4" width="16" height="16" rx="1.5" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="4"/><rect x="4" y="4" width="16" height="16" rx="1.5" fill="none" stroke="var(--c)" stroke-width="3"/><path d="M4 9h16M4 15h16M9 4v16M15 4v16" stroke="var(--c)" stroke-width="1.2" opacity=".6"/><rect x="8.5" y="8.5" width="7" height="7" fill="rgba(0,0,0,.3)"/>'},$_={iron_ore:"ore",copper_ore:"ore",limestone:"limestone",coal:"coal",iron_ingot:"ingot",copper_ingot:"ingot",concrete:"block",iron_plate:"plate",iron_rod:"rod",screw:"screw",wire:"wire",reinforced_plate:"reinforced",rotor:"rotor",smart_plating:"smart",modular_frame:"frame"},Y_={drill:'<path d="M14.5 4.2c2.3.5 4.1 2.1 4.9 4.3l-2.4 1.1a4.6 4.6 0 0 0-3-3l.5-2.4Z"/><path d="m13.6 7.8 2.6 1.1-6.9 10.8-3.7-2.1L12.5 7l1.1.8Z"/><path d="m5.6 17.6 3.7 2.1M17 8.5l2.2-.5"/>',miner_rig:pi.miner,smelter_kit:pi.smelter,belt_kit:pi.conveyor,constructor_kit:pi.constructor,power_kit:pi.pole,assembler_kit:pi.assembler};function $s(n){return`<svg viewBox="0 0 24 24" aria-hidden="true" style="--c:${ae[n]?.color||"#aaa"}">${q_[$_[n]||"ore"]}</svg>`}function j_(n){return Object.entries(n).map(([t,e])=>`<span class="cost-chip" title="${e} ${ae[t].name}"><i class="cost-dot" style="--c:${ae[t].color}"></i>${e}</span>`).join("")}const K_={working:["PROCESSING","working"],no_power:["NO POWER","warn"],low_power:["GRID OVERLOAD","warn"],no_input:["WAITING FOR INPUT",""],wrong_input:["WRONG INGREDIENT","warn"],output_full:["OUTPUT FULL","warn"],blocked:["STALLED","warn"],idle:["IDLE",""],storage:["BUFFERING","powered"],online:["GRID ONLINE","powered"],hub:["ORBITAL LINK ONLINE","powered"],no_recipe:["NO RECIPE","warn"]},Z_={no_power:"NO POWER",low_power:"OVERLOAD",no_input:"NO INPUT",wrong_input:"WRONG ITEM",output_full:"OUTPUT FULL",blocked:"STALLED",working:"",idle:"",storage:"",online:""},J_={miner:3.5,smelter:4.95,constructor:3.7,assembler:4.2,storage:3.35,pole:6.45};function ho(n,t,e){return Math.max(t,Math.min(e,n))}function Q_(n){let t=0;for(const e in n)t+=n[e]||0;return t}const Nh={iron_ore:"#7fdcff",copper_ore:"#ffa24d",limestone:"#ffe6a6",coal:"#ff8a3a"},tv=new Set(["no_power","low_power","wrong_input","output_full","blocked"]);class ev{constructor({game:t,audio:e}){this.game=t,this.audio=e,this.started=!1,this.joy={x:0,y:0,active:!1,pointerId:null,cx:0,cy:0,r:40},this.sheet=null,this.victoryOpen=!1,this.resetArmed=!1,this.resetTimer=null,this.buildUi=ht("#build-ui"),this.toolDock=ht("#tool-dock"),this.recipeRow=ht("#recipe-row"),this.inspector=ht("#inspector"),this.inspBody=ht("#insp-body"),this.inspActions=ht("#insp-actions"),this.strip=ht("#resource-strip"),this.toasts=ht("#toasts"),this.labelLayer=ht("#world-labels"),this.selectedDevice=null,this.labelEls=new Map,this._ghostSig="",this._recipeKey="",this._bannerKey="",this._inspSig="",this._objKey="",this._powerKey="",this._worldText=new Map,this._stripPrev={},this._bumpTimers=new Map,this._v=new R,this._inspSig="",this._inspFlows=null,this.onQualityChange=null,this.quality="high",this._mineHudKey="",this._mineHudPct=-1,this._minePulseTimer=null}init(){this.game.ui=this,this.buildStrip(),this.buildToolDock(),this.bind(),this.refreshHud(!0),this.syncBuildUi(),this.updateWorldLabels();try{if(this.game.hasSave()){const t=ht("#start-foot");t.textContent="SAVE DETECTED · CONTINUING YOUR FACTORY",t.classList.add("saved")}}catch{}window.addEventListener("resize",()=>this.onResize()),this.onResize()}onResize(){const t=ht("#joystick");this.joy.r=Math.max(32,(t?.clientWidth||112)*.35)}bind(){ht("#start-btn").addEventListener("click",()=>this.startGame()),ht("#build-btn").addEventListener("click",()=>{this.audio.unlock(),this.game.enterBuild()}),ht("#jump-btn").addEventListener("click",()=>{this.audio.unlock(),this.game.jumpPlayer()});const t=ht("#mine-btn"),e=c=>{if(!(!this.started||this.isBlocked())){this.audio.unlock(),c.preventDefault();try{t.setPointerCapture?.(c.pointerId)}catch{}t.classList.add("active"),this.game.beginMiningHold()}},i=c=>{if(t.classList.remove("active"),this.game.endMiningHold(),c&&c.pointerId!=null)try{t.releasePointerCapture?.(c.pointerId)}catch{}};t.addEventListener("pointerdown",e),t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("lostpointercapture",()=>i()),t.addEventListener("contextmenu",c=>c.preventDefault()),ht("#place-btn").addEventListener("click",()=>{this.audio.unlock(),this.game.placeGhost()}),ht("#rotate-btn").addEventListener("click",()=>{this.audio.unlock(),this.game.rotateGhost()}),ht("#build-exit-btn").addEventListener("click",()=>{this.audio.unlock(),this.game.enterExplore()}),ht("#inventory-btn").addEventListener("click",()=>{this.audio.unlock(),this.audio.play("click"),this.openSheet("inventory")}),ht("#menu-btn").addEventListener("click",()=>{this.audio.unlock(),this.audio.play("click"),this.openSheet("menu")});const s=ht("#joystick"),r=ht("#joy-knob"),o=c=>{if(c.pointerId!==this.joy.pointerId)return;let h=c.clientX-this.joy.cx,u=c.clientY-this.joy.cy;const d=Math.hypot(h,u);d>this.joy.r&&(h=h/d*this.joy.r,u=u/d*this.joy.r),r.style.transition="none",r.style.transform=`translate(${h}px, ${u}px)`,this.joy.x=h/this.joy.r,this.joy.y=-u/this.joy.r,c.preventDefault()},a=c=>{c.pointerId===this.joy.pointerId&&(this.joy.pointerId=null,this.joy.x=0,this.joy.y=0,this.joy.active=!1,s.classList.remove("active"),r.style.transition="transform .14s cubic-bezier(.2,.8,.2,1)",r.style.transform="translate(0px, 0px)")};s.addEventListener("pointerdown",c=>{if(!this.started||this.isBlocked()||this.joy.pointerId!==null)return;const h=s.getBoundingClientRect();this.joy.pointerId=c.pointerId,this.joy.cx=h.left+h.width/2,this.joy.cy=h.top+h.height/2,this.joy.r=Math.max(30,h.width*.35),this.joy.active=!0,s.classList.add("active");try{s.setPointerCapture(c.pointerId)}catch{}this.audio.unlock(),o(c),c.preventDefault()}),s.addEventListener("pointermove",o),s.addEventListener("pointerup",a),s.addEventListener("pointercancel",a),s.addEventListener("lostpointercapture",c=>{c.pointerId===this.joy.pointerId&&a(c)}),this.toolDock.addEventListener("click",c=>{const h=c.target.closest(".tool-card");h&&(this.audio.unlock(),this.audio.play("click"),this.game.selectTool(h.dataset.tool))}),this.recipeRow.addEventListener("click",c=>{const h=c.target.closest("[data-build-recipe]");h&&(this.audio.unlock(),this.game.setBuildRecipe(h.dataset.type,h.dataset.buildRecipe))}),this.inspector.addEventListener("click",c=>{const h=c.target.closest("[data-action]");if(!h)return;const u=this.selectedDevice,d=h.dataset.action;if(this.audio.unlock(),d==="close"){this.game.closeInspector();return}if(u){if(d==="link")this.audio.play("click"),this.game.beginLinkFrom(u);else if(d==="demolish")this.game.demolishDevice(u);else if(d==="craft")this.audio.play("click"),this.game.craftTool(h.dataset.craft),this.refreshInspector(!0);else if(d==="recipe")this.game.setRecipe(u,h.dataset.recipe),this.refreshInspector(!0);else if(d==="feed"){const f=Number(h.dataset.amount)||1;this.game.feedMachine(u,h.dataset.item,f),this.refreshInspector(!0)}}}),document.querySelectorAll(".sheet-close").forEach(c=>c.addEventListener("click",()=>{this.audio.play("click"),this.closeSheet()}));for(const c of["inventory-modal","menu-modal"]){const h=ht("#"+c);h.addEventListener("pointerdown",u=>{u.target===h&&this.closeSheet()})}ht("#menu-resume").addEventListener("click",()=>{this.audio.play("click"),this.closeSheet()}),ht("#menu-save").addEventListener("click",()=>{this.game.save(),this.audio.play("objective");const c=ht("#menu-save-note");c.textContent="SAVED ✓",window.setTimeout(()=>{c.textContent="AUTOSAVE ON"},1500)}),ht("#menu-sound").addEventListener("click",()=>{this.audio.unlock();const c=this.audio.toggleMute();ht("#menu-sound-state").textContent=c?"OFF":"ON",c||this.audio.play("click")}),ht("#quality-row")?.addEventListener("click",c=>{const h=c.target.closest("[data-quality]");h&&(this.audio.unlock(),this.audio.play("click"),this.onQualityChange?.(h.dataset.quality))}),ht("#menu-reset").addEventListener("click",()=>{if(!this.resetArmed){this.resetArmed=!0,ht("#menu-reset").classList.add("armed"),ht("#menu-reset-note").textContent="TAP AGAIN TO WIPE",this.audio.play("warn")||this.audio.play("error"),clearTimeout(this.resetTimer),this.resetTimer=window.setTimeout(()=>{this.resetArmed=!1,ht("#menu-reset").classList.remove("armed"),ht("#menu-reset-note").textContent="TAP TWICE"},4e3);return}clearTimeout(this.resetTimer),this.game.resetGame()}),ht("#victory-continue").addEventListener("click",()=>{this.audio.play("click"),this.closeVictory()})}startGame(){if(this.started)return;this.audio.unlock(),this.audio.play("open"),this.started=!0,this._mineHudKey="",this._mineHudPct=-1,ht("#app").classList.add("started");const e=ht("#start-screen");e.classList.add("leaving"),window.setTimeout(()=>{e.style.display="none"},560),this.game.start(),this.audio.startAmbient?.(),this.onModeChange("explore"),this.refreshHud(!0),this.syncBuildUi(),this.updateWorldLabels();try{document.activeElement?.blur?.()}catch{}window.setTimeout(()=>{this.game.started&&(this.game.state.buildings.length===0?this.toast("WELCOME, PIONEER","Hold MINE beside a glowing blue iron node to gather ore — then tap the HUB to fabricate tools.","info",5200):this.toast("WELCOME BACK, PIONEER","Your factory is running. Tap BUILD to expand it.","info",3600))},700)}onModeChange(t){const e=ht("#app");e.classList.toggle("build-mode",t==="build"),e.classList.toggle("explore-mode",t!=="build"),ht("#joy-label").textContent=t==="build"?"PAN":"MOVE",ht("#hint-bar").textContent=t==="build"?"STICK PAN · DRAG ORBIT · R ROTATE · F PLACE · ESC EXIT":"WASD MOVE · DRAG TO LOOK · SPACE JUMP · B BUILD",this.joy.active&&(this.joy.x=0,this.joy.y=0,this.joy.active=!1,this.joy.pointerId=null,ht("#joystick").classList.remove("active"),ht("#joy-knob").style.transform="translate(0px,0px)"),this._ghostSig="",this._bannerKey="",this.syncBuildUi()}isBlocked(){return this.sheet!==null||this.victoryOpen}openSheet(t){this.closeVictory(!0),this.sheet=t;const e=ht("#"+t+"-modal");e&&(ht("#app").classList.add("sheet-open"),e.classList.add("open"),e.setAttribute("aria-hidden","false"),t==="inventory"&&this.renderInventory(),t==="menu"&&(ht("#menu-sound-state").textContent=this.audio.muted?"OFF":"ON",this.resetArmed=!1,ht("#menu-reset").classList.remove("armed"),ht("#menu-reset-note").textContent="TAP TWICE",ht("#menu-save-note").textContent="AUTOSAVE ON"),document.exitPointerLock?.())}closeSheet(){if(!this.sheet)return;const t=ht("#"+this.sheet+"-modal");t&&(t.classList.remove("open"),t.setAttribute("aria-hidden","true")),this.sheet=null,ht("#app").classList.remove("sheet-open"),clearTimeout(this.resetTimer),this.resetArmed=!1}handleEscape(){return this.victoryOpen?(this.closeVictory(),!0):this.sheet?(this.closeSheet(),!0):this.game.inspected?(this.game.closeInspector(),!0):!1}showVictory(t){this.closeSheet(),this.victoryOpen=!0,ht("#victory-stats").innerHTML=`
      <div class="victory-stat"><b>${t.placed}</b><span>Machines</span></div>
      <div class="victory-stat"><b>${t.links}</b><span>Conveyors</span></div>
      <div class="victory-stat"><b>${t.produced}</b><span>Parts made</span></div>
      <div class="victory-stat"><b>${t.smart}</b><span>Smart Plating</span></div>`;const e=ht("#victory-modal");e.classList.add("open"),e.setAttribute("aria-hidden","false"),ht("#app").classList.add("modal-open"),this.audio.play("delivery"),window.setTimeout(()=>{try{ht("#victory-continue").focus({preventScroll:!0})}catch{}},80)}closeVictory(t=!1){if(!this.victoryOpen)return;this.victoryOpen=!1;const e=ht("#victory-modal");e.classList.remove("open"),e.setAttribute("aria-hidden","true"),ht("#app").classList.remove("modal-open")}celebrate(){const t=ht("#app");t.classList.remove("celebrate"),t.offsetWidth,t.classList.add("celebrate"),window.setTimeout(()=>t.classList.remove("celebrate"),2400),this.spawnSparks(34)}spawnSparks(t=24){const e=["#ffb05e","#ff7a1a","#65dcff","#7bf29a","#fff2d6","#ffc857"];for(let i=0;i<t;i++){const s=document.createElement("i");s.className="fx-spark";const r=50+(Math.random()-.5)*46;s.style.setProperty("--x",`${r}vw`),s.style.setProperty("--y",`${4+Math.random()*16}vh`),s.style.setProperty("--dx",`${(Math.random()-.5)*180}px`),s.style.setProperty("--dy",`${180+Math.random()*380}px`),s.style.setProperty("--d",`${1.5+Math.random()*1.4}s`),s.style.setProperty("--c",e[i%e.length]),s.style.animationDelay=`${Math.random()*.4}s`,app.appendChild(s),window.setTimeout(()=>s.remove(),3400)}}toast(t,e="",i="info",s=2600){if(!this.toasts)return;for(;this.toasts.children.length>=4;)this.toasts.firstElementChild.remove();const r=document.createElement("div");r.className=`toast ${i}`,r.innerHTML='<span class="toast-mark"></span><div class="toast-body"><div class="toast-title"></div><div class="toast-text"></div></div>',r.querySelector(".toast-title").textContent=t;const o=r.querySelector(".toast-text");e?o.textContent=e:o.remove(),this.toasts.appendChild(r),window.setTimeout(()=>{r.classList.add("out"),window.setTimeout(()=>r.remove(),320)},s)}renderInventory(){const t=this.game,e=t.state,i=ht("#inv-grid");i.innerHTML=Object.keys(ae).map(h=>{const u=t.count(h);return`<div class="inv-item ${u===0?"zero":""}" title="${ae[h].desc}">
        ${$s(h)}
        <div><b>${ae[h].name}</b><small>${ae[h].desc}</small></div>
        <strong>${u}</strong>
      </div>`}).join("");const s=Object.values(e.stats.produced).reduce((h,u)=>h+u,0),r=Object.values(e.hubDelivered).reduce((h,u)=>h+u,0),o=t.power?.draw||0,a=t.power?.capacity||120;ht("#inv-stats").innerHTML=`
      <div class="stat-box"><b>${e.buildings.length}</b><span>Machines built</span></div>
      <div class="stat-box"><b>${e.belts.length}</b><span>Conveyor links</span></div>
      <div class="stat-box"><b>${o}<small style="font-size:13px;color:var(--muted)"> / ${a} MW</small></b><span>Power grid draw</span></div>
      <div class="stat-box"><b>${s}</b><span>Parts produced</span></div>
      <div class="stat-box"><b>${r}</b><span>Items shipped to HUB</span></div>
      <div class="stat-box"><b>${e.stats.link||e.stats.links||0}</b><span>Conveyors installed</span></div>`;const l=ht("#inv-hub"),c=Object.entries(e.hubDelivered).filter(([,h])=>h>0);l.innerHTML=c.length?c.map(([h,u])=>`<span class="res-chip" style="--c:${ae[h].color}">${$s(h)}${ae[h].name} <b>×${u}</b></span>`).join(""):"<span>No shipments yet. Link a machine to the HUB input dock to ship its output into orbit.</span>"}setQuality(t){this.quality=t,document.querySelectorAll("#quality-row [data-quality]").forEach(i=>{const s=i.dataset.quality===t;i.classList.toggle("active",s),i.setAttribute("aria-pressed",s?"true":"false")});const e=ht("#quality-desc");e&&(e.textContent=X_[t]||"")}updateMiningHUD(t,e,i){const s=ht("#crosshair");if(!s||!i)return;const r=i.mode!=="build"&&!i.ui?.isBlocked(),o=r&&(e||t?.target)||null,a=!!(r&&(i.mineHeld||t?.active)),l=!!(t?.active&&o),c=l?ho((t.progress||0)/Math.max(.01,i.miningDuration(o)),0,1):0,h=Math.round(c*100),u=`${o?o.id:""}|${l?1:0}|${a?1:0}`,d=ht("#mine-btn");if(u!==this._mineHudKey){this._mineHudKey=u,s.classList.toggle("target",!!o),s.classList.toggle("mining",l),d&&(d.classList.toggle("target",!!o),d.classList.toggle("active",a),d.classList.toggle("ready",!!o&&!l));const p=ht("#mine-btn-sub");p&&(p.textContent=o?(ae[o.type]?.short||"ORE").toUpperCase():"NEAR NODE")}if(h!==this._mineHudPct){this._mineHudPct=h;const p=c.toFixed(3),_=ht("#crosshair-ring");_&&_.style.setProperty("--p",p),d?.style.setProperty("--p",p)}const f=ht("#crosshair-label");if(f){const p=o?l?`MINING ${h}%`:`${ae[o.type]?.name?.toUpperCase()||"ORE"} · ${(o.purity||"").toUpperCase()}`:"";f._txt!==p&&(f._txt=p,f.textContent=p,f.classList.toggle("show",!!p))}}miningGain(t,e,i=!1){const s=ht("#app")||document.body,r=document.createElement("div");r.className=`mine-gain${i?" bonus":""}`,r.style.setProperty("--dx",`${(Math.random()-.5)*64}px`),r.innerHTML=`<b>+${e}</b> ${ae[t]?.name||t}${i?" <em>BONUS</em>":""}`,s.appendChild(r),window.setTimeout(()=>r.remove(),1250);const o=ht("#mine-btn");o&&(o.classList.remove("yield"),o.offsetWidth,o.classList.add("yield"))}buildStrip(){this.strip.innerHTML=Uh.map(t=>`
      <div class="res-chip" data-item="${t}" title="${ae[t].name}">
        ${$s(t)}<span class="res-name">${ae[t].name}</span><span class="res-count">0</span>
      </div>`).join("")}buildToolDock(){const t={name:"DEMOLISH",short:"DEMOLISH",desc:"Recycle a machine, belt or pole for a full material refund.",cost:{}};this.toolDock.innerHTML=f_.map(e=>{const i=Zt[e]||t;let s;return e==="demolish"?s='<span class="free">REFUND</span>':s=j_(i.cost),`<button class="tool-card" type="button" data-tool="${e}" aria-label="${i.name}" title="${i.desc}">
        <svg class="tool-ico" viewBox="0 0 24 24" aria-hidden="true">${pi[e]}</svg>
        <span class="tool-name">${e==="constructor"?"CONSTR":e==="conveyor"?"BELT":e==="demolish"?"DEMOLISH":i.short}</span>
        <span class="tool-cost">${s}</span>
      </button>`}).join("")}syncRecipeRow(t){const e=this.game.state;let i=t,s="";const r=(o,a,l)=>(i+=":"+l,'<span class="recipe-label">RECIPE</span>'+a.map(c=>`<button class="recipe-pill ${c.id===l?"active":""}" type="button" data-build-recipe="${c.id}" data-type="${o}">${c.name} <small>${c.blurb}</small></button>`).join(""));if(t==="constructor"?s=r("constructor",xo,e.recipeSel.constructor):t==="assembler"?s=r("assembler",yo,e.recipeSel.assembler):t==="smelter"&&(s='<span class="recipe-auto"><b>AUTO RECIPE</b> Iron Ore → Iron Ingot · Copper Ore → Copper Ingot · Limestone → Concrete</span>'),i!==this._recipeKey){this._recipeKey=i,this.recipeRow.innerHTML=s;const o=this.recipeRow.scrollLeft;this.recipeRow.classList.toggle("hidden",!s);const a=this.recipeRow.querySelector(".recipe-pill.active");if(a&&this.game.mode==="build"){const l=a.getBoundingClientRect(),c=this.recipeRow.getBoundingClientRect();(l.left<c.left+8||l.right>c.right-8)&&a.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"})}this.recipeRow.scrollLeft=o}}syncBuildUi(){if(!this.game)return;const t=this.game,e=t.state,i=ht("#app"),s=e.tool||"miner";i.dataset.tool=s;for(const f of this.toolDock.querySelectorAll(".tool-card")){const p=f.dataset.tool,_=t.isToolUnlocked(p);f.classList.toggle("selected",t.mode==="build"&&p===s),f.classList.toggle("locked",!_),f.classList.toggle("unaffordable",_&&p!=="demolish"&&!t.canAfford(Zt[p].cost)),f.setAttribute("aria-disabled",_?"false":"true")}if(t.mode==="build"){if(this._shownTool!==s){this._shownTool=s;const f=this.toolDock.querySelector(".tool-card.selected");if(f){const p=this.toolDock.getBoundingClientRect(),_=f.getBoundingClientRect();if(_.left<p.left+8||_.right>p.right-8){const g=this.toolDock.scrollLeft+(_.left-p.left)-(p.width-_.width)/2;this.toolDock.scrollTo({left:Math.max(0,g),behavior:"smooth"})}}}}else this._shownTool=null;t.mode==="build"&&this.syncRecipeRow(s);const r=s!=="conveyor"&&s!=="demolish";ht("#build-actions").classList.toggle("only-exit",!r);const a=Zt[s];let l="BUILD MODE",c=a?.name||"",h=a?.desc||"";if(s==="conveyor")if(l="CONVEYOR BELT · 2 IRON PLATES / LINK",t.linkSource){const f=t.linkSource;c=`LINK FROM ${Zt[f.type].short}`,h=`Tap the destination for ${t.outputTypesFor(f).slice(0,3).map(p=>ae[p].name).join(" / ")} — or tap HUB to ship. Tap ${Zt[f.type].short} again to cancel.`}else c="SELECT A SOURCE MACHINE",h="Tap the machine that produces the item you want to move. Then tap the destination.";else s==="demolish"&&(l="DEMOLISH TOOL",c="RECYCLE STRUCTURES",h="Tap a machine, conveyor or pole to remove it. Full material refund. The HUB is locked.");const u=`${s}|${l}|${c}|${h}`;u!==this._bannerKey&&(this._bannerKey=u,ht("#build-tag").textContent=l,ht("#build-title").textContent=c,ht("#build-hint").textContent=h),t.mode==="build"&&r?this.syncGhostFeedback():ht("#reticle-reason").classList.remove("show");const d=ht("#build-btn");if(d&&t.started){const f=!t.hasUnlockedPlacement();d.classList.toggle("locked",f),d.classList.toggle("pulse",!f&&e.buildings.length===0)}}syncGhostFeedback(){const e=this.game.ghostPlan,i=ht("#build-reticle"),s=ht("#reticle-reason"),r=ht("#place-btn");if(!e){i.className="",s.classList.remove("show"),r.classList.remove("invalid");return}i.className=e.valid?"valid":"invalid",r.classList.toggle("invalid",!e.valid),!e.valid&&e.reason?(s.textContent!==e.reason&&(s.textContent=e.reason),s.classList.add("show")):s.classList.remove("show");const o=Zt[e.type],a=ht("#build-hint"),l=e.valid?o.desc:e.reason;a.textContent!==l&&(a.textContent=l)}onGhostUpdate(t){if(!t){this._ghostSig!==""&&(this._ghostSig="",this.syncGhostFeedback());return}const e=`${t.type}|${t.valid}|${t.reason}`;e!==this._ghostSig&&(this._ghostSig=e,this.syncGhostFeedback())}pulseGhostButton(t){const i=ht(t==="rotate"?"#rotate-btn":"#place-btn");i&&(i.classList.remove("bump"),i.offsetWidth,i.classList.add("bump"))}shakePlaceButton(){const t=ht("#place-btn");t&&(t.classList.remove("shake"),t.offsetWidth,t.classList.add("shake"))}pulseBuild(){const t=ht("#build-btn");t&&(t.classList.remove("bump"),t.offsetWidth,t.classList.add("bump"))}refreshHud(t=!1){const e=this.game;if(!e.state)return;this.refreshStrip(t),this.refreshObjective(),this.refreshPower();for(const r of this.toolDock.querySelectorAll(".tool-card")){const o=r.dataset.tool,a=e.isToolUnlocked(o);r.classList.toggle("locked",!a),r.classList.toggle("unaffordable",a&&o!=="demolish"&&!e.canAfford(Zt[o].cost)),r.classList.toggle("selected",e.mode==="build"&&o===e.state.tool)}const i=ht("#build-btn");if(i&&e.started){const r=!e.hasUnlockedPlacement();i.classList.toggle("locked",r),i.classList.toggle("pulse",!r&&e.state.buildings.length===0)}const s=ht("#inventory-btn");s&&s.classList.toggle("bump",!1)}refreshStrip(t=!1){const e=this.game;for(const i of this.strip.querySelectorAll(".res-chip")){const s=i.dataset.item,r=e.count(s),o=i.querySelector(".res-count");o.textContent!==String(r)&&(o.textContent=r),i.classList.toggle("zero",r===0),!t&&this._stripPrev[s]!==void 0&&this._stripPrev[s]!==r&&this.bumpChip(s),this._stripPrev[s]=r}}bumpChip(t){const e=this.strip.querySelector(`.res-chip[data-item="${t}"]`);e&&(e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump"),clearTimeout(this._bumpTimers.get(t)),this._bumpTimers.set(t,window.setTimeout(()=>e.classList.remove("bump"),420)))}pulseResource(t){if(!Uh.includes(t))return;const e=this.strip.querySelector(`.res-chip[data-item="${t}"]`);if(!e)return;const i=this.game.count(t),s=e.querySelector(".res-count");s.textContent!==String(i)&&(s.textContent=i),e.classList.toggle("zero",i===0),this._stripPrev[t]=i,this.bumpChip(t)}refreshObjective(){const t=this.game,e=t.state,i=ht("#obj-step"),s=ht("#obj-tag"),r=ht("#obj-title"),o=ht("#obj-desc"),a=ht("#obj-bar-fill"),l=ht("#obj-count");let c,h,u,d,f,p,_;if(e.freeplay||e.stage>=Ne.length)c="freeplay",h="FREE PLAY MODE",u="PHASE I DONE",d="FACTORY ONLINE",f="Orbital shipment launched. Keep expanding your factory — build, link and optimize at your own pace.",p="DONE",_=100;else{const g=Ne[e.stage],m=g.progress(e);c=`s${e.stage}:${Math.min(m,g.target)}:${g.target}`,h=`OBJECTIVE ${e.stage+1}/${Ne.length}`,u=e.stage===Ne.length-1?"FINAL STEP":`PHASE I · ${e.stage+1}/${Ne.length}`,d=g.title,f=g.desc,p=`${Math.min(m,g.target)} / ${g.target}`,_=Math.round(ho(m/g.target,0,1)*100)}c!==this._objKey&&(this._objKey=c,i.textContent=h,s.textContent=u,r.textContent=d,o.textContent=f,l.textContent=p,a.style.width=_+"%")}flashObjective(){const t=ht("#objective-card");t&&(t.classList.remove("flash"),t.offsetWidth,t.classList.add("flash"))}refreshPower(){const t=this.game,e=t.power;if(!e)return;const i=ht("#power-chip"),s=ht("#power-text"),r=Math.round(e.draw),o=Math.round(e.requested||e.draw),a=e.capacity;let l=`${r}:${o}:${a}:${e.overloaded}:${e.consumers.filter(h=>!h._powerSource).length}`;if(l===this._powerKey)return;this._powerKey=l;const c=e.consumers.filter(h=>!h._powerSource).length;s.textContent=`${r}/${a} MW`,i.classList.toggle("low",e.overloaded||o>a),i.classList.toggle("unpowered",!e.overloaded&&c>0),i.title=`Power grid: ${r} MW used of ${a} MW · ${c?c+" machine(s) out of range — place Power Poles":"All machines connected"}`}openInspector(t){t&&(this.selectedDevice=t,this._inspSig="",this._inspFlows=null,ht("#app").classList.add("inspector-open"),this.refreshInspector(!0))}closeInspector(){this.selectedDevice=null,this._inspSig="",this._inspFlows=null,ht("#app").classList.remove("inspector-open"),this.inspBody&&(this.inspBody.innerHTML=""),this.inspActions&&(this.inspActions.innerHTML="")}_bufferRow(t,e,i=!1){const s=this.game;let r="";if(i){const o=s.count(t)<=0?" disabled":"";r=`<button class="feed-btn" type="button" data-action="feed" data-item="${t}" data-amount="1"${o}>+1</button><button class="feed-btn more" type="button" data-action="feed" data-item="${t}" data-amount="5"${o}>+5</button>`}return`<div class="buffer-row" data-buffer-item="${t}">${$s(t)}<span class="buffer-name">${ae[t].name}</span><span class="buffer-count">${e}</span>${r}</div>`}_inspSignature(t){const e=this.game,i=e.state;let s=`${t.id}|${t.type}`;return(t.type==="constructor"||t.type==="assembler")&&(s+=`|${t.recipeId||""}`),t.type==="storage"&&(s+=`|${Object.keys(t.output||{}).filter(r=>t.output[r]>0).sort().join(",")}`),t.type==="hub"&&(s+=`|${Object.keys(i.hubDelivered).filter(r=>i.hubDelivered[r]>0).sort().join(",")}|${i.freeplay?1:0}`),s}_buildInspectorBody(t){const e=this.game,i=e.state,s=t.type;if(s==="hub"){const l=i.hubDelivered.smart_plating||0,c=Object.entries(i.hubDelivered).filter(([,u])=>u>0).map(([u,d])=>this._bufferRow(u,d)).join("");return`
        <div class="insp-section-title">HUB FABRICATOR</div>
        <div class="fab-list">${dr.map(u=>{const d=!!i.crafted?.[u.id],f=e.canAfford(u.cost),p=Object.entries(u.cost).map(([_,g])=>`<span class="fab-cost ${e.count(_)<g?"short":""}" data-fab-cost="${_}" data-need="${g}">${$s(_)}${g}</span>`).join("");return`<div class="fab-card ${d?"done":""} ${!d&&!f?"unaffordable":""}" data-fab="${u.id}">
          <span class="fab-ico"><svg viewBox="0 0 24 24" aria-hidden="true">${Y_[u.id]||pi.miner}</svg></span>
          <div class="fab-main">
            <div class="fab-name">${u.name}${d?'<span class="fab-done">✓ ONLINE</span>':""}</div>
            <div class="fab-desc">${u.desc}</div>
            <div class="fab-costs">${p}</div>
          </div>
          ${d?"":`<button class="fab-btn ${f?"":"unaffordable"}" type="button" data-action="craft" data-craft="${u.id}">${f?"FABRICATE":"NEED PARTS"}</button>`}
        </div>`}).join("")}</div>
        <div class="insp-section-title">PHASE I SHIPMENT</div>
        <div class="ship-target"><span data-ship-count>${l}</span><small> Smart Plating shipped</small></div>
        <div class="insp-progress" data-ship-prog><i style="width:${Math.min(100,l/Ne[Ne.length-1].target*100)}%"></i></div>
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
        <div class="insp-note" data-pole-grid></div>`;let r="",o=null;if(s==="constructor"||s==="assembler"?(o=an(s,t.recipeId)||(s==="constructor"?xo[0]:yo[0]),r+='<div class="insp-section-title">RECIPE</div><div class="recipe-chips">'+(s==="constructor"?xo:yo).map(c=>`<button class="recipe-chip ${c.id===t.recipeId?"active":""}" type="button" data-action="recipe" data-recipe="${c.id}">${c.name}<small>${c.blurb||""}</small></button>`).join("")+"</div>"):s==="smelter"&&(r+=`<div class="insp-section-title">AUTO RECIPE</div>
        <div class="insp-note" style="margin-top:0">Accepts any raw ore and smelts it automatically:<br><b>Iron Ore → Iron Ingot · Copper Ore → Copper Ingot · Limestone → Concrete</b></div>`),s==="miner"){const l=e.nodeById(t.nodeId);r+=`<div class="insp-section-title">EXTRACTION</div>
        <div class="insp-note" style="margin-top:0">${l?`Mining <b>${ae[l.type].name}</b> from a <b>${l.purity}</b> node. One ore every 1.9 s at 5 MW.`:"No resource node assigned. Recycle the Miner and place it on a glowing resource node."}</div>`}let a=[];if(s==="smelter"?a=["iron_ore","copper_ore","limestone"]:o&&(a=Object.keys(o.in)),a.length&&(r+='<div class="insp-section-title">INPUT BUFFER</div><div data-buffer-group="inputs">'+a.map(l=>this._bufferRow(l,t.inputs[l]||0,!0)).join("")+`</div><div class="insp-note">Tap +1 / +5 to load from your pack. Buffer limit ${Do} items.</div>`),s==="storage"){const l=Object.keys(t.output||{}).filter(c=>(t.output[c]||0)>0&&ae[c]);r+='<div class="insp-section-title">STORED ITEMS</div><div data-buffer-group="storage">'+(l.length?l.map(c=>this._bufferRow(c,t.output[c])).join(""):'<div class="buffer-empty">Empty. Link a conveyor into STORAGE to buffer items, or use it as a pass-through.</div>')+`</div><div class="insp-note">Pass-through buffer · capacity ${Pl} items. Works without power.</div>`}else{let l=[];if(s==="miner"){const c=e.nodeById(t.nodeId);l=c?[c.type]:[]}else s==="smelter"?l=kn.map(c=>Object.keys(c.out)[0]):o&&(l=Object.keys(o.out));r+='<div class="insp-section-title">OUTPUT BUFFER</div><div data-buffer-group="outputs">'+(l.length?l.map(c=>this._bufferRow(c,t.output[c]||0)).join(""):'<div class="buffer-empty">No output item.</div>')+"</div>"}return s!=="storage"&&(r+=`<div class="insp-section-title">PRODUCTION</div>
        <div class="insp-progress" data-prog><i></i></div>
        <div class="insp-note" data-note="prog"></div>`),r+='<div class="insp-section-title">CONVEYOR FLOWS</div><div class="insp-flows" data-flows></div>',r}_buildInspectorActions(t){if(t.id==="hub")return"";const e=Zt[t.type];let i="";return e?.output&&(i+='<button class="insp-btn primary" type="button" data-action="link"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 14.5 14.5 9.5"/><path d="M7.5 10.5 5 13a3.5 3.5 0 0 0 5 5l2.5-2.5"/><path d="M16.5 13.5 19 11a3.5 3.5 0 0 0-5-5l-2.5 2.5"/></svg>LINK OUTPUT</button>'),i+='<button class="insp-btn danger" type="button" data-action="demolish"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9.5 7V4h5v3M6 7l1 13h10l1-13M10 11v5.5M14 11v5.5"/></svg>RECYCLE</button>',i}refreshInspector(t=!1){const e=this.selectedDevice;if(!e)return;const i=this.game,s=i.state;if(e.id!=="hub"&&i.machineById(e.id)!==e){this.closeInspector();return}const r=this._inspSignature(e);if(t||r!==this._inspSig){this._inspSig=r;const _={hub:"ORBITAL INFRASTRUCTURE",pole:"POWER GRID",storage:"LOGISTICS"};ht("#insp-kicker").textContent=_[e.type]||"PRODUCTION STRUCTURE",ht("#insp-title").textContent=e.type==="hub"?"HUB ELEVATOR":Zt[e.type].name;const g=t?0:this.inspBody.scrollTop;this.inspBody.innerHTML=this._buildInspectorBody(e),this.inspActions.innerHTML=this._buildInspectorActions(e),this.inspBody.scrollTop=g,this._inspFlows=null}const o=K_[e.status]||["IDLE",""],a=ht("#insp-status-dot");a.className=o[1]||"";const l=ht("#insp-status");l.textContent!==o[0]&&(l.textContent=o[0]);const c=i.power||{draw:0,capacity:120,consumers:[]};let h;e.type==="hub"?h=`GRID ${Math.round(c.draw)} / ${c.capacity} MW`:e.type==="storage"?h="NO POWER NEEDED":e.type==="pole"?h=e.powered?"RELAY ONLINE":"OUT OF RANGE":h=e.powered?`${e.power} MW`:`OFFLINE · ${e.power} MW`;const u=ht("#insp-power");u.textContent!==h&&(u.textContent=h);const d=Q_(e.inputs||{});if(this.inspBody.querySelectorAll('[data-buffer-group="inputs"] [data-buffer-item]').forEach(_=>{const g=_.dataset.bufferItem,m=e.inputs[g]||0,x=_.querySelector(".buffer-count");x.textContent!==String(m)&&(x.textContent=m);const y=m>=lc||d>=Do,v=i.count(g)>0;_.querySelectorAll(".feed-btn").forEach(E=>{E.disabled=y||!v})}),this.inspBody.querySelectorAll('[data-buffer-group="outputs"] [data-buffer-item]').forEach(_=>{const g=e.output[_.dataset.bufferItem]||0,m=_.querySelector(".buffer-count");m.textContent!==String(g)&&(m.textContent=g)}),this.inspBody.querySelectorAll('[data-buffer-group="storage"] [data-buffer-item]').forEach(_=>{const g=e.output[_.dataset.bufferItem]||0,m=_.querySelector(".buffer-count");m.textContent!==String(g)&&(m.textContent=g)}),this.inspBody.querySelectorAll('[data-buffer-group="hub"] [data-buffer-item]').forEach(_=>{const g=s.hubDelivered[_.dataset.bufferItem]||0,m=_.querySelector(".buffer-count");m.textContent!==String(g)&&(m.textContent=g)}),e.type==="hub"){this.inspBody.querySelectorAll("[data-fab]").forEach(v=>{const E=v.dataset.fab,T=Fu(E);if(!T)return;const C=!!s.crafted?.[E],I=i.canAfford(T.cost);v.classList.toggle("done",C),v.classList.toggle("unaffordable",!C&&!I),v.querySelectorAll("[data-fab-cost]").forEach(S=>{S.classList.toggle("short",i.count(S.dataset.fabCost)<Number(S.dataset.need))});const b=v.querySelector(".fab-btn");if(b){b.classList.toggle("unaffordable",!I);const S=I?"FABRICATE":"NEED PARTS";b.textContent!==S&&(b.textContent=S)}});const _=Ne[Ne.length-1].target,g=s.hubDelivered.smart_plating||0,m=this.inspBody.querySelector("[data-ship-count]");m&&(m.textContent=g);const x=this.inspBody.querySelector("[data-ship-prog] i");x&&(x.style.width=`${Math.min(100,g/_*100)}%`);const y=this.inspBody.querySelector("[data-ship-note]");if(y){const v=Math.max(0,_-g);let E;s.freeplay?E="Phase I complete. Keep shipping parts to orbit — the elevator is running at full strength.":v>0?E=`Link an output machine to the HUB input dock on its south side. ${v} more Smart Plating needed to complete Phase I.`:E="Smart Plating received. Orbital insertion in progress…",y.textContent!==E&&(y.textContent=E)}}if(e.type==="pole"){const _=this.inspBody.querySelector("[data-pole-note]");if(_){const m=e.powered?"ONLINE — extending the HUB power grid by 13 m. Chain poles within 13 m of each other.":"OFFLINE — move within 13 m of a powered pole or 17 m of the HUB to join the grid.";_.textContent!==m&&(_.textContent=m)}const g=this.inspBody.querySelector("[data-pole-grid]");if(g){const m=c.consumers.filter(y=>y._powerSource).length,x=`${Math.round(c.draw)} / ${c.capacity} MW drawn · ${m} / ${c.consumers.length} machines connected.`;g.textContent!==x&&(g.textContent=x)}}const f=this.inspBody.querySelector("[data-prog]");if(f){const _=f.querySelector("i"),g=this.inspBody.querySelector('[data-note="prog"]');let m=0,x="";if(e.type==="miner"){const y=i.nodeById(e.nodeId);m=ho((e.progress||0)/1.9,0,1),e.status==="no_power"||e.status==="low_power"?x="No power — stay within 17 m of the HUB or place a powered Power Pole nearby.":e.status==="output_full"?x="Output buffer full — connect a conveyor to keep the Miner running.":y?x=`Mining ${ae[y.type].name} · ${y.purity} node · next ore in ${Math.max(0,1.9-(e.progress||0)).toFixed(1)} s`:x="No resource node assigned. Recycle the Miner and place it on a glowing resource node."}else{let y=null;if(e.type==="smelter"?y=e.crafting?an("smelter",e.recipeId):Ou(e)||kn[0]:y=an(e.type,e.recipeId),y){m=e.crafting?ho((e.progress||0)/y.time,0,1):0;const v=Object.entries(y.in).map(([T,C])=>`${C} ${ae[T]?.name||T}`).join(" + "),E=Object.entries(y.out).map(([T,C])=>`${C} ${ae[T]?.name||T}`).join(" + ");e.status==="no_power"||e.status==="low_power"?x="No power — connect within 17 m of the HUB or 13 m of a powered Power Pole.":e.status==="output_full"?x="Output buffer full — link a conveyor or clear space in the output buffer.":e.crafting?x=`${y.name}: ${v} → ${E} · ${Math.round(m*100)}%`:e.status==="wrong_input"?x=e.type==="smelter"?"Holding ore that cannot be smelted right now — check the input buffer.":`${y.name} needs ${v}. Feed it by hand below or link a conveyor.`:x=e.type==="smelter"?"Auto-smelts Iron Ore, Copper Ore or Limestone. Feed the input buffer or link a conveyor.":`${y.name} needs ${v} → ${E}. Feed it by hand below or link a conveyor.`}}_&&(_.style.width=`${(m*100).toFixed(1)}%`),g&&g.textContent!==x&&(g.textContent=x)}const p=this.inspBody.querySelector("[data-flows]");if(p){const _=i.state.belts.filter(x=>x.sourceId===e.id),g=i.state.belts.filter(x=>x.targetId===e.id);let m="";for(const x of _){const y=i.machineById(x.targetId);m+=`<span><b>OUT →</b> ${y?y.id==="hub"?"HUB":Zt[y.type].short:"—"}${x.items.length?` · ${x.items.length} on belt`:""}</span>`}for(const x of g){const y=i.machineById(x.sourceId);m+=`<span><b>IN ←</b> ${y?Zt[y.type].short:"—"}${x.items.length?` · ${x.items.length} on belt`:""}</span>`}m||(m="<span>No conveyor links yet.</span>"),m!==this._inspFlows&&(this._inspFlows=m,p.innerHTML=m)}}_ensureLabel(t,e){let i=this.labelEls.get(t);return i||(i=document.createElement("div"),i.className=`world-label ${e}`,i.innerHTML='<span class="wl-pill"><i class="wl-dot"></i><span class="wl-name"></span><span class="wl-sub"></span><span class="wl-status"></span></span>',i.style.display="none",i._sig="",this.labelLayer.appendChild(i),this.labelEls.set(t,i)),i}_setLabelText(t,e,i,s,r){const o=`${e}|${i}|${s}|${r||""}`;if(t._sig===o)return;t._sig=o,t._w=0,t._h=0,t.querySelector(".wl-name").textContent=e;const a=t.querySelector(".wl-sub");a.textContent=i||"",a.style.display=i?"":"none";const l=t.querySelector(".wl-status");l.textContent=s||"",l.style.display=s?"":"none",r&&t.style.setProperty("--c",r)}_placeLabel(t,e,i,s,r,o){const a=this.camera;if(!a){t.style.display="none";return}const l=e-a.position.x,c=i-a.position.y,h=s-a.position.z;if(l*l+c*c+h*h>3025){t.style.display="none";return}const u=this._v;if(u.set(e,i,s),u.project(a),u.z<-1||u.z>1||u.x<-1.15||u.x>1.15||u.y<-1.15||u.y>1.15){t.style.display="none";return}const d=(u.x*.5+.5)*r,f=(-u.y*.5+.5)*o;if(t.style.display!=="inline-flex"&&(t.style.display="inline-flex"),t._w||(t._w=t.offsetWidth||110,t._h=t.offsetHeight||24),d-t._w*.5<4||d+t._w*.5>r-4||f>o-4||f-t._h<4){t.style.display="none";return}t.style.transform=`translate3d(${d.toFixed(1)}px, ${f.toFixed(1)}px, 0) translate(-50%, -100%)`}updateWorldLabels(){const t=this.game;if(!this.labelLayer)return;if(!(t.started&&this.camera&&!this.sheet&&!this.victoryOpen)){for(const a of this.labelEls.values())a.style.display!=="none"&&(a.style.display="none");return}const i=window.innerWidth,s=window.innerHeight,r=new Set,o=t.mode==="build"&&t.ghostPlan?.node?t.ghostPlan.node.id:null;for(const a of t.world.nodes){const l=`node:${a.id}`;r.add(l);const c=this._ensureLabel(l,"node");if(t.nodeOccupied(a)){c.style.display!=="none"&&(c.style.display="none");continue}const h=ae[a.type];h&&(this._setLabelText(c,h.name.toUpperCase(),(a.purity||"").toUpperCase(),"",Nh[a.type]||h.color),c.classList.toggle("target",a.id===o),this._placeLabel(c,a.x,a.y+3.45,a.z,i,s))}for(const a of t.state.buildings){const l=`b:${a.id}`;r.add(l);const c=this._ensureLabel(l,"bld"),h=Zt[a.type];if(!h)continue;const u=Z_[a.status]||"";c.classList.toggle("warn",tv.has(a.status)),c.classList.toggle("idle",a.status==="idle"||a.status==="no_input"||a.status==="storage");let d="#ffb05e",f=h.short;if(a.type==="miner"){const _=t.nodeById(a.nodeId);_&&(d=Nh[_.type]||"#7fdcff",f=`MINER · ${ae[_.type]?.short||""}`)}this._setLabelText(c,f,"",u,d);const p=J_[a.type]||3.6;this._placeLabel(c,a.x,a.y+p,a.z,i,s)}{const l=this._ensureLabel("hub","bld hubdeliver"),c=t.mode==="build"&&t.state.tool==="conveyor",h=t.mode!=="build"&&Math.hypot(t.player.x-t.hub.x,t.player.z-t.hub.z)<19;c||h?(r.add("hub"),this._setLabelText(l,"HUB",c?"DELIVERY DOCK":"TAP TO FABRICATE","","#7bf29a"),l.classList.toggle("target",c?!!t.linkSource:!0),this._placeLabel(l,t.hub.x,t.hub.y+6.7,t.hub.z,i,s)):l.style.display!=="none"&&(l.style.display="none")}for(const[a,l]of[...this.labelEls])!r.has(a)&&a!=="hub"&&(l.remove(),this.labelEls.delete(a))}}class nv{constructor(){this.ctx=null,this.master=null,this.ambientGain=null,this.muted=!1;try{this.muted=localStorage.getItem("satisfy-muted")==="1"}catch{}this.ambientStarted=!1}unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(t)try{this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.42,this.master.connect(this.ctx.destination),this.startAmbient()}catch{this.ctx=null}}startAmbient(){if(!this.ctx||this.ambientStarted)return;this.ambientStarted=!0;const t=this.ctx,e=t.createGain();e.gain.value=0,e.connect(this.master),e.gain.linearRampToValueAtTime(.55,t.currentTime+3),this.ambientGain=e;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=420,i.Q.value=.6,i.connect(e),[55,82.4,110,164.8].forEach((f,p)=>{const _=t.createOscillator();_.type=p%2?"triangle":"sine",_.frequency.value=f;const g=t.createGain();g.gain.value=[.11,.07,.055,.03][p];const m=t.createOscillator();m.frequency.value=.05+p*.023;const x=t.createGain();x.gain.value=g.gain.value*.55,m.connect(x),x.connect(g.gain),_.connect(g),g.connect(i),_.start(),m.start()});const r=t.sampleRate*4,o=t.createBuffer(1,r,t.sampleRate),a=o.getChannelData(0);for(let f=0;f<r;f++)a[f]=Math.random()*2-1;const l=t.createBufferSource();l.buffer=o,l.loop=!0;const c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=520,c.Q.value=.7;const h=t.createGain();h.gain.value=.035,l.connect(c),c.connect(h),h.connect(e),l.start();const u=[329.6,392,493.9,659.3,587.3,493.9,392,293.7];let d=0;this.motif=setInterval(()=>{if(this.muted||!this.ctx||this.ctx.state!=="running")return;if(Math.random()<.35){d++;return}const f=u[d%u.length];d++;const p=t.createOscillator();p.type="sine",p.frequency.value=f;const _=t.createGain();_.gain.value=0;const g=t.currentTime;_.gain.linearRampToValueAtTime(.028,g+.25),_.gain.exponentialRampToValueAtTime(1e-4,g+2.2),p.connect(_),_.connect(this.ambientGain),p.start(g),p.stop(g+2.4)},2400)}setMuted(t){this.muted=!!t;try{localStorage.setItem("satisfy-muted",this.muted?"1":"0")}catch{}this.master&&this.ctx&&(this.master.gain.cancelScheduledValues(this.ctx.currentTime),this.master.gain.linearRampToValueAtTime(this.muted?0:.42,this.ctx.currentTime+.15))}toggleMute(){return this.setMuted(!this.muted),this.muted}tone(t,e,{type:i="sine",gain:s=.12,delay:r=0,freqEnd:o=null,attack:a=.008}={}){if(!this.ctx||this.muted)return;const l=this.ctx,c=l.currentTime+r,h=l.createOscillator();h.type=i,h.frequency.setValueAtTime(t,c),o&&h.frequency.exponentialRampToValueAtTime(Math.max(20,o),c+e);const u=l.createGain();u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(s,c+a),u.gain.exponentialRampToValueAtTime(1e-4,c+e),h.connect(u),u.connect(this.master),h.start(c),h.stop(c+e+.03)}noiseBurst(t,{gain:e=.12,delay:i=0,freq:s=900,q:r=.8,type:o="bandpass"}={}){if(!this.ctx||this.muted)return;const a=this.ctx,l=a.currentTime+i,c=Math.max(.05,t)*a.sampleRate,h=a.createBuffer(1,Math.ceil(c),a.sampleRate),u=h.getChannelData(0);for(let _=0;_<c;_++)u[_]=(Math.random()*2-1)*(1-_/c);const d=a.createBufferSource();d.buffer=h;const f=a.createBiquadFilter();f.type=o,f.frequency.value=s,f.Q.value=r;const p=a.createGain();p.gain.value=e,d.connect(f),f.connect(p),p.connect(this.master),d.start(l)}play(t){if(!(!this.ctx||this.muted))switch(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),t){case"click":this.tone(620,.05,{type:"triangle",gain:.07,freqEnd:760});break;case"select":this.tone(440,.07,{type:"triangle",gain:.08,freqEnd:660});break;case"open":this.tone(300,.1,{type:"triangle",gain:.09,freqEnd:480}),this.tone(600,.12,{type:"sine",gain:.06,delay:.06,freqEnd:900});break;case"close":this.tone(480,.1,{type:"triangle",gain:.08,freqEnd:260});break;case"rotate":this.tone(330,.045,{type:"square",gain:.045,freqEnd:240});break;case"place":this.tone(96,.22,{type:"sine",gain:.32,freqEnd:46}),this.noiseBurst(.16,{gain:.14,freq:700,q:.6}),this.tone(740,.1,{type:"triangle",gain:.07,delay:.04,freqEnd:1080}),this.tone(1110,.14,{type:"sine",gain:.045,delay:.1});break;case"belt":for(let e=0;e<4;e++)this.tone(180+e*22,.05,{type:"square",gain:.045,delay:e*.055});this.tone(523,.14,{type:"triangle",gain:.07,delay:.24});break;case"link":this.tone(660,.12,{type:"sine",gain:.1}),this.tone(880,.16,{type:"sine",gain:.09,delay:.08}),this.tone(1320,.2,{type:"sine",gain:.06,delay:.16});break;case"error":this.tone(160,.11,{type:"sawtooth",gain:.07}),this.tone(120,.16,{type:"sawtooth",gain:.07,delay:.1});break;case"feed":this.tone(420,.06,{type:"triangle",gain:.08,freqEnd:560});break;case"mine":this.noiseBurst(.07,{gain:.035,freq:1250+Math.random()*500,q:1.4}),this.tone(150+Math.random()*24,.05,{type:"square",gain:.028,freqEnd:95});break;case"mineHit":this.noiseBurst(.16,{gain:.11,freq:780,q:.7}),this.tone(620,.12,{type:"triangle",gain:.085,freqEnd:980}),this.tone(310,.1,{type:"sine",gain:.06,freqEnd:210});break;case"craft":this.tone(293.7,.1,{type:"triangle",gain:.075}),this.tone(440,.11,{type:"triangle",gain:.075,delay:.07}),this.tone(587.3,.14,{type:"triangle",gain:.08,delay:.14}),this.tone(880,.26,{type:"sine",gain:.07,delay:.21}),this.noiseBurst(.2,{gain:.055,freq:2100,q:1.6,delay:.18});break;case"recipe":this.tone(500,.05,{type:"triangle",gain:.07}),this.tone(700,.07,{type:"triangle",gain:.06,delay:.05});break;case"delivery":this.tone(659,.18,{type:"sine",gain:.11}),this.tone(988,.26,{type:"sine",gain:.085,delay:.09}),this.noiseBurst(.25,{gain:.05,freq:2600,q:2});break;case"demolish":this.noiseBurst(.3,{gain:.2,freq:420,q:.5}),this.tone(170,.28,{type:"sawtooth",gain:.11,freqEnd:52});break;case"refund":this.tone(880,.08,{type:"triangle",gain:.07}),this.tone(1175,.12,{type:"triangle",gain:.06,delay:.06});break;case"jump":this.tone(290,.13,{type:"sine",gain:.1,freqEnd:560}),this.noiseBurst(.12,{gain:.045,freq:1800,q:1});break;case"land":this.tone(90,.1,{type:"sine",gain:.16,freqEnd:55}),this.noiseBurst(.08,{gain:.06,freq:500});break;case"objective":{[523.25,659.25,783.99,1046.5].forEach((i,s)=>this.tone(i,.3,{type:"triangle",gain:.09,delay:s*.09})),this.tone(261.6,.55,{type:"sine",gain:.07,delay:.27});break}case"victory":{[392,523.25,659.25,783.99,1046.5,1318.5].forEach((i,s)=>{this.tone(i,.5,{type:"triangle",gain:.1,delay:s*.12}),this.tone(i/2,.55,{type:"sine",gain:.07,delay:s*.12})}),this.noiseBurst(1.2,{gain:.06,freq:1200,q:.4,delay:.1}),this.tone(130.8,1.6,{type:"sine",gain:.12,delay:.5});break}}}}const An=document.getElementById("scene");let en;try{en=new U1({canvas:An,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch(n){console.error("WebGL unavailable",n);const t=document.getElementById("start-foot");throw t&&(t.textContent="WEBGL UNAVAILABLE — ENABLE HARDWARE ACCELERATION"),n}en.setClearColor(9421538,1);en.shadowMap.enabled=!0;en.shadowMap.type=Ul;en.toneMapping=Nl;en.toneMappingExposure=1.02;en.outputColorSpace=$e;let fr=!1;try{const n=en.getContext(),t=n.getExtension("WEBGL_debug_renderer_info"),e=String(t?n.getParameter(t.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER)||"");fr=/swiftshader|llvmpipe|software|basic render/i.test(e)}catch{}const iv=window.matchMedia?.("(pointer: coarse)")?.matches||!1,Hu="satisfy-graphics-v1",ws={low:{label:"LOW",renderScale:.72,maxDpr:1.25,shadows:!1,softShadows:!1,shadowSize:1024,bloom:!1,bloomStrength:0,msaa:0},medium:{label:"MEDIUM",renderScale:.88,maxDpr:1.6,shadows:!0,softShadows:!1,shadowSize:1024,bloom:!0,bloomStrength:.24,msaa:2},high:{label:"HIGH",renderScale:1,maxDpr:2,shadows:!0,softShadows:!0,shadowSize:2048,bloom:!0,bloomStrength:.36,msaa:4}};function sv(){try{const n=localStorage.getItem(Hu);if(n&&ws[n])return n}catch{}return fr?"low":iv?"medium":"high"}let pr=sv();const mr=new ef,de=new bn(56,1,.1,1100),Bo=d_(mr,en,{lowPower:fr}),we=new ku({scene:mr,world:Bo,camera:de,domElement:An}),gr=new nv,Ie=new ev({game:we,audio:gr});Ie.camera=de;Ie.init();const Be={composer:null,bloom:null,renderPass:null,outputPass:null,pixelRatio:1};function Vu(){const n=ws[pr]||ws.high,t=Math.min(window.devicePixelRatio||1,n.maxDpr),e=fr?Math.min(n.renderScale,.88):n.renderScale;return Math.max(.55,t*e)}{const n=ws[pr],t=Vu(),e=new wn(1,1,{type:Hn,samples:fr?0:n.msaa});Be.pixelRatio=t,Be.composer=new k1(en,e),Be.composer.setPixelRatio(t),Be.renderPass=new H1(mr,de),Be.bloom=new Es(new nt(window.innerWidth,window.innerHeight),n.bloomStrength,.55,.92),Be.bloom.enabled=n.bloom,Be.outputPass=new G1,Be.composer.addPass(Be.renderPass),Be.composer.addPass(Be.bloom),Be.composer.addPass(Be.outputPass)}function Ds(){const n=Math.max(1,window.innerWidth),t=Math.max(1,window.innerHeight),e=Vu();Be.pixelRatio=e,en.setPixelRatio(e),en.setSize(n,t,!1),Be.composer.setPixelRatio(e),Be.composer.setSize(n,t),Il=de.aspect<.72?70:de.aspect<1.05?62:54,de.aspect=n/t,de.updateProjectionMatrix()}let Il=56;Ds();window.addEventListener("resize",Ds);window.addEventListener("orientationchange",()=>window.setTimeout(Ds,120));window.visualViewport&&window.visualViewport.addEventListener("resize",Ds);window.addEventListener("pageshow",Ds);function cr(n,t={}){if(!ws[n])return;pr=n;const e=ws[n],i=`${e.shadows}|${e.softShadows}`,s=cr._shadowSig;if(en.shadowMap.enabled=e.shadows,en.shadowMap.type=e.softShadows?Ul:Dl,s&&s!==i&&mr.traverse(r=>{if(!r.material)return;const o=Array.isArray(r.material)?r.material:[r.material];for(const a of o)a.needsUpdate=!0}),cr._shadowSig=i,Bo.setQuality(n),Be.bloom.enabled=e.bloom,Be.bloom.strength=e.bloomStrength,Ds(),t.save!==!1)try{localStorage.setItem(Hu,n)}catch{}Ie.setQuality?.(n)}cr(pr,{save:!1});Ie.onQualityChange=n=>cr(n,{save:!0});function rv(){if(!window.matchMedia?.("(pointer: coarse)").matches)return;const n=()=>{try{const t=window.screen?.orientation?.lock?.("landscape");t&&t.catch&&t.catch(()=>{})}catch{}};try{const t=document.documentElement;if(!document.fullscreenElement&&t.requestFullscreen){const e=t.requestFullscreen({navigationUI:"hide"});e&&e.then?e.then(n).catch(n):n()}else n()}catch{n()}}document.getElementById("start-btn")?.addEventListener("click",rv);const Ft={yaw:0,lookPitch:0,buildPitch:.9,tx:0,ty:3.4,tz:0,exploreZoom:1,buildZoom:1,booted:!1,mode:"intro",bobPhase:0},Oh=1.68,ni=new R,Qn=new R,Bi=(n,t,e)=>Math.max(t,Math.min(e,n));function ov(n){const t=.8+n*.02+Math.sin(n*.06)*.12,e=16.5,i=Math.sin(t)*e,s=Math.cos(t)*e,r=ze(i,s),o=Math.max(r+3.4,6.4)+Math.sin(n*.32)*.2;de.position.set(i,o,s);const a=de.aspect>1.05?4.4:0,l=Math.cos(t),c=-Math.sin(t);ni.set(-l*a,3.4,-c*a),de.lookAt(ni),Ft.tx=ni.x,Ft.ty=ni.y,Ft.tz=ni.z,Ft.mode="intro"}function av(n,t){if(!Ie.started){ov(t);return}const e=Ft.mode,i=we,s=i.mode!=="build",r=Math.sin(Ft.yaw),o=-Math.cos(Ft.yaw);if(s){const x=i.player,y=x.grounded?Math.min(1,(x.speed||0)/5.5):0;Ft.bobPhase+=n*(6.4+y*5.8)*y;const v=Math.sin(Ft.bobPhase*2)*.034*y,E=Math.cos(Ft.bobPhase)*.024*y,T=Math.cos(Ft.yaw),C=Math.sin(Ft.yaw);if(Qn.set(x.x+T*E,x.y+Oh+v,x.z+C*E),!Ft.booted||e==="intro")Ft.booted=!0,de.position.copy(Qn);else{const D=1-Math.exp(-n*(e==="explore"?24:9));de.position.lerp(Qn,D)}Ft.mode="explore",Ft.lookPitch=Bi(Ft.lookPitch,-.72,.85);const I=Math.cos(Ft.lookPitch),b=Math.sin(Ft.lookPitch);ni.set(de.position.x+r*I,de.position.y+b,de.position.z+o*I);const S=Il*Ft.exploreZoom;Math.abs(de.fov-S)>.01&&(de.fov+=(S-de.fov)*(1-Math.exp(-n*10)),de.updateProjectionMatrix()),de.lookAt(ni);return}const a=i.cursor,l=a.x,c=i.heightAt(a.x,a.z)+.9,h=a.z,u=(de.aspect<.72?25:de.aspect<1.1?23:21)*Ft.buildZoom;Ft.booted||(Ft.booted=!0),e!=="build"&&(Ft.tx=i.player.x,Ft.ty=i.player.y+Oh*.7,Ft.tz=i.player.z,Ft.dist=7.5,Ft.buildPitch=.68),Ft.mode="build";const d=1-Math.exp(-n*6.5);Ft.tx+=(l-Ft.tx)*d,Ft.ty+=(c-Ft.ty)*d,Ft.tz+=(h-Ft.tz)*d,Ft.dist+=(u-Ft.dist)*(1-Math.exp(-n*5.5));const f=Bi(Ft.buildPitch,.42,1.32),p=Math.cos(f),_=Math.sin(f);ni.set(Ft.tx,Ft.ty,Ft.tz),Qn.set(Ft.tx-r*Ft.dist*p,Ft.ty+Ft.dist*_,Ft.tz-o*Ft.dist*p);const g=ze(Qn.x,Qn.z)+.55;Qn.y<g&&(Qn.y=g),de.position.lerp(Qn,1-Math.exp(-n*(e==="build"?8.5:5.5)));const m=Il;Math.abs(de.fov-m)>.01&&(de.fov+=(m-de.fov)*(1-Math.exp(-n*10)),de.updateProjectionMatrix()),de.lookAt(ni)}const Sn=new Set,lv=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);function cv(n){if(!n)return!1;const t=n.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||n.isContentEditable}window.addEventListener("pointerdown",()=>gr.unlock(),{passive:!0});window.addEventListener("keydown",n=>{if(cv(n.target))return;gr.unlock();const t=n.code;if(t==="Escape"){if(Ie.handleEscape()){n.preventDefault();return}Ie.started&&we.mode==="build"&&(we.enterExplore(),n.preventDefault());return}if(!Ie.started){t==="Enter"&&(Ie.startGame(),n.preventDefault());return}if(!Ie.isBlocked()){if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(t)&&n.preventDefault(),document.activeElement&&document.activeElement.tagName==="BUTTON")try{document.activeElement.blur()}catch{}if(t==="KeyB"){if(n.repeat)return;we.mode==="build"?we.enterExplore():we.enterBuild()}else if(t==="KeyR"){if(n.repeat)return;we.mode==="build"&&we.rotateGhost()}else if(t==="KeyF"){if(n.repeat)return;we.mode==="build"&&we.placeGhost()}else if(t==="Space"||t==="KeyJ"){if(n.repeat)return;we.jumpPlayer()}else t==="KeyQ"?Ft.yaw+=.13:t==="KeyE"?Ft.yaw-=.13:t==="KeyM"&&(n.repeat||we.beginMiningHold());(lv.has(t)||t==="Space")&&Sn.add(t)}});window.addEventListener("keyup",n=>{Sn.delete(n.code),n.code==="KeyM"&&we.endMiningHold()});window.addEventListener("blur",()=>{Sn.clear(),we.endMiningHold()});document.addEventListener("visibilitychange",()=>{document.hidden&&(Sn.clear(),we.endMiningHold())});const Ae={id:null,lastX:0,lastY:0,startX:0,startY:0,moved:!1,t0:0};An.addEventListener("pointerdown",n=>{if(gr.unlock(),!(!Ie.started||Ie.isBlocked())&&Ae.id===null&&!(n.pointerType==="mouse"&&n.button!==0)){Ae.id=n.pointerId,Ae.lastX=Ae.startX=n.clientX,Ae.lastY=Ae.startY=n.clientY,Ae.moved=!1,Ae.t0=performance.now();try{An.setPointerCapture(n.pointerId)}catch{}}});An.addEventListener("pointermove",n=>{if(n.pointerId!==Ae.id)return;const t=n.clientX-Ae.lastX,e=n.clientY-Ae.lastY;if(Ae.lastX=n.clientX,Ae.lastY=n.clientY,!Ae.moved&&Math.hypot(n.clientX-Ae.startX,n.clientY-Ae.startY)>7&&(Ae.moved=!0),!Ae.moved)return;const i=n.pointerType==="mouse"?.0042:.0058;Ft.yaw+=t*i,we.mode==="build"?Ft.buildPitch=Bi(Ft.buildPitch-e*.0035,.48,1.3):Ft.lookPitch=Bi(Ft.lookPitch-e*.0035,-.72,.85),n.preventDefault()});function Gu(n){if(n.pointerId!==Ae.id)return;const t=!Ae.moved&&performance.now()-Ae.t0<600,e=n.clientX,i=n.clientY;Ae.id=null;try{An.releasePointerCapture(n.pointerId)}catch{}t&&n.type==="pointerup"&&Ie.started&&!Ie.isBlocked()&&we.handleTap(e,i)}An.addEventListener("pointerup",Gu);An.addEventListener("pointercancel",Gu);An.addEventListener("lostpointercapture",n=>{n.pointerId===Ae.id&&(Ae.id=null)});An.addEventListener("wheel",n=>{if(!Ie.started||Ie.isBlocked())return;n.preventDefault();const t=Math.exp(Bi(n.deltaY,-140,140)*.0012);we.mode==="build"?Ft.buildZoom=Bi(Ft.buildZoom*t,.62,1.35):Ft.exploreZoom=Bi(Ft.exploreZoom*t,.78,1.3)},{passive:!1});An.addEventListener("contextmenu",n=>n.preventDefault());An.addEventListener("webglcontextlost",n=>n.preventDefault());let Fh=performance.now(),Ys=0;function hv(n){const t=typeof n=="number"?n:performance.now();let i=(t-Fh)/1e3;if(Fh=t,i>0||(i=.016),i>.05&&(i=.05),Ys+=i,!Ie.started||Ie.isBlocked())we.updateAmbient(i,Ys);else{let r=Ie.joy.x,o=Ie.joy.y;(Sn.has("KeyD")||Sn.has("ArrowRight"))&&(r+=1),(Sn.has("KeyA")||Sn.has("ArrowLeft"))&&(r-=1),(Sn.has("KeyW")||Sn.has("ArrowUp"))&&(o+=1),(Sn.has("KeyS")||Sn.has("ArrowDown"))&&(o-=1),we.mode==="build"?we.updateBuildCursor(i,r,o,Ft.yaw):we.updatePlayer(i,r,o,Ft.yaw,Ys),we.update(i)}av(i,Ys),Bo.update(i,Ys,de),Ie.started&&Ie.updateWorldLabels(),Be.composer.render()}en.setAnimationLoop(hv);window.__satisfy={game:we,ui:Ie,audio:gr,camera:de,renderer:en,world:Bo,cam:Ft,scene:mr,post:Be,get quality(){return pr},setQuality:n=>cr(n,{save:!0})};
