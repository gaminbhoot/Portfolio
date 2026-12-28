var Qc=Object.defineProperty;var ed=(e,t)=>{for(var r in t)Qc(e,r,{get:t[r],enumerable:!0})};var td=0,Gl=1,rd=2,ha=1,id=2,Ia=3,ki=0,yr=1,lr=2,ua=0,Ba=1,Hl=2,Wl=3,Xl=4,ad=5,sa=100,nd=101,sd=102,od=103,ld=104,hd=200,ud=201,cd=202,dd=203,au=204,nu=205,pd=206,fd=207,md=208,gd=209,vd=210,_d=211,Md=212,xd=213,yd=214,Js=0,Zs=1,Ks=2,Va=3,$s=4,Qs=5,eo=6,to=7,Vo=0,Sd=1,bd=2,fi=0,su=1,ou=2,lu=3,hu=4,uu=5,cu=6,du=7,pu=300,Ri=301,Vi=302,Bn=303,zn=304,Ga=1e3,di=1001,ro=1002,Ut=1003,gs=1004,ql=1005,xr=1006,Ed=1007,da=1008,Tr=1009,fu=1010,mu=1011,Ha=1012,Go=1013,Qr=1014,Nr=1015,Ur=1016,Ho=1017,Wo=1018,pa=1020,gu=35902,vu=35899,_u=1021,Mu=1022,$r=1023,gi=1026,ci=1027,xu=1028,Xo=1029,Gi=1030,qo=1031,jo=1033,kn=33776,Vn=33777,Gn=33778,Hn=33779,io=35840,ao=35841,no=35842,so=35843,oo=36196,lo=37492,ho=37496,uo=37488,co=37489,qn=37490,po=37491,fo=37808,mo=37809,go=37810,vo=37811,_o=37812,Mo=37813,xo=37814,yo=37815,So=37816,bo=37817,Eo=37818,To=37819,wo=37820,Ao=37821,Ro=36492,Co=36494,Po=36495,Lo=36283,No=36284,jn=36285,Do=36286,Yn=2300,Uo=2301,vs=2302,jl=2303,Yl=2400,Jl=2401,Zl=2402,Td=3200,Io=0,wd=1,Ai="",$t="srgb",Jn="srgb-linear",Zn="linear",Rt="srgb",_s=7680,Ad=519,Rd=512,Cd=513,Pd=514,yu=515,Ld=516,Nd=517,Su=518,bu=519,Dd=35044,Kl="300 es",Xr=2e3,Wa=2001;function Ud(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var Id={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Id.Float16Array=Float16Array);function Od(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Kn(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Fd(){let e=Kn("canvas");return e.style.display="block",e}var $l={},fa=null;function Ql(...e){let t="THREE."+e.shift();fa?fa("log",t,...e):console.log(t,...e)}function Eu(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let r=e[1];r&&r.isStackTrace?e[0]+=" "+r.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Qe(...e){e=Eu(e);let t="THREE."+e.shift();if(fa)fa("warn",t,...e);else{let r=e[0];r&&r.isStackTrace?console.warn(r.getError(t)):console.warn(t,...e)}}function Ke(...e){e=Eu(e);let t="THREE."+e.shift();if(fa)fa("error",t,...e);else{let r=e[0];r&&r.isStackTrace?console.error(r.getError(t)):console.error(t,...e)}}function pi(...e){let t=e.join(" ");t in $l||($l[t]=!0,Qe(...e))}function Bd(e,t,r){return new Promise(function(i,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,r);break;default:i()}}setTimeout(n,r)})}var zd={[Js]:Js,[Ks]:eo,[$s]:$s,[Va]:Qs,[Zs]:Zs,[eo]:Ks,[to]:to,[Qs]:Va},Wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){let r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){let r=this._listeners;if(r===void 0)return;let i=r[e];if(i!==void 0){let a=i.indexOf(t);a!==-1&&i.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let r=t[e.type];if(r!==void 0){e.target=this;let i=r.slice(0);for(let a=0,n=i.length;a<n;a++)i[a].call(this,e);e.target=null}}},sr=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ms=Math.PI/180,Oo=180/Math.PI;function _a(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sr[e&255]+sr[e>>8&255]+sr[e>>16&255]+sr[e>>24&255]+"-"+sr[t&255]+sr[t>>8&255]+"-"+sr[t>>16&15|64]+sr[t>>24&255]+"-"+sr[r&63|128]+sr[r>>8&255]+"-"+sr[r>>16&255]+sr[r>>24&255]+sr[i&255]+sr[i>>8&255]+sr[i>>16&255]+sr[i>>24&255]).toLowerCase()}function dt(e,t,r){return Math.max(t,Math.min(r,e))}function kd(e,t){return(e%t+t)%t}function xs(e,t,r){return(1-r)*e+r*t}function Fo(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Yo(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vd(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let r=Yo(t);if(r===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/r,-1)}function Gd(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let r=Yo(t);if(r===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*r)}var pe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,r=this.y,i=e.elements;return this.x=i[0]*t+i[3]*r+i[6],this.y=i[1]*t+i[4]*r+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(dt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let r=this.dot(e)/t;return Math.acos(dt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let r=Math.cos(t),i=Math.sin(t),a=this.x-e.x,n=this.y-e.y;return this.x=a*r-n*i+e.x,this.y=a*i+n*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_r=class{constructor(e=0,t=0,r=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=i}static slerpFlat(e,t,r,i,a,n,s){let o=r[i+0],l=r[i+1],u=r[i+2],h=r[i+3],c=a[n+0],d=a[n+1],f=a[n+2],v=a[n+3];if(h!==v||o!==c||l!==d||u!==f){let _=o*c+l*d+u*f+h*v;_<0&&(c=-c,d=-d,f=-f,v=-v,_=-_);let g=1-s;if(_<.9995){let p=Math.acos(_),x=Math.sin(p);g=Math.sin(g*p)/x,s=Math.sin(s*p)/x,o=o*g+c*s,l=l*g+d*s,u=u*g+f*s,h=h*g+v*s}else{o=o*g+c*s,l=l*g+d*s,u=u*g+f*s,h=h*g+v*s;let p=1/Math.sqrt(o*o+l*l+u*u+h*h);o*=p,l*=p,u*=p,h*=p}}e[t]=o,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,r,i,a,n){let s=r[i],o=r[i+1],l=r[i+2],u=r[i+3],h=a[n],c=a[n+1],d=a[n+2],f=a[n+3];return e[t]=s*f+u*h+o*d-l*c,e[t+1]=o*f+u*c+l*h-s*d,e[t+2]=l*f+u*d+s*c-o*h,e[t+3]=u*f-s*h-o*c-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,i){return this._x=e,this._y=t,this._z=r,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let r=e._x,i=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(r/2),u=s(i/2),h=s(a/2),c=o(r/2),d=o(i/2),f=o(a/2);switch(n){case"XYZ":this._x=c*u*h+l*d*f,this._y=l*d*h-c*u*f,this._z=l*u*f+c*d*h,this._w=l*u*h-c*d*f;break;case"YXZ":this._x=c*u*h+l*d*f,this._y=l*d*h-c*u*f,this._z=l*u*f-c*d*h,this._w=l*u*h+c*d*f;break;case"ZXY":this._x=c*u*h-l*d*f,this._y=l*d*h+c*u*f,this._z=l*u*f+c*d*h,this._w=l*u*h-c*d*f;break;case"ZYX":this._x=c*u*h-l*d*f,this._y=l*d*h+c*u*f,this._z=l*u*f-c*d*h,this._w=l*u*h+c*d*f;break;case"YZX":this._x=c*u*h+l*d*f,this._y=l*d*h+c*u*f,this._z=l*u*f-c*d*h,this._w=l*u*h-c*d*f;break;case"XZY":this._x=c*u*h-l*d*f,this._y=l*d*h-c*u*f,this._z=l*u*f+c*d*h,this._w=l*u*h+c*d*f;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let r=t/2,i=Math.sin(r);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,r=t[0],i=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],u=t[6],h=t[10],c=r+s+h;if(c>0){let d=.5/Math.sqrt(c+1);this._w=.25/d,this._x=(u-o)*d,this._y=(a-l)*d,this._z=(n-i)*d}else if(r>s&&r>h){let d=2*Math.sqrt(1+r-s-h);this._w=(u-o)/d,this._x=.25*d,this._y=(i+n)/d,this._z=(a+l)/d}else if(s>h){let d=2*Math.sqrt(1+s-r-h);this._w=(a-l)/d,this._x=(i+n)/d,this._y=.25*d,this._z=(o+u)/d}else{let d=2*Math.sqrt(1+h-r-s);this._w=(n-i)/d,this._x=(a+l)/d,this._y=(o+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let r=this.angleTo(e);if(r===0)return this;let i=Math.min(1,t/r);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let r=e._x,i=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,u=t._w;return this._x=r*u+n*s+i*l-a*o,this._y=i*u+n*o+a*s-r*l,this._z=a*u+n*l+r*o-i*s,this._w=n*u-r*s-i*o-a*l,this._onChangeCallback(),this}slerp(e,t){let r=e._x,i=e._y,a=e._z,n=e._w,s=this.dot(e);s<0&&(r=-r,i=-i,a=-a,n=-n,s=-s);let o=1-t;if(s<.9995){let l=Math.acos(s),u=Math.sin(l);o=Math.sin(o*l)/u,t=Math.sin(t*l)/u,this._x=this._x*o+r*t,this._y=this._y*o+i*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this._onChangeCallback()}else this._x=this._x*o+r*t,this._y=this._y*o+i*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),i=Math.sqrt(1-r),a=Math.sqrt(r);return this.set(i*Math.sin(e),i*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(eh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(eh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,r=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[3]*r+a[6]*i,this.y=a[1]*t+a[4]*r+a[7]*i,this.z=a[2]*t+a[5]*r+a[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,r=this.y,i=this.z,a=e.elements,n=1/(a[3]*t+a[7]*r+a[11]*i+a[15]);return this.x=(a[0]*t+a[4]*r+a[8]*i+a[12])*n,this.y=(a[1]*t+a[5]*r+a[9]*i+a[13])*n,this.z=(a[2]*t+a[6]*r+a[10]*i+a[14])*n,this}applyQuaternion(e){let t=this.x,r=this.y,i=this.z,a=e.x,n=e.y,s=e.z,o=e.w,l=2*(n*i-s*r),u=2*(s*t-a*i),h=2*(a*r-n*t);return this.x=t+o*l+n*h-s*u,this.y=r+o*u+s*l-a*h,this.z=i+o*h+a*u-n*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,r=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[4]*r+a[8]*i,this.y=a[1]*t+a[5]*r+a[9]*i,this.z=a[2]*t+a[6]*r+a[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(dt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let r=e.x,i=e.y,a=e.z,n=t.x,s=t.y,o=t.z;return this.x=i*o-a*s,this.y=a*n-r*o,this.z=r*s-i*n,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return ys.copy(this).projectOnVector(e),this.sub(ys)}reflect(e){return this.sub(ys.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let r=this.dot(e)/t;return Math.acos(dt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,r=this.y-e.y,i=this.z-e.z;return t*t+r*r+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){let i=Math.sin(t)*e;return this.x=i*Math.sin(r),this.y=Math.cos(t)*e,this.z=i*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ys=new F,eh=new _r,st=class{static{this.prototype.isMatrix3=!0}constructor(e,t,r,i,a,n,s,o,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,i,a,n,s,o,l)}set(e,t,r,i,a,n,s,o,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=s,u[3]=t,u[4]=a,u[5]=o,u[6]=r,u[7]=n,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let r=e.elements,i=t.elements,a=this.elements,n=r[0],s=r[3],o=r[6],l=r[1],u=r[4],h=r[7],c=r[2],d=r[5],f=r[8],v=i[0],_=i[3],g=i[6],p=i[1],x=i[4],E=i[7],M=i[2],w=i[5],T=i[8];return a[0]=n*v+s*p+o*M,a[3]=n*_+s*x+o*w,a[6]=n*g+s*E+o*T,a[1]=l*v+u*p+h*M,a[4]=l*_+u*x+h*w,a[7]=l*g+u*E+h*T,a[2]=c*v+d*p+f*M,a[5]=c*_+d*x+f*w,a[8]=c*g+d*E+f*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],r=e[1],i=e[2],a=e[3],n=e[4],s=e[5],o=e[6],l=e[7],u=e[8];return t*n*u-t*s*l-r*a*u+r*s*o+i*a*l-i*n*o}invert(){let e=this.elements,t=e[0],r=e[1],i=e[2],a=e[3],n=e[4],s=e[5],o=e[6],l=e[7],u=e[8],h=u*n-s*l,c=s*o-u*a,d=l*a-n*o,f=t*h+r*c+i*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return e[0]=h*v,e[1]=(i*l-u*r)*v,e[2]=(s*r-i*n)*v,e[3]=c*v,e[4]=(u*t-i*o)*v,e[5]=(i*a-s*t)*v,e[6]=d*v,e[7]=(r*o-l*t)*v,e[8]=(n*t-r*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,i,a,n,s){let o=Math.cos(a),l=Math.sin(a);return this.set(r*o,r*l,-r*(o*n+l*s)+n+e,-i*l,i*o,-i*(-l*n+o*s)+s+t,0,0,1),this}scale(e,t){return pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ss.makeScale(e,t)),this}rotate(e){return pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ss.makeRotation(-e)),this}translate(e,t){return pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ss.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,r=e.elements;for(let i=0;i<9;i++)if(t[i]!==r[i])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){let r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ss=new st,th=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rh=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hd(){let e={enabled:!0,workingColorSpace:Jn,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===Rt&&(a.r=mi(a.r),a.g=mi(a.g),a.b=mi(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Rt&&(a.r=ca(a.r),a.g=ca(a.g),a.b=ca(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Ai?Zn:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[s].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],r=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Jn]:{primaries:t,whitePoint:i,transfer:Zn,toXYZ:th,fromXYZ:rh,luminanceCoefficients:r,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:t,whitePoint:i,transfer:Rt,toXYZ:th,fromXYZ:rh,luminanceCoefficients:r,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),e}var Mt=Hd();function mi(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function ca(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var ji,Wd=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{ji===void 0&&(ji=Kn("canvas")),ji.width=e.width,ji.height=e.height;let i=ji.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),r=ji}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Kn("canvas");t.width=e.width,t.height=e.height;let r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);let i=r.getImageData(0,0,e.width,e.height),a=i.data;for(let n=0;n<a.length;n++)a[n]=mi(a[n]/255)*255;return r.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(mi(t[r]/255)*255):t[r]=mi(t[r]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xd=0,Jo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=_a(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let r={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let n=0,s=i.length;n<s;n++)i[n].isDataTexture?a.push(bs(i[n].image)):a.push(bs(i[n]))}else a=bs(i);r.url=a}return t||(e.images[this.uuid]=r),r}};function bs(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Wd.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}var qd=0,Es=new F,Sr=class Wn extends Wi{constructor(t=Wn.DEFAULT_IMAGE,r=Wn.DEFAULT_MAPPING,i=di,a=di,n=xr,s=da,o=$r,l=Tr,u=Wn.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=_a(),this.name="",this.source=new Jo(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Es).x}get height(){return this.source.getSize(Es).y}get depth(){return this.source.getSize(Es).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,r){this.updateRanges.push({start:t,count:r})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let r in t){let i=t[r];if(i===void 0){Qe(`Texture.setValues(): parameter '${r}' has value of undefined.`);continue}let a=this[r];if(a===void 0){Qe(`Texture.setValues(): property '${r}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[r]=i}}toJSON(t){let r=t===void 0||typeof t=="string";if(!r&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),r||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ga:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case ro:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ga:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case ro:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sr.DEFAULT_IMAGE=null;Sr.DEFAULT_MAPPING=pu;Sr.DEFAULT_ANISOTROPY=1;var zt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,r=0,i=1){this.x=e,this.y=t,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,i){return this.x=e,this.y=t,this.z=r,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,r=this.y,i=this.z,a=this.w,n=e.elements;return this.x=n[0]*t+n[4]*r+n[8]*i+n[12]*a,this.y=n[1]*t+n[5]*r+n[9]*i+n[13]*a,this.z=n[2]*t+n[6]*r+n[10]*i+n[14]*a,this.w=n[3]*t+n[7]*r+n[11]*i+n[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=dt(e.w,-1,1);this.w=2*Math.acos(t);let r=Math.sqrt(1-t*t);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/r,this.y=e.y/r,this.z=e.z/r),this}setAxisAngleFromRotationMatrix(e){let t,r,i,a,n=e.elements,s=n[0],o=n[4],l=n[8],u=n[1],h=n[5],c=n[9],d=n[2],f=n[6],v=n[10];if(Math.abs(o-u)<.01&&Math.abs(l-d)<.01&&Math.abs(c-f)<.01){if(Math.abs(o+u)<.1&&Math.abs(l+d)<.1&&Math.abs(c+f)<.1&&Math.abs(s+h+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(s+1)/2,p=(h+1)/2,x=(v+1)/2,E=(o+u)/4,M=(l+d)/4,w=(c+f)/4;return g>p&&g>x?g<.01?(r=0,i=.707106781,a=.707106781):(r=Math.sqrt(g),i=E/r,a=M/r):p>x?p<.01?(r=.707106781,i=0,a=.707106781):(i=Math.sqrt(p),r=E/i,a=w/i):x<.01?(r=.707106781,i=.707106781,a=0):(a=Math.sqrt(x),r=M/a,i=w/a),this.set(r,i,a,t),this}let _=Math.sqrt((f-c)*(f-c)+(l-d)*(l-d)+(u-o)*(u-o));return Math.abs(_)<.001&&(_=1),this.x=(f-c)/_,this.y=(l-d)/_,this.z=(u-o)/_,this.w=Math.acos((s+h+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(dt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jd=class extends Wi{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xr,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t),this.textures=[];let i=r.count;for(let a=0;a<i;a++)this.textures[a]=new Sr({width:e,height:t,depth:r.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xr,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let a=0,n=this.textures.length;a<n;a++){let s=this.textures[a],o=s.images?s.images[0]:s.image;o.width=e,o.height=t,o.depth=r,s.isData3DTexture!==!0&&(s.isArrayTexture=o.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=r),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Jo(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dr=class extends jd{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}},Tu=class extends Sr{constructor(e=null,t=1,r=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:i},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Yd=class extends Sr{constructor(e=null,t=1,r=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:i},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},It=class wu{static{this.prototype.isMatrix4=!0}constructor(t,r,i,a,n,s,o,l,u,h,c,d,f,v,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,r,i,a,n,s,o,l,u,h,c,d,f,v,_,g)}set(t,r,i,a,n,s,o,l,u,h,c,d,f,v,_,g){let p=this.elements;return p[0]=t,p[4]=r,p[8]=i,p[12]=a,p[1]=n,p[5]=s,p[9]=o,p[13]=l,p[2]=u,p[6]=h,p[10]=c,p[14]=d,p[3]=f,p[7]=v,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wu().fromArray(this.elements)}copy(t){let r=this.elements,i=t.elements;return r[0]=i[0],r[1]=i[1],r[2]=i[2],r[3]=i[3],r[4]=i[4],r[5]=i[5],r[6]=i[6],r[7]=i[7],r[8]=i[8],r[9]=i[9],r[10]=i[10],r[11]=i[11],r[12]=i[12],r[13]=i[13],r[14]=i[14],r[15]=i[15],this}copyPosition(t){let r=this.elements,i=t.elements;return r[12]=i[12],r[13]=i[13],r[14]=i[14],this}setFromMatrix3(t){let r=t.elements;return this.set(r[0],r[3],r[6],0,r[1],r[4],r[7],0,r[2],r[5],r[8],0,0,0,0,1),this}extractBasis(t,r,i){return this.determinantAffine()===0?(t.set(1,0,0),r.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),r.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,r,i){return this.set(t.x,r.x,i.x,0,t.y,r.y,i.y,0,t.z,r.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let r=this.elements,i=t.elements,a=1/Yi.setFromMatrixColumn(t,0).length(),n=1/Yi.setFromMatrixColumn(t,1).length(),s=1/Yi.setFromMatrixColumn(t,2).length();return r[0]=i[0]*a,r[1]=i[1]*a,r[2]=i[2]*a,r[3]=0,r[4]=i[4]*n,r[5]=i[5]*n,r[6]=i[6]*n,r[7]=0,r[8]=i[8]*s,r[9]=i[9]*s,r[10]=i[10]*s,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromEuler(t){let r=this.elements,i=t.x,a=t.y,n=t.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(a),u=Math.sin(a),h=Math.cos(n),c=Math.sin(n);if(t.order==="XYZ"){let d=s*h,f=s*c,v=o*h,_=o*c;r[0]=l*h,r[4]=-l*c,r[8]=u,r[1]=f+v*u,r[5]=d-_*u,r[9]=-o*l,r[2]=_-d*u,r[6]=v+f*u,r[10]=s*l}else if(t.order==="YXZ"){let d=l*h,f=l*c,v=u*h,_=u*c;r[0]=d+_*o,r[4]=v*o-f,r[8]=s*u,r[1]=s*c,r[5]=s*h,r[9]=-o,r[2]=f*o-v,r[6]=_+d*o,r[10]=s*l}else if(t.order==="ZXY"){let d=l*h,f=l*c,v=u*h,_=u*c;r[0]=d-_*o,r[4]=-s*c,r[8]=v+f*o,r[1]=f+v*o,r[5]=s*h,r[9]=_-d*o,r[2]=-s*u,r[6]=o,r[10]=s*l}else if(t.order==="ZYX"){let d=s*h,f=s*c,v=o*h,_=o*c;r[0]=l*h,r[4]=v*u-f,r[8]=d*u+_,r[1]=l*c,r[5]=_*u+d,r[9]=f*u-v,r[2]=-u,r[6]=o*l,r[10]=s*l}else if(t.order==="YZX"){let d=s*l,f=s*u,v=o*l,_=o*u;r[0]=l*h,r[4]=_-d*c,r[8]=v*c+f,r[1]=c,r[5]=s*h,r[9]=-o*h,r[2]=-u*h,r[6]=f*c+v,r[10]=d-_*c}else if(t.order==="XZY"){let d=s*l,f=s*u,v=o*l,_=o*u;r[0]=l*h,r[4]=-c,r[8]=u*h,r[1]=d*c+_,r[5]=s*h,r[9]=f*c-v,r[2]=v*c-f,r[6]=o*h,r[10]=_*c+d}return r[3]=0,r[7]=0,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jd,t,Zd)}lookAt(t,r,i){let a=this.elements;return br.subVectors(t,r),br.lengthSq()===0&&(br.z=1),br.normalize(),Si.crossVectors(i,br),Si.lengthSq()===0&&(Math.abs(i.z)===1?br.x+=1e-4:br.z+=1e-4,br.normalize(),Si.crossVectors(i,br)),Si.normalize(),ln.crossVectors(br,Si),a[0]=Si.x,a[4]=ln.x,a[8]=br.x,a[1]=Si.y,a[5]=ln.y,a[9]=br.y,a[2]=Si.z,a[6]=ln.z,a[10]=br.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,r){let i=t.elements,a=r.elements,n=this.elements,s=i[0],o=i[4],l=i[8],u=i[12],h=i[1],c=i[5],d=i[9],f=i[13],v=i[2],_=i[6],g=i[10],p=i[14],x=i[3],E=i[7],M=i[11],w=i[15],T=a[0],m=a[4],y=a[8],R=a[12],L=a[1],N=a[5],B=a[9],I=a[13],z=a[2],V=a[6],K=a[10],W=a[14],$=a[3],j=a[7],Y=a[11],Re=a[15];return n[0]=s*T+o*L+l*z+u*$,n[4]=s*m+o*N+l*V+u*j,n[8]=s*y+o*B+l*K+u*Y,n[12]=s*R+o*I+l*W+u*Re,n[1]=h*T+c*L+d*z+f*$,n[5]=h*m+c*N+d*V+f*j,n[9]=h*y+c*B+d*K+f*Y,n[13]=h*R+c*I+d*W+f*Re,n[2]=v*T+_*L+g*z+p*$,n[6]=v*m+_*N+g*V+p*j,n[10]=v*y+_*B+g*K+p*Y,n[14]=v*R+_*I+g*W+p*Re,n[3]=x*T+E*L+M*z+w*$,n[7]=x*m+E*N+M*V+w*j,n[11]=x*y+E*B+M*K+w*Y,n[15]=x*R+E*I+M*W+w*Re,this}multiplyScalar(t){let r=this.elements;return r[0]*=t,r[4]*=t,r[8]*=t,r[12]*=t,r[1]*=t,r[5]*=t,r[9]*=t,r[13]*=t,r[2]*=t,r[6]*=t,r[10]*=t,r[14]*=t,r[3]*=t,r[7]*=t,r[11]*=t,r[15]*=t,this}determinant(){let t=this.elements,r=t[0],i=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],u=t[13],h=t[2],c=t[6],d=t[10],f=t[14],v=t[3],_=t[7],g=t[11],p=t[15],x=l*f-u*d,E=o*f-u*c,M=o*d-l*c,w=s*f-u*h,T=s*d-l*h,m=s*c-o*h;return r*(_*x-g*E+p*M)-i*(v*x-g*w+p*T)+a*(v*E-_*w+p*m)-n*(v*M-_*T+g*m)}determinantAffine(){let t=this.elements,r=t[0],i=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],u=t[6],h=t[10];return r*(s*h-o*u)-i*(n*h-o*l)+a*(n*u-s*l)}transpose(){let t=this.elements,r;return r=t[1],t[1]=t[4],t[4]=r,r=t[2],t[2]=t[8],t[8]=r,r=t[6],t[6]=t[9],t[9]=r,r=t[3],t[3]=t[12],t[12]=r,r=t[7],t[7]=t[13],t[13]=r,r=t[11],t[11]=t[14],t[14]=r,this}setPosition(t,r,i){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=r,a[14]=i),this}invert(){let t=this.elements,r=t[0],i=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],u=t[7],h=t[8],c=t[9],d=t[10],f=t[11],v=t[12],_=t[13],g=t[14],p=t[15],x=r*o-i*s,E=r*l-a*s,M=r*u-n*s,w=i*l-a*o,T=i*u-n*o,m=a*u-n*l,y=h*_-c*v,R=h*g-d*v,L=h*p-f*v,N=c*g-d*_,B=c*p-f*_,I=d*p-f*g,z=x*I-E*B+M*N+w*L-T*R+m*y;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/z;return t[0]=(o*I-l*B+u*N)*V,t[1]=(a*B-i*I-n*N)*V,t[2]=(_*m-g*T+p*w)*V,t[3]=(d*T-c*m-f*w)*V,t[4]=(l*L-s*I-u*R)*V,t[5]=(r*I-a*L+n*R)*V,t[6]=(g*M-v*m-p*E)*V,t[7]=(h*m-d*M+f*E)*V,t[8]=(s*B-o*L+u*y)*V,t[9]=(i*L-r*B-n*y)*V,t[10]=(v*T-_*M+p*x)*V,t[11]=(c*M-h*T-f*x)*V,t[12]=(o*R-s*N-l*y)*V,t[13]=(r*N-i*R+a*y)*V,t[14]=(_*E-v*w-g*x)*V,t[15]=(h*w-c*E+d*x)*V,this}scale(t){let r=this.elements,i=t.x,a=t.y,n=t.z;return r[0]*=i,r[4]*=a,r[8]*=n,r[1]*=i,r[5]*=a,r[9]*=n,r[2]*=i,r[6]*=a,r[10]*=n,r[3]*=i,r[7]*=a,r[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,r=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(r,i,a))}makeTranslation(t,r,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,r,0,0,1,i,0,0,0,1),this}makeRotationX(t){let r=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,r,-i,0,0,i,r,0,0,0,0,1),this}makeRotationY(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,0,i,0,0,1,0,0,-i,0,r,0,0,0,0,1),this}makeRotationZ(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,-i,0,0,i,r,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,r){let i=Math.cos(r),a=Math.sin(r),n=1-i,s=t.x,o=t.y,l=t.z,u=n*s,h=n*o;return this.set(u*s+i,u*o-a*l,u*l+a*o,0,u*o+a*l,h*o+i,h*l-a*s,0,u*l-a*o,h*l+a*s,n*l*l+i,0,0,0,0,1),this}makeScale(t,r,i){return this.set(t,0,0,0,0,r,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,r,i,a,n,s){return this.set(1,i,n,0,t,1,s,0,r,a,1,0,0,0,0,1),this}compose(t,r,i){let a=this.elements,n=r._x,s=r._y,o=r._z,l=r._w,u=n+n,h=s+s,c=o+o,d=n*u,f=n*h,v=n*c,_=s*h,g=s*c,p=o*c,x=l*u,E=l*h,M=l*c,w=i.x,T=i.y,m=i.z;return a[0]=(1-(_+p))*w,a[1]=(f+M)*w,a[2]=(v-E)*w,a[3]=0,a[4]=(f-M)*T,a[5]=(1-(d+p))*T,a[6]=(g+x)*T,a[7]=0,a[8]=(v+E)*m,a[9]=(g-x)*m,a[10]=(1-(d+_))*m,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,r,i){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let n=this.determinantAffine();if(n===0)return i.set(1,1,1),r.identity(),this;let s=Yi.set(a[0],a[1],a[2]).length(),o=Yi.set(a[4],a[5],a[6]).length(),l=Yi.set(a[8],a[9],a[10]).length();n<0&&(s=-s),Vr.copy(this);let u=1/s,h=1/o,c=1/l;return Vr.elements[0]*=u,Vr.elements[1]*=u,Vr.elements[2]*=u,Vr.elements[4]*=h,Vr.elements[5]*=h,Vr.elements[6]*=h,Vr.elements[8]*=c,Vr.elements[9]*=c,Vr.elements[10]*=c,r.setFromRotationMatrix(Vr),i.x=s,i.y=o,i.z=l,this}makePerspective(t,r,i,a,n,s,o=Xr,l=!1){let u=this.elements,h=2*n/(r-t),c=2*n/(i-a),d=(r+t)/(r-t),f=(i+a)/(i-a),v,_;if(l)v=n/(s-n),_=s*n/(s-n);else if(o===Xr)v=-(s+n)/(s-n),_=-2*s*n/(s-n);else if(o===Wa)v=-s/(s-n),_=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=h,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=c,u[9]=f,u[13]=0,u[2]=0,u[6]=0,u[10]=v,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,r,i,a,n,s,o=Xr,l=!1){let u=this.elements,h=2/(r-t),c=2/(i-a),d=-(r+t)/(r-t),f=-(i+a)/(i-a),v,_;if(l)v=1/(s-n),_=s/(s-n);else if(o===Xr)v=-2/(s-n),_=-(s+n)/(s-n);else if(o===Wa)v=-1/(s-n),_=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=h,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=c,u[9]=0,u[13]=f,u[2]=0,u[6]=0,u[10]=v,u[14]=_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let r=this.elements,i=t.elements;for(let a=0;a<16;a++)if(r[a]!==i[a])return!1;return!0}fromArray(t,r=0){for(let i=0;i<16;i++)this.elements[i]=t[i+r];return this}toArray(t=[],r=0){let i=this.elements;return t[r]=i[0],t[r+1]=i[1],t[r+2]=i[2],t[r+3]=i[3],t[r+4]=i[4],t[r+5]=i[5],t[r+6]=i[6],t[r+7]=i[7],t[r+8]=i[8],t[r+9]=i[9],t[r+10]=i[10],t[r+11]=i[11],t[r+12]=i[12],t[r+13]=i[13],t[r+14]=i[14],t[r+15]=i[15],t}},Yi=new F,Vr=new It,Jd=new F(0,0,0),Zd=new F(1,1,1),Si=new F,ln=new F,br=new F,ih=new It,ah=new _r,wr=class Au{constructor(t=0,r=0,i=0,a=Au.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=r,this._z=i,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,r,i,a=this._order){return this._x=t,this._y=r,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,r=this._order,i=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],u=a[5],h=a[9],c=a[2],d=a[6],f=a[10];switch(r){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-c,n),this._z=0);break;case"ZXY":this._x=Math.asin(dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-c,f),this._z=Math.atan2(-s,u)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,u));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-c,n)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-dt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+r)}return this._order=r,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,r,i){return ih.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ih,r,i)}setFromVector3(t,r=this._order){return this.set(t.x,t.y,t.z,r)}reorder(t){return ah.setFromEuler(this),this.setFromQuaternion(ah,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],r=0){return t[r]=this._x,t[r+1]=this._y,t[r+2]=this._z,t[r+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wr.DEFAULT_ORDER="XYZ";var Ru=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Kd=0,nh=new F,Ji=new _r,si=new It,hn=new F,Ca=new F,$d=new F,Qd=new _r,sh=new F(1,0,0),oh=new F(0,1,0),lh=new F(0,0,1),hh={type:"added"},ep={type:"removed"},Zi={type:"childadded",child:null},Ts={type:"childremoved",child:null},ws=!0,As=!0,ei=class Cu extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=_a(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Cu.DEFAULT_UP.clone();let t=new F,r=new wr,i=new _r,a=new F(1,1,1);function n(){i.setFromEuler(r,!1)}function s(){r.setFromQuaternion(i,void 0,!1)}r._onChange(n),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:r},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new It},normalMatrix:{value:new st}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=ws,this.matrixWorldAutoUpdate=As,this.matrixWorldNeedsUpdate=!1,this.layers=new Ru,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,r){this.quaternion.setFromAxisAngle(t,r)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,r){return Ji.setFromAxisAngle(t,r),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(t,r){return Ji.setFromAxisAngle(t,r),this.quaternion.premultiply(Ji),this}rotateX(t){return this.rotateOnAxis(sh,t)}rotateY(t){return this.rotateOnAxis(oh,t)}rotateZ(t){return this.rotateOnAxis(lh,t)}translateOnAxis(t,r){return nh.copy(t).applyQuaternion(this.quaternion),this.position.add(nh.multiplyScalar(r)),this}translateX(t){return this.translateOnAxis(sh,t)}translateY(t){return this.translateOnAxis(oh,t)}translateZ(t){return this.translateOnAxis(lh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,r,i){t.isVector3?hn.copy(t):hn.set(t,r,i);let a=this.parent;this.updateWorldMatrix(!0,!1),Ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(Ca,hn,this.up):si.lookAt(hn,Ca,this.up),this.quaternion.setFromRotationMatrix(si),a&&(si.extractRotation(a.matrixWorld),Ji.setFromRotationMatrix(si),this.quaternion.premultiply(Ji.invert()))}add(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.add(arguments[r]);return this}return t===this?(Ke("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hh),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let r=this.children.indexOf(t);return r!==-1&&(t.parent=null,this.children.splice(r,1),t.dispatchEvent(ep),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hh),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,r){if(this[t]===r)return this;for(let i=0,a=this.children.length;i<a;i++){let n=this.children[i].getObjectByProperty(t,r);if(n!==void 0)return n}}getObjectsByProperty(t,r,i=[]){this[t]===r&&i.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,r,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,t,$d),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,Qd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let r=this.matrixWorld.elements;return t.set(r[8],r[9],r[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].traverseVisible(t)}traverseAncestors(t){let r=this.parent;r!==null&&(t(r),r.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let r=t.x,i=t.y,a=t.z,n=this.matrix.elements;n[12]+=r-n[0]*r-n[4]*i-n[8]*a,n[13]+=i-n[1]*r-n[5]*i-n[9]*a,n[14]+=a-n[2]*r-n[6]*i-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].updateMatrixWorld(t)}updateWorldMatrix(t,r,i=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),r===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let r=t===void 0||typeof t=="string",i={};r&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){let c=l[u];n(t.shapes,c)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(r){let o=s(t.geometries),l=s(t.materials),u=s(t.textures),h=s(t.images),c=s(t.shapes),d=s(t.skeletons),f=s(t.animations),v=s(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),h.length>0&&(i.images=h),c.length>0&&(i.shapes=c),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),v.length>0&&(i.nodes=v)}return i.object=a,i;function s(o){let l=[];for(let u in o){let h=o[u];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,r=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),r===!0)for(let i=0;i<t.children.length;i++){let a=t.children[i];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ws}static set DEFAULT_MATRIX_AUTO_UPDATE(t){pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ws=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),As}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),As=t}};ei.DEFAULT_UP=new F(0,1,0);var gr=class extends ei{constructor(){super(),this.isGroup=!0,this.type="Group"}},tp={type:"move"},Rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let i=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let v of e.hand.values()){let _=t.getJointPose(v,r),g=this._getHandJoint(l,v);_!==null&&(g.matrix.fromArray(_.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=_.radius),g.visible=_!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],c=u.position.distanceTo(h.position),d=.02,f=.005;l.inputState.pinching&&c>d+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&c<=d-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,r),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(i=t.getPose(e.targetRaySpace,r),i===null&&a!==null&&(i=a),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(tp)))}return s!==null&&(s.visible=i!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let r=new gr;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}},Pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gr={h:0,s:0,l:0},Ii={h:0,s:0,l:0};function Cs(e,t,r){return r<0&&(r+=1),r>1&&(r-=1),r<1/6?e+(t-e)*6*r:r<1/2?t:r<2/3?e+(t-e)*6*(2/3-r):e}var ft=class{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,r,i=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=r,Mt.colorSpaceToWorking(this,i),this}setHSL(e,t,r,i=Mt.workingColorSpace){if(e=kd(e,1),t=dt(t,0,1),r=dt(r,0,1),t===0)this.r=this.g=this.b=r;else{let a=r<=.5?r*(1+t):r+t-r*t,n=2*r-a;this.r=Cs(n,a,e+1/3),this.g=Cs(n,a,e),this.b=Cs(n,a,e-1/3)}return Mt.colorSpaceToWorking(this,i),this}setStyle(e,t=$t){function r(a){a!==void 0&&parseFloat(a)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=i[1],s=i[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return r(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return r(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return r(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=i[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){let r=Pu[e.toLowerCase()];return r!==void 0?this.setHex(r,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}copyLinearToSRGB(e){return this.r=ca(e.r),this.g=ca(e.g),this.b=ca(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return Mt.workingToColorSpace(or.copy(this),e),Math.round(dt(or.r*255,0,255))*65536+Math.round(dt(or.g*255,0,255))*256+Math.round(dt(or.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(or.copy(this),t);let r=or.r,i=or.g,a=or.b,n=Math.max(r,i,a),s=Math.min(r,i,a),o,l,u=(s+n)/2;if(s===n)o=0,l=0;else{let h=n-s;switch(l=u<=.5?h/(n+s):h/(2-n-s),n){case r:o=(i-a)/h+(i<a?6:0);break;case i:o=(a-r)/h+2;break;case a:o=(r-i)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=u,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(or.copy(this),t),e.r=or.r,e.g=or.g,e.b=or.b,e}getStyle(e=$t){Mt.workingToColorSpace(or.copy(this),e);let t=or.r,r=or.g,i=or.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(i*255)})`}offsetHSL(e,t,r){return this.getHSL(Gr),this.setHSL(Gr.h+e,Gr.s+t,Gr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Gr),e.getHSL(Ii),Gr.s===0&&(Gr.h=Ii.h),Ii.s===0&&(Ii.h=Gr.h);let r=xs(Gr.h,Ii.h,t),i=xs(Gr.s,Ii.s,t),a=xs(Gr.l,Ii.l,t);return this.setHSL(r,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,r=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*r+a[6]*i,this.g=a[1]*t+a[4]*r+a[7]*i,this.b=a[2]*t+a[5]*r+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},or=new ft;ft.NAMES=Pu;var ts=class extends ei{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wr,this.environmentIntensity=1,this.environmentRotation=new wr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hr=new F,oi=new F,Ps=new F,li=new F,Ki=new F,$i=new F,uh=new F,Ls=new F,Ns=new F,Ds=new F,Us=new zt,Is=new zt,Os=new zt,ch=class oa{constructor(t=new F,r=new F,i=new F){this.a=t,this.b=r,this.c=i}static getNormal(t,r,i,a){a.subVectors(i,r),Hr.subVectors(t,r),a.cross(Hr);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,r,i,a,n){Hr.subVectors(a,r),oi.subVectors(i,r),Ps.subVectors(t,r);let s=Hr.dot(Hr),o=Hr.dot(oi),l=Hr.dot(Ps),u=oi.dot(oi),h=oi.dot(Ps),c=s*u-o*o;if(c===0)return n.set(0,0,0),null;let d=1/c,f=(u*l-o*h)*d,v=(s*h-o*l)*d;return n.set(1-f-v,v,f)}static containsPoint(t,r,i,a){return this.getBarycoord(t,r,i,a,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(t,r,i,a,n,s,o,l){return this.getBarycoord(t,r,i,a,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,li.x),l.addScaledVector(s,li.y),l.addScaledVector(o,li.z),l)}static getInterpolatedAttribute(t,r,i,a,n,s){return Us.setScalar(0),Is.setScalar(0),Os.setScalar(0),Us.fromBufferAttribute(t,r),Is.fromBufferAttribute(t,i),Os.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(Us,n.x),s.addScaledVector(Is,n.y),s.addScaledVector(Os,n.z),s}static isFrontFacing(t,r,i,a){return Hr.subVectors(i,r),oi.subVectors(t,r),Hr.cross(oi).dot(a)<0}set(t,r,i){return this.a.copy(t),this.b.copy(r),this.c.copy(i),this}setFromPointsAndIndices(t,r,i,a){return this.a.copy(t[r]),this.b.copy(t[i]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,r,i,a){return this.a.fromBufferAttribute(t,r),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hr.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Hr.cross(oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return oa.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,r){return oa.getBarycoord(t,this.a,this.b,this.c,r)}getInterpolation(t,r,i,a,n){return oa.getInterpolation(t,this.a,this.b,this.c,r,i,a,n)}containsPoint(t){return oa.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return oa.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,r){let i=this.a,a=this.b,n=this.c,s,o;Ki.subVectors(a,i),$i.subVectors(n,i),Ls.subVectors(t,i);let l=Ki.dot(Ls),u=$i.dot(Ls);if(l<=0&&u<=0)return r.copy(i);Ns.subVectors(t,a);let h=Ki.dot(Ns),c=$i.dot(Ns);if(h>=0&&c<=h)return r.copy(a);let d=l*c-h*u;if(d<=0&&l>=0&&h<=0&&l-h>0)return s=l/(l-h),r.copy(i).addScaledVector(Ki,s);Ds.subVectors(t,n);let f=Ki.dot(Ds),v=$i.dot(Ds);if(v>=0&&f<=v)return r.copy(n);let _=f*u-l*v;if(_<=0&&u>=0&&v<=0)return o=u/(u-v),r.copy(i).addScaledVector($i,o);let g=h*v-f*c;if(g<=0&&c-h>=0&&f-v>=0)return uh.subVectors(n,a),o=(c-h)/(c-h+(f-v)),r.copy(a).addScaledVector(uh,o);let p=1/(g+_+d);return s=_*p,o=d*p,r.copy(i).addScaledVector(Ki,s).addScaledVector($i,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ci=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Wr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Wr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let r=Wr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let r=e.geometry;if(r!==void 0){let a=r.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,Wr):Wr.fromBufferAttribute(a,n),Wr.applyMatrix4(e.matrixWorld),this.expandByPoint(Wr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),un.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),un.copy(r.boundingBox)),un.applyMatrix4(e.matrixWorld),this.union(un)}let i=e.children;for(let a=0,n=i.length;a<n;a++)this.expandByObject(i[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Wr),Wr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Pa),cn.subVectors(this.max,Pa),Qi.subVectors(e.a,Pa),ea.subVectors(e.b,Pa),ta.subVectors(e.c,Pa),!Fs(rp,Qi,ea,ta,cn)))return!1;bi.subVectors(ea,Qi),Ei.subVectors(ta,ea),Oi.subVectors(Qi,ta);let t=[0,-bi.z,bi.y,0,-Ei.z,Ei.y,0,-Oi.z,Oi.y,bi.z,0,-bi.x,Ei.z,0,-Ei.x,Oi.z,0,-Oi.x,-bi.y,bi.x,0,-Ei.y,Ei.x,0,-Oi.y,Oi.x,0];return Fs(t,Qi,ea,ta,cn)?(dn.crossVectors(bi,Ei),t=[dn.x,dn.y,dn.z],Fs(t,Qi,ea,ta,cn)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hi=[new F,new F,new F,new F,new F,new F,new F,new F],Wr=new F,un=new Ci,Qi=new F,ea=new F,ta=new F,bi=new F,Ei=new F,Oi=new F,Pa=new F,cn=new F,dn=new F,Fi=new F,rp=[1,0,0,0,1,0,0,0,1];function Fs(e,t,r,i,a){for(let n=0,s=e.length-3;n<=s;n+=3){Fi.fromArray(e,n);let o=a.x*Math.abs(Fi.x)+a.y*Math.abs(Fi.y)+a.z*Math.abs(Fi.z),l=t.dot(Fi),u=r.dot(Fi),h=i.dot(Fi);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>o)return!1}return!0}var Yt=new F,pn=new pe,ip=0,Xt=class extends Wi{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ip++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Dd,this.updateRanges=[],this.gpuType=Nr,this.version=0,this._normalizationScale=e!==void 0?Yo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[r+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXY(t,pn.x,pn.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=i,this}setXYZW(e,t,r,i,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gd(e,this.array)}},Zo=class extends Xt{constructor(e,t,r){super(new Uint16Array(e),t,r)}},Ko=class extends Xt{constructor(e,t,r){super(new Uint32Array(e),t,r)}},Lt=class extends Xt{constructor(e,t,r){super(new Float32Array(e),t,r)}},ap=new Ci,La=new F,Bs=new F,$o=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let r=this.center;t!==void 0?r.copy(t):ap.setFromPoints(e).getCenter(r);let i=0;for(let a=0,n=e.length;a<n;a++)i=Math.max(i,r.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;La.subVectors(e,this.center);let t=La.lengthSq();if(t>this.radius*this.radius){let r=Math.sqrt(t),i=(r-this.radius)*.5;this.center.addScaledVector(La,i/r),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(La.copy(e.center).add(Bs)),this.expandByPoint(La.copy(e.center).sub(Bs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},np=0,Cr=new It,zs=new ei,ra=new F,Er=new Ci,Na=new Ci,Yr=new F,fn=new F,mn=new F,Qt=class Lu extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=_a(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ud(t)?Ko:Zo)(t,1):this.index=t,this}setIndirect(t,r=0){return this.indirect=t,this.indirectOffset=r,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,r){return this.attributes[t]=r,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,r,i=0){this.groups.push({start:t,count:r,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,r){this.drawRange.start=t,this.drawRange.count=r}applyMatrix4(t){let r=this.attributes.position;r!==void 0&&(r.applyMatrix4(t),r.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let n=new st().getNormalMatrix(t);i.applyNormalMatrix(n),i.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Cr.makeRotationFromQuaternion(t),this.applyMatrix4(Cr),this}rotateX(t){return Cr.makeRotationX(t),this.applyMatrix4(Cr),this}rotateY(t){return Cr.makeRotationY(t),this.applyMatrix4(Cr),this}rotateZ(t){return Cr.makeRotationZ(t),this.applyMatrix4(Cr),this}translate(t,r,i){return Cr.makeTranslation(t,r,i),this.applyMatrix4(Cr),this}scale(t,r,i){return Cr.makeScale(t,r,i),this.applyMatrix4(Cr),this}lookAt(t){return zs.lookAt(t),zs.updateMatrix(),this.applyMatrix4(zs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ra).negate(),this.translate(ra.x,ra.y,ra.z),this}setFromPoints(t){let r=this.getAttribute("position");if(r===void 0){let i=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Lt(i,3))}else{let i=Math.min(t.length,r.count);for(let a=0;a<i;a++){let n=t[a];r.setXYZ(a,n.x,n.y,n.z||0)}t.length>r.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),r.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),r)for(let i=0,a=r.length;i<a;i++){let n=r[i];Er.setFromBufferAttribute(n),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Er.min),mn.addVectors(this.boundingBox.max,Er.max),this.boundingBox.expandByPoint(fn),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(Er.min),this.boundingBox.expandByPoint(Er.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $o);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(Er.setFromBufferAttribute(t),r)for(let n=0,s=r.length;n<s;n++){let o=r[n];Na.setFromBufferAttribute(o),this.morphTargetsRelative?(fn.addVectors(Er.min,Na.min),mn.addVectors(Er.max,Na.max),Er.expandByPoint(fn),Er.expandByPoint(mn)):(Er.expandByPoint(Na.min),Er.expandByPoint(Na.max))}Er.getCenter(i);let a=0;for(let n=0,s=t.count;n<s;n++)Yr.fromBufferAttribute(t,n),a=Math.max(a,i.distanceToSquared(Yr));if(r)for(let n=0,s=r.length;n<s;n++){let o=r[n],l=this.morphTargetsRelative;for(let u=0,h=o.count;u<h;u++)Yr.fromBufferAttribute(o,u),l&&(ra.fromBufferAttribute(t,u),Yr.add(ra)),a=Math.max(a,i.distanceToSquared(Yr))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,r=this.attributes;if(t===null||r.position===void 0||r.normal===void 0||r.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=r.position,a=r.normal,n=r.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new Xt(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));let o=[],l=[],u=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new F,l[R]=new F;let h=new F,c=new F,d=new F,f=new pe,v=new pe,_=new pe,g=new F,p=new F;function x(R,L,N){u[R]=u[L]=u[N]=1,h.fromBufferAttribute(i,R),c.fromBufferAttribute(i,L),d.fromBufferAttribute(i,N),f.fromBufferAttribute(n,R),v.fromBufferAttribute(n,L),_.fromBufferAttribute(n,N),c.sub(h),d.sub(h),v.sub(f),_.sub(f);let B=1/(v.x*_.y-_.x*v.y);isFinite(B)&&(g.copy(c).multiplyScalar(_.y).addScaledVector(d,-v.y).multiplyScalar(B),p.copy(d).multiplyScalar(v.x).addScaledVector(c,-_.x).multiplyScalar(B),o[R].add(g),o[L].add(g),o[N].add(g),l[R].add(p),l[L].add(p),l[N].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let R=0,L=E.length;R<L;++R){let N=E[R],B=N.start,I=N.count;for(let z=B,V=Math.min(t.count,B+I);z<V;z+=3)x(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let M=new F,w=new F,T=new F,m=new F;function y(R){T.fromBufferAttribute(a,R),m.copy(T);let L=o[R];M.copy(L),M.sub(T.multiplyScalar(T.dot(L))).normalize(),M.lengthSq()===0&&(Math.abs(m.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(m,M).normalize()),w.crossVectors(m,L);let N=w.dot(l[R])<0?-1:1;s.setXYZW(R,M.x,M.y,M.z,N)}for(let R=0,L=i.count;R<L;++R)u[R]&&y(R);this._transformed=!0}computeVertexNormals(){let t=this.index,r=this.getAttribute("position");if(r!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==r.count)i=new Xt(new Float32Array(r.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let a=new F,n=new F,s=new F,o=new F,l=new F,u=new F,h=new F,c=new F;if(t)for(let d=0,f=t.count;d<f;d+=3){let v=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);a.fromBufferAttribute(r,v),n.fromBufferAttribute(r,_),s.fromBufferAttribute(r,g),h.subVectors(s,n),c.subVectors(a,n),h.cross(c),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,_),u.fromBufferAttribute(i,g),o.add(h),l.add(h),u.add(h),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,u.x,u.y,u.z)}else for(let d=0,f=r.count;d<f;d+=3)a.fromBufferAttribute(r,d+0),n.fromBufferAttribute(r,d+1),s.fromBufferAttribute(r,d+2),h.subVectors(s,n),c.subVectors(a,n),h.cross(c),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let r=0,i=t.count;r<i;r++)Yr.fromBufferAttribute(t,r),Yr.normalize(),t.setXYZ(r,Yr.x,Yr.y,Yr.z)}toNonIndexed(){function t(o,l){let u=o.array,h=o.itemSize,c=o.normalized,d=new u.constructor(l.length*h),f=0,v=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)d[v++]=u[f++]}return new Xt(d,h,c)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let r=new Lu,i=this.index.array,a=this.attributes;for(let o in a){let l=a[o],u=t(l,i);r.setAttribute(o,u)}let n=this.morphAttributes;for(let o in n){let l=[],u=n[o];for(let h=0,c=u.length;h<c;h++){let d=u[h],f=t(d,i);l.push(f)}r.morphAttributes[o]=l}r.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let u=s[o];r.addGroup(u.start,u.count,u.materialIndex)}return r}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};let r=this.index;r!==null&&(t.data.index={type:r.array.constructor.name,array:Array.prototype.slice.call(r.array)});let i=this.attributes;for(let l in i){let u=i[l];t.data.attributes[l]=u.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],h=[];for(let c=0,d=u.length;c<d;c++){let f=u[c];h.push(f.toJSON(t.data))}h.length>0&&(a[l]=h,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let r={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let a=t.attributes;for(let u in a){let h=a[u];this.setAttribute(u,h.clone(r))}let n=t.morphAttributes;for(let u in n){let h=[],c=n[u];for(let d=0,f=c.length;d<f;d++)h.push(c[d].clone(r));this.morphAttributes[u]=h}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let u=0,h=s.length;u<h;u++){let c=s[u];this.addGroup(c.start,c.count,c.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ks=new F,sp=new F,op=new st,wi=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,i){return this.normal.set(e,t,r),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){let i=ks.subVectors(r,t).cross(sp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){let i=e.delta(ks),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/a;return r===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(i,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let r=t||op.getNormalMatrix(e),i=this.coplanarPoint(ks).applyMatrix4(e),a=this.normal.applyMatrix3(r).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},lp=0,Ma=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=_a(),this.name="",this.type="Material",this.blending=Ba,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=au,this.blendDst=nu,this.blendEquation=sa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=Va,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ad,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_s,this.stencilZFail=_s,this.stencilZPass=_s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let r=e[t];if(r===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(r):i&&i.isVector2&&r&&r.isVector2||i&&i.isEuler&&r&&r.isEuler||i&&i.isVector3&&r&&r.isVector3?i.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function i(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=i(e.textures),n=i(e.images);a.length>0&&(r.textures=a),n.length>0&&(r.images=n)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ft().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new wi().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new pe().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,r=null;if(t!==null){let i=t.length;r=new Array(i);for(let a=0;a!==i;++a)r[a]=t[a].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ui=new F,Vs=new F,gn=new F,vn=new F,hp=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,r,i){Vs.copy(e).add(t).multiplyScalar(.5),gn.copy(t).sub(e).normalize(),vn.copy(this.origin).sub(Vs);let a=e.distanceTo(t)*.5,n=-this.direction.dot(gn),s=vn.dot(this.direction),o=-vn.dot(gn),l=vn.lengthSq(),u=Math.abs(1-n*n),h,c,d,f;if(u>0)if(h=n*o-s,c=n*s-o,f=a*u,h>=0)if(c>=-f)if(c<=f){let v=1/u;h*=v,c*=v,d=h*(h+n*c+2*s)+c*(n*h+c+2*o)+l}else c=a,h=Math.max(0,-(n*c+s)),d=-h*h+c*(c+2*o)+l;else c=-a,h=Math.max(0,-(n*c+s)),d=-h*h+c*(c+2*o)+l;else c<=-f?(h=Math.max(0,-(-n*a+s)),c=h>0?-a:Math.min(Math.max(-a,-o),a),d=-h*h+c*(c+2*o)+l):c<=f?(h=0,c=Math.min(Math.max(-a,-o),a),d=c*(c+2*o)+l):(h=Math.max(0,-(n*a+s)),c=h>0?a:Math.min(Math.max(-a,-o),a),d=-h*h+c*(c+2*o)+l);else c=n>0?-a:a,h=Math.max(0,-(n*c+s)),d=-h*h+c*(c+2*o)+l;return r&&r.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Vs).addScaledVector(gn,c),d}intersectSphere(e,t){if(e.radius<0)return null;ui.subVectors(e.center,this.origin);let r=ui.dot(this.direction),i=ui.dot(ui)-r*r,a=e.radius*e.radius;if(i>a)return null;let n=Math.sqrt(a-i),s=r-n,o=r+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){let r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,i,a,n,s,o,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,c=this.origin;return l>=0?(r=(e.min.x-c.x)*l,i=(e.max.x-c.x)*l):(r=(e.max.x-c.x)*l,i=(e.min.x-c.x)*l),u>=0?(a=(e.min.y-c.y)*u,n=(e.max.y-c.y)*u):(a=(e.max.y-c.y)*u,n=(e.min.y-c.y)*u),r>n||a>i||((a>r||isNaN(r))&&(r=a),(n<i||isNaN(i))&&(i=n),h>=0?(s=(e.min.z-c.z)*h,o=(e.max.z-c.z)*h):(s=(e.max.z-c.z)*h,o=(e.min.z-c.z)*h),r>o||s>i)||((s>r||r!==r)&&(r=s),(o<i||i!==i)&&(i=o),i<0)?null:this.at(r>=0?r:i,t)}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,r,i,a){let n=this.origin,s=this.direction,o=s.x,l=s.y,u=s.z,h=e.x-n.x,c=e.y-n.y,d=e.z-n.z,f=t.x-n.x,v=t.y-n.y,_=t.z-n.z,g=r.x-n.x,p=r.y-n.y,x=r.z-n.z,E=Math.abs(o),M=Math.abs(l),w=Math.abs(u),T,m,y,R,L,N,B,I,z,V,K,W;if(E>=M&&E>=w?(y=o,N=h,z=f,W=g,o>=0?(T=l,m=u,R=c,L=d,B=v,I=_,V=p,K=x):(T=u,m=l,R=d,L=c,B=_,I=v,V=x,K=p)):M>=w?(y=l,N=c,z=v,W=p,l>=0?(T=u,m=o,R=d,L=h,B=_,I=f,V=x,K=g):(T=o,m=u,R=h,L=d,B=f,I=_,V=g,K=x)):(y=u,N=d,z=_,W=x,u>=0?(T=o,m=l,R=h,L=c,B=f,I=v,V=g,K=p):(T=l,m=o,R=c,L=h,B=v,I=f,V=p,K=g)),y===0)return null;let $=T/y,j=m/y,Y=1/y,Re=R-$*N,Le=L-j*N,Q=B-$*z,ne=I-j*z,ge=V-$*W,be=K-j*W,De=ge*ne-be*Q,ue=Re*be-Le*ge,rt=Q*Le-ne*Re;if(i){if(De<0||ue<0||rt<0)return null}else if((De<0||ue<0||rt<0)&&(De>0||ue>0||rt>0))return null;let mt=De+ue+rt;if(mt===0)return null;let Ne=Y*(De*N+ue*z+rt*W);return(mt>0?Ne<0:Ne>0)?null:this.at(Ne/mt,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},up=class extends Ma{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wr,this.combine=Vo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},dh=new It,Bi=new hp,_n=new $o,ph=new F,Mn=new F,xn=new F,yn=new F,fh=new F,mh=new F,gh=new F,Sn=new pe,bn=new pe,En=new pe,Gs=new zt,Tn=new zt,vh=new F,wn=new F,qt=class extends ei{constructor(e=new Qt,t=new up){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let r=e[t[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,a=r.length;i<a;i++){let n=r[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=i}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,r){let i=this.geometry,a=i.attributes[e],n=i.morphAttributes[e],s=i.morphTargetsRelative;r.fromBufferAttribute(a,t);let o=this.morphTargetInfluences;if(n&&o){Tn.setScalar(0);for(let l=0,u=n.length;l<u;l++){let h=o[l];h!==0&&(Gs.fromBufferAttribute(n[l],t),s?Tn.addScaledVector(Gs,h):Tn.addScaledVector(Gs.sub(r),h))}r.add(Tn)}return r}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let r=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),_n.copy(r.boundingSphere),_n.applyMatrix4(a),Bi.copy(e.ray).recast(e.near),!(_n.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(_n,ph)===null||Bi.origin.distanceToSquared(ph)>(e.far-e.near)**2))&&(dh.copy(a).invert(),Bi.copy(e.ray).applyMatrix4(dh),!(r.boundingBox!==null&&Bi.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Bi)))}_computeIntersections(e,t,r){let i,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,u=a.attributes.uv1,h=a.attributes.normal,c=a.groups,d=a.drawRange;if(s!==null)if(Array.isArray(n))for(let f=0,v=c.length;f<v;f++){let _=c[f],g=n[_.materialIndex],p=Math.max(_.start,d.start),x=Math.min(s.count,Math.min(_.start+_.count,d.start+d.count));for(let E=p,M=x;E<M;E+=3){let w=s.getX(E),T=s.getX(E+1),m=s.getX(E+2);i=An(this,g,e,r,l,u,h,w,T,m),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=_.materialIndex,t.push(i))}}else{let f=Math.max(0,d.start),v=Math.min(s.count,d.start+d.count);for(let _=f,g=v;_<g;_+=3){let p=s.getX(_),x=s.getX(_+1),E=s.getX(_+2);i=An(this,n,e,r,l,u,h,p,x,E),i&&(i.faceIndex=Math.floor(_/3),t.push(i))}}else if(o!==void 0)if(Array.isArray(n))for(let f=0,v=c.length;f<v;f++){let _=c[f],g=n[_.materialIndex],p=Math.max(_.start,d.start),x=Math.min(o.count,Math.min(_.start+_.count,d.start+d.count));for(let E=p,M=x;E<M;E+=3){let w=E,T=E+1,m=E+2;i=An(this,g,e,r,l,u,h,w,T,m),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=_.materialIndex,t.push(i))}}else{let f=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let _=f,g=v;_<g;_+=3){let p=_,x=_+1,E=_+2;i=An(this,n,e,r,l,u,h,p,x,E),i&&(i.faceIndex=Math.floor(_/3),t.push(i))}}}};function cp(e,t,r,i,a,n,s,o){let l;if(t.side===yr?l=i.intersectTriangle(s,n,a,!0,o):l=i.intersectTriangle(a,n,s,t.side===ki,o),l===null)return null;wn.copy(o),wn.applyMatrix4(e.matrixWorld);let u=r.ray.origin.distanceTo(wn);return u<r.near||u>r.far?null:{distance:u,point:wn.clone(),object:e}}function An(e,t,r,i,a,n,s,o,l,u){e.getVertexAttribute("position",o,Mn),e.getVertexAttribute("position",l,xn),e.getVertexAttribute("position",u,yn);let h=cp(e,t,r,i,Mn,xn,yn,vh);if(h){let c=new F;ch.getBarycoord(vh,Mn,xn,yn,c),a&&(e.getVertexAttribute("uv",o,Sn),e.getVertexAttribute("uv",l,bn),e.getVertexAttribute("uv",u,En),h.uv=new pe().addScaledVector(Sn,c.x).addScaledVector(bn,c.y).addScaledVector(En,c.z)),n&&(e.getVertexAttribute("uv1",o,Sn),e.getVertexAttribute("uv1",l,bn),e.getVertexAttribute("uv1",u,En),h.uv1=new pe().addScaledVector(Sn,c.x).addScaledVector(bn,c.y).addScaledVector(En,c.z)),s&&(e.getVertexAttribute("normal",o,fh),e.getVertexAttribute("normal",l,mh),e.getVertexAttribute("normal",u,gh),h.normal=new F().addScaledVector(fh,c.x).addScaledVector(mh,c.y).addScaledVector(gh,c.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c:u,normal:new F,materialIndex:0};ch.getNormal(Mn,xn,yn,d.normal),h.face=d,h.barycoord=c}return h}var Qo=class extends Sr{constructor(e=null,t=1,r=1,i,a,n,s,o,l=Ut,u=Ut,h,c){super(null,n,s,o,l,u,i,a,h,c),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Nu=class extends Xt{constructor(e,t,r,i=1){super(e,t,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zi=new $o,dp=new pe(.5,.5),Rn=new F,Xa=class{constructor(e=new wi,t=new wi,r=new wi,i=new wi,a=new wi,n=new wi){this.planes=[e,t,r,i,a,n]}set(e,t,r,i,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(r),s[3].copy(i),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Xr,r=!1){let i=this.planes,a=e.elements,n=a[0],s=a[1],o=a[2],l=a[3],u=a[4],h=a[5],c=a[6],d=a[7],f=a[8],v=a[9],_=a[10],g=a[11],p=a[12],x=a[13],E=a[14],M=a[15];if(i[0].setComponents(l-n,d-u,g-f,M-p).normalize(),i[1].setComponents(l+n,d+u,g+f,M+p).normalize(),i[2].setComponents(l+s,d+h,g+v,M+x).normalize(),i[3].setComponents(l-s,d-h,g-v,M-x).normalize(),r)i[4].setComponents(o,c,_,E).normalize(),i[5].setComponents(l-o,d-c,g-_,M-E).normalize();else if(i[4].setComponents(l-o,d-c,g-_,M-E).normalize(),t===Xr)i[5].setComponents(l+o,d+c,g+_,M+E).normalize();else if(t===Wa)i[5].setComponents(o,c,_,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){zi.center.set(0,0,0);let t=dp.distanceTo(e.center);return zi.radius=.7071067811865476+t,zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){let t=this.planes,r=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(r)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let r=0;r<6;r++){let i=t[r];if(Rn.x=i.normal.x>0?e.max.x:e.min.x,Rn.y=i.normal.y>0?e.max.y:e.min.y,Rn.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Rn)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_h=new It,pp=class Du{constructor(){this.coordinateSystem=Xr,this._frustums=[],this._count=0}setFromArrayCamera(t){let r=t.cameras,i=this._frustums;for(let a=0;a<r.length;a++){let n=r[a];_h.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),i[a]===void 0&&(i[a]=new Xa),i[a].setFromProjectionMatrix(_h,n.coordinateSystem,n.reversedDepth)}return this._count=r.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let r=this._frustums;for(let i=0;i<this._count;i++)if(r[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let r=this._frustums;for(let i=0;i<this._count;i++)if(r[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let r=this._frustums;for(let i=0;i<this._count;i++)if(r[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let r=this._frustums;for(let i=0;i<this._count;i++)if(r[i].intersectsBox(t))return!0;return!1}containsPoint(t){let r=this._frustums;for(let i=0;i<this._count;i++)if(r[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let r=this._frustums,i=t._frustums;for(let a=0;a<t._count;a++)r[a]===void 0&&(r[a]=new Xa),r[a].copy(i[a]);return this._count=t._count,this}clone(){return new Du().copy(this)}},Uu=class extends Sr{constructor(e=[],t=Ri,r,i,a,n,s,o,l,u){super(e,t,r,i,a,n,s,o,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xi=class extends Sr{constructor(e,t,r,i,a,n,s,o,l){super(e,t,r,i,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ma=class extends Sr{constructor(e,t,r=Qr,i,a,n,s=Ut,o=Ut,l,u=gi,h=1){if(u!==gi&&u!==ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:e,height:t,depth:h};super(c,i,a,n,s,o,u,r,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Jo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Iu=class extends ma{constructor(e,t=Qr,r=Ri,i,a,n=Ut,s=Ut,o,l=gi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,r,i,a,n,s,o,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ou=class extends Sr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},rs=class Fu extends Qt{constructor(t=1,r=1,i=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:r,depth:i,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],u=[],h=[],c=[],d=0,f=0;v("z","y","x",-1,-1,i,r,t,s,n,0),v("z","y","x",1,-1,i,r,-t,s,n,1),v("x","z","y",1,1,t,i,r,a,s,2),v("x","z","y",1,-1,t,i,-r,a,s,3),v("x","y","z",1,-1,t,r,i,a,n,4),v("x","y","z",-1,-1,t,r,-i,a,n,5),this.setIndex(l),this.setAttribute("position",new Lt(u,3)),this.setAttribute("normal",new Lt(h,3)),this.setAttribute("uv",new Lt(c,2));function v(_,g,p,x,E,M,w,T,m,y,R){let L=M/m,N=w/y,B=M/2,I=w/2,z=T/2,V=m+1,K=y+1,W=0,$=0,j=new F;for(let Y=0;Y<K;Y++){let Re=Y*N-I;for(let Le=0;Le<V;Le++){let Q=Le*L-B;j[_]=Q*x,j[g]=Re*E,j[p]=z,u.push(j.x,j.y,j.z),j[_]=0,j[g]=0,j[p]=T>0?1:-1,h.push(j.x,j.y,j.z),c.push(Le/m),c.push(1-Y/y),W+=1}}for(let Y=0;Y<y;Y++)for(let Re=0;Re<m;Re++){let Le=d+Re+V*Y,Q=d+Re+V*(Y+1),ne=d+(Re+1)+V*(Y+1),ge=d+(Re+1)+V*Y;l.push(Le,Q,ge),l.push(Q,ne,ge),$+=6}o.addGroup(f,$,R),f+=$,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fu(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},el=class Bu extends Qt{constructor(t=1,r=1,i=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:r,height:i,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let u=this;a=Math.floor(a),n=Math.floor(n);let h=[],c=[],d=[],f=[],v=0,_=[],g=i/2,p=0;x(),s===!1&&(t>0&&E(!0),r>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(d,3)),this.setAttribute("uv",new Lt(f,2));function x(){let M=new F,w=new F,T=0,m=(r-t)/i;for(let y=0;y<=n;y++){let R=[],L=y/n,N=L*(r-t)+t;for(let B=0;B<=a;B++){let I=B/a,z=I*l+o,V=Math.sin(z),K=Math.cos(z);w.x=N*V,w.y=-L*i+g,w.z=N*K,c.push(w.x,w.y,w.z),M.set(V,m,K).normalize(),d.push(M.x,M.y,M.z),f.push(I,1-L),R.push(v++)}_.push(R)}for(let y=0;y<a;y++)for(let R=0;R<n;R++){let L=_[R][y],N=_[R+1][y],B=_[R+1][y+1],I=_[R][y+1];(t>0||R!==0)&&(h.push(L,N,I),T+=3),(r>0||R!==n-1)&&(h.push(N,B,I),T+=3)}u.addGroup(p,T,0),p+=T}function E(M){let w=v,T=new pe,m=new F,y=0,R=M===!0?t:r,L=M===!0?1:-1;for(let B=1;B<=a;B++)c.push(0,g*L,0),d.push(0,L,0),f.push(.5,.5),v++;let N=v;for(let B=0;B<=a;B++){let I=B/a*l+o,z=Math.cos(I),V=Math.sin(I);m.x=R*V,m.y=g*L,m.z=R*z,c.push(m.x,m.y,m.z),d.push(0,L,0),T.x=z*.5+.5,T.y=V*.5*L+.5,f.push(T.x,T.y),v++}for(let B=0;B<a;B++){let I=w+B,z=N+B;M===!0?h.push(z,z+1,I):h.push(z+1,z,I),y+=3}u.addGroup(p,y,M===!0?1:2),p+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bu(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zu=class ku extends el{constructor(t=1,r=1,i=32,a=1,n=!1,s=0,o=Math.PI*2){super(0,t,r,i,a,n,s,o),this.type="ConeGeometry",this.parameters={radius:t,height:r,radialSegments:i,heightSegments:a,openEnded:n,thetaStart:s,thetaLength:o}}static fromJSON(t){return new ku(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){let t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){let t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],r,i=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)r=this.getPoint(n/e),a+=r.distanceTo(i),t.push(a),i=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let r=this.getLengths(),i=0,a=r.length,n;t?n=t:n=e*r[a-1];let s=0,o=a-1,l;for(;s<=o;)if(i=Math.floor(s+(o-s)/2),l=r[i]-n,l<0)s=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,r[i]===n)return i/(a-1);let u=r[i],h=r[i+1]-u,c=(n-u)/h;return(i+c)/(a-1)}getTangent(e,t){let r=e-1e-4,i=e+1e-4;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),n=this.getPoint(i),s=t||(a.isVector2?new pe:new F);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t=!1){let r=new F,i=[],a=[],n=[],s=new F,o=new It;for(let d=0;d<=e;d++){let f=d/e;i[d]=this.getTangentAt(f,new F)}a[0]=new F,n[0]=new F;let l=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),c=Math.abs(i[0].z);u<=l&&(l=u,r.set(1,0,0)),h<=l&&(l=h,r.set(0,1,0)),c<=l&&r.set(0,0,1),s.crossVectors(i[0],r).normalize(),a[0].crossVectors(i[0],s),n[0].crossVectors(i[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),n[d]=n[d-1].clone(),s.crossVectors(i[d-1],i[d]),s.length()>Number.EPSILON){s.normalize();let f=Math.acos(dt(i[d-1].dot(i[d]),-1,1));a[d].applyMatrix4(o.makeRotationAxis(s,f))}n[d].crossVectors(i[d],a[d])}if(t===!0){let d=Math.acos(dt(a[0].dot(a[e]),-1,1));d/=e,i[0].dot(s.crossVectors(a[0],a[e]))>0&&(d=-d);for(let f=1;f<=e;f++)a[f].applyMatrix4(o.makeRotationAxis(i[f],d*f)),n[f].crossVectors(i[f],a[f])}return{tangents:i,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},tl=class extends ti{constructor(e=0,t=0,r=1,i=1,a=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=i,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new pe){let r=t,i=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=i;for(;a>i;)a-=i;a<Number.EPSILON&&(n?a=0:a=i),this.aClockwise===!0&&!n&&(a===i?a=-i:a=a-i);let s=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),c=o-this.aX,d=l-this.aY;o=c*u-d*h+this.aX,l=c*h+d*u+this.aY}return r.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fp=class extends tl{constructor(e,t,r,i,a,n){super(e,t,r,r,i,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function rl(){let e=0,t=0,r=0,i=0;function a(n,s,o,l){e=n,t=o,r=-3*n+3*s-2*o-l,i=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,u){a(s,o,u*(o-n),u*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,u,h,c){let d=(s-n)/u-(o-n)/(u+h)+(o-s)/h,f=(o-s)/h-(l-s)/(h+c)+(l-o)/c;d*=h,f*=h,a(s,o,d,f)},calc:function(n){let s=n*n,o=s*n;return e+t*n+r*s+i*o}}}var Mh=new F,xh=new F,Hs=new rl,Ws=new rl,Xs=new rl,il=class extends ti{constructor(e=[],t=!1,r="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=i}getPoint(e,t=new F){let r=t,i=this.points,a=i.length,n=(a-(this.closed?0:1))*e,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let l,u;this.closed||s>0?l=i[(s-1)%a]:(xh.subVectors(i[0],i[1]).add(i[0]),l=xh);let h=i[s%a],c=i[(s+1)%a];if(this.closed||s+2<a?u=i[(s+2)%a]:(Mh.subVectors(i[a-1],i[a-2]).add(i[a-1]),u=Mh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,f=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(c),d),_=Math.pow(c.distanceToSquared(u),d);v<1e-4&&(v=1),f<1e-4&&(f=v),_<1e-4&&(_=v),Hs.initNonuniformCatmullRom(l.x,h.x,c.x,u.x,f,v,_),Ws.initNonuniformCatmullRom(l.y,h.y,c.y,u.y,f,v,_),Xs.initNonuniformCatmullRom(l.z,h.z,c.z,u.z,f,v,_)}else this.curveType==="catmullrom"&&(Hs.initCatmullRom(l.x,h.x,c.x,u.x,this.tension),Ws.initCatmullRom(l.y,h.y,c.y,u.y,this.tension),Xs.initCatmullRom(l.z,h.z,c.z,u.z,this.tension));return r.set(Hs.calc(o),Ws.calc(o),Xs.calc(o)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(new F().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function yh(e,t,r,i,a){let n=(i-t)*.5,s=(a-r)*.5,o=e*e,l=e*o;return(2*r-2*i+n+s)*l+(-3*r+3*i-2*n-s)*o+n*e+r}function mp(e,t){let r=1-e;return r*r*t}function gp(e,t){return 2*(1-e)*e*t}function vp(e,t){return e*e*t}function za(e,t,r,i){return mp(e,t)+gp(e,r)+vp(e,i)}function _p(e,t){let r=1-e;return r*r*r*t}function Mp(e,t){let r=1-e;return 3*r*r*e*t}function xp(e,t){return 3*(1-e)*e*e*t}function yp(e,t){return e*e*e*t}function ka(e,t,r,i,a){return _p(e,t)+Mp(e,r)+xp(e,i)+yp(e,a)}var Vu=class extends ti{constructor(e=new pe,t=new pe,r=new pe,i=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=i}getPoint(e,t=new pe){let r=t,i=this.v0,a=this.v1,n=this.v2,s=this.v3;return r.set(ka(e,i.x,a.x,n.x,s.x),ka(e,i.y,a.y,n.y,s.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sp=class extends ti{constructor(e=new F,t=new F,r=new F,i=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=i}getPoint(e,t=new F){let r=t,i=this.v0,a=this.v1,n=this.v2,s=this.v3;return r.set(ka(e,i.x,a.x,n.x,s.x),ka(e,i.y,a.y,n.y,s.y),ka(e,i.z,a.z,n.z,s.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gu=class extends ti{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bp=class extends ti{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hu=class extends ti{constructor(e=new pe,t=new pe,r=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new pe){let r=t,i=this.v0,a=this.v1,n=this.v2;return r.set(za(e,i.x,a.x,n.x),za(e,i.y,a.y,n.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wu=class extends ti{constructor(e=new F,t=new F,r=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new F){let r=t,i=this.v0,a=this.v1,n=this.v2;return r.set(za(e,i.x,a.x,n.x),za(e,i.y,a.y,n.y),za(e,i.z,a.z,n.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xu=class extends ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let r=t,i=this.points,a=(i.length-1)*e,n=Math.floor(a),s=a-n,o=i[n===0?n:n-1],l=i[n],u=i[n>i.length-2?i.length-1:n+1],h=i[n>i.length-3?i.length-1:n+2];return r.set(yh(s,o.x,l.x,u.x,h.x),yh(s,o.y,l.y,u.y,h.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(new pe().fromArray(i))}return this}},$n=Object.freeze({__proto__:null,ArcCurve:fp,CatmullRomCurve3:il,CubicBezierCurve:Vu,CubicBezierCurve3:Sp,EllipseCurve:tl,LineCurve:Gu,LineCurve3:bp,QuadraticBezierCurve:Hu,QuadraticBezierCurve3:Wu,SplineCurve:Xu}),Ep=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let r=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $n[r](t,e))}return this}getPoint(e,t){let r=e*this.getLength(),i=this.getCurveLengths(),a=0;for(;a<i.length;){if(i[a]>=r){let n=i[a]-r,s=this.curves[a],o=s.getLength(),l=o===0?0:1-n/o;return s.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let r=0,i=this.curves.length;r<i;r++)t+=this.curves[r].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],r;for(let i=0,a=this.curves;i<a.length;i++){let n=a[i],s=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,o=n.getPoints(s);for(let l=0;l<o.length;l++){let u=o[l];r&&r.equals(u)||(t.push(u),r=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,r=this.curves.length;t<r;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){let i=e.curves[t];this.curves.push(new $n[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Qn=class extends Ep{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,r=e.length;t<r;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let r=new Gu(this.currentPoint.clone(),new pe(e,t));return this.curves.push(r),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,r,i){let a=new Hu(this.currentPoint.clone(),new pe(e,t),new pe(r,i));return this.curves.push(a),this.currentPoint.set(r,i),this}bezierCurveTo(e,t,r,i,a,n){let s=new Vu(this.currentPoint.clone(),new pe(e,t),new pe(r,i),new pe(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),r=new Xu(t);return this.curves.push(r),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,r,i,a,n){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,r,i,a,n),this}absarc(e,t,r,i,a,n){return this.absellipse(e,t,r,r,i,a,n),this}ellipse(e,t,r,i,a,n,s,o){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,r,i,a,n,s,o),this}absellipse(e,t,r,i,a,n,s,o){let l=new tl(e,t,r,i,a,n,s,o);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},al=class extends Qn{constructor(e){super(e),this.uuid=_a(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let r=0,i=this.holes.length;r<i;r++)t[r]=this.holes[r].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,r=this.holes.length;t<r;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){let i=e.holes[t];this.holes.push(new Qn().fromJSON(i))}return this}};function Tp(e,t,r=2){let i=t&&t.length,a=i?t[0]*r:e.length,n=qu(e,0,a,r,!0),s=[];if(!n||n.next===n.prev)return s;let o,l,u;if(i&&(n=Pp(e,t,n,r)),e.length>80*r){o=e[0],l=e[1];let h=o,c=l;for(let d=r;d<a;d+=r){let f=e[d],v=e[d+1];f<o&&(o=f),v<l&&(l=v),f>h&&(h=f),v>c&&(c=v)}u=Math.max(h-o,c-l),u=u!==0?32767/u:0}return qa(n,s,r,o,l,u,0),s}function qu(e,t,r,i,a){let n;if(a===Vp(e,t,r,i)>0)for(let s=t;s<r;s+=i)n=Sh(s/i|0,e[s],e[s+1],n);else for(let s=r-i;s>=t;s-=i)n=Sh(s/i|0,e[s],e[s+1],n);return n&&ga(n,n.next)&&(Ya(n),n=n.next),n}function Hi(e,t){if(!e)return e;t||(t=e);let r=e,i;do if(i=!1,!r.steiner&&(ga(r,r.next)||kt(r.prev,r,r.next)===0)){if(Ya(r),r=t=r.prev,r===r.next)break;i=!0}else r=r.next;while(i||r!==t);return t}function qa(e,t,r,i,a,n,s){if(!e)return;!s&&n&&Ip(e,i,a,n);let o=e;for(;e.prev!==e.next;){let l=e.prev,u=e.next;if(n?Ap(e,i,a,n):wp(e)){t.push(l.i,e.i,u.i),Ya(e),e=u.next,o=u.next;continue}if(e=u,e===o){s?s===1?(e=Rp(Hi(e),t),qa(e,t,r,i,a,n,2)):s===2&&Cp(e,t,r,i,a,n):qa(Hi(e),t,r,i,a,n,1);break}}}function wp(e){let t=e.prev,r=e,i=e.next;if(kt(t,r,i)>=0)return!1;let a=t.x,n=r.x,s=i.x,o=t.y,l=r.y,u=i.y,h=Math.min(a,n,s),c=Math.min(o,l,u),d=Math.max(a,n,s),f=Math.max(o,l,u),v=i.next;for(;v!==t;){if(v.x>=h&&v.x<=d&&v.y>=c&&v.y<=f&&Oa(a,o,n,l,s,u,v.x,v.y)&&kt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Ap(e,t,r,i){let a=e.prev,n=e,s=e.next;if(kt(a,n,s)>=0)return!1;let o=a.x,l=n.x,u=s.x,h=a.y,c=n.y,d=s.y,f=Math.min(o,l,u),v=Math.min(h,c,d),_=Math.max(o,l,u),g=Math.max(h,c,d),p=Bo(f,v,t,r,i),x=Bo(_,g,t,r,i),E=e.prevZ,M=e.nextZ;for(;E&&E.z>=p&&M&&M.z<=x;){if(E.x>=f&&E.x<=_&&E.y>=v&&E.y<=g&&E!==a&&E!==s&&Oa(o,h,l,c,u,d,E.x,E.y)&&kt(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=f&&M.x<=_&&M.y>=v&&M.y<=g&&M!==a&&M!==s&&Oa(o,h,l,c,u,d,M.x,M.y)&&kt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=p;){if(E.x>=f&&E.x<=_&&E.y>=v&&E.y<=g&&E!==a&&E!==s&&Oa(o,h,l,c,u,d,E.x,E.y)&&kt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=x;){if(M.x>=f&&M.x<=_&&M.y>=v&&M.y<=g&&M!==a&&M!==s&&Oa(o,h,l,c,u,d,M.x,M.y)&&kt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Rp(e,t){let r=e;do{let i=r.prev,a=r.next.next;!ga(i,a)&&Yu(i,r,r.next,a)&&ja(i,a)&&ja(a,i)&&(t.push(i.i,r.i,a.i),Ya(r),Ya(r.next),r=e=a),r=r.next}while(r!==e);return Hi(r)}function Cp(e,t,r,i,a,n){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Bp(s,o)){let l=Ju(s,o);s=Hi(s,s.next),l=Hi(l,l.next),qa(s,t,r,i,a,n,0),qa(l,t,r,i,a,n,0);return}o=o.next}s=s.next}while(s!==e)}function Pp(e,t,r,i){let a=[];for(let n=0,s=t.length;n<s;n++){let o=t[n]*i,l=n<s-1?t[n+1]*i:e.length,u=qu(e,o,l,i,!1);u===u.next&&(u.steiner=!0),a.push(Fp(u))}a.sort(Lp);for(let n=0;n<a.length;n++)r=Np(a[n],r);return r}function Lp(e,t){let r=e.x-t.x;if(r===0&&(r=e.y-t.y,r===0)){let i=(e.next.y-e.y)/(e.next.x-e.x),a=(t.next.y-t.y)/(t.next.x-t.x);r=i-a}return r}function Np(e,t){let r=Dp(e,t);if(!r)return t;let i=Ju(r,e);return Hi(i,i.next),Hi(r,r.next)}function Dp(e,t){let r=t,i=e.x,a=e.y,n=-1/0,s;if(ga(e,r))return r;do{if(ga(e,r.next))return r.next;if(a<=r.y&&a>=r.next.y&&r.next.y!==r.y){let c=r.x+(a-r.y)*(r.next.x-r.x)/(r.next.y-r.y);if(c<=i&&c>n&&(n=c,s=r.x<r.next.x?r:r.next,c===i))return s}r=r.next}while(r!==t);if(!s)return null;let o=s,l=s.x,u=s.y,h=1/0;r=s;do{if(i>=r.x&&r.x>=l&&i!==r.x&&ju(a<u?i:n,a,l,u,a<u?n:i,a,r.x,r.y)){let c=Math.abs(a-r.y)/(i-r.x);ja(r,e)&&(c<h||c===h&&(r.x>s.x||r.x===s.x&&Up(s,r)))&&(s=r,h=c)}r=r.next}while(r!==o);return s}function Up(e,t){return kt(e.prev,e,t.prev)<0&&kt(t.next,e,e.next)<0}function Ip(e,t,r,i){let a=e;do a.z===0&&(a.z=Bo(a.x,a.y,t,r,i)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,Op(a)}function Op(e){let t,r=1;do{let i=e,a;e=null;let n=null;for(t=0;i;){t++;let s=i,o=0;for(let u=0;u<r&&(o++,s=s.nextZ,!!s);u++);let l=r;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||i.z<=s.z)?(a=i,i=i.nextZ,o--):(a=s,s=s.nextZ,l--),n?n.nextZ=a:e=a,a.prevZ=n,n=a;i=s}n.nextZ=null,r*=2}while(t>1);return e}function Bo(e,t,r,i,a){return e=(e-r)*a|0,t=(t-i)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Fp(e){let t=e,r=e;do(t.x<r.x||t.x===r.x&&t.y<r.y)&&(r=t),t=t.next;while(t!==e);return r}function ju(e,t,r,i,a,n,s,o){return(a-s)*(t-o)>=(e-s)*(n-o)&&(e-s)*(i-o)>=(r-s)*(t-o)&&(r-s)*(n-o)>=(a-s)*(i-o)}function Oa(e,t,r,i,a,n,s,o){return!(e===s&&t===o)&&ju(e,t,r,i,a,n,s,o)}function Bp(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!zp(e,t)&&(ja(e,t)&&ja(t,e)&&kp(e,t)&&(kt(e.prev,e,t.prev)||kt(e,t.prev,t))||ga(e,t)&&kt(e.prev,e,e.next)>0&&kt(t.prev,t,t.next)>0)}function kt(e,t,r){return(t.y-e.y)*(r.x-t.x)-(t.x-e.x)*(r.y-t.y)}function ga(e,t){return e.x===t.x&&e.y===t.y}function Yu(e,t,r,i){let a=Pn(kt(e,t,r)),n=Pn(kt(e,t,i)),s=Pn(kt(r,i,e)),o=Pn(kt(r,i,t));return!!(a!==n&&s!==o||a===0&&Cn(e,r,t)||n===0&&Cn(e,i,t)||s===0&&Cn(r,e,i)||o===0&&Cn(r,t,i))}function Cn(e,t,r){return t.x<=Math.max(e.x,r.x)&&t.x>=Math.min(e.x,r.x)&&t.y<=Math.max(e.y,r.y)&&t.y>=Math.min(e.y,r.y)}function Pn(e){return e>0?1:e<0?-1:0}function zp(e,t){let r=e;do{if(r.i!==e.i&&r.next.i!==e.i&&r.i!==t.i&&r.next.i!==t.i&&Yu(r,r.next,e,t))return!0;r=r.next}while(r!==e);return!1}function ja(e,t){return kt(e.prev,e,e.next)<0?kt(e,t,e.next)>=0&&kt(e,e.prev,t)>=0:kt(e,t,e.prev)<0||kt(e,e.next,t)<0}function kp(e,t){let r=e,i=!1,a=(e.x+t.x)/2,n=(e.y+t.y)/2;do r.y>n!=r.next.y>n&&r.next.y!==r.y&&a<(r.next.x-r.x)*(n-r.y)/(r.next.y-r.y)+r.x&&(i=!i),r=r.next;while(r!==e);return i}function Ju(e,t){let r=zo(e.i,e.x,e.y),i=zo(t.i,t.x,t.y),a=e.next,n=t.prev;return e.next=t,t.prev=e,r.next=a,a.prev=r,i.next=r,r.prev=i,n.next=i,i.prev=n,i}function Sh(e,t,r,i){let a=zo(e,t,r);return i?(a.next=i.next,a.prev=i,i.next.prev=a,i.next=a):(a.prev=a,a.next=a),a}function Ya(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function zo(e,t,r){return{i:e,x:t,y:r,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Vp(e,t,r,i){let a=0;for(let n=t,s=r-i;n<r;n+=i)a+=(e[s]-e[n])*(e[n+1]+e[s+1]),s=n;return a}var Gp=class{static triangulate(e,t,r=2){return Tp(e,t,r)}},Ln=class Zu{static area(t){let r=t.length,i=0;for(let a=r-1,n=0;n<r;a=n++)i+=t[a].x*t[n].y-t[n].x*t[a].y;return i*.5}static isClockWise(t){return Zu.area(t)<0}static triangulateShape(t,r){let i=[],a=[],n=[];bh(t),Eh(i,t);let s=t.length;r.forEach(bh);for(let l=0;l<r.length;l++)a.push(s),s+=r[l].length,Eh(i,r[l]);let o=Gp.triangulate(i,a);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}};function bh(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Eh(e,t){for(let r=0;r<t.length;r++)e.push(t[r].x),e.push(t[r].y)}var Ku=class $u extends Qt{constructor(t=new al([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),r={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:r},t=Array.isArray(t)?t:[t];let i=this,a=[],n=[];for(let o=0,l=t.length;o<l;o++){let u=t[o];s(u)}this.setAttribute("position",new Lt(a,3)),this.setAttribute("uv",new Lt(n,2)),this.computeVertexNormals();function s(o){let l=[],u=r.curveSegments!==void 0?r.curveSegments:12,h=r.steps!==void 0?r.steps:1,c=r.depth!==void 0?r.depth:1,d=r.bevelEnabled!==void 0?r.bevelEnabled:!0,f=r.bevelThickness!==void 0?r.bevelThickness:.2,v=r.bevelSize!==void 0?r.bevelSize:f-.1,_=r.bevelOffset!==void 0?r.bevelOffset:0,g=r.bevelSegments!==void 0?r.bevelSegments:3,p=r.extrudePath,x=r.UVGenerator!==void 0?r.UVGenerator:Hp,E,M=!1,w,T,m,y;if(p){E=p.getSpacedPoints(h),M=!0,d=!1;let oe=p.isCatmullRomCurve3?p.closed:!1;w=p.computeFrenetFrames(h,oe),T=new F,m=new F,y=new F}d||(g=0,f=0,v=0,_=0);let R=o.extractPoints(u),L=R.shape,N=R.holes;!Ln.isClockWise(L)&&(L=L.reverse());for(let oe=0,ce=N.length;oe<ce;oe++){let he=N[oe];Ln.isClockWise(he)&&(N[oe]=he.reverse())}function B(oe){let ce=10000000000000001e-36,he=oe[0];for(let de=1;de<=oe.length;de++){let we=de%oe.length,Ie=oe[we],Be=Ie.x-he.x,nt=Ie.y-he.y,it=Be*Be+nt*nt,ut=Math.max(Math.abs(Ie.x),Math.abs(Ie.y),Math.abs(he.x),Math.abs(he.y)),U=ce*ut*ut;if(it<=U){oe.splice(we,1),de--;continue}he=Ie}}B(L),N.forEach(B);let I=N.length,z=L;for(let oe=0;oe<I;oe++){let ce=N[oe];L=L.concat(ce)}function V(oe,ce,he){return ce||Ke("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(ce,he)}let K=L.length;function W(oe,ce,he){let de,we,Ie,Be=oe.x-ce.x,nt=oe.y-ce.y,it=he.x-oe.x,ut=he.y-oe.y,U=Be*Be+nt*nt,Dt=Be*ut-nt*it;if(Math.abs(Dt)>Number.EPSILON){let et=Math.sqrt(U),Oe=Math.sqrt(it*it+ut*ut),me=ce.x-nt/et,_t=ce.y+Be/et,Xe=he.x-ut/Oe,Ze=he.y+it/Oe,ct=((Xe-me)*ut-(Ze-_t)*it)/(Be*ut-nt*it);de=me+Be*ct-oe.x,we=_t+nt*ct-oe.y;let A=de*de+we*we;if(A<=2)return new pe(de,we);Ie=Math.sqrt(A/2)}else{let et=!1;Be>Number.EPSILON?it>Number.EPSILON&&(et=!0):Be<-Number.EPSILON?it<-Number.EPSILON&&(et=!0):Math.sign(nt)===Math.sign(ut)&&(et=!0),et?(de=-nt,we=Be,Ie=Math.sqrt(U)):(de=Be,we=nt,Ie=Math.sqrt(U/2))}return new pe(de/Ie,we/Ie)}let $=[];for(let oe=0,ce=z.length,he=ce-1,de=oe+1;oe<ce;oe++,he++,de++)he===ce&&(he=0),de===ce&&(de=0),$[oe]=W(z[oe],z[he],z[de]);let j=[],Y,Re=$.concat();for(let oe=0,ce=I;oe<ce;oe++){let he=N[oe];Y=[];for(let de=0,we=he.length,Ie=we-1,Be=de+1;de<we;de++,Ie++,Be++)Ie===we&&(Ie=0),Be===we&&(Be=0),Y[de]=W(he[de],he[Ie],he[Be]);j.push(Y),Re=Re.concat(Y)}let Le;if(g===0)Le=Ln.triangulateShape(z,N);else{let oe=[],ce=[];for(let he=0;he<g;he++){let de=he/g,we=f*Math.cos(de*Math.PI/2),Ie=v*Math.sin(de*Math.PI/2)+_;for(let Be=0,nt=z.length;Be<nt;Be++){let it=V(z[Be],$[Be],Ie);ue(it.x,it.y,-we),de===0&&oe.push(it)}for(let Be=0,nt=I;Be<nt;Be++){let it=N[Be];Y=j[Be];let ut=[];for(let U=0,Dt=it.length;U<Dt;U++){let et=V(it[U],Y[U],Ie);ue(et.x,et.y,-we),de===0&&ut.push(et)}de===0&&ce.push(ut)}}Le=Ln.triangulateShape(oe,ce)}let Q=Le.length,ne=v+_;for(let oe=0;oe<K;oe++){let ce=d?V(L[oe],Re[oe],ne):L[oe];M?(m.copy(w.normals[0]).multiplyScalar(ce.x),T.copy(w.binormals[0]).multiplyScalar(ce.y),y.copy(E[0]).add(m).add(T),ue(y.x,y.y,y.z)):ue(ce.x,ce.y,0)}for(let oe=1;oe<=h;oe++)for(let ce=0;ce<K;ce++){let he=d?V(L[ce],Re[ce],ne):L[ce];M?(m.copy(w.normals[oe]).multiplyScalar(he.x),T.copy(w.binormals[oe]).multiplyScalar(he.y),y.copy(E[oe]).add(m).add(T),ue(y.x,y.y,y.z)):ue(he.x,he.y,c/h*oe)}for(let oe=g-1;oe>=0;oe--){let ce=oe/g,he=f*Math.cos(ce*Math.PI/2),de=v*Math.sin(ce*Math.PI/2)+_;for(let we=0,Ie=z.length;we<Ie;we++){let Be=V(z[we],$[we],de);ue(Be.x,Be.y,c+he)}for(let we=0,Ie=N.length;we<Ie;we++){let Be=N[we];Y=j[we];for(let nt=0,it=Be.length;nt<it;nt++){let ut=V(Be[nt],Y[nt],de);M?ue(ut.x,ut.y+E[h-1].y,E[h-1].x+he):ue(ut.x,ut.y,c+he)}}}ge(),be();function ge(){let oe=a.length/3;if(d){let ce=0,he=K*ce;for(let de=0;de<Q;de++){let we=Le[de];rt(we[2]+he,we[1]+he,we[0]+he)}ce=h+g*2,he=K*ce;for(let de=0;de<Q;de++){let we=Le[de];rt(we[0]+he,we[1]+he,we[2]+he)}}else{for(let ce=0;ce<Q;ce++){let he=Le[ce];rt(he[2],he[1],he[0])}for(let ce=0;ce<Q;ce++){let he=Le[ce];rt(he[0]+K*h,he[1]+K*h,he[2]+K*h)}}i.addGroup(oe,a.length/3-oe,0)}function be(){let oe=a.length/3,ce=0;De(z,ce),ce+=z.length;for(let he=0,de=N.length;he<de;he++){let we=N[he];De(we,ce),ce+=we.length}i.addGroup(oe,a.length/3-oe,1)}function De(oe,ce){let he=oe.length;for(;--he>=0;){let de=he,we=he-1;we<0&&(we=oe.length-1);for(let Ie=0,Be=h+g*2;Ie<Be;Ie++){let nt=K*Ie,it=K*(Ie+1),ut=ce+de+nt,U=ce+we+nt,Dt=ce+we+it,et=ce+de+it;mt(ut,U,Dt,et)}}}function ue(oe,ce,he){l.push(oe),l.push(ce),l.push(he)}function rt(oe,ce,he){Ne(oe),Ne(ce),Ne(he);let de=a.length/3,we=x.generateTopUV(i,a,de-3,de-2,de-1);At(we[0]),At(we[1]),At(we[2])}function mt(oe,ce,he,de){Ne(oe),Ne(ce),Ne(de),Ne(ce),Ne(he),Ne(de);let we=a.length/3,Ie=x.generateSideWallUV(i,a,we-6,we-3,we-2,we-1);At(Ie[0]),At(Ie[1]),At(Ie[3]),At(Ie[1]),At(Ie[2]),At(Ie[3])}function Ne(oe){a.push(l[oe*3+0]),a.push(l[oe*3+1]),a.push(l[oe*3+2])}function At(oe){n.push(oe.x),n.push(oe.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),r=this.parameters.shapes,i=this.parameters.options;return Wp(r,i,t)}static fromJSON(t,r){let i=[];for(let n=0,s=t.shapes.length;n<s;n++){let o=r[t.shapes[n]];i.push(o)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new $n[a.type]().fromJSON(a)),new $u(i,t.options)}},Hp={generateTopUV:function(e,t,r,i,a){let n=t[r*3],s=t[r*3+1],o=t[i*3],l=t[i*3+1],u=t[a*3],h=t[a*3+1];return[new pe(n,s),new pe(o,l),new pe(u,h)]},generateSideWallUV:function(e,t,r,i,a,n){let s=t[r*3],o=t[r*3+1],l=t[r*3+2],u=t[i*3],h=t[i*3+1],c=t[i*3+2],d=t[a*3],f=t[a*3+1],v=t[a*3+2],_=t[n*3],g=t[n*3+1],p=t[n*3+2];return Math.abs(o-h)<Math.abs(s-u)?[new pe(s,1-l),new pe(u,1-c),new pe(d,1-v),new pe(_,1-p)]:[new pe(o,1-l),new pe(h,1-c),new pe(f,1-v),new pe(g,1-p)]}};function Wp(e,t,r){if(r.shapes=[],Array.isArray(e))for(let i=0,a=e.length;i<a;i++){let n=e[i];r.shapes.push(n.uuid)}else r.shapes.push(e.uuid);return r.options=Object.assign({},t),t.extrudePath!==void 0&&(r.options.extrudePath=t.extrudePath.toJSON()),r}var Qu=class ec extends Qt{constructor(t=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],r=12,i=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:r,phiStart:i,phiLength:a},r=Math.floor(r),a=dt(a,0,Math.PI*2);let n=[],s=[],o=[],l=[],u=[],h=1/r,c=new F,d=new pe,f=new F,v=new F,_=new F,g=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-g,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-g,f.z=p*0,v.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(v)}for(let x=0;x<=r;x++){let E=i+x*h*a,M=Math.sin(E),w=Math.cos(E);for(let T=0;T<=t.length-1;T++){c.x=t[T].x*M,c.y=t[T].y,c.z=t[T].x*w,s.push(c.x,c.y,c.z),d.x=x/r,d.y=T/(t.length-1),o.push(d.x,d.y);let m=l[3*T+0]*M,y=l[3*T+1],R=l[3*T+0]*w;u.push(m,y,R)}}for(let x=0;x<r;x++)for(let E=0;E<t.length-1;E++){let M=E+x*t.length,w=M,T=M+t.length,m=M+t.length+1,y=M+1;n.push(w,T,y),n.push(m,y,T)}this.setIndex(n),this.setAttribute("position",new Lt(s,3)),this.setAttribute("uv",new Lt(o,2)),this.setAttribute("normal",new Lt(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ec(t.points,t.segments,t.phiStart,t.phiLength)}},ri=class tc extends Qt{constructor(t=1,r=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:r,widthSegments:i,heightSegments:a};let n=t/2,s=r/2,o=Math.floor(i),l=Math.floor(a),u=o+1,h=l+1,c=t/o,d=r/l,f=[],v=[],_=[],g=[];for(let p=0;p<h;p++){let x=p*d-s;for(let E=0;E<u;E++){let M=E*c-n;v.push(M,-x,0),_.push(0,0,1),g.push(E/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){let E=x+u*p,M=x+u*(p+1),w=x+1+u*(p+1),T=x+1+u*p;f.push(E,M,T),f.push(M,w,T)}this.setIndex(f),this.setAttribute("position",new Lt(v,3)),this.setAttribute("normal",new Lt(_,3)),this.setAttribute("uv",new Lt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tc(t.width,t.height,t.widthSegments,t.heightSegments)}},Ja=class rc extends Qt{constructor(t=1,r=32,i=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:r,heightSegments:i,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},r=Math.max(3,Math.floor(r)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),u=0,h=[],c=new F,d=new F,f=[],v=[],_=[],g=[];for(let p=0;p<=i;p++){let x=[],E=p/i,M=s+E*o,w=t*Math.cos(M),T=Math.sqrt(t*t-w*w),m=0;p===0&&s===0?m=.5/r:p===i&&l===Math.PI&&(m=-.5/r);for(let y=0;y<=r;y++){let R=y/r,L=a+R*n;c.x=-T*Math.cos(L),c.y=w,c.z=T*Math.sin(L),v.push(c.x,c.y,c.z),d.copy(c).normalize(),_.push(d.x,d.y,d.z),g.push(R+m,1-E),x.push(u++)}h.push(x)}for(let p=0;p<i;p++)for(let x=0;x<r;x++){let E=h[p][x+1],M=h[p][x],w=h[p+1][x],T=h[p+1][x+1];(p!==0||s>0)&&f.push(E,M,T),(p!==i-1||l<Math.PI)&&f.push(M,w,T)}this.setIndex(f),this.setAttribute("position",new Lt(v,3)),this.setAttribute("normal",new Lt(_,3)),this.setAttribute("uv",new Lt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ic=class ac extends Qt{constructor(t=new Wu(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),r=64,i=1,a=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:r,radius:i,radialSegments:a,closed:n};let s=t.computeFrenetFrames(r,n);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new F,l=new F,u=new pe,h=new F,c=[],d=[],f=[],v=[];_(),this.setIndex(v),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(d,3)),this.setAttribute("uv",new Lt(f,2));function _(){for(let E=0;E<r;E++)g(E);g(n===!1?r:0),x(),p()}function g(E){h=t.getPointAt(E/r,h);let M=s.normals[E],w=s.binormals[E];for(let T=0;T<=a;T++){let m=T/a*Math.PI*2,y=Math.sin(m),R=-Math.cos(m);l.x=R*M.x+y*w.x,l.y=R*M.y+y*w.y,l.z=R*M.z+y*w.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,c.push(o.x,o.y,o.z)}}function p(){for(let E=1;E<=r;E++)for(let M=1;M<=a;M++){let w=(a+1)*(E-1)+(M-1),T=(a+1)*E+(M-1),m=(a+1)*E+M,y=(a+1)*(E-1)+M;v.push(w,T,y),v.push(T,m,y)}}function x(){for(let E=0;E<=r;E++)for(let M=0;M<=a;M++)u.x=E/r,u.y=M/a,f.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ac(new $n[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},nc=class extends Ma{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ft(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function va(e){let t={};for(let r in e){t[r]={};for(let i in e[r]){let a=e[r][i];if(Th(a))a.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[r][i]=null):t[r][i]=a.clone();else if(Array.isArray(a))if(Th(a[0])){let n=[];for(let s=0,o=a.length;s<o;s++)n[s]=a[s].clone();t[r][i]=n}else t[r][i]=a.slice();else t[r][i]=a}}return t}function mr(e){let t={};for(let r=0;r<e.length;r++){let i=va(e[r]);for(let a in i)t[a]=i[a]}return t}function Th(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Xp(e){let t=[];for(let r=0;r<e.length;r++)t.push(e[r].clone());return t}function sc(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Mt.workingColorSpace}var qp={clone:va,merge:mr},jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vr=class extends Ma{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jp,this.fragmentShader=Yp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=va(e.uniforms),this.uniformsGroups=Xp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let r={};for(let i in this.extensions)this.extensions[i]===!0&&(r[i]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let r in e.uniforms){let i=e.uniforms[r];switch(this.uniforms[r]={},i.type){case"t":this.uniforms[r].value=t[i.value]||null;break;case"c":this.uniforms[r].value=new ft().setHex(i.value);break;case"v2":this.uniforms[r].value=new pe().fromArray(i.value);break;case"v3":this.uniforms[r].value=new F().fromArray(i.value);break;case"v4":this.uniforms[r].value=new zt().fromArray(i.value);break;case"m3":this.uniforms[r].value=new st().fromArray(i.value);break;case"m4":this.uniforms[r].value=new It().fromArray(i.value);break;default:this.uniforms[r].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Jp=class extends vr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},oc=class extends Ma{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Io,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wr,this.combine=Vo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zp=class extends Ma{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Td,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Kp=class extends Ma{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ia(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Nn(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Za=class{constructor(e,t,r,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(r),this.sampleValues=t,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,r=this._cachedIndex,i=t[r],a=t[r-1];r:{e:{let n;t:{i:if(!(e<i)){for(let s=r+2;;){if(i===void 0){if(e<a)break i;return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===s)break;if(a=i,i=t[++r],e<i)break e}n=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(r=2,a=s);for(let o=r-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===o)break;if(i=a,a=t[--r-1],e>=a)break e}n=r,r=0;break t}break r}for(;r<n;){let s=r+n>>>1;e<t[s]?n=s:r=s+1}if(i=t[r],a=t[r-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,a,i)}return this.interpolate_(r,a,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,r=this.sampleValues,i=this.valueSize,a=e*i;for(let n=0;n!==i;++n)t[n]=r[a+n];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$p=class extends Za{constructor(e,t,r,i){super(e,t,r,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yl,endingEnd:Yl}}intervalChanged_(e,t,r){let i=this.parameterPositions,a=e-2,n=e+1,s=i[a],o=i[n];if(s===void 0)switch(this.getSettings_().endingStart){case Jl:a=e,s=2*t-r;break;case Zl:a=i.length-2,s=t+i[a]-i[a+1];break;default:a=e,s=r}if(o===void 0)switch(this.getSettings_().endingEnd){case Jl:n=e,o=2*r-t;break;case Zl:n=1,o=r+i[1]-i[0];break;default:n=e-1,o=t}let l=(r-t)*.5,u=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-r),this._offsetPrev=a*u,this._offsetNext=n*u}interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,u=this._offsetPrev,h=this._offsetNext,c=this._weightPrev,d=this._weightNext,f=(r-t)/(i-t),v=f*f,_=v*f,g=-c*_+2*c*v-c*f,p=(1+c)*_+(-1.5-2*c)*v+(-.5+c)*f+1,x=(-1-d)*_+(1.5+d)*v+.5*f,E=d*_-d*v;for(let M=0;M!==s;++M)a[M]=g*n[u+M]+p*n[l+M]+x*n[o+M]+E*n[h+M];return a}},Qp=class extends Za{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,u=(r-t)/(i-t),h=1-u;for(let c=0;c!==s;++c)a[c]=n[l+c]*h+n[o+c]*u;return a}},ef=class extends Za{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e){return this.copySampleValue_(e-1)}},tf=class extends Za{interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,u=this.inTangents,h=this.outTangents;if(!u||!h){let f=(r-t)/(i-t),v=1-f;for(let _=0;_!==s;++_)a[_]=n[l+_]*v+n[o+_]*f;return a}let c=s*2,d=e-1;for(let f=0;f!==s;++f){let v=n[l+f],_=n[o+f],g=d*c+f*2,p=h[g],x=h[g+1],E=e*c+f*2,M=u[E],w=u[E+1],T=af(r,t,p,M,i);a[f]=lc(T,v,x,w,_)}return a}};function lc(e,t,r,i,a){let n=1-e;return n*n*n*t+3*n*n*e*r+3*n*e*e*i+e*e*e*a}function rf(e,t,r,i,a){let n=1-e;return 3*n*n*(r-t)+6*n*e*(i-r)+3*e*e*(a-i)}function af(e,t,r,i,a){let n=(e-t)/(a-t);for(let s=0;s<8;s++){let o=lc(n,t,r,i,a)-e;if(Math.abs(o)<1e-10)break;let l=rf(n,t,r,i,a);if(Math.abs(l)<1e-10)break;n=Math.max(0,Math.min(1,n-o/l))}return n}var ii=class{constructor(e,t,r,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ia(t,this.TimeBufferType),this.values=ia(r,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,r;if(t.toJSON!==this.toJSON)r=t.toJSON(e);else{r={name:e.name,times:ia(e.times,Array),values:ia(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(r.interpolation=i),Nn(e.settings)&&(r.settings={inTangents:ia(e.settings.inTangents,Array),outTangents:ia(e.settings.outTangents,Array)})}return r.type=e.ValueTypeName,r}InterpolantFactoryMethodDiscrete(e){return new ef(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $p(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new tf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Yn:t=this.InterpolantFactoryMethodDiscrete;break;case Uo:t=this.InterpolantFactoryMethodLinear;break;case vs:t=this.InterpolantFactoryMethodSmooth;break;case jl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(r);return Qe("KeyframeTrack:",r),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yn;case this.InterpolantFactoryMethodLinear:return Uo;case this.InterpolantFactoryMethodSmooth:return vs;case this.InterpolantFactoryMethodBezier:return jl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let r=0,i=t.length;r!==i;++r)t[r]+=e;Nn(this.settings)&&(wh(this.settings.inTangents,e),wh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let r=0,i=t.length;r!==i;++r)t[r]*=e;Nn(this.settings)&&(Ah(this.settings.inTangents,e),Ah(this.settings.outTangents,e))}return this}trim(e,t){let r=this.times,i=r.length,a=0,n=i-1;for(;a!==i&&r[a]<e;)++a;for(;n!==-1&&r[n]>t;)--n;if(++n,a!==0||n!==i){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=r.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let r=this.times,i=this.values,a=r.length;a===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=r[s];if(typeof o=="number"&&isNaN(o)){Ke("KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){Ke("KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(i!==void 0&&Od(i))for(let s=0,o=i.length;s!==o;++s){let l=i[s];if(isNaN(l)){Ke("KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),r=this.getValueSize(),i=this.getInterpolation()===vs,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],u=e[s+1];if(l!==u&&(s!==1||l!==e[0]))if(i)o=!0;else{let h=s*r,c=h-r,d=h+r;for(let f=0;f!==r;++f){let v=t[h+f];if(v!==t[c+f]||v!==t[d+f]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let h=s*r,c=n*r;for(let d=0;d!==r;++d)t[c+d]=t[h+d]}++n}}if(a>0){e[n]=e[a];for(let s=a*r,o=n*r,l=0;l!==r;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*r)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),r=this.constructor,i=new r(this.name,e,t);return i.createInterpolant=this.createInterpolant,Nn(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function wh(e,t){for(let r=0,i=e.length;r!==i;r+=2)e[r]+=t}function Ah(e,t){for(let r=0,i=e.length;r!==i;r+=2)e[r]*=t}ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=Uo;var Ka=class extends ii{constructor(e,t,r){super(e,t,r)}};Ka.prototype.ValueTypeName="bool";Ka.prototype.ValueBufferType=Array;Ka.prototype.DefaultInterpolation=Yn;Ka.prototype.InterpolantFactoryMethodLinear=void 0;Ka.prototype.InterpolantFactoryMethodSmooth=void 0;var nf=class extends ii{constructor(e,t,r,i){super(e,t,r,i)}};nf.prototype.ValueTypeName="color";var sf=class extends ii{constructor(e,t,r,i){super(e,t,r,i)}};sf.prototype.ValueTypeName="number";var of=class extends Za{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(r-t)/(i-t),l=e*s;for(let u=l+s;l!==u;l+=4)_r.slerpFlat(a,0,n,l-s,n,l,o);return a}},hc=class extends ii{constructor(e,t,r,i){super(e,t,r,i)}InterpolantFactoryMethodLinear(e){return new of(this.times,this.values,this.getValueSize(),e)}};hc.prototype.ValueTypeName="quaternion";hc.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends ii{constructor(e,t,r){super(e,t,r)}};$a.prototype.ValueTypeName="string";$a.prototype.ValueBufferType=Array;$a.prototype.DefaultInterpolation=Yn;$a.prototype.InterpolantFactoryMethodLinear=void 0;$a.prototype.InterpolantFactoryMethodSmooth=void 0;var lf=class extends ii{constructor(e,t,r,i){super(e,t,r,i)}};lf.prototype.ValueTypeName="vector";var hf=class{constructor(e,t,r){let i=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this._abortController=null,this.itemStart=function(u){s++,a===!1&&i.onStart!==void 0&&i.onStart(u,n,s),a=!0},this.itemEnd=function(u){n++,i.onProgress!==void 0&&i.onProgress(u,n,s),n===s&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),o?o(u):u},this.setURLModifier=function(u){return o=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,c=l.length;h<c;h+=2){let d=l[h],f=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},uf=new hf,cf=class{constructor(e){this.manager=e!==void 0?e:uf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let r=this;return new Promise(function(i,a){r.load(e,i,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};cf.DEFAULT_MATERIAL_NAME="__DEFAULT";var df=class extends ei{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},qs=new It,Rh=new F,Ch=new F,pf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=Tr,this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xa,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Rh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rh),Ch.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ch),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,r,i){qs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(qs,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,n=i?i.z/a.x:1,s=i?i.w/a.y:1,o=i?i.x/a.x:0,l=i?i.y/a.y:0;e.coordinateSystem===Wa||e.reversedDepth?t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+l,0,0,1,0,0,0,0,1):t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+l,0,0,.5,.5,0,0,0,1),t.multiply(qs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Dn=new F,Un=new _r,Jr=new F,is=class extends ei{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=Xr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Dn,Un,Jr),Jr.x===1&&Jr.y===1&&Jr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dn,Un,Jr.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){let i=super.updateWorldMatrix(e,t,r);return this.matrixWorld.decompose(Dn,Un,Jr),Jr.x===1&&Jr.y===1&&Jr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dn,Un,Jr.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Ti=new F,Ph=new pe,Lh=new pe,Lr=class extends is{constructor(e=50,t=1,r=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Oo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ms*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Oo*2*Math.atan(Math.tan(Ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z)}getViewSize(e,t){return this.getViewBounds(e,Ph,Lh),t.subVectors(Lh,Ph)}setViewOffset(e,t,r,i,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=i,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ms*.5*this.fov)/this.zoom,r=2*t,i=this.aspect*r,a=-.5*i,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*i/o,t-=n.offsetY*r/l,i*=n.width/o,r*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},uc=class extends is{constructor(e=-1,t=1,r=1,i=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=i,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,i,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=i,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,i=(this.top+this.bottom)/2,a=r-e,n=r+e,s=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=u*this.view.offsetY,o=s-u*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ff=class extends pf{constructor(){super(new uc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cc=class extends df{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ei.DEFAULT_UP),this.updateMatrix(),this.target=new ei,this.shadow=new ff}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},dc=class extends Qt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},aa=-90,na=1,nl=class extends ei{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Lr(aa,na,e,t);i.layers=this.layers,this.add(i);let a=new Lr(aa,na,e,t);a.layers=this.layers,this.add(a);let n=new Lr(aa,na,e,t);n.layers=this.layers,this.add(n);let s=new Lr(aa,na,e,t);s.layers=this.layers,this.add(s);let o=new Lr(aa,na,e,t);o.layers=this.layers,this.add(o);let l=new Lr(aa,na,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[r,i,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===Xr)r.up.set(0,1,0),r.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Wa)r.up.set(0,-1,0),r.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,u]=this.children,h=e.getRenderTarget(),c=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let v=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(r,0,i),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(r,1,i),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(r,2,i),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(r,3,i),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(r,4,i),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),r.texture.mipmapsAutoUpdate=v,e.setRenderTarget(r,5,i),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,c,d),e.xr.enabled=f,r.texture.needsPMREMUpdate=!0}},mf=class extends Lr{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},sl="\\[\\]\\.:\\/",gf=new RegExp("["+sl+"]","g"),ol="[^"+sl+"]",vf="[^"+sl.replace("\\.","")+"]",_f=/((?:WC+[\/:])*)/.source.replace("WC",ol),Mf=/(WCOD+)?/.source.replace("WCOD",vf),xf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ol),yf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ol),Sf=new RegExp("^"+_f+Mf+xf+yf+"$"),bf=["material","materials","bones","map"],In=["__proto__","constructor","prototype"],Ef=class{constructor(e,t,r){let i=r||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let r=this._targetGroup.nCachedObjects_,i=this._bindings[r];i!==void 0&&i.getValue(e,t)}setValue(e,t){let r=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=r.length;i!==a;++i)r[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].unbind()}},Wt=class la{constructor(t,r,i){this.path=r,this.parsedPath=i||la.parseTrackName(r),this.node=la.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,r,i){return t&&t.isAnimationObjectGroup?new la.Composite(t,r,i):new la(t,r,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gf,"")}static parseTrackName(t){let r=Sf.exec(t);if(r===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:r[2],objectName:r[3],objectIndex:r[4],propertyName:r[5],propertyIndex:r[6]},a=i.nodeName&&i.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=i.nodeName.substring(a+1);bf.indexOf(n)!==-1&&(i.nodeName=i.nodeName.substring(0,a),i.objectName=n)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,r){if(r===void 0||r===""||r==="."||r===-1||r===t.name||r===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(r);if(i!==void 0)return i}if(t.children){let i=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===r||o.uuid===r)return o;let l=i(o.children);if(l)return l}return null},a=i(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,r){t[r]=this.targetObject[this.propertyName]}_getValue_array(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)t[r++]=i[a]}_getValue_arrayElement(t,r){t[r]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,r){this.resolvedProperty.toArray(t,r)}_setValue_direct(t,r){this.targetObject[this.propertyName]=t[r]}_setValue_direct_setNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=t[r++]}_setValue_array_setNeedsUpdate(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=t[r++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=t[r++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,r){this.resolvedProperty[this.propertyIndex]=t[r]}_setValue_arrayElement_setNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,r){this.resolvedProperty.fromArray(t,r)}_setValue_fromArray_setNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,r){this.bind(),this.getValue(t,r)}_setValue_unbound(t,r){this.bind(),this.setValue(t,r)}bind(){let t=this.node,r=this.parsedPath,i=r.objectName,a=r.propertyName,n=r.propertyIndex;if(t||(t=la.findNode(this.rootNode,r.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(In.includes(i)||In.includes(r.objectIndex)||In.includes(a)||In.includes(n)){Ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let u=r.objectIndex;switch(i){case"materials":if(!t.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===u){u=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(u!==void 0){if(t[u]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let s=t[a];if(s===void 0){let u=r.nodeName;Ke("PropertyBinding: Trying to update property for track: "+u+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}if(s[n]===void 0){Ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=Ef;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var W_=new Float32Array(1),X_=class{static{this.prototype.isMatrix2=!0}constructor(e,t,r,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,r,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let r=0;r<4;r++)this.elements[r]=e[r+t];return this}set(e,t,r,i){let a=this.elements;return a[0]=e,a[2]=t,a[1]=r,a[3]=i,this}};function Nh(e,t,r,i){let a=Tf(i);switch(r){case _u:return e*t;case xu:return e*t/a.components*a.byteLength;case Xo:return e*t/a.components*a.byteLength;case Gi:return e*t*2/a.components*a.byteLength;case qo:return e*t*2/a.components*a.byteLength;case Mu:return e*t*3/a.components*a.byteLength;case $r:return e*t*4/a.components*a.byteLength;case jo:return e*t*4/a.components*a.byteLength;case kn:case Vn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Gn:case Hn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ao:case so:return Math.max(e,16)*Math.max(t,8)/4;case io:case no:return Math.max(e,8)*Math.max(t,8)/2;case oo:case lo:case uo:case co:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ho:case qn:case po:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case mo:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case go:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case vo:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _o:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Mo:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case xo:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case yo:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case So:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case bo:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Eo:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case To:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case wo:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ao:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ro:case Co:case Po:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Lo:case No:return Math.ceil(e/4)*Math.ceil(t/4)*8;case jn:case Do:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${r} format.`)}function Tf(e){switch(e){case Tr:case fu:return{byteLength:1,components:1};case Ha:case mu:case Ur:return{byteLength:2,components:1};case Ho:case Wo:return{byteLength:2,components:4};case Qr:case Go:case Nr:return{byteLength:4,components:1};case gu:case vu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function pc(){let e=null,t=!1,r=null,i=null;function a(n,s){i=e.requestAnimationFrame(a),r(n,s)}return{start:function(){t!==!0&&r!==null&&e!==null&&(i=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(n){r=n},setContext:function(n){e=n}}}function wf(e){let t=new WeakMap;function r(l,u){let h=l.array,c=l.usage,d=h.byteLength,f=e.createBuffer();e.bindBuffer(u,f),e.bufferData(u,h,c),l.onUploadCallback();let v;if(h instanceof Float32Array)v=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)v=e.HALF_FLOAT;else if(h instanceof Uint16Array)v=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=e.SHORT;else if(h instanceof Uint32Array)v=e.UNSIGNED_INT;else if(h instanceof Int32Array)v=e.INT;else if(h instanceof Int8Array)v=e.BYTE;else if(h instanceof Uint8Array)v=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,u,h){let c=u.array,d=u.updateRanges;if(e.bindBuffer(h,l),d.length===0)e.bufferSubData(h,0,c);else{d.sort(a);let f=0;for(let v=1;v<d.length;v++){let _=d[f],g=d[v];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,d[f]=g)}d.length=f+1;for(let v=0,_=d.length;v<_;v++){let g=d[v];e.bufferSubData(h,g.start*c.BYTES_PER_ELEMENT,c,g.start,g.count)}u.clearUpdateRanges()}u.onUploadCallback()}function a(l,u){return l.start-u.start}function n(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);let u=t.get(l);u&&(e.deleteBuffer(u.buffer),t.delete(l))}function o(l,u){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let c=t.get(l);(!c||c.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,r(l,u));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,u),h.version=l.version}}return{get:n,remove:s,update:o}}var Af=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rf=`#ifdef USE_ALPHAHASH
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
#endif`,Cf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Df=`#ifdef USE_AOMAP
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
#endif`,Uf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,If=`#ifdef USE_BATCHING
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
#endif`,Of=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ff=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kf=`#ifdef USE_IRIDESCENCE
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
#endif`,Vf=`#ifdef USE_BUMPMAP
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
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zf=`#define PI 3.141592653589793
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
} // validated`,Kf=`vec3 transformedNormal = objectNormal;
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
#endif`,$f=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,em=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rm="gl_FragColor = linearToOutputTexel( gl_FragColor );",im=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,am=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sm=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lm=`#ifdef USE_ENVMAP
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
#endif`,hm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,um=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pm=`#ifdef USE_GRADIENTMAP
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
}`,fm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_m=`#ifdef USE_ANISOTROPY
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
#endif`,Mm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ym=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bm=`PhysicalMaterial material;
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
#endif`,Em=`uniform sampler2D dfgLUT;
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
}`,Tm=`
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
#endif`,wm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Am=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Um=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Im=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Om=`#if defined( USE_POINTS_UV )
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
#endif`,Fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,km=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gm=`#ifdef USE_MORPHTARGETS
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
#endif`,Hm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Jm=`#ifdef USE_NORMALMAP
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
#endif`,Zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$m=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,e0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,c0=`float getShadowMask() {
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
}`,d0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,p0=`#ifdef USE_SKINNING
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
#endif`,f0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m0=`#ifdef USE_SKINNING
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
#endif`,g0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,v0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,x0=`#ifdef USE_TRANSMISSION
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
#endif`,y0=`#ifdef USE_TRANSMISSION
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,w0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A0=`uniform sampler2D t2D;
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`uniform float backgroundBlurriness;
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
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N0=`#include <common>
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
}`,D0=`#if DEPTH_PACKING == 3200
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
}`,U0=`#define DISTANCE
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
}`,I0=`#define DISTANCE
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
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B0=`uniform float scale;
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
}`,z0=`uniform vec3 diffuse;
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
}`,k0=`#include <common>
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
}`,V0=`uniform vec3 diffuse;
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
}`,G0=`#define LAMBERT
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
}`,H0=`#define LAMBERT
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
}`,W0=`#define MATCAP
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
}`,X0=`#define MATCAP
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
}`,q0=`#define NORMAL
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
}`,j0=`#define NORMAL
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
}`,Y0=`#define PHONG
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
}`,J0=`#define PHONG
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
}`,Z0=`#define STANDARD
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
}`,K0=`#define STANDARD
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
}`,$0=`#define TOON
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
}`,Q0=`#define TOON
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
}`,eg=`uniform float size;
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
}`,tg=`uniform vec3 diffuse;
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
}`,rg=`#include <common>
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
}`,ig=`uniform vec3 color;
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
}`,ag=`uniform float rotation;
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
}`,ng=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:Af,alphahash_pars_fragment:Rf,alphamap_fragment:Cf,alphamap_pars_fragment:Pf,alphatest_fragment:Lf,alphatest_pars_fragment:Nf,aomap_fragment:Df,aomap_pars_fragment:Uf,batching_pars_vertex:If,batching_vertex:Of,begin_vertex:Ff,beginnormal_vertex:Bf,bsdfs:zf,iridescence_fragment:kf,bumpmap_pars_fragment:Vf,clipping_planes_fragment:Gf,clipping_planes_pars_fragment:Hf,clipping_planes_pars_vertex:Wf,clipping_planes_vertex:Xf,color_fragment:qf,color_pars_fragment:jf,color_pars_vertex:Yf,color_vertex:Jf,common:Zf,defaultnormal_vertex:Kf,displacementmap_pars_vertex:$f,displacementmap_vertex:Qf,emissivemap_fragment:em,emissivemap_pars_fragment:tm,colorspace_fragment:rm,colorspace_pars_fragment:im,envmap_fragment:am,envmap_common_pars_fragment:nm,envmap_pars_fragment:sm,envmap_pars_vertex:om,envmap_physical_pars_fragment:_m,envmap_vertex:lm,fog_vertex:hm,fog_pars_vertex:um,fog_fragment:cm,fog_pars_fragment:dm,gradientmap_pars_fragment:pm,lightmap_pars_fragment:fm,lights_lambert_fragment:mm,lights_lambert_pars_fragment:gm,lights_pars_begin:vm,lights_toon_fragment:Mm,lights_toon_pars_fragment:xm,lights_phong_fragment:ym,lights_phong_pars_fragment:Sm,lights_physical_fragment:bm,lights_physical_pars_fragment:Em,lights_fragment_begin:Tm,lights_fragment_maps:wm,lights_fragment_end:Am,lightprobes_pars_fragment:Rm,logdepthbuf_fragment:Cm,logdepthbuf_pars_fragment:Pm,logdepthbuf_pars_vertex:Lm,logdepthbuf_vertex:Nm,map_fragment:Dm,map_pars_fragment:Um,map_particle_fragment:Im,map_particle_pars_fragment:Om,metalnessmap_fragment:Fm,metalnessmap_pars_fragment:Bm,morphinstance_vertex:zm,morphcolor_vertex:km,morphnormal_vertex:Vm,morphtarget_pars_vertex:Gm,morphtarget_vertex:Hm,normal_fragment_begin:Wm,normal_fragment_maps:Xm,normal_pars_fragment:qm,normal_pars_vertex:jm,normal_vertex:Ym,normalmap_pars_fragment:Jm,clearcoat_normal_fragment_begin:Zm,clearcoat_normal_fragment_maps:Km,clearcoat_pars_fragment:$m,iridescence_pars_fragment:Qm,opaque_fragment:e0,packing:t0,premultiplied_alpha_fragment:r0,project_vertex:i0,dithering_fragment:a0,dithering_pars_fragment:n0,roughnessmap_fragment:s0,roughnessmap_pars_fragment:o0,shadowmap_pars_fragment:l0,shadowmap_pars_vertex:h0,shadowmap_vertex:u0,shadowmask_pars_fragment:c0,skinbase_vertex:d0,skinning_pars_vertex:p0,skinning_vertex:f0,skinnormal_vertex:m0,specularmap_fragment:g0,specularmap_pars_fragment:v0,tonemapping_fragment:_0,tonemapping_pars_fragment:M0,transmission_fragment:x0,transmission_pars_fragment:y0,uv_pars_fragment:S0,uv_pars_vertex:b0,uv_vertex:E0,worldpos_vertex:T0,background_vert:w0,background_frag:A0,backgroundCube_vert:R0,backgroundCube_frag:C0,cube_vert:P0,cube_frag:L0,depth_vert:N0,depth_frag:D0,distance_vert:U0,distance_frag:I0,equirect_vert:O0,equirect_frag:F0,linedashed_vert:B0,linedashed_frag:z0,meshbasic_vert:k0,meshbasic_frag:V0,meshlambert_vert:G0,meshlambert_frag:H0,meshmatcap_vert:W0,meshmatcap_frag:X0,meshnormal_vert:q0,meshnormal_frag:j0,meshphong_vert:Y0,meshphong_frag:J0,meshphysical_vert:Z0,meshphysical_frag:K0,meshtoon_vert:$0,meshtoon_frag:Q0,points_vert:eg,points_frag:tg,shadow_vert:rg,shadow_frag:ig,sprite_vert:ag,sprite_frag:ng},ll=class extends Dr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let r={width:e,height:e,depth:1},i=[r,r,r,r,r,r];this.texture=new Uu(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new rs(5,5,5),a=new vr({name:"CubemapFromEquirect",uniforms:va(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:yr,blending:ua});a.uniforms.tEquirect.value=t;let n=new qt(i,a),s=t.minFilter;return t.minFilter===da&&(t.minFilter=xr),new nl(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,r=!0,i=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,r,i);e.setRenderTarget(a)}},fc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new nl(1,10,null),this._boxMesh=new qt(new rs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let r;return e.mapping===Ri||e.mapping===Vi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uh(this._name)),r=this._cubemapMaterial,r.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Dh(this._name)),r=this._equirectMaterial),r.uniforms.envMap.value=e,this.render(t,0,r),t}render(e,t,r){let i=this._boxMesh,a=this._cubeCamera;i.material=r,a.renderTarget=e,a.activeMipmapLevel=t;let n=e.width>>t;e.viewport.set(0,0,n,n),a.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function es(e,t,r){return new ll(e,{minFilter:da,generateMipmaps:t,type:Ur,colorSpace:Jn,depthBuffer:r})}function xa(e,t,r){return new vr({name:e,uniforms:t,vertexShader:ht.cube_vert,fragmentShader:r,side:yr,blending:ua,depthTest:!1,depthWrite:!1})}function Dh(e){return xa(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Uh(e){return xa(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var sg=256,Ih=256,og=512,lg=class{constructor(e){this._cubeMapGenerator=new fc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,r=null){let i=t*9-1,a=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,n=Math.min(Math.max(Fo(6/a),16),sg),s=Math.min(2*n,Ih),o=2/s,l=2/n,u=Math.max(Math.sqrt(Math.max(a*a-l*l/3-o*o/6,0)),.25*l);r!==null&&r.width!==n&&(r.dispose(),r=null),r===null&&(r=es(n,!1,!1),r.texture.minFilter=xr);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=hg());let c=this._blurMaterial.uniforms;return c.envMap.value=h.texture,c.falloff.value=-.5/(u*u),c.level.value=Math.log2(h.width/s),c.sourceSize.value=s,c.radius.value=n>16?Math.ceil(4*u/o):0,this._cubeMapGenerator.render(r,0,this._blurMaterial),r}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Ri||e.mapping===Vi?t[0].width||t[0].image.width:t.width/8,i=Math.min(Math.max(Fo(r),Ih),og);return this._sourceTarget!==null&&this._sourceTarget.width!==i&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=es(i,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function hg(){return xa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Te={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Kr={basic:{uniforms:mr([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:mr([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new ft(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:mr([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:mr([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:mr([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new ft(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:mr([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:mr([Te.points,Te.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:mr([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:mr([Te.common,Te.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:mr([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:mr([Te.sprite,Te.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:mr([Te.common,Te.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:mr([Te.lights,Te.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Kr.physical={uniforms:mr([Kr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var On={r:0,b:0,g:0},ug=new It,mc=new st;mc.set(-1,0,0,0,1,0,0,0,1);function cg(e,t,r,i,a,n){let s=new ft(0),o=a===!0?0:1,l,u,h=null,c=0,d=null,f=new WeakMap,v=null;function _(w){let T=w.isScene===!0?w.background:null;if(T&&T.isTexture){let m=T.mapping;(m===Ri||m===Vi||m===Bn||m===zn)&&w.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(w):T=t.get(T)}return T}function g(w){let T=w.background,m=f.get(w);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(w,m));let y=w.backgroundBlurriness;if(m.texture!==T||m.version!==T.pmremVersion||m.blurriness!==y){let R=T.image;if(!(R&&(T.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;v===null&&(v=new lg(e)),m.renderTarget=v.fromTexture(T,y,m.renderTarget),m.texture!==T&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),T.addEventListener("dispose",m.onTextureDispose),m.texture=T),m.version=T.pmremVersion,m.blurriness=y}return m.renderTarget.texture}function p(w){let T=!1,m=_(w);m===null?E(s,o):m&&m.isColor&&(E(m,1),T=!0);let y=e.xr.getEnvironmentBlendMode();y==="additive"?r.buffers.color.setClear(0,0,0,1,n):y==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,n),(e.autoClear||T)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function x(w,T){let m=_(T);m&&m.isCubeTexture?(u===void 0&&(u=new qt(new rs(1,1,1),new vr({name:"BackgroundCubeMaterial",uniforms:va(Kr.backgroundCube.uniforms),vertexShader:Kr.backgroundCube.vertexShader,fragmentShader:Kr.backgroundCube.fragmentShader,side:yr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(y,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=m,u.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ug.makeRotationFromEuler(T.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(mc),u.material.toneMapped=Mt.getTransfer(m.colorSpace)!==Rt,(h!==m||c!==m.version||d!==e.toneMapping)&&(u.material.needsUpdate=!0,h=m,c=m.version,d=e.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new qt(new ri(2,2),new vr({name:"BackgroundMaterial",uniforms:va(Kr.background.uniforms),vertexShader:Kr.background.vertexShader,fragmentShader:Kr.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Mt.getTransfer(m.colorSpace)!==Rt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||c!==m.version||d!==e.toneMapping)&&(l.material.needsUpdate=!0,h=m,c=m.version,d=e.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function E(w,T){w.getRGB(On,sc(e)),r.buffers.color.setClear(On.r,On.g,On.b,T,n)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return s},setClearColor:function(w,T=1){s.set(w),o=T,E(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,E(s,o)},render:p,addToRenderList:x,dispose:M}}function dg(e,t){let r=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=d(null),n=a,s=!1;function o(N,B,I,z,V){let K=!1,W=c(N,z,I,B);n!==W&&(n=W,u(n.object)),K=f(N,z,I,V),K&&v(N,z,I,V),V!==null&&t.update(V,e.ELEMENT_ARRAY_BUFFER),(K||s)&&(s=!1,M(N,B,I,z),V!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return e.createVertexArray()}function u(N){return e.bindVertexArray(N)}function h(N){return e.deleteVertexArray(N)}function c(N,B,I,z){let V=z.wireframe===!0,K=i[B.id];K===void 0&&(K={},i[B.id]=K);let W=N.isInstancedMesh===!0?N.id:0,$=K[W];$===void 0&&($={},K[W]=$);let j=$[I.id];j===void 0&&(j={},$[I.id]=j);let Y=j[V];return Y===void 0&&(Y=d(l()),j[V]=Y),Y}function d(N){let B=[],I=[],z=[];for(let V=0;V<r;V++)B[V]=0,I[V]=0,z[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:I,attributeDivisors:z,object:N,attributes:{},index:null}}function f(N,B,I,z){let V=n.attributes,K=B.attributes,W=0,$=I.getAttributes();for(let j in $)if($[j].location>=0){let Y=V[j],Re=K[j];if(Re===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(Re=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(Re=N.instanceColor)),Y===void 0||Y.attribute!==Re||Re&&Y.data!==Re.data)return!0;W++}return n.attributesNum!==W||n.index!==z}function v(N,B,I,z){let V={},K=B.attributes,W=0,$=I.getAttributes();for(let j in $)if($[j].location>=0){let Y=K[j];Y===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(Y=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(Y=N.instanceColor));let Re={};Re.attribute=Y,Y&&Y.data&&(Re.data=Y.data),V[j]=Re,W++}n.attributes=V,n.attributesNum=W,n.index=z}function _(){let N=n.newAttributes;for(let B=0,I=N.length;B<I;B++)N[B]=0}function g(N){p(N,0)}function p(N,B){let I=n.newAttributes,z=n.enabledAttributes,V=n.attributeDivisors;I[N]=1,z[N]===0&&(e.enableVertexAttribArray(N),z[N]=1),V[N]!==B&&(e.vertexAttribDivisor(N,B),V[N]=B)}function x(){let N=n.newAttributes,B=n.enabledAttributes;for(let I=0,z=B.length;I<z;I++)B[I]!==N[I]&&(e.disableVertexAttribArray(I),B[I]=0)}function E(N,B,I,z,V,K,W){W===!0?e.vertexAttribIPointer(N,B,I,V,K):e.vertexAttribPointer(N,B,I,z,V,K)}function M(N,B,I,z){_();let V=z.attributes,K=I.getAttributes(),W=B.defaultAttributeValues;for(let $ in K){let j=K[$];if(j.location>=0){let Y=V[$];if(Y===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(Y=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(Y=N.instanceColor)),Y!==void 0){let Re=Y.normalized,Le=Y.itemSize,Q=t.get(Y);if(Q===void 0)continue;let ne=Q.buffer,ge=Q.type,be=Q.bytesPerElement,De=ge===e.INT||ge===e.UNSIGNED_INT||Y.gpuType===Go;if(Y.isInterleavedBufferAttribute){let ue=Y.data,rt=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,mt=Y.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let Ne=0;Ne<j.locationSize;Ne++)p(j.location+Ne,ue.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Ne=0;Ne<j.locationSize;Ne++)g(j.location+Ne);e.bindBuffer(e.ARRAY_BUFFER,ne);for(let Ne=0;Ne<j.locationSize;Ne++)E(j.location+Ne,Le/j.locationSize,ge,Re,rt*be,(mt+Le/j.locationSize*Ne)*be,De)}else{if(Y.isInstancedBufferAttribute){for(let ue=0;ue<j.locationSize;ue++)p(j.location+ue,Y.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ue=0;ue<j.locationSize;ue++)g(j.location+ue);e.bindBuffer(e.ARRAY_BUFFER,ne);for(let ue=0;ue<j.locationSize;ue++)E(j.location+ue,Le/j.locationSize,ge,Re,Le*be,Le/j.locationSize*ue*be,De)}}else if(W!==void 0){let Re=W[$];if(Re!==void 0)switch(Re.length){case 2:e.vertexAttrib2fv(j.location,Re);break;case 3:e.vertexAttrib3fv(j.location,Re);break;case 4:e.vertexAttrib4fv(j.location,Re);break;default:e.vertexAttrib1fv(j.location,Re)}}}}x()}function w(){R();for(let N in i){let B=i[N];for(let I in B){let z=B[I];for(let V in z){let K=z[V];for(let W in K)h(K[W].object),delete K[W];delete z[V]}}delete i[N]}}function T(N){if(i[N.id]===void 0)return;let B=i[N.id];for(let I in B){let z=B[I];for(let V in z){let K=z[V];for(let W in K)h(K[W].object),delete K[W];delete z[V]}}delete i[N.id]}function m(N){for(let B in i){let I=i[B];for(let z in I){let V=I[z];if(V[N.id]===void 0)continue;let K=V[N.id];for(let W in K)h(K[W].object),delete K[W];delete V[N.id]}}}function y(N){for(let B in i){let I=i[B],z=N.isInstancedMesh===!0?N.id:0,V=I[z];if(V!==void 0){for(let K in V){let W=V[K];for(let $ in W)h(W[$].object),delete W[$];delete V[K]}delete I[z],Object.keys(I).length===0&&delete i[B]}}}function R(){L(),s=!0,n!==a&&(n=a,u(n.object))}function L(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:R,resetDefaultState:L,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:y,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function pg(e,t,r){let i;function a(l){i=l}function n(l,u){e.drawArrays(i,l,u),r.update(u,i,1)}function s(l,u,h){h!==0&&(e.drawArraysInstanced(i,l,u,h),r.update(u,i,h))}function o(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let c=0;for(let d=0;d<h;d++)c+=u[d];r.update(c,i,1)}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o}function fg(e,t,r,i){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(m){return!(m!==$r&&i.convert(m)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let y=m===Ur&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Tr&&m!==Nr&&!y&&i.convert(m)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=r.precision!==void 0?r.precision:"highp",h=l(u);h!==u&&(Qe("WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let c=r.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=r.logarithmicDepthBuffer===!0&&c===!1;r.reversedDepthBuffer===!0&&c===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),r.logarithmicDepthBuffer===!0&&c===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),x=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),E=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),w=e.getParameter(e.MAX_SAMPLES),T=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:c,maxTextures:f,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:M,maxSamples:w,samples:T}}function mg(e){let t=this,r=null,i=0,a=!1,n=!1,s=new wi,o=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,d){let f=c.length!==0||d||i!==0||a;return a=d,i=c.length,f},this.beginShadows=function(){n=!0,h(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(c,d){r=h(c,d,0)},this.setState=function(c,d,f){let v=c.clippingPlanes,_=c.clipIntersection,g=c.clipShadows,p=e.get(c);if(!a||v===null||v.length===0||n&&!g)n?h(null):u();else{let x=n?0:i,E=x*4,M=p.clippingState||null;l.value=M,M=h(v,d,E,f);for(let w=0;w!==E;++w)M[w]=r[w];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function u(){l.value!==r&&(l.value=r,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(c,d,f,v){let _=c!==null?c.length:0,g=null;if(_!==0){if(g=l.value,v!==!0||g===null){let p=f+_*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let E=0,M=f;E!==_;++E,M+=4)s.copy(c[E]).applyMatrix4(x,o),s.normal.toArray(g,M),g[M+3]=s.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var Oh=256,gg=3,vg=20,gc=256,vc=16,_g=3,Mg=new F,xg=new ft,Fh=class _c{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,r=0,i=.1,a=100,n={}){let{size:s=256,position:o=Mg}=n,l=this._renderer;this._setSize(s);let u=this._allocateTarget(),h=this._getSourceTarget(!0);r>0&&(h.texture.mipmapsAutoUpdate=!1);let c=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,v=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(xg));let g=new nl(i,a,h);return g.position.copy(o),g.update(l,t),l.autoClear=c,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=v,t.background=_,r>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(u,r)),this._applyPMREM(u),u}fromEquirectangular(t,r=null){return this._fromTexture(t,r)}fromCubemap(t,r=null){return this._fromTexture(t,r)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,r){return r>0?1-Math.sqrt(1-t/r):0}_setSize(t){this._cubeSize=Math.max(Oh,Fo(t))}_fromTexture(t,r){t.mapping===Ri||t.mapping===Vi?this._setSize(t.image.length===0?Oh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=r||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,r=es(t,!1,!1),i=Math.log2(t)-gg;for(let a=0;a<=i;a++)r.texture.mipmaps.push({width:t>>a,height:t>>a});return r.texture.name="PMREM",r.texture.isPMREMTexture=!0,r}_getSourceTarget(t=!1){let r=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==r||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=es(r,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=yg(),this._integrationMaterial=Sg());let r=this._cubeSize,i=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(r/vc);for(let s=0;s<=i;s++){let o=_c.lodToRoughness(s,i);if(s>i-_g)n.roughness.value=o,this._cubeMapGenerator.render(t,s,this._integrationMaterial);else{let l=o>0?Math.log2(r)+.5*Math.log2(6/(gc*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._cubeMapGenerator.render(t,s,this._ggxMaterial)}}}_blur(t,r){this._blurMaterial===null&&(this._blurMaterial=bg());let i=this._blurMaterial,a=i.uniforms,n=this._sourceTarget;a.sigma.value=Math.min(r,Math.PI)/Math.SQRT2,a.envMap.value=n.texture,this._cubeMapGenerator.render(t,0,i),a.envMap.value=t.texture,this._cubeMapGenerator.render(n,0,i)}};function yg(){return xa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gc}u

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
	`)}function Sg(){return xa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vc}},`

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
	`)}function bg(){return xa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vg}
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
	`)}function Eg(e){let t=new WeakMap,r=new WeakMap,i=null;function a(d,f=!1){return d==null?null:f?s(d):n(d)}function n(d){if(d&&d.isTexture){let f=d.mapping;if(f===Bn||f===zn)if(t.has(d)){let v=t.get(d).texture;return o(v,d.mapping)}else{let v=d.image;if(v&&v.height>0){let _=new ll(v.height);return _.fromEquirectangularTexture(e,d),t.set(d,_),d.addEventListener("dispose",u),o(_.texture,d.mapping)}else return null}}return d}function s(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,v=f===Bn||f===zn,_=f===Ri||f===Vi;if(v||_){let g=r.get(d),p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new Fh(e)),g=v?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,r.set(d,g),g.texture;if(g!==void 0)return g.texture;{let x=d.image;return v&&x&&x.height>0||_&&x&&l(x)?(i===null&&(i=new Fh(e)),g=v?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,r.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===Bn?d.mapping=Ri:f===zn&&(d.mapping=Vi),d}function l(d){let f=0,v=6;for(let _=0;_<v;_++)d[_]!==void 0&&f++;return f===v}function u(d){let f=d.target;f.removeEventListener("dispose",u);let v=t.get(f);v!==void 0&&(t.delete(f),v.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let v=r.get(f);v!==void 0&&(r.delete(f),v.dispose())}function c(){t=new WeakMap,r=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:c}}function Tg(e){let t={};function r(i){if(t[i]!==void 0)return t[i];let a=e.getExtension(i);return t[i]=a,a}return{has:function(i){return r(i)!==null},init:function(){r("EXT_color_buffer_float"),r("WEBGL_clip_cull_distance"),r("OES_texture_float_linear"),r("EXT_color_buffer_half_float"),r("WEBGL_multisampled_render_to_texture"),r("WEBGL_render_shared_exponent")},get:function(i){let a=r(i);return a===null&&pi("WebGLRenderer: "+i+" extension not supported."),a}}}function wg(e,t,r,i){let a={},n=new WeakMap,s=new FinalizationRegistry(v=>delete a[v]);function o(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(let g in v.attributes)t.remove(v.attributes[g]);v.removeEventListener("dispose",o),delete a[v.id],s.unregister(v);let _=n.get(v);_&&(t.remove(_),n.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,r.memory.geometries--}function u(v,_){return a[_.id]!==void 0||(_.addEventListener("dispose",o),a[_.id]=new WeakRef(_),s.register(_,_.id,_),r.memory.geometries++),_}function h(v){let _=v.attributes;for(let g in _)t.update(_[g],e.ARRAY_BUFFER)}function c(v){let _=v.index,g=v.attributes.position,p=0;if(g===void 0)return;let x=_!==null?_.count:g.count-1,E=g.count>=65535?Ko:Zo,M=new E(Math.ceil(x/3)*6,1),w=M.array;if(_!==null){let m=_.array;p=_.version;for(let y=0,R=0;y<x;y+=3){let L=m[y+0],N=m[y+1],B=m[y+2];w[R++]=L,w[R++]=N,w[R++]=N,w[R++]=B,w[R++]=B,w[R++]=L}}else{p=g.version;for(let m=0,y=0;m<x;m+=3){let R=m+0,L=m+1,N=m+2;w[y++]=R,w[y++]=L,w[y++]=L,w[y++]=N,w[y++]=N,w[y++]=R}}M.version=p;let T=n.get(v);T&&t.remove(T),n.set(v,M)}function d(v){let _=n.get(v);if(_){let g=v.index;g!==null&&_.version<g.version&&c(v)}else c(v);return n.get(v)}function f(){for(let v in a){let _=a[v].deref();_!==void 0&&l(_)}}return{get:u,update:h,getWireframeAttribute:d,dispose:f}}function Ag(e,t,r){let i;function a(c){i=c}let n,s;function o(c){n=c.type,s=c.bytesPerElement}function l(c,d){e.drawElements(i,d,n,c*s),r.update(d,i,1)}function u(c,d,f){f!==0&&(e.drawElementsInstanced(i,d,n,c*s,f),r.update(d,i,f))}function h(c,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,n,c,0,f);let v=0;for(let _=0;_<f;_++)v+=d[_];r.update(v,i,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h}function Rg(e){let t={geometries:0,textures:0},r={frame:0,calls:0,triangles:0,points:0,lines:0};function i(n,s,o){switch(r.calls++,s){case e.TRIANGLES:r.triangles+=o*(n/3);break;case e.LINES:r.lines+=o*(n/2);break;case e.LINE_STRIP:r.lines+=o*(n-1);break;case e.LINE_LOOP:r.lines+=o*n;break;case e.POINTS:r.points+=o*n;break;default:Ke("WebGLInfo: Unknown draw mode:",s);break}}function a(){r.calls=0,r.triangles=0,r.points=0,r.lines=0}return{memory:t,render:r,programs:null,autoReset:!0,reset:a,update:i}}function Cg(e,t,r){let i=new WeakMap,a=new zt;function n(s,o,l){let u=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,c=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==c){let f=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",f)};d!==void 0&&d.texture.dispose();let v=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],M=0;v===!0&&(M=1),_===!0&&(M=2),g===!0&&(M=3);let w=o.attributes.position.count*M,T=1;w>t.maxTextureSize&&(T=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let m=new Float32Array(w*T*4*c),y=new Tu(m,w,T,c);y.type=Nr,y.needsUpdate=!0;let R=M*4;for(let L=0;L<c;L++){let N=p[L],B=x[L],I=E[L],z=w*T*4*L;for(let V=0;V<N.count;V++){let K=V*R;v===!0&&(a.fromBufferAttribute(N,V),m[z+K+0]=a.x,m[z+K+1]=a.y,m[z+K+2]=a.z,m[z+K+3]=0),_===!0&&(a.fromBufferAttribute(B,V),m[z+K+4]=a.x,m[z+K+5]=a.y,m[z+K+6]=a.z,m[z+K+7]=0),g===!0&&(a.fromBufferAttribute(I,V),m[z+K+8]=a.x,m[z+K+9]=a.y,m[z+K+10]=a.z,m[z+K+11]=I.itemSize===4?a.w:1)}}d={count:c,texture:y,size:new pe(w,T)},i.set(o,d),o.addEventListener("dispose",f)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,r);else{let f=0;for(let _=0;_<u.length;_++)f+=u[_];let v=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",u)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,r),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:n}}function Pg(e,t,r,i,a){let n=new WeakMap;function s(u){let h=a.render.frame,c=u.geometry,d=t.get(u,c);if(n.get(d)!==h&&(t.update(d),n.set(d,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),n.get(u)!==h&&(r.update(u.instanceMatrix,e.ARRAY_BUFFER),u.instanceColor!==null&&r.update(u.instanceColor,e.ARRAY_BUFFER),n.set(u,h))),u.isSkinnedMesh){let f=u.skeleton;n.get(f)!==h&&(f.update(),n.set(f,h))}return d}function o(){n=new WeakMap}function l(u){let h=u.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),r.remove(h.instanceMatrix),h.instanceColor!==null&&r.remove(h.instanceColor)}return{update:s,dispose:o}}var Lg={[su]:"LINEAR_TONE_MAPPING",[ou]:"REINHARD_TONE_MAPPING",[lu]:"CINEON_TONE_MAPPING",[hu]:"ACES_FILMIC_TONE_MAPPING",[cu]:"AGX_TONE_MAPPING",[du]:"NEUTRAL_TONE_MAPPING",[uu]:"CUSTOM_TONE_MAPPING"};function Ng(e,t,r,i,a,n){let s=new Dr(t,r,{type:e,depthBuffer:a,stencilBuffer:n,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,u=null,h=new Qt;h.setAttribute("position",new Lt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Lt([0,2,0,0,2,0],2));let c=new Jp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new qt(h,c),f=new uc(-1,1,1,-1,0,1),v=null,_=null,g=!1,p,x=null,E=[],M=!1,w=performance.now();this.setSize=function(T,m){s.setSize(T,m),o!==null&&o.setSize(T,m),l!==null&&l.setSize(T,m);for(let y=0;y<E.length;y++){let R=E[y];R.setSize&&R.setSize(T,m)}},this.setEffects=function(T){E=T,M=E.length>0&&E[0].isRenderPass===!0;let m=s.width,y=s.height;E.length>0&&o===null&&(o=new Dr(m,y,{type:Ur,depthBuffer:!1,stencilBuffer:!1}),l=new Dr(m,y,{type:Ur,depthBuffer:!1,stencilBuffer:!1}));let R=a===!0&&E.some(L=>L.needsDepthTexture===!0);R!==(s.depthTexture!==null)&&(R===!0&&u===null&&(u=new ma(m,y),n===!0&&(u.format=ci,u.type=pa)),s.dispose(),s.depthTexture=R?u:null,s.resolveDepthBuffer=R,s.storeMultisampledDepthBuffer=R);for(let L=0;L<E.length;L++){let N=E[L];N.setSize&&N.setSize(m,y),R&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(u)}},this.begin=function(T,m){if(g||T.toneMapping===fi&&E.length===0)return!1;if(x=m,m!==null){let y=m.width,R=m.height;(s.width!==y||s.height!==R)&&this.setSize(y,R)}return M===!1&&T.setRenderTarget(s),p=T.toneMapping,T.toneMapping=fi,!0},this.hasRenderPass=function(){return M},this.end=function(T){T.toneMapping=p,g=!0;let m=performance.now(),y=(m-w)/1e3;w=m;let R=s,L=o;for(let N=0;N<E.length;N++){let B=E[N];B.enabled!==!1&&(B.render(T,L,R,y),B.needsSwap!==!1&&(R=L,L=L===o?l:o))}if(v!==T.outputColorSpace||_!==T.toneMapping){v=T.outputColorSpace,_=T.toneMapping,c.defines={},Mt.getTransfer(v)===Rt&&(c.defines.SRGB_TRANSFER="");let N=Lg[_];N&&(c.defines[N]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=R.texture,T.setRenderTarget(x),T.render(d,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),h.dispose(),c.dispose()}}var Mc=new Sr,xc=new ma(1,1),yc=new Iu(1),Sc=new Tu,bc=new Yd,Ec=new Uu,Bh=[],zh=[],kh=new Float32Array(16),Vh=new Float32Array(9),Gh=new Float32Array(4);function ya(e,t,r){let i=e[0];if(i<=0||i>0)return e;let a=t*r,n=Bh[a];if(n===void 0&&(n=new Float32Array(a),Bh[a]=n),t!==0){i.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=r,e[s].toArray(n,o)}return n}function Jt(e,t){if(e.length!==t.length)return!1;for(let r=0,i=e.length;r<i;r++)if(e[r]!==t[r])return!1;return!0}function Zt(e,t){for(let r=0,i=t.length;r<i;r++)e[r]=t[r]}function as(e,t){let r=zh[t];r===void 0&&(r=new Int32Array(t),zh[t]=r);for(let i=0;i!==t;++i)r[i]=e.allocateTextureUnit();return r}function Dg(e,t){let r=this.cache;r[0]!==t&&(e.uniform1f(this.addr,t),r[0]=t)}function Ug(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(Jt(r,t))return;e.uniform2fv(this.addr,t),Zt(r,t)}}function Ig(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else if(t.r!==void 0)(r[0]!==t.r||r[1]!==t.g||r[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),r[0]=t.r,r[1]=t.g,r[2]=t.b);else{if(Jt(r,t))return;e.uniform3fv(this.addr,t),Zt(r,t)}}function Og(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(Jt(r,t))return;e.uniform4fv(this.addr,t),Zt(r,t)}}function Fg(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(Jt(r,t))return;e.uniformMatrix2fv(this.addr,!1,t),Zt(r,t)}else{if(Jt(r,i))return;Gh.set(i),e.uniformMatrix2fv(this.addr,!1,Gh),Zt(r,i)}}function Bg(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(Jt(r,t))return;e.uniformMatrix3fv(this.addr,!1,t),Zt(r,t)}else{if(Jt(r,i))return;Vh.set(i),e.uniformMatrix3fv(this.addr,!1,Vh),Zt(r,i)}}function zg(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(Jt(r,t))return;e.uniformMatrix4fv(this.addr,!1,t),Zt(r,t)}else{if(Jt(r,i))return;kh.set(i),e.uniformMatrix4fv(this.addr,!1,kh),Zt(r,i)}}function kg(e,t){let r=this.cache;t=Number(t),r[0]!==t&&(e.uniform1i(this.addr,t),r[0]=t)}function Vg(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(Jt(r,t))return;e.uniform2iv(this.addr,t),Zt(r,t)}}function Gg(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(Jt(r,t))return;e.uniform3iv(this.addr,t),Zt(r,t)}}function Hg(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(Jt(r,t))return;e.uniform4iv(this.addr,t),Zt(r,t)}}function Wg(e,t){let r=this.cache;r[0]!==t&&(e.uniform1ui(this.addr,t),r[0]=t)}function Xg(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(Jt(r,t))return;e.uniform2uiv(this.addr,t),Zt(r,t)}}function qg(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(Jt(r,t))return;e.uniform3uiv(this.addr,t),Zt(r,t)}}function jg(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(Jt(r,t))return;e.uniform4uiv(this.addr,t),Zt(r,t)}}function ns(e){return e.version===0&&(e.compareFunction=bu,e.needsUpdate=!0),e}function Yg(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?n=ns(xc):n=Mc,r.setTexture2D(t||n,a)}function Jg(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),r.setTexture3D(t||bc,a)}function Zg(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let n;this.type===e.SAMPLER_CUBE_SHADOW?n=ns(yc):n=Ec,r.setTextureCube(t||n,a)}function Kg(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),r.setTexture2DArray(t||Sc,a)}function $g(e){switch(e){case 5126:return Dg;case 35664:return Ug;case 35665:return Ig;case 35666:return Og;case 35674:return Fg;case 35675:return Bg;case 35676:return zg;case 5124:case 35670:return kg;case 35667:case 35671:return Vg;case 35668:case 35672:return Gg;case 35669:case 35673:return Hg;case 5125:return Wg;case 36294:return Xg;case 36295:return qg;case 36296:return jg;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return Jg;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return Kg}}function Qg(e,t){e.uniform1fv(this.addr,t)}function ev(e,t){let r=ya(t,this.size,2);e.uniform2fv(this.addr,r)}function tv(e,t){let r=ya(t,this.size,3);e.uniform3fv(this.addr,r)}function rv(e,t){let r=ya(t,this.size,4);e.uniform4fv(this.addr,r)}function iv(e,t){let r=ya(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,r)}function av(e,t){let r=ya(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,r)}function nv(e,t){let r=ya(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,r)}function sv(e,t){e.uniform1iv(this.addr,t)}function ov(e,t){e.uniform2iv(this.addr,t)}function lv(e,t){e.uniform3iv(this.addr,t)}function hv(e,t){e.uniform4iv(this.addr,t)}function uv(e,t){e.uniform1uiv(this.addr,t)}function cv(e,t){e.uniform2uiv(this.addr,t)}function dv(e,t){e.uniform3uiv(this.addr,t)}function pv(e,t){e.uniform4uiv(this.addr,t)}function fv(e,t,r){let i=this.cache,a=t.length,n=as(r,a);Jt(i,n)||(e.uniform1iv(this.addr,n),Zt(i,n));let s;this.type===e.SAMPLER_2D_SHADOW?s=ns(xc):s=Mc;for(let o=0;o!==a;++o)r.setTexture2D(t[o]||s,n[o])}function mv(e,t,r){let i=this.cache,a=t.length,n=as(r,a);Jt(i,n)||(e.uniform1iv(this.addr,n),Zt(i,n));for(let s=0;s!==a;++s)r.setTexture3D(t[s]||bc,n[s])}function gv(e,t,r){let i=this.cache,a=t.length,n=as(r,a);Jt(i,n)||(e.uniform1iv(this.addr,n),Zt(i,n));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=ns(yc):s=Ec;for(let o=0;o!==a;++o)r.setTextureCube(t[o]||s,n[o])}function vv(e,t,r){let i=this.cache,a=t.length,n=as(r,a);Jt(i,n)||(e.uniform1iv(this.addr,n),Zt(i,n));for(let s=0;s!==a;++s)r.setTexture2DArray(t[s]||Sc,n[s])}function _v(e){switch(e){case 5126:return Qg;case 35664:return ev;case 35665:return tv;case 35666:return rv;case 35674:return iv;case 35675:return av;case 35676:return nv;case 5124:case 35670:return sv;case 35667:case 35671:return ov;case 35668:case 35672:return lv;case 35669:case 35673:return hv;case 5125:return uv;case 36294:return cv;case 36295:return dv;case 36296:return pv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return mv;case 35680:case 36300:case 36308:case 36293:return gv;case 36289:case 36303:case 36311:case 36292:return vv}}var Mv=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=$g(t.type)}},xv=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_v(t.type)}},yv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){let i=this.seq;for(let a=0,n=i.length;a!==n;++a){let s=i[a];s.setValue(e,t[s.id],r)}}},js=/(\w+)(\])?(\[|\.)?/g;function Hh(e,t){e.seq.push(t),e.map[t.id]=t}function Sv(e,t,r){let i=e.name,a=i.length;for(js.lastIndex=0;;){let n=js.exec(i),s=js.lastIndex,o=n[1],l=n[2]==="]",u=n[3];if(l&&(o=o|0),u===void 0||u==="["&&s+2===a){Hh(r,u===void 0?new Mv(o,e,t):new xv(o,e,t));break}else{let h=r.map[o];h===void 0&&(h=new yv(o),Hh(r,h)),r=h}}}var Xn=class{constructor(e,t){this.seq=[],this.map={};let r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<r;++n){let s=e.getActiveUniform(t,n),o=e.getUniformLocation(t,s.name);Sv(s,o,this)}let i=[],a=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(n):a.push(n);i.length>0&&(this.seq=i.concat(a))}setValue(e,t,r,i){let a=this.map[t];a!==void 0&&a.setValue(e,r,i)}setOptional(e,t,r){let i=t[r];i!==void 0&&this.setValue(e,r,i)}static upload(e,t,r,i){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=r[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,i)}}static seqWithValue(e,t){let r=[];for(let i=0,a=e.length;i!==a;++i){let n=e[i];n.id in t&&r.push(n)}return r}};function Wh(e,t,r){let i=e.createShader(t);return e.shaderSource(i,r),e.compileShader(i),i}var bv=37297,Ev=0;function Tv(e,t){let r=e.split(`
`),i=[],a=Math.max(t-6,0),n=Math.min(t+6,r.length);for(let s=a;s<n;s++){let o=s+1;i.push(`${o===t?">":" "} ${o}: ${r[s]}`)}return i.join(`
`)}var Xh=new st;function wv(e){Mt._getMatrix(Xh,Mt.workingColorSpace,e);let t=`mat3( ${Xh.elements.map(r=>r.toFixed(4))} )`;switch(Mt.getTransfer(e)){case Zn:return[t,"LinearTransferOETF"];case Rt:return[t,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function qh(e,t,r){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return r.toUpperCase()+`

`+a+`

`+Tv(e.getShaderSource(t),s)}else return a}function Av(e,t){let r=wv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${r[1]}( vec4( ${r[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Rv={[su]:"Linear",[ou]:"Reinhard",[lu]:"Cineon",[hu]:"ACESFilmic",[cu]:"AgX",[du]:"Neutral",[uu]:"Custom"};function Cv(e,t){let r=Rv[t];return r===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+r+"ToneMapping( color ); }"}var Fn=new F;function Pv(){Mt.getLuminanceCoefficients(Fn);let e=Fn.x.toFixed(4),t=Fn.y.toFixed(4),r=Fn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${r} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lv(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fa).join(`
`)}function Nv(e){let t=[];for(let r in e){let i=e[r];i!==!1&&t.push("#define "+r+" "+i)}return t.join(`
`)}function Dv(e,t){let r={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),r[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return r}function Fa(e){return e!==""}function jh(e,t){let r=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,r).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Yh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Uv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ko(e){return e.replace(Uv,Iv)}function Iv(e,t){let r=ht[t];if(r===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ko(r)}var Ov=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jh(e){return e.replace(Ov,Fv)}function Fv(e,t,r,i){let a="";for(let n=parseInt(t);n<parseInt(r);n++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function Zh(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Bv={[ha]:"SHADOWMAP_TYPE_PCF",[Ia]:"SHADOWMAP_TYPE_VSM"};function zv(e){return Bv[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var kv={[Vi]:"ENVMAP_MODE_REFRACTION"};function Vv(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":kv[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Gv={[Vo]:"ENVMAP_BLENDING_MULTIPLY",[Sd]:"ENVMAP_BLENDING_MIX",[bd]:"ENVMAP_BLENDING_ADD"};function Hv(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Gv[e.combine]||"ENVMAP_BLENDING_NONE"}function Wv(e,t,r,i){let a=e.getContext(),n=r.defines,s=r.vertexShader,o=r.fragmentShader,l=zv(r),u=r.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Vv(r),c=Hv(r),d=Lv(r),f=Nv(n),v=a.createProgram(),_,g,p=r.glslVersion?"#version "+r.glslVersion+`
`:"";r.isRawShaderMaterial?(_=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,f].filter(Fa).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,f].filter(Fa).join(`
`),g.length>0&&(g+=`
`)):(_=[Zh(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,f,r.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",r.batching?"#define USE_BATCHING":"",r.batchingColor?"#define USE_BATCHING_COLOR":"",r.instancing?"#define USE_INSTANCING":"",r.instancingColor?"#define USE_INSTANCING_COLOR":"",r.instancingMorph?"#define USE_INSTANCING_MORPH":"",r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.map?"#define USE_MAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+h:"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.displacementMap?"#define USE_DISPLACEMENTMAP":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.mapUv?"#define MAP_UV "+r.mapUv:"",r.alphaMapUv?"#define ALPHAMAP_UV "+r.alphaMapUv:"",r.lightMapUv?"#define LIGHTMAP_UV "+r.lightMapUv:"",r.aoMapUv?"#define AOMAP_UV "+r.aoMapUv:"",r.emissiveMapUv?"#define EMISSIVEMAP_UV "+r.emissiveMapUv:"",r.bumpMapUv?"#define BUMPMAP_UV "+r.bumpMapUv:"",r.normalMapUv?"#define NORMALMAP_UV "+r.normalMapUv:"",r.displacementMapUv?"#define DISPLACEMENTMAP_UV "+r.displacementMapUv:"",r.metalnessMapUv?"#define METALNESSMAP_UV "+r.metalnessMapUv:"",r.roughnessMapUv?"#define ROUGHNESSMAP_UV "+r.roughnessMapUv:"",r.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+r.anisotropyMapUv:"",r.clearcoatMapUv?"#define CLEARCOATMAP_UV "+r.clearcoatMapUv:"",r.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+r.clearcoatNormalMapUv:"",r.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+r.clearcoatRoughnessMapUv:"",r.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+r.diffuseRoughnessMapUv:"",r.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+r.iridescenceMapUv:"",r.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+r.iridescenceThicknessMapUv:"",r.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+r.sheenColorMapUv:"",r.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+r.sheenRoughnessMapUv:"",r.specularMapUv?"#define SPECULARMAP_UV "+r.specularMapUv:"",r.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+r.specularColorMapUv:"",r.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+r.specularIntensityMapUv:"",r.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+r.transmissionMapUv:"",r.thicknessMapUv?"#define THICKNESSMAP_UV "+r.thicknessMapUv:"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexNormals?"#define HAS_NORMAL":"",r.vertexColors?"#define USE_COLOR":"",r.vertexAlphas?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.flatShading?"#define FLAT_SHADED":"",r.skinning?"#define USE_SKINNING":"",r.morphTargets?"#define USE_MORPHTARGETS":"",r.morphNormals&&r.flatShading===!1?"#define USE_MORPHNORMALS":"",r.morphColors?"#define USE_MORPHCOLORS":"",r.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+r.morphTextureStride:"",r.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+r.morphTargetsCount:"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+l:"",r.sizeAttenuation?"#define USE_SIZEATTENUATION":"",r.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",r.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fa).join(`
`),g=[Zh(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,f,r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",r.map?"#define USE_MAP":"",r.matcap?"#define USE_MATCAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+u:"",r.envMap?"#define "+h:"",r.envMap?"#define "+c:"",r.envMapPMREM?"#define ENVMAP_MAX_LOD "+r.envMapMaxLod+".0":"",r.envMapPMREM?"#define ENVMAP_SIZE "+r.envMapSize+".0":"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoat?"#define USE_CLEARCOAT":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",r.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",r.dispersion?"#define USE_DISPERSION":"",r.retroreflection?"#define USE_RETROREFLECTION":"",r.iridescence?"#define USE_IRIDESCENCE":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaTest?"#define USE_ALPHATEST":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.sheen?"#define USE_SHEEN":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexColors||r.instancingColor?"#define USE_COLOR":"",r.vertexAlphas||r.batchingColor?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.gradientMap?"#define USE_GRADIENTMAP":"",r.flatShading?"#define FLAT_SHADED":"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+l:"",r.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",r.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",r.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",r.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",r.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",r.toneMapping!==fi?"#define TONE_MAPPING":"",r.toneMapping!==fi?ht.tonemapping_pars_fragment:"",r.toneMapping!==fi?Cv("toneMapping",r.toneMapping):"",r.dithering?"#define DITHERING":"",r.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,Av("linearToOutputTexel",r.outputColorSpace),Pv(),r.useDepthPacking?"#define DEPTH_PACKING "+r.depthPacking:"",`
`].filter(Fa).join(`
`)),s=ko(s),s=jh(s,r),s=Yh(s,r),o=ko(o),o=jh(o,r),o=Yh(o,r),s=Jh(s),o=Jh(o),r.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",r.glslVersion===Kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",r.glslVersion===Kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=p+_+s,E=p+g+o,M=Wh(a,a.VERTEX_SHADER,x),w=Wh(a,a.FRAGMENT_SHADER,E);a.attachShader(v,M),a.attachShader(v,w),r.index0AttributeName!==void 0?a.bindAttribLocation(v,0,r.index0AttributeName):r.hasPositionAttribute===!0&&a.bindAttribLocation(v,0,"position"),a.linkProgram(v);function T(L){if(e.debug.checkShaderErrors){let N=a.getProgramInfoLog(v)||"",B=a.getShaderInfoLog(M)||"",I=a.getShaderInfoLog(w)||"",z=N.trim(),V=B.trim(),K=I.trim(),W=!0,$=!0;if(a.getProgramParameter(v,a.LINK_STATUS)===!1)if(W=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,v,M,w);else{let j=qh(a,M,"vertex"),Y=qh(a,w,"fragment");Ke("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(v,a.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+z+`
`+j+`
`+Y)}else z!==""?Qe("WebGLProgram: Program Info Log:",z):(V===""||K==="")&&($=!1);$&&(L.diagnostics={runnable:W,programLog:z,vertexShader:{log:V,prefix:_},fragmentShader:{log:K,prefix:g}})}a.deleteShader(M),a.deleteShader(w),m=new Xn(a,v),y=Dv(a,v)}let m;this.getUniforms=function(){return m===void 0&&T(this),m};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let R=r.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=a.getProgramParameter(v,bv)),R},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(v),this.program=void 0},this.type=r.shaderType,this.name=r.shaderName,this.id=Ev++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=w,this}var Xv=0,qv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(r)===!1&&(i.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){let t=this.shaderCache,r=t.get(e);return r===void 0&&(r=new jv(e),t.set(e,r)),r}},jv=class{constructor(e){this.id=Xv++,this.code=e,this.usedTimes=0}};function Yv(e){return e===Gi||e===qn||e===jn}function Jv(e,t,r,i,a,n){let s=new Ru,o=new qv,l=new Set,u=[],h=new Map,c=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function v(m,y,R,L,N,B){let I=L.fog,z=N.geometry,V=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?L.environment:null,K=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,W=t.get(m.envMap||V,K),$=d[m.type],j=i.precision;m.precision!==null&&(j=i.getMaxPrecision(m.precision),j!==m.precision&&Qe("WebGLProgram.getParameters:",m.precision,"not supported, using",j,"instead."));let Y=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Re=Y!==void 0?Y.length:0,Le=0;z.morphAttributes.position!==void 0&&(Le=1),z.morphAttributes.normal!==void 0&&(Le=2),z.morphAttributes.color!==void 0&&(Le=3);let Q,ne,ge,be;if($){let D=Kr[$];Q=D.vertexShader,ne=D.fragmentShader}else{Q=m.vertexShader,ne=m.fragmentShader;let D=o.getVertexShaderStage(m),q=o.getFragmentShaderStage(m);o.update(m,D,q),ge=D.id,be=q.id}let De=e.getRenderTarget(),ue=e.state.buffers.depth.getReversed(),rt=N.isInstancedMesh===!0,mt=N.isBatchedMesh===!0,Ne=!!m.map,At=!!m.matcap,oe=!!W,ce=oe&&W.isPMREMTexture===!0,he=!!m.aoMap,de=!!m.lightMap,we=!!m.bumpMap&&m.wireframe===!1,Ie=!!m.normalMap,Be=!!m.displacementMap,nt=!!m.emissiveMap,it=!!m.metalnessMap,ut=!!m.roughnessMap,U=m.anisotropy>0,Dt=m.clearcoat>0,et=m.diffuseRoughness>0,Oe=m.dispersion>0,me=m.retroreflectivity>0,_t=m.iridescence>0,Xe=m.sheen>0,Ze=m.transmission>0,ct=U&&!!m.anisotropyMap,A=Dt&&!!m.clearcoatMap,b=Dt&&!!m.clearcoatNormalMap,H=Dt&&!!m.clearcoatRoughnessMap,te=et&&!!m.diffuseRoughnessMap,Z=_t&&!!m.iridescenceMap,_e=_t&&!!m.iridescenceThicknessMap,ve=Xe&&!!m.sheenColorMap,O=Xe&&!!m.sheenRoughnessMap,ae=!!m.specularMap,Ae=!!m.specularColorMap,ke=!!m.specularIntensityMap,C=Ze&&!!m.transmissionMap,se=Ze&&!!m.thicknessMap,re=!!m.gradientMap,fe=!!m.alphaMap,Pe=m.alphaTest>0,Ee=!!m.alphaHash,ie=!!m.extensions,We=fi;m.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(We=e.toneMapping);let at=ce?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Ve={shaderID:$,shaderType:m.type,shaderName:m.name,vertexShader:Q,fragmentShader:ne,defines:m.defines,customVertexShaderID:ge,customFragmentShaderID:be,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:j,batching:mt,batchingColor:mt&&N._colorsTexture!==null,instancing:rt,instancingColor:rt&&N.instanceColor!==null,instancingMorph:rt&&N.morphTexture!==null,outputColorSpace:De===null?e.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:Mt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Ne,matcap:At,envMap:oe,envMapMode:oe&&W.mapping,envMapPMREM:ce,envMapMaxLod:ce?at.length-1:null,envMapSize:ce?at[0].width:null,aoMap:he,lightMap:de,bumpMap:we,normalMap:Ie,displacementMap:Be,emissiveMap:nt,normalMapObjectSpace:Ie&&m.normalMapType===wd,normalMapTangentSpace:Ie&&m.normalMapType===Io,packedNormalMap:Ie&&m.normalMapType===Io&&Yv(m.normalMap.format),metalnessMap:it,roughnessMap:ut,anisotropy:U,anisotropyMap:ct,clearcoat:Dt,clearcoatMap:A,clearcoatNormalMap:b,clearcoatRoughnessMap:H,diffuseRoughness:et,diffuseRoughnessMap:te,dispersion:Oe,retroreflection:me,iridescence:_t,iridescenceMap:Z,iridescenceThicknessMap:_e,sheen:Xe,sheenColorMap:ve,sheenRoughnessMap:O,specularMap:ae,specularColorMap:Ae,specularIntensityMap:ke,transmission:Ze,transmissionMap:C,thicknessMap:se,gradientMap:re,opaque:m.transparent===!1&&m.blending===Ba&&m.alphaToCoverage===!1,alphaMap:fe,alphaTest:Pe,alphaHash:Ee,combine:m.combine,mapUv:Ne&&f(m.map.channel),aoMapUv:he&&f(m.aoMap.channel),lightMapUv:de&&f(m.lightMap.channel),bumpMapUv:we&&f(m.bumpMap.channel),normalMapUv:Ie&&f(m.normalMap.channel),displacementMapUv:Be&&f(m.displacementMap.channel),emissiveMapUv:nt&&f(m.emissiveMap.channel),metalnessMapUv:it&&f(m.metalnessMap.channel),roughnessMapUv:ut&&f(m.roughnessMap.channel),anisotropyMapUv:ct&&f(m.anisotropyMap.channel),clearcoatMapUv:A&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:O&&f(m.sheenRoughnessMap.channel),specularMapUv:ae&&f(m.specularMap.channel),specularColorMapUv:Ae&&f(m.specularColorMap.channel),specularIntensityMapUv:ke&&f(m.specularIntensityMap.channel),transmissionMapUv:C&&f(m.transmissionMap.channel),thicknessMapUv:se&&f(m.thicknessMap.channel),alphaMapUv:fe&&f(m.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Ie||U),vertexNormals:!!z.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!z.attributes.uv&&(Ne||fe),fog:!!I,useFog:m.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||z.attributes.normal===void 0&&Ie===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:ue,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Re,morphTextureStride:Le,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(D=>D.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:m.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:We,decodeVideoTexture:Ne&&m.map.isVideoTexture===!0&&Mt.getTransfer(m.map.colorSpace)===Rt,decodeVideoTextureEmissive:nt&&m.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(m.emissiveMap.colorSpace)===Rt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===lr,flipSided:m.side===yr,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ie&&m.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&m.extensions.multiDraw===!0||mt)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function _(m){let y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(let R in m.defines)y.push(R),y.push(m.defines[R]);return m.isRawShaderMaterial===!1&&(g(y,m),p(y,m)),y.push(m.customProgramCacheKey),y.join()}function g(m,y){m.push(y.precision),m.push(y.outputColorSpace),m.push(y.envMapMode),m.push(y.envMapPMREM),m.push(y.envMapMaxLod),m.push(y.envMapSize),m.push(y.mapUv),m.push(y.alphaMapUv),m.push(y.lightMapUv),m.push(y.aoMapUv),m.push(y.bumpMapUv),m.push(y.normalMapUv),m.push(y.displacementMapUv),m.push(y.emissiveMapUv),m.push(y.metalnessMapUv),m.push(y.roughnessMapUv),m.push(y.anisotropyMapUv),m.push(y.clearcoatMapUv),m.push(y.clearcoatNormalMapUv),m.push(y.clearcoatRoughnessMapUv),m.push(y.diffuseRoughnessMapUv),m.push(y.iridescenceMapUv),m.push(y.iridescenceThicknessMapUv),m.push(y.sheenColorMapUv),m.push(y.sheenRoughnessMapUv),m.push(y.specularMapUv),m.push(y.specularColorMapUv),m.push(y.specularIntensityMapUv),m.push(y.transmissionMapUv),m.push(y.thicknessMapUv),m.push(y.combine),m.push(y.fogExp2),m.push(y.sizeAttenuation),m.push(y.morphTargetsCount),m.push(y.numSunLights),m.push(y.numDirLights),m.push(y.numPointLights),m.push(y.numSpotLights),m.push(y.numSpotLightMaps),m.push(y.numHemiLights),m.push(y.numRectAreaLights),m.push(y.numSunLightShadows),m.push(y.numDirLightShadows),m.push(y.numPointLightShadows),m.push(y.numSpotLightShadows),m.push(y.numSpotLightShadowsWithMaps),m.push(y.numLightProbeGrids),m.push(y.shadowMapType),m.push(y.toneMapping),m.push(y.numClippingPlanes),m.push(y.numClipIntersection),m.push(y.depthPacking)}function p(m,y){s.disableAll(),y.instancing&&s.enable(0),y.instancingColor&&s.enable(1),y.instancingMorph&&s.enable(2),y.matcap&&s.enable(3),y.envMap&&s.enable(4),y.normalMapObjectSpace&&s.enable(5),y.normalMapTangentSpace&&s.enable(6),y.clearcoat&&s.enable(7),y.iridescence&&s.enable(8),y.alphaTest&&s.enable(9),y.vertexColors&&s.enable(10),y.vertexAlphas&&s.enable(11),y.vertexUv1s&&s.enable(12),y.vertexUv2s&&s.enable(13),y.vertexUv3s&&s.enable(14),y.vertexTangents&&s.enable(15),y.anisotropy&&s.enable(16),y.alphaHash&&s.enable(17),y.batching&&s.enable(18),y.dispersion&&s.enable(19),y.retroreflection&&s.enable(24),y.diffuseRoughness&&s.enable(25),y.batchingColor&&s.enable(20),y.gradientMap&&s.enable(21),y.packedNormalMap&&s.enable(22),y.vertexNormals&&s.enable(23),m.push(s.mask),s.disableAll(),y.fog&&s.enable(0),y.useFog&&s.enable(1),y.flatShading&&s.enable(2),y.logarithmicDepthBuffer&&s.enable(3),y.reversedDepthBuffer&&s.enable(4),y.skinning&&s.enable(5),y.morphTargets&&s.enable(6),y.morphNormals&&s.enable(7),y.morphColors&&s.enable(8),y.premultipliedAlpha&&s.enable(9),y.shadowMapEnabled&&s.enable(10),y.doubleSided&&s.enable(11),y.flipSided&&s.enable(12),y.useDepthPacking&&s.enable(13),y.dithering&&s.enable(14),y.transmission&&s.enable(15),y.sheen&&s.enable(16),y.opaque&&s.enable(17),y.pointsUvs&&s.enable(18),y.decodeVideoTexture&&s.enable(19),y.decodeVideoTextureEmissive&&s.enable(20),y.alphaToCoverage&&s.enable(21),y.numLightProbeGrids>0&&s.enable(22),y.hasPositionAttribute&&s.enable(23),m.push(s.mask)}function x(m){let y=d[m.type],R;if(y){let L=Kr[y];R=qp.clone(L.uniforms)}else R=m.uniforms;return R}function E(m,y){let R=h.get(y);return R!==void 0?++R.usedTimes:(R=new Wv(e,y,m,a),u.push(R),h.set(y,R)),R}function M(m){if(--m.usedTimes===0){let y=u.indexOf(m);u[y]=u[u.length-1],u.pop(),h.delete(m.cacheKey),m.destroy()}}function w(m){o.remove(m)}function T(){o.dispose()}return{getParameters:v,getProgramCacheKey:_,getUniforms:x,acquireProgram:E,releaseProgram:M,releaseShaderCache:w,programs:u,dispose:T}}function Zv(){let e=new WeakMap;function t(s){return e.has(s)}function r(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function i(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:r,remove:i,update:a,dispose:n}}function Kv(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function Kh(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function $h(){let e=[],t=0,r=[],i=[],a=[];function n(){t=0,r.length=0,i.length=0,a.length=0}function s(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,v,_,g,p){let x=e[t];return x===void 0?(x={id:d.id,object:d,geometry:f,material:v,materialVariant:s(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:p},e[t]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=v,x.materialVariant=s(d),x.groupOrder=_,x.renderOrder=d.renderOrder,x.z=g,x.group=p),t++,x}function l(d,f,v,_,g,p,x){x.reversedDepth===!0&&(g=-g);let E=o(d,f,v,_,g,p);v.transmission>0?i.push(E):v.transparent===!0?a.push(E):r.push(E)}function u(d,f,v,_,g,p){let x=o(d,f,v,_,g,p);v.transmission>0?i.unshift(x):v.transparent===!0?a.unshift(x):r.unshift(x)}function h(d,f){r.length>1&&r.sort(d||Kv),i.length>1&&i.sort(f||Kh),a.length>1&&a.sort(f||Kh)}function c(){for(let d=t,f=e.length;d<f;d++){let v=e[d];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:r,transmissive:i,transparent:a,init:n,push:l,unshift:u,finish:c,sort:h}}function $v(){let e=new WeakMap;function t(i,a){let n=e.get(i),s;return n===void 0?(s=new $h,e.set(i,[s])):a>=n.length?(s=new $h,n.push(s)):s=n[a],s}function r(){e=new WeakMap}return{get:t,dispose:r}}function Qv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"SunLight":case"DirectionalLight":r={direction:new F,color:new ft};break;case"SpotLight":r={position:new F,direction:new F,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":r={position:new F,color:new ft,distance:0,decay:0};break;case"HemisphereLight":r={direction:new F,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":r={color:new ft,position:new F,halfWidth:new F,halfHeight:new F};break}return e[t.id]=r,r}}}function e_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"SunLight":case"DirectionalLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=r,r}}}var t_=0;function r_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function i_(e){let t=new Qv,r=e_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new F,n=new It,s=new It;function o(u){let h=0,c=0,d=0,f=0,v=0,_=0,g=0,p=0,x=0,E=0,M=0,w=0,T=0,m=0,y=0,R=0;u.sort(r_);for(let N=0,B=u.length;N<B;N++){let I=u[N],z=I.color,V=I.intensity,K=I.distance,W=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Gi?W=I.shadow.map.texture:W=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=z.r*V,c+=z.g*V,d+=z.b*V;else if(I.isSunLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,Y=r.get(I);Y.shadowIntensity=j.intensity,Y.shadowBias=j.bias,Y.shadowNormalBias=j.normalBias,Y.shadowRadius=j.radius,Y.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[v]=Y,i.sunShadowMap[v]=W;let Re=j.getViewportCount();for(let Le=0;Le<Re;Le++)i.sunShadowMatrix[_+Le]=j.getMatrix(Le),i.sunShadowCascade[_+Le]=j._cascadeData[Le];_+=Re,v++}i.sun[f]=$,f++}else if(I.isDirectionalLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,Y=r.get(I);Y.shadowIntensity=j.intensity,Y.shadowBias=j.bias,Y.shadowNormalBias=j.normalBias,Y.shadowRadius=j.radius,Y.shadowMapSize=j.mapSize,i.directionalShadow[g]=Y,i.directionalShadowMap[g]=W,i.directionalShadowMatrix[g]=I.shadow.matrix,w++}i.directional[g]=$,g++}else if(I.isSpotLight){let $=t.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(z).multiplyScalar(V),$.distance=K,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,i.spot[x]=$;let j=I.shadow;if(I.map&&(i.spotLightMap[y]=I.map,y++,j.updateMatrices(I),I.castShadow&&R++),i.spotLightMatrix[x]=j.matrix,I.castShadow){let Y=r.get(I);Y.shadowIntensity=j.intensity,Y.shadowBias=j.bias,Y.shadowNormalBias=j.normalBias,Y.shadowRadius=j.radius,Y.shadowMapSize=j.mapSize,i.spotShadow[x]=Y,i.spotShadowMap[x]=W,m++}x++}else if(I.isRectAreaLight){let $=t.get(I);$.color.copy(z).multiplyScalar(V),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),i.rectArea[E]=$,E++}else if(I.isPointLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){let j=I.shadow,Y=r.get(I);Y.shadowIntensity=j.intensity,Y.shadowBias=j.bias,Y.shadowNormalBias=j.normalBias,Y.shadowRadius=j.radius,Y.shadowMapSize=j.mapSize,Y.shadowCameraNear=j.camera.near,Y.shadowCameraFar=j.camera.far,i.pointShadow[p]=Y,i.pointShadowMap[p]=W,i.pointShadowMatrix[p]=I.shadow.matrix,T++}i.point[p]=$,p++}else if(I.isHemisphereLight){let $=t.get(I);$.skyColor.copy(I.color).multiplyScalar(V),$.groundColor.copy(I.groundColor).multiplyScalar(V),i.hemi[M]=$,M++}}E>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=c,i.ambient[2]=d;let L=i.hash;(L.sunLength!==f||L.directionalLength!==g||L.pointLength!==p||L.spotLength!==x||L.rectAreaLength!==E||L.hemiLength!==M||L.numSunShadows!==v||L.numDirectionalShadows!==w||L.numPointShadows!==T||L.numSpotShadows!==m||L.numSpotMaps!==y)&&(i.sun.length=f,i.directional.length=g,i.spot.length=x,i.rectArea.length=E,i.point.length=p,i.hemi.length=M,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+y-R,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=R,L.sunLength=f,L.directionalLength=g,L.pointLength=p,L.spotLength=x,L.rectAreaLength=E,L.hemiLength=M,L.numSunShadows=v,L.numDirectionalShadows=w,L.numPointShadows=T,L.numSpotShadows=m,L.numSpotMaps=y,i.version=t_++)}function l(u,h){let c=0,d=0,f=0,v=0,_=0,g=0,p=h.matrixWorldInverse;for(let x=0,E=u.length;x<E;x++){let M=u[x];if(M.isSunLight){let w=i.sun[c];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(p),c++}else if(M.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(p),d++}else if(M.isSpotLight){let w=i.spot[v];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(p),v++}else if(M.isRectAreaLight){let w=i.rectArea[_];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(p),s.identity(),n.copy(M.matrixWorld),n.premultiply(p),s.extractRotation(n),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(s),w.halfHeight.applyMatrix4(s),_++}else if(M.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let w=i.hemi[g];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:i}}function Qh(e){let t=new i_(e),r=[],i=[],a=[];function n(c){h.camera=c,r.length=0,i.length=0,a.length=0}function s(c){c.isLightProbeGrid?a.push(c):r.push(c)}function o(c){i.push(c)}function l(){t.setup(r),a.sort((c,d)=>c.priority-d.priority||c.id-d.id)}function u(c){t.setupView(r,c)}let h={lightsArray:r,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:h,setupLights:l,setupLightsView:u,pushLight:s,pushShadow:o}}function a_(e){let t=new WeakMap;function r(a,n=0){let s=t.get(a),o;return s===void 0?(o=new Qh(e),t.set(a,[o])):n>=s.length?(o=new Qh(e),s.push(o)):o=s[n],o}function i(){t=new WeakMap}return{get:r,dispose:i}}var n_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s_=`uniform sampler2D shadow_pass;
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
}`,o_=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],l_=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],eu=new It,Da=new F,Ys=new F;function h_(e,t,r){let i=new Xa,a=new pe,n=new pe,s=new zt,o=new Zp,l=new Kp,u={},h=r.maxTextureSize,c={[ki]:yr,[yr]:ki,[lr]:lr},d=new vr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:n_,fragmentShader:s_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let v=new Qt;v.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new qt(v,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ha;let p=this.type;this.render=function(T,m,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===id&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ha);let R=e.getRenderTarget(),L=e.getActiveCubeFace(),N=e.getActiveMipmapLevel(),B=e.state;B.setBlending(ua),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let I=p!==this.type;I&&m.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(V=>V.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,V=T.length;z<V;z++){let K=T[z],W=K.shadow;if(W===void 0){Qe("WebGLShadowMap:",K,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;a.copy(W.mapSize);let $=W.getFrameExtents();a.multiply($),n.copy(W.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(n.x=Math.floor(h/$.x),a.x=n.x*$.x,W.mapSize.x=n.x),a.y>h&&(n.y=Math.floor(h/$.y),a.y=n.y*$.y,W.mapSize.y=n.y));let j=e.state.buffers.depth.getReversed();if(W.camera._reversedDepth=j,W.map===null||I===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Ia){if(K.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Dr(a.x,a.y,{format:Gi,type:Ur,minFilter:xr,magFilter:xr,generateMipmaps:!1}),W.map.texture.name=K.name+".shadowMap",W.map.depthTexture=new ma(a.x,a.y,Nr),W.map.depthTexture.name=K.name+".shadowMapDepth",W.map.depthTexture.format=gi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ut,W.map.depthTexture.magFilter=Ut}else K.isPointLight?(W.map=new ll(a.x),W.map.depthTexture=new Iu(a.x,Qr)):(W.map=new Dr(a.x,a.y),W.map.depthTexture=new ma(a.x,a.y,Qr)),W.map.depthTexture.name=K.name+".shadowMap",W.map.depthTexture.format=gi,this.type===ha?(W.map.depthTexture.compareFunction=j?Su:yu,W.map.depthTexture.minFilter=xr,W.map.depthTexture.magFilter=xr):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ut,W.map.depthTexture.magFilter=Ut);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==a.x||W.map.height!==a.y)&&W.map.setSize(a.x,a.y);let Y=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();K.isPointLight!==!0&&W.updateMatrices(K,y);let Re=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:y.layers;for(let Le=0;Le<Y;Le++){let Q=W.getCamera(Le);if(K.isPointLight){let ne=W.camera,ge=W.matrix,be=K.distance||ne.far;be!==ne.far&&(ne.far=be,ne.updateProjectionMatrix()),Da.setFromMatrixPosition(K.matrixWorld),ne.position.copy(Da),Ys.copy(ne.position),Ys.add(o_[Le]),ne.up.copy(l_[Le]),ne.lookAt(Ys),ne.updateMatrixWorld(),ge.makeTranslation(-Da.x,-Da.y,-Da.z),eu.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),W._frustum.setFromProjectionMatrix(eu,ne.coordinateSystem,ne.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)e.setRenderTarget(W.map,Le),e.clear();else{Le===0&&(e.setRenderTarget(W.map),e.clear());let ne=W.getViewport(Le);s.set(n.x*ne.x,n.y*ne.y,n.x*ne.z,n.y*ne.w),B.viewport(s)}i=W.getFrustum(Le),M(m,y,Q,K,Re,this.type)}W.isPointLightShadow!==!0&&this.type===Ia&&x(W,y),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,e.setRenderTarget(R,L,N)};function x(T,m){let y=t.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Dr(a.x,a.y,{format:Gi,type:Ur}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(m,null,y,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(m,null,y,f,_,null)}function E(T,m,y,R){let L=null,N=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)L=N;else if(L=y.isPointLight===!0?l:o,e.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let B=L.uuid,I=m.uuid,z=u[B];z===void 0&&(z={},u[B]=z);let V=z[I];V===void 0&&(V=L.clone(),z[I]=V,m.addEventListener("dispose",w)),L=V}if(L.visible=m.visible,L.wireframe=m.wireframe,R===Ia?L.side=m.shadowSide!==null?m.shadowSide:m.side:L.side=m.shadowSide!==null?m.shadowSide:c[m.side],L.alphaMap=m.alphaMap,L.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,L.map=m.map,L.clipShadows=m.clipShadows,L.clippingPlanes=m.clippingPlanes,L.clipIntersection=m.clipIntersection,L.displacementMap=m.displacementMap,L.displacementScale=m.displacementScale,L.displacementBias=m.displacementBias,L.wireframeLinewidth=m.wireframeLinewidth,L.linewidth=m.linewidth,y.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let B=e.properties.get(L);B.light=y}return L}function M(T,m,y,R,L,N){if(T.visible===!1)return;if(T.layers.test(L)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&N===Ia)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);let I=t.update(T),z=T.material;if(Array.isArray(z)){let V=I.groups;for(let K=0,W=V.length;K<W;K++){let $=V[K],j=z[$.materialIndex];if(j&&j.visible){let Y=E(T,j,R,N);T.onBeforeShadow(e,T,m,y,I,Y,$),e.renderBufferDirect(y,null,I,Y,T,$),T.onAfterShadow(e,T,m,y,I,Y,$)}}}else if(z.visible){let V=E(T,z,R,N);T.onBeforeShadow(e,T,m,y,I,V,null),e.renderBufferDirect(y,null,I,V,T,null),T.onAfterShadow(e,T,m,y,I,V,null)}}let B=T.children;for(let I=0,z=B.length;I<z;I++)M(B[I],m,y,R,L,N)}function w(T){T.target.removeEventListener("dispose",w);for(let m in u){let y=u[m],R=T.target.uuid;R in y&&(y[R].dispose(),delete y[R])}}}function u_(e,t){function r(){let C=!1,se=new zt,re=null,fe=new zt(0,0,0,0);return{setMask:function(Pe){re!==Pe&&!C&&(e.colorMask(Pe,Pe,Pe,Pe),re=Pe)},setLocked:function(Pe){C=Pe},setClear:function(Pe,Ee,ie,We,at){at===!0&&(Pe*=We,Ee*=We,ie*=We),se.set(Pe,Ee,ie,We),fe.equals(se)===!1&&(e.clearColor(Pe,Ee,ie,We),fe.copy(se))},reset:function(){C=!1,re=null,fe.set(-1,0,0,0)}}}function i(){let C=!1,se=!1,re=null,fe=null,Pe=null;return{setReversed:function(Ee){if(se!==Ee){let ie=t.get("EXT_clip_control");Ee?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),se=Ee;let We=Pe;Pe=null,this.setClear(We)}},getReversed:function(){return se},setTest:function(Ee){Ee?ue(e.DEPTH_TEST):rt(e.DEPTH_TEST)},setMask:function(Ee){re!==Ee&&!C&&(e.depthMask(Ee),re=Ee)},setFunc:function(Ee){if(se&&(Ee=zd[Ee]),fe!==Ee){switch(Ee){case Js:e.depthFunc(e.NEVER);break;case Zs:e.depthFunc(e.ALWAYS);break;case Ks:e.depthFunc(e.LESS);break;case Va:e.depthFunc(e.LEQUAL);break;case $s:e.depthFunc(e.EQUAL);break;case Qs:e.depthFunc(e.GEQUAL);break;case eo:e.depthFunc(e.GREATER);break;case to:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}fe=Ee}},setLocked:function(Ee){C=Ee},setClear:function(Ee){Pe!==Ee&&(Pe=Ee,se&&(Ee=1-Ee),e.clearDepth(Ee))},reset:function(){C=!1,re=null,fe=null,Pe=null,se=!1}}}function a(){let C=!1,se=null,re=null,fe=null,Pe=null,Ee=null,ie=null,We=null,at=null;return{setTest:function(Ve){C||(Ve?ue(e.STENCIL_TEST):rt(e.STENCIL_TEST))},setMask:function(Ve){se!==Ve&&!C&&(e.stencilMask(Ve),se=Ve)},setFunc:function(Ve,D,q){(re!==Ve||fe!==D||Pe!==q)&&(e.stencilFunc(Ve,D,q),re=Ve,fe=D,Pe=q)},setOp:function(Ve,D,q){(Ee!==Ve||ie!==D||We!==q)&&(e.stencilOp(Ve,D,q),Ee=Ve,ie=D,We=q)},setLocked:function(Ve){C=Ve},setClear:function(Ve){at!==Ve&&(e.clearStencil(Ve),at=Ve)},reset:function(){C=!1,se=null,re=null,fe=null,Pe=null,Ee=null,ie=null,We=null,at=null}}}let n=new r,s=new i,o=new a,l={},u=new WeakMap,h={},c={},d={},f=new WeakMap,v=[],_=null,g=!1,p=null,x=null,E=null,M=null,w=null,T=null,m=null,y=new ft(0,0,0),R=0,L=!1,N=null,B=null,I=null,z=null,V=null,K=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,$=0,j=e.getParameter(e.VERSION);j.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(j)[1]),W=$>=1):j.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),W=$>=2);let Y=null,Re={},Le=e.getParameter(e.SCISSOR_BOX),Q=e.getParameter(e.VIEWPORT),ne=new zt().fromArray(Le),ge=new zt().fromArray(Q);function be(C,se,re,fe){let Pe=new Uint8Array(4),Ee=e.createTexture();e.bindTexture(C,Ee),e.texParameteri(C,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(C,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ie=0;ie<re;ie++)C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY?e.texImage3D(se,0,e.RGBA,1,1,fe,0,e.RGBA,e.UNSIGNED_BYTE,Pe):e.texImage2D(se+ie,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Pe);return Ee}let De={};De[e.TEXTURE_2D]=be(e.TEXTURE_2D,e.TEXTURE_2D,1),De[e.TEXTURE_CUBE_MAP]=be(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[e.TEXTURE_2D_ARRAY]=be(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),De[e.TEXTURE_3D]=be(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ue(e.DEPTH_TEST),s.setFunc(Va),Ie(!1),Be(Gl),ue(e.CULL_FACE),de(ua);function ue(C){h[C]!==!0&&(e.enable(C),h[C]=!0)}function rt(C){h[C]!==!1&&(e.disable(C),h[C]=!1)}function mt(C,se){return C===e.FRAMEBUFFER?d[e.DRAW_FRAMEBUFFER]===se&&d[e.READ_FRAMEBUFFER]===se?!1:(e.bindFramebuffer(e.FRAMEBUFFER,se),d[e.DRAW_FRAMEBUFFER]=se,d[e.READ_FRAMEBUFFER]=se,!0):d[C]===se?!1:(e.bindFramebuffer(C,se),d[C]=se,!0)}function Ne(C){return C===e.FRAMEBUFFER&&(C=e.DRAW_FRAMEBUFFER),d[C]||null}function At(C,se){let re=v,fe=!1;if(C){re=f.get(se),re===void 0&&(re=[],f.set(se,re));let Pe=C.textures;if(re.length!==Pe.length||re[0]!==e.COLOR_ATTACHMENT0){for(let Ee=0,ie=Pe.length;Ee<ie;Ee++)re[Ee]=e.COLOR_ATTACHMENT0+Ee;re.length=Pe.length,fe=!0}}else re[0]!==e.BACK&&(re[0]=e.BACK,fe=!0);fe&&e.drawBuffers(re)}function oe(C){return _!==C?(e.useProgram(C),_=C,!0):!1}let ce={[sa]:e.FUNC_ADD,[nd]:e.FUNC_SUBTRACT,[sd]:e.FUNC_REVERSE_SUBTRACT};ce[od]=e.MIN,ce[ld]=e.MAX;let he={[hd]:e.ZERO,[ud]:e.ONE,[cd]:e.SRC_COLOR,[au]:e.SRC_ALPHA,[vd]:e.SRC_ALPHA_SATURATE,[md]:e.DST_COLOR,[pd]:e.DST_ALPHA,[dd]:e.ONE_MINUS_SRC_COLOR,[nu]:e.ONE_MINUS_SRC_ALPHA,[gd]:e.ONE_MINUS_DST_COLOR,[fd]:e.ONE_MINUS_DST_ALPHA,[_d]:e.CONSTANT_COLOR,[Md]:e.ONE_MINUS_CONSTANT_COLOR,[xd]:e.CONSTANT_ALPHA,[yd]:e.ONE_MINUS_CONSTANT_ALPHA};function de(C,se,re,fe,Pe,Ee,ie,We,at,Ve){if(C===ua){g===!0&&(rt(e.BLEND),g=!1);return}if(g===!1&&(ue(e.BLEND),g=!0),C!==ad){if(C!==p||Ve!==L){if((x!==sa||w!==sa)&&(e.blendEquation(e.FUNC_ADD),x=sa,w=sa),Ve)switch(C){case Ba:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Hl:e.blendFunc(e.ONE,e.ONE);break;case Wl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Xl:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ke("WebGLState: Invalid blending: ",C);break}else switch(C){case Ba:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Hl:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Wl:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xl:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",C);break}E=null,M=null,T=null,m=null,y.set(0,0,0),R=0,p=C,L=Ve}return}Pe=Pe||se,Ee=Ee||re,ie=ie||fe,(se!==x||Pe!==w)&&(e.blendEquationSeparate(ce[se],ce[Pe]),x=se,w=Pe),(re!==E||fe!==M||Ee!==T||ie!==m)&&(e.blendFuncSeparate(he[re],he[fe],he[Ee],he[ie]),E=re,M=fe,T=Ee,m=ie),(We.equals(y)===!1||at!==R)&&(e.blendColor(We.r,We.g,We.b,at),y.copy(We),R=at),p=C,L=!1}function we(C,se){C.side===lr?rt(e.CULL_FACE):ue(e.CULL_FACE);let re=C.side===yr;se&&(re=!re),Ie(re),C.blending===Ba&&C.transparent===!1?de(ua):de(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),s.setFunc(C.depthFunc),s.setTest(C.depthTest),s.setMask(C.depthWrite),n.setMask(C.colorWrite);let fe=C.stencilWrite;o.setTest(fe),fe&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),it(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):rt(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(C){N!==C&&(C?e.frontFace(e.CW):e.frontFace(e.CCW),N=C)}function Be(C){C!==td?(ue(e.CULL_FACE),C!==B&&(C===Gl?e.cullFace(e.BACK):C===rd?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):rt(e.CULL_FACE),B=C}function nt(C){C!==I&&(W&&e.lineWidth(C),I=C)}function it(C,se,re){C?(ue(e.POLYGON_OFFSET_FILL),(z!==se||V!==re)&&(z=se,V=re,s.getReversed()&&(se=-se,re=-re),e.polygonOffset(se,re))):rt(e.POLYGON_OFFSET_FILL)}function ut(C){C?ue(e.SCISSOR_TEST):rt(e.SCISSOR_TEST)}function U(C){C===void 0&&(C=e.TEXTURE0+K-1),Y!==C&&(e.activeTexture(C),Y=C)}function Dt(C,se,re){re===void 0&&(Y===null?re=e.TEXTURE0+K-1:re=Y);let fe=Re[re];fe===void 0&&(fe={type:void 0,texture:void 0},Re[re]=fe),(fe.type!==C||fe.texture!==se)&&(Y!==re&&(e.activeTexture(re),Y=re),e.bindTexture(C,se||De[C]),fe.type=C,fe.texture=se)}function et(){let C=Re[Y];C!==void 0&&C.type!==void 0&&(e.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Oe(){try{e.compressedTexImage2D(...arguments)}catch(C){Ke("WebGLState:",C)}}function me(){try{e.compressedTexImage3D(...arguments)}catch(C){Ke("WebGLState:",C)}}function _t(){try{e.texSubImage2D(...arguments)}catch(C){Ke("WebGLState:",C)}}function Xe(){try{e.texSubImage3D(...arguments)}catch(C){Ke("WebGLState:",C)}}function Ze(){try{e.compressedTexSubImage2D(...arguments)}catch(C){Ke("WebGLState:",C)}}function ct(){try{e.compressedTexSubImage3D(...arguments)}catch(C){Ke("WebGLState:",C)}}function A(){try{e.texStorage2D(...arguments)}catch(C){Ke("WebGLState:",C)}}function b(){try{e.texStorage3D(...arguments)}catch(C){Ke("WebGLState:",C)}}function H(){try{e.texImage2D(...arguments)}catch(C){Ke("WebGLState:",C)}}function te(){try{e.texImage3D(...arguments)}catch(C){Ke("WebGLState:",C)}}function Z(C){return c[C]!==void 0?c[C]:e.getParameter(C)}function _e(C,se){c[C]!==se&&(e.pixelStorei(C,se),c[C]=se)}function ve(C){ne.equals(C)===!1&&(e.scissor(C.x,C.y,C.z,C.w),ne.copy(C))}function O(C){ge.equals(C)===!1&&(e.viewport(C.x,C.y,C.z,C.w),ge.copy(C))}function ae(C,se){let re=u.get(se);re===void 0&&(re=new WeakMap,u.set(se,re));let fe=re.get(C);fe===void 0&&(fe=e.getUniformBlockIndex(se,C.name),e.uniformBlockBinding(se,fe,fe),re.set(C,fe))}function Ae(C,se,re){let fe=u.get(se).get(C);l[fe]!==re&&(e.bindBufferBase(e.UNIFORM_BUFFER,fe,re),l[fe]=re)}function ke(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},c={},Y=null,Re={},d={},l={},f=new WeakMap,v=[],_=null,g=!1,p=null,x=null,E=null,M=null,w=null,T=null,m=null,y=new ft(0,0,0),R=0,L=!1,N=null,B=null,I=null,z=null,V=null,ne.set(0,0,e.canvas.width,e.canvas.height),ge.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:ue,disable:rt,bindFramebuffer:mt,getBoundFramebuffer:Ne,drawBuffers:At,useProgram:oe,setBlending:de,setMaterial:we,setFlipSided:Ie,setCullFace:Be,setLineWidth:nt,setPolygonOffset:it,setScissorTest:ut,activeTexture:U,bindTexture:Dt,unbindTexture:et,compressedTexImage2D:Oe,compressedTexImage3D:me,texImage2D:H,texImage3D:te,pixelStorei:_e,getParameter:Z,updateUBOMapping:ae,uniformBlockBinding:Ae,texStorage2D:A,texStorage3D:b,texSubImage2D:_t,texSubImage3D:Xe,compressedTexSubImage2D:Ze,compressedTexSubImage3D:ct,scissor:ve,viewport:O,reset:ke}}function c_(e,t,r,i,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new pe,h=new WeakMap,c=new Set,d,f=new WeakMap,v=new Set,_=new FinalizationRegistry(A=>v.delete(A)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,b){return g?new OffscreenCanvas(A,b):Kn("canvas")}function x(A,b,H){let te=1,Z=ct(A);if((Z.width>H||Z.height>H)&&(te=H/Math.max(Z.width,Z.height)),te<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let _e=Math.floor(te*Z.width),ve=Math.floor(te*Z.height);d===void 0&&(d=p(_e,ve));let O=b?p(_e,ve):d;return O.width=_e,O.height=ve,O.getContext("2d").drawImage(A,0,0,_e,ve),Qe("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+_e+"x"+ve+")."),O}else return"data"in A&&Qe("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),A;return A}function E(A){return A.type===Nr&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function M(A){e.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?e.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(A,b,H,te,Z,_e=!1){if(A!==null){if(e[A]!==void 0)return e[A];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ve;te&&(ve=t.get("EXT_texture_norm16"),ve||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let O=b;if(b===e.RED&&(H===e.FLOAT&&(O=e.R32F),H===e.HALF_FLOAT&&(O=e.R16F),H===e.UNSIGNED_BYTE&&(O=e.R8),H===e.UNSIGNED_SHORT&&ve&&(O=ve.R16_EXT),H===e.SHORT&&ve&&(O=ve.R16_SNORM_EXT)),b===e.RED_INTEGER&&(H===e.UNSIGNED_BYTE&&(O=e.R8UI),H===e.UNSIGNED_SHORT&&(O=e.R16UI),H===e.UNSIGNED_INT&&(O=e.R32UI),H===e.BYTE&&(O=e.R8I),H===e.SHORT&&(O=e.R16I),H===e.INT&&(O=e.R32I)),b===e.RG&&(H===e.FLOAT&&(O=e.RG32F),H===e.HALF_FLOAT&&(O=e.RG16F),H===e.UNSIGNED_BYTE&&(O=e.RG8),H===e.UNSIGNED_SHORT&&ve&&(O=ve.RG16_EXT),H===e.SHORT&&ve&&(O=ve.RG16_SNORM_EXT)),b===e.RG_INTEGER&&(H===e.UNSIGNED_BYTE&&(O=e.RG8UI),H===e.UNSIGNED_SHORT&&(O=e.RG16UI),H===e.UNSIGNED_INT&&(O=e.RG32UI),H===e.BYTE&&(O=e.RG8I),H===e.SHORT&&(O=e.RG16I),H===e.INT&&(O=e.RG32I)),b===e.RGB_INTEGER&&(H===e.UNSIGNED_BYTE&&(O=e.RGB8UI),H===e.UNSIGNED_SHORT&&(O=e.RGB16UI),H===e.UNSIGNED_INT&&(O=e.RGB32UI),H===e.BYTE&&(O=e.RGB8I),H===e.SHORT&&(O=e.RGB16I),H===e.INT&&(O=e.RGB32I)),b===e.RGBA_INTEGER&&(H===e.UNSIGNED_BYTE&&(O=e.RGBA8UI),H===e.UNSIGNED_SHORT&&(O=e.RGBA16UI),H===e.UNSIGNED_INT&&(O=e.RGBA32UI),H===e.BYTE&&(O=e.RGBA8I),H===e.SHORT&&(O=e.RGBA16I),H===e.INT&&(O=e.RGBA32I)),b===e.RGB&&(H===e.UNSIGNED_SHORT&&ve&&(O=ve.RGB16_EXT),H===e.SHORT&&ve&&(O=ve.RGB16_SNORM_EXT),H===e.UNSIGNED_INT_5_9_9_9_REV&&(O=e.RGB9_E5),H===e.UNSIGNED_INT_10F_11F_11F_REV&&(O=e.R11F_G11F_B10F)),b===e.RGBA){let ae=_e?Zn:Mt.getTransfer(Z);H===e.FLOAT&&(O=e.RGBA32F),H===e.HALF_FLOAT&&(O=e.RGBA16F),H===e.UNSIGNED_BYTE&&(O=ae===Rt?e.SRGB8_ALPHA8:e.RGBA8),H===e.UNSIGNED_SHORT&&ve&&(O=ve.RGBA16_EXT),H===e.SHORT&&ve&&(O=ve.RGBA16_SNORM_EXT),H===e.UNSIGNED_SHORT_4_4_4_4&&(O=e.RGBA4),H===e.UNSIGNED_SHORT_5_5_5_1&&(O=e.RGB5_A1)}return(O===e.R16F||O===e.R32F||O===e.RG16F||O===e.RG32F||O===e.RGBA16F||O===e.RGBA32F)&&t.get("EXT_color_buffer_float"),O}function m(A,b){let H;return A?b===null||b===Qr||b===pa?H=e.DEPTH24_STENCIL8:b===Nr?H=e.DEPTH32F_STENCIL8:b===Ha&&(H=e.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Qr||b===pa?H=e.DEPTH_COMPONENT24:b===Nr?H=e.DEPTH_COMPONENT32F:b===Ha&&(H=e.DEPTH_COMPONENT16),H}function y(A,b){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ut&&A.minFilter!==xr?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function R(A){let b=new WeakRef(A);i.get(A).__ref=b,v.add(b),_.register(A,b,b)}function L(A){let b=i.get(A).__ref;b!==void 0&&(v.delete(b),_.unregister(b))}function N(A){I(A.target)}function B(A){z(A.target)}function I(A){A.removeEventListener("dispose",N),L(A),K(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&c.delete(A)}function z(A){A.removeEventListener("dispose",B),L(A),$(A)}function V(){for(let A of v){let b=A.deref();b!==void 0&&(b.isRenderTarget===!0?z(b):I(b))}v.clear(),c.clear()}function K(A){let b=i.get(A);if(b.__webglInit===void 0)return;let H=A.source,te=f.get(H);if(te){let Z=te[b.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&W(A),Object.keys(te).length===0&&f.delete(H)}i.remove(A)}function W(A){let b=i.get(A);e.deleteTexture(b.__webglTexture);let H=A.source,te=f.get(H);delete te[b.__cacheKey],s.memory.textures--}function $(A){let b=i.get(A);b.__depthDisposeCallback&&b.__depthDisposeCallback();let H=A.depthTexture;if(H&&H.renderTarget===A&&I(H),A.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(b.__webglFramebuffer[Z]))for(let _e=0;_e<b.__webglFramebuffer[Z].length;_e++)e.deleteFramebuffer(b.__webglFramebuffer[Z][_e]);else e.deleteFramebuffer(b.__webglFramebuffer[Z]);b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer[Z])}else{if(Array.isArray(b.__webglFramebuffer))for(let Z=0;Z<b.__webglFramebuffer.length;Z++)e.deleteFramebuffer(b.__webglFramebuffer[Z]);else e.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&e.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Z=0;Z<b.__webglColorRenderbuffer.length;Z++)b.__webglColorRenderbuffer[Z]&&e.deleteRenderbuffer(b.__webglColorRenderbuffer[Z]);b.__webglDepthRenderbuffer&&e.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let te=A.textures;for(let Z=0,_e=te.length;Z<_e;Z++){let ve=i.get(te[Z]);ve.__webglTexture&&(e.deleteTexture(ve.__webglTexture),s.memory.textures--),i.remove(te[Z])}i.remove(A)}let j=0;function Y(){j=0}function Re(){return j}function Le(A){j=A}function Q(){let A=j;return A>=a.maxTextures&&Qe("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+a.maxTextures),j+=1,A}function ne(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.mipmapsAutoUpdate),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function ge(A,b){let H=i.get(A);if(A.isVideoTexture&&Xe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&H.__version!==A.version){let te=A.image;if(te===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{de(H,A,b);return}}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);r.bindTexture(e.TEXTURE_2D,H.__webglTexture,e.TEXTURE0+b)}function be(A,b){let H=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){de(H,A,b);return}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);r.bindTexture(e.TEXTURE_2D_ARRAY,H.__webglTexture,e.TEXTURE0+b)}function De(A,b){let H=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){de(H,A,b);return}r.bindTexture(e.TEXTURE_3D,H.__webglTexture,e.TEXTURE0+b)}function ue(A,b){let H=i.get(A);if(A.version>0&&H.__version!==A.version){we(H,A,b);return}r.bindTexture(e.TEXTURE_CUBE_MAP,H.__webglTexture,e.TEXTURE0+b)}let rt={[Ga]:e.REPEAT,[di]:e.CLAMP_TO_EDGE,[ro]:e.MIRRORED_REPEAT},mt={[Ut]:e.NEAREST,[gs]:e.NEAREST_MIPMAP_NEAREST,[ql]:e.NEAREST_MIPMAP_LINEAR,[xr]:e.LINEAR,[Ed]:e.LINEAR_MIPMAP_NEAREST,[da]:e.LINEAR_MIPMAP_LINEAR},Ne={[Rd]:e.NEVER,[bu]:e.ALWAYS,[Cd]:e.LESS,[yu]:e.LEQUAL,[Pd]:e.EQUAL,[Su]:e.GEQUAL,[Ld]:e.GREATER,[Nd]:e.NOTEQUAL};function At(A,b){let H=b.magFilter,te=b.minFilter;if(b.type===Nr&&b.format!==gi&&b.format!==ci&&t.has("OES_texture_float_linear")===!1&&((H!==Ut||te!==Ut&&te!==gs)&&pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Ut,te=te!==Ut&&te!==xr&&b.mipmaps.length>0?gs:Ut),e.texParameteri(A,e.TEXTURE_WRAP_S,rt[b.wrapS]),e.texParameteri(A,e.TEXTURE_WRAP_T,rt[b.wrapT]),(A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY)&&e.texParameteri(A,e.TEXTURE_WRAP_R,rt[b.wrapR]),e.texParameteri(A,e.TEXTURE_MAG_FILTER,mt[H]),e.texParameteri(A,e.TEXTURE_MIN_FILTER,mt[te]),b.compareFunction&&(e.texParameteri(A,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(A,e.TEXTURE_COMPARE_FUNC,Ne[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ut||b.minFilter!==ql&&b.minFilter!==da||b.type===Nr&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");e.texParameterf(A,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,a.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function oe(A,b){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",N),R(b));let te=b.source,Z=f.get(te);Z===void 0&&(Z={},f.set(te,Z));let _e=ne(b);if(_e!==A.__cacheKey){Z[_e]===void 0&&(Z[_e]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,H=!0),Z[_e].usedTimes++;let ve=Z[A.__cacheKey];ve!==void 0&&(Z[A.__cacheKey].usedTimes--,ve.usedTimes===0&&W(b)),A.__cacheKey=_e,A.__webglTexture=Z[_e].texture}return H}function ce(A,b,H){return Math.floor(Math.floor(A/H)/b)}function he(A,b,H,te){let Z=A.updateRanges;if(Z.length===0)r.texSubImage2D(e.TEXTURE_2D,0,0,0,b.width,b.height,H,te,b.data);else{Z.sort((Ae,ke)=>Ae.start-ke.start);let _e=0;for(let Ae=1;Ae<Z.length;Ae++){let ke=Z[_e],C=Z[Ae],se=ke.start+ke.count,re=ce(C.start,b.width,4),fe=ce(ke.start,b.width,4);C.start<=se+1&&re===fe&&ce(C.start+C.count-1,b.width,4)===re?ke.count=Math.max(ke.count,C.start+C.count-ke.start):(++_e,Z[_e]=C)}Z.length=_e+1;let ve=r.getParameter(e.UNPACK_ROW_LENGTH),O=r.getParameter(e.UNPACK_SKIP_PIXELS),ae=r.getParameter(e.UNPACK_SKIP_ROWS);r.pixelStorei(e.UNPACK_ROW_LENGTH,b.width);for(let Ae=0,ke=Z.length;Ae<ke;Ae++){let C=Z[Ae],se=Math.floor(C.start/4),re=Math.ceil(C.count/4),fe=se%b.width,Pe=Math.floor(se/b.width),Ee=re;r.pixelStorei(e.UNPACK_SKIP_PIXELS,fe),r.pixelStorei(e.UNPACK_SKIP_ROWS,Pe),r.texSubImage2D(e.TEXTURE_2D,0,fe,Pe,Ee,1,H,te,b.data)}A.clearUpdateRanges(),r.pixelStorei(e.UNPACK_ROW_LENGTH,ve),r.pixelStorei(e.UNPACK_SKIP_PIXELS,O),r.pixelStorei(e.UNPACK_SKIP_ROWS,ae)}}function de(A,b,H){let te=e.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(te=e.TEXTURE_2D_ARRAY),b.isData3DTexture&&(te=e.TEXTURE_3D);let Z=oe(A,b),_e=b.source;r.bindTexture(te,A.__webglTexture,e.TEXTURE0+H);let ve=i.get(_e);if(_e.version!==ve.__version||Z===!0){if(r.activeTexture(e.TEXTURE0+H),!(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)){let ie=Mt.getPrimaries(Mt.workingColorSpace),We=b.colorSpace===Ai?null:Mt.getPrimaries(b.colorSpace),at=b.colorSpace===Ai||ie===We?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,at)}r.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment);let O=x(b.image,!1,a.maxTextureSize);O=Ze(b,O);let ae=n.convert(b.format,b.colorSpace),Ae=n.convert(b.type),ke=T(b.internalFormat,ae,Ae,b.normalized,b.colorSpace,b.isVideoTexture);At(te,b);let C,se=b.mipmaps,re=b.isVideoTexture!==!0,fe=ve.__version===void 0||Z===!0,Pe=_e.dataReady,Ee=y(b,O);if(b.isDepthTexture)ke=m(b.format===ci,b.type),fe&&(re?r.texStorage2D(e.TEXTURE_2D,1,ke,O.width,O.height):r.texImage2D(e.TEXTURE_2D,0,ke,O.width,O.height,0,ae,Ae,null));else if(b.isDataTexture)if(se.length>0){re&&fe&&r.texStorage2D(e.TEXTURE_2D,Ee,ke,se[0].width,se[0].height);for(let ie=0,We=se.length;ie<We;ie++)C=se[ie],re?Pe&&r.texSubImage2D(e.TEXTURE_2D,ie,0,0,C.width,C.height,ae,Ae,C.data):r.texImage2D(e.TEXTURE_2D,ie,ke,C.width,C.height,0,ae,Ae,C.data);b.generateMipmaps=!1}else re?(fe&&r.texStorage2D(e.TEXTURE_2D,Ee,ke,O.width,O.height),Pe&&he(b,O,ae,Ae)):r.texImage2D(e.TEXTURE_2D,0,ke,O.width,O.height,0,ae,Ae,O.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){re&&fe&&r.texStorage3D(e.TEXTURE_2D_ARRAY,Ee,ke,se[0].width,se[0].height,O.depth);for(let ie=0,We=se.length;ie<We;ie++)if(C=se[ie],b.format!==$r)if(ae!==null)if(re){if(Pe)if(b.layerUpdates.size>0){let at=Nh(C.width,C.height,b.format,b.type);for(let Ve of b.layerUpdates){let D=C.data.subarray(Ve*at/C.data.BYTES_PER_ELEMENT,(Ve+1)*at/C.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,Ve,C.width,C.height,1,ae,D)}}else r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,0,C.width,C.height,O.depth,ae,C.data)}else r.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ie,ke,C.width,C.height,O.depth,0,C.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?Pe&&r.texSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,0,C.width,C.height,O.depth,ae,Ae,C.data):r.texImage3D(e.TEXTURE_2D_ARRAY,ie,ke,C.width,C.height,O.depth,0,ae,Ae,C.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{re&&fe&&r.texStorage2D(e.TEXTURE_2D,Ee,ke,se[0].width,se[0].height);for(let ie=0,We=se.length;ie<We;ie++)C=se[ie],b.format!==$r?ae!==null?re?Pe&&r.compressedTexSubImage2D(e.TEXTURE_2D,ie,0,0,C.width,C.height,ae,C.data):r.compressedTexImage2D(e.TEXTURE_2D,ie,ke,C.width,C.height,0,C.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?Pe&&r.texSubImage2D(e.TEXTURE_2D,ie,0,0,C.width,C.height,ae,Ae,C.data):r.texImage2D(e.TEXTURE_2D,ie,ke,C.width,C.height,0,ae,Ae,C.data)}else if(b.isDataArrayTexture)if(re){if(fe&&r.texStorage3D(e.TEXTURE_2D_ARRAY,Ee,ke,O.width,O.height,O.depth),Pe)if(b.layerUpdates.size>0){let ie=Nh(O.width,O.height,b.format,b.type);for(let We of b.layerUpdates){let at=O.data.subarray(We*ie/O.data.BYTES_PER_ELEMENT,(We+1)*ie/O.data.BYTES_PER_ELEMENT);r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,We,O.width,O.height,1,ae,Ae,at)}b.clearLayerUpdates()}else r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,ae,Ae,O.data)}else r.texImage3D(e.TEXTURE_2D_ARRAY,0,ke,O.width,O.height,O.depth,0,ae,Ae,O.data);else if(b.isData3DTexture)re?(fe&&r.texStorage3D(e.TEXTURE_3D,Ee,ke,O.width,O.height,O.depth),Pe&&r.texSubImage3D(e.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,ae,Ae,O.data)):r.texImage3D(e.TEXTURE_3D,0,ke,O.width,O.height,O.depth,0,ae,Ae,O.data);else if(b.isFramebufferTexture){if(fe)if(re)r.texStorage2D(e.TEXTURE_2D,Ee,ke,O.width,O.height);else{let ie=O.width,We=O.height;for(let at=0;at<Ee;at++)r.texImage2D(e.TEXTURE_2D,at,ke,ie,We,0,ae,Ae,null),ie>>=1,We>>=1}}else if(b.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let ie=e.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),O.hasAttribute("drawable")||O.setAttribute("drawable",""),O.parentNode!==ie){ie.appendChild(O),c.add(b),ie.onpaint=D=>{let q=D.changedElements;for(let ee of c)q.includes(ee.image)&&(ee.needsUpdate=!0)},ie.requestPaint();return}let We;try{We=ie.getElementImageDefaultSize(O)}catch(D){if(D.name!=="InvalidStateError")throw D;ie.requestPaint();return}let at=Math.ceil(We.width),Ve=Math.ceil(We.height);if(at===0||Ve===0)return;(fe||A.__width!==at||A.__height!==Ve)&&(r.texImage2D(e.TEXTURE_2D,0,e.RGBA8,at,Ve,0,e.RGBA,e.UNSIGNED_BYTE,null),A.__width=at,A.__height=Ve),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,O,{width:at,height:Ve}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(se.length>0){if(re&&fe){let ie=ct(se[0]);r.texStorage2D(e.TEXTURE_2D,Ee,ke,ie.width,ie.height)}for(let ie=0,We=se.length;ie<We;ie++)C=se[ie],re?Pe&&r.texSubImage2D(e.TEXTURE_2D,ie,0,0,ae,Ae,C):r.texImage2D(e.TEXTURE_2D,ie,ke,ae,Ae,C);b.generateMipmaps=!1}else if(re){if(fe){let ie=ct(O);r.texStorage2D(e.TEXTURE_2D,Ee,ke,ie.width,ie.height)}Pe&&r.texSubImage2D(e.TEXTURE_2D,0,0,0,ae,Ae,O)}else r.texImage2D(e.TEXTURE_2D,0,ke,ae,Ae,O);E(b)&&b.mipmapsAutoUpdate===!0&&M(te),ve.__version=_e.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function we(A,b,H){if(b.image.length!==6)return;let te=oe(A,b),Z=b.source;r.bindTexture(e.TEXTURE_CUBE_MAP,A.__webglTexture,e.TEXTURE0+H);let _e=i.get(Z);if(Z.version!==_e.__version||te===!0){r.activeTexture(e.TEXTURE0+H);let ve=Mt.getPrimaries(Mt.workingColorSpace),O=b.colorSpace===Ai?null:Mt.getPrimaries(b.colorSpace),ae=b.colorSpace===Ai||ve===O?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Ae=b.isCompressedTexture||b.image[0].isCompressedTexture,ke=b.image[0]&&b.image[0].isDataTexture,C=[];for(let D=0;D<6;D++)!Ae&&!ke?C[D]=x(b.image[D],!0,a.maxCubemapSize):C[D]=ke?b.image[D].image:b.image[D],C[D]=Ze(b,C[D]);let se=C[0],re=n.convert(b.format,b.colorSpace),fe=n.convert(b.type),Pe=T(b.internalFormat,re,fe,b.normalized,b.colorSpace),Ee=b.isVideoTexture!==!0,ie=_e.__version===void 0||te===!0,We=Z.dataReady,at=y(b,se);At(e.TEXTURE_CUBE_MAP,b);let Ve;if(b.isDepthTexture){if(Pe=m(b.format===ci,b.type),ie)if(Ee)r.texStorage2D(e.TEXTURE_CUBE_MAP,1,Pe,se.width,se.height);else for(let D=0;D<6;D++)r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,Pe,se.width,se.height,0,re,fe,null)}else if(Ae){Ee&&ie&&r.texStorage2D(e.TEXTURE_CUBE_MAP,at,Pe,se.width,se.height);for(let D=0;D<6;D++){Ve=C[D].mipmaps;for(let q=0;q<Ve.length;q++){let ee=Ve[q];b.format!==$r?re!==null?Ee?We&&r.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+D,q,0,0,ee.width,ee.height,re,ee.data):r.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+D,q,Pe,ee.width,ee.height,0,ee.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?We&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+D,q,0,0,ee.width,ee.height,re,fe,ee.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+D,q,Pe,ee.width,ee.height,0,re,fe,ee.data)}}}else{if(Ve=b.mipmaps,Ee&&ie){Ve.length>0&&at++;let D=ct(C[0]);r.texStorage2D(e.TEXTURE_CUBE_MAP,at,Pe,D.width,D.height)}for(let D=0;D<6;D++)if(ke){Ee?We&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,0,0,C[D].width,C[D].height,re,fe,C[D].data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,Pe,C[D].width,C[D].height,0,re,fe,C[D].data);for(let q=0;q<Ve.length;q++){let ee=Ve[q].image[D].image;Ee?We&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+D,q+1,0,0,ee.width,ee.height,re,fe,ee.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+D,q+1,Pe,ee.width,ee.height,0,re,fe,ee.data)}}else{Ee?We&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,0,0,re,fe,C[D]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,Pe,re,fe,C[D]);for(let q=0;q<Ve.length;q++){let ee=Ve[q];Ee?We&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+D,q+1,0,0,re,fe,ee.image[D]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+D,q+1,Pe,re,fe,ee.image[D])}}}E(b)&&b.mipmapsAutoUpdate===!0&&M(e.TEXTURE_CUBE_MAP),_e.__version=Z.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Ie(A,b,H,te,Z,_e){let ve=n.convert(H.format,H.colorSpace),O=n.convert(H.type),ae=T(H.internalFormat,ve,O,H.normalized,H.colorSpace),Ae=i.get(b),ke=i.get(H);if(ke.__renderTarget=b,!Ae.__hasExternalTextures){let C=Math.max(1,b.width>>_e),se=Math.max(1,b.height>>_e);Z===e.TEXTURE_3D||Z===e.TEXTURE_2D_ARRAY?r.texImage3D(Z,_e,ae,C,se,b.depth,0,ve,O,null):r.texImage2D(Z,_e,ae,C,se,0,ve,O,null)}r.bindFramebuffer(e.FRAMEBUFFER,A),_t(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,te,Z,ke.__webglTexture,0,me(b)):(Z===e.TEXTURE_2D||Z>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,te,Z,ke.__webglTexture,_e),r.bindFramebuffer(e.FRAMEBUFFER,null)}function Be(A,b,H){if(e.bindRenderbuffer(e.RENDERBUFFER,A),b.depthBuffer){let te=b.depthTexture,Z=te&&te.isDepthTexture?te.type:null,_e=m(b.stencilBuffer,Z),ve=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;_t(b)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(b),_e,b.width,b.height):H?e.renderbufferStorageMultisample(e.RENDERBUFFER,me(b),_e,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,_e,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ve,e.RENDERBUFFER,A)}else{let te=b.textures;for(let Z=0;Z<te.length;Z++){let _e=te[Z],ve=n.convert(_e.format,_e.colorSpace),O=n.convert(_e.type),ae=T(_e.internalFormat,ve,O,_e.normalized,_e.colorSpace);_t(b)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(b),ae,b.width,b.height):H?e.renderbufferStorageMultisample(e.RENDERBUFFER,me(b),ae,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,ae,b.width,b.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function nt(A,b,H){let te=b.isWebGLCubeRenderTarget===!0;if(r.bindFramebuffer(e.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=i.get(b.depthTexture);Z.__renderTarget=b;let _e=te?b.depthTexture.image[0]:b.depthTexture.image;(!Z.__webglTexture||_e.width!==b.width||_e.height!==b.height)&&(_e.width=b.width,_e.height=b.height,b.depthTexture.needsUpdate=!0),te?ue(b.depthTexture,0):ge(b.depthTexture,0);let ve=Z.__webglTexture,O=me(b),ae=te?e.TEXTURE_CUBE_MAP_POSITIVE_X+H:e.TEXTURE_2D,Ae=b.depthTexture.format===ci?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(b.depthTexture.format===gi)_t(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ae,ae,ve,0,O):e.framebufferTexture2D(e.FRAMEBUFFER,Ae,ae,ve,0);else if(b.depthTexture.format===ci)_t(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ae,ae,ve,0,O):e.framebufferTexture2D(e.FRAMEBUFFER,Ae,ae,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(A){let b=i.get(A),H=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let te=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),te){let Z=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,te.removeEventListener("dispose",Z)};te.addEventListener("dispose",Z),b.__depthDisposeCallback=Z}b.__boundDepthTexture=te}if(A.depthTexture&&!b.__autoAllocateDepthBuffer)if(H)for(let te=0;te<6;te++)nt(b.__webglFramebuffer[te],A,te);else A.texture.mipmaps.length>0?nt(b.__webglFramebuffer[0],A,0):nt(b.__webglFramebuffer,A,0);else if(H){b.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(r.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[te]),b.__webglDepthbuffer[te]===void 0)b.__webglDepthbuffer[te]=e.createRenderbuffer(),Be(b.__webglDepthbuffer[te],A,!1);else{let Z=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,_e=b.__webglDepthbuffer[te];e.bindRenderbuffer(e.RENDERBUFFER,_e),e.framebufferRenderbuffer(e.FRAMEBUFFER,Z,e.RENDERBUFFER,_e)}}else if(A.texture.mipmaps.length>0?r.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[0]):r.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=e.createRenderbuffer(),Be(b.__webglDepthbuffer,A,!1);else{let te=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Z),e.framebufferRenderbuffer(e.FRAMEBUFFER,te,e.RENDERBUFFER,Z)}r.bindFramebuffer(e.FRAMEBUFFER,null)}function ut(A,b,H){let te=i.get(A);b!==void 0&&Ie(te.__webglFramebuffer,A,A.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),H!==void 0&&it(A)}function U(A){let b=A.texture,H=i.get(A),te=i.get(b);A.addEventListener("dispose",B),R(A);let Z=A.textures,_e=A.isWebGLCubeRenderTarget===!0,ve=Z.length>1;if(ve||(te.__webglTexture===void 0&&(te.__webglTexture=e.createTexture()),te.__version=b.version,s.memory.textures++),_e){H.__webglFramebuffer=[];for(let O=0;O<6;O++)if(b.mipmaps.length>0){H.__webglFramebuffer[O]=[];for(let ae=0;ae<b.mipmaps.length;ae++)H.__webglFramebuffer[O][ae]=e.createFramebuffer()}else H.__webglFramebuffer[O]=e.createFramebuffer()}else{if(b.mipmaps.length>0){H.__webglFramebuffer=[];for(let O=0;O<b.mipmaps.length;O++)H.__webglFramebuffer[O]=e.createFramebuffer()}else H.__webglFramebuffer=e.createFramebuffer();if(ve)for(let O=0,ae=Z.length;O<ae;O++){let Ae=i.get(Z[O]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=e.createTexture(),s.memory.textures++)}if(A.samples>0&&_t(A)===!1){H.__webglMultisampledFramebuffer=e.createFramebuffer(),H.__webglColorRenderbuffer=[],r.bindFramebuffer(e.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let O=0;O<Z.length;O++){let ae=Z[O];H.__webglColorRenderbuffer[O]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,H.__webglColorRenderbuffer[O]);let Ae=n.convert(ae.format,ae.colorSpace),ke=n.convert(ae.type),C=T(ae.internalFormat,Ae,ke,ae.normalized,ae.colorSpace,A.isXRRenderTarget===!0),se=me(A);e.renderbufferStorageMultisample(e.RENDERBUFFER,se,C,A.width,A.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+O,e.RENDERBUFFER,H.__webglColorRenderbuffer[O])}e.bindRenderbuffer(e.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=e.createRenderbuffer(),Be(H.__webglDepthRenderbuffer,A,!0)),r.bindFramebuffer(e.FRAMEBUFFER,null)}}if(_e){r.bindTexture(e.TEXTURE_CUBE_MAP,te.__webglTexture),At(e.TEXTURE_CUBE_MAP,b);for(let O=0;O<6;O++)if(b.mipmaps.length>0)for(let ae=0;ae<b.mipmaps.length;ae++)Ie(H.__webglFramebuffer[O][ae],A,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+O,ae);else Ie(H.__webglFramebuffer[O],A,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);E(b)?M(e.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),r.unbindTexture()}else if(ve){for(let O=0,ae=Z.length;O<ae;O++){let Ae=Z[O],ke=i.get(Ae),C=e.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(C=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(C,ke.__webglTexture),At(C,Ae),Ie(H.__webglFramebuffer,A,Ae,e.COLOR_ATTACHMENT0+O,C,0),E(Ae)&&M(C)}r.unbindTexture()}else{let O=e.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(O=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(O,te.__webglTexture),At(O,b),b.mipmaps.length>0)for(let ae=0;ae<b.mipmaps.length;ae++)Ie(H.__webglFramebuffer[ae],A,b,e.COLOR_ATTACHMENT0,O,ae);else Ie(H.__webglFramebuffer,A,b,e.COLOR_ATTACHMENT0,O,0);E(b)?M(O):b.mipmaps.length>0&&e.texParameteri(O,e.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),r.unbindTexture()}A.depthBuffer&&it(A)}function Dt(A){let b=A.textures;for(let H=0,te=b.length;H<te;H++){let Z=b[H];if(E(Z)&&Z.mipmapsAutoUpdate===!0){let _e=w(A),ve=i.get(Z).__webglTexture;r.bindTexture(_e,ve),M(_e),r.unbindTexture()}}}let et=[];function Oe(A){if(A.samples>0){if(_t(A)===!1){let b=A.textures,H=A.width,te=A.height,Z=e.COLOR_BUFFER_BIT,_e=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ve=i.get(A),O=b.length>1;if(O)for(let ae=0;ae<b.length;ae++)r.bindFramebuffer(e.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.RENDERBUFFER,null),r.bindFramebuffer(e.FRAMEBUFFER,ve.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.TEXTURE_2D,null,0);r.bindFramebuffer(e.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?r.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):r.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let ae=0;ae<b.length;ae++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Z|=e.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Z|=e.STENCIL_BUFFER_BIT)),O){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ve.__webglColorRenderbuffer[ae]);let Ae=i.get(b[ae]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ae,0)}e.blitFramebuffer(0,0,H,te,0,0,H,te,Z,e.NEAREST),l===!0&&(et.length=0,et.push(e.COLOR_ATTACHMENT0+ae),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&et.push(_e),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,et))}if(r.bindFramebuffer(e.READ_FRAMEBUFFER,null),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),O)for(let ae=0;ae<b.length;ae++){r.bindFramebuffer(e.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.RENDERBUFFER,ve.__webglColorRenderbuffer[ae]);let Ae=i.get(b[ae]).__webglTexture;r.bindFramebuffer(e.FRAMEBUFFER,ve.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.TEXTURE_2D,Ae,0)}r.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let b=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[b])}}}function me(A){return Math.min(a.maxSamples,A.samples)}function _t(A){let b=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Xe(A){let b=s.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function Ze(A,b){let H=A.colorSpace,te=A.format,Z=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==Jn&&H!==Ai&&(Mt.getTransfer(H)===Rt?(te!==$r||Z!==Tr)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",H)),b}function ct(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(u.width=A.naturalWidth||A.width,u.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(u.width=A.displayWidth,u.height=A.displayHeight):(u.width=A.width,u.height=A.height),u}this.allocateTextureUnit=Q,this.resetTextureUnits=Y,this.getTextureUnits=Re,this.setTextureUnits=Le,this.setTexture2D=ge,this.setTexture2DArray=be,this.setTexture3D=De,this.setTextureCube=ue,this.rebindTextures=ut,this.setupRenderTarget=U,this.updateRenderTargetMipmap=Dt,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=_t,this.dispose=V}function d_(e,t){function r(i,a=Ai){let n,s=Mt.getTransfer(a);if(i===Tr)return e.UNSIGNED_BYTE;if(i===Ho)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Wo)return e.UNSIGNED_SHORT_5_5_5_1;if(i===gu)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===vu)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===fu)return e.BYTE;if(i===mu)return e.SHORT;if(i===Ha)return e.UNSIGNED_SHORT;if(i===Go)return e.INT;if(i===Qr)return e.UNSIGNED_INT;if(i===Nr)return e.FLOAT;if(i===Ur)return e.HALF_FLOAT;if(i===_u)return e.ALPHA;if(i===Mu)return e.RGB;if(i===$r)return e.RGBA;if(i===gi)return e.DEPTH_COMPONENT;if(i===ci)return e.DEPTH_STENCIL;if(i===xu)return e.RED;if(i===Xo)return e.RED_INTEGER;if(i===Gi)return e.RG;if(i===qo)return e.RG_INTEGER;if(i===jo)return e.RGBA_INTEGER;if(i===kn||i===Vn||i===Gn||i===Hn)if(s===Rt)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(i===kn)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Gn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Hn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(i===kn)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vn)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Gn)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Hn)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===io||i===ao||i===no||i===so)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(i===io)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ao)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===no)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===so)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===oo||i===lo||i===ho||i===uo||i===co||i===qn||i===po)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(i===oo||i===lo)return s===Rt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(i===ho)return s===Rt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(i===uo)return n.COMPRESSED_R11_EAC;if(i===co)return n.COMPRESSED_SIGNED_R11_EAC;if(i===qn)return n.COMPRESSED_RG11_EAC;if(i===po)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===fo||i===mo||i===go||i===vo||i===_o||i===Mo||i===xo||i===yo||i===So||i===bo||i===Eo||i===To||i===wo||i===Ao)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(i===fo)return s===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===mo)return s===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===go)return s===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vo)return s===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_o)return s===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Mo)return s===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xo)return s===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yo)return s===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===So)return s===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bo)return s===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Eo)return s===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===To)return s===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wo)return s===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ao)return s===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ro||i===Co||i===Po)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(i===Ro)return s===Rt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Co)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Po)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Lo||i===No||i===jn||i===Do)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(i===Lo)return n.COMPRESSED_RED_RGTC1_EXT;if(i===No)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===jn)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Do)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===pa?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:r}}var p_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f_=`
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

}`,m_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let r=new Ou(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,r=new vr({vertexShader:p_,fragmentShader:f_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qt(new ri(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},g_=class extends Wi{constructor(e,t){super();let r=this,i=null,a=1,n=null,s="local-floor",o=1,l=null,u=null,h=null,c=null,d=null,f=null,v=typeof XRWebGLBinding<"u",_=new m_,g={},p=t.getContextAttributes(),x=null,E=null,M=[],w=[],T=new pe,m=null,y=null,R=new Lr;R.viewport=new zt;let L=new Lr;L.viewport=new zt;let N=[R,L],B=new mf,I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ne=M[Q];return ne===void 0&&(ne=new Rs,M[Q]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Q){let ne=M[Q];return ne===void 0&&(ne=new Rs,M[Q]=ne),ne.getGripSpace()},this.getHand=function(Q){let ne=M[Q];return ne===void 0&&(ne=new Rs,M[Q]=ne),ne.getHandSpace()};function V(Q){let ne=w.indexOf(Q.inputSource);if(ne===-1)return;let ge=M[ne];ge!==void 0&&(ge.update(Q.inputSource,Q.frame,l||n),ge.dispatchEvent({type:Q.type,data:Q.inputSource}))}function K(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",K),i.removeEventListener("inputsourceschange",W);for(let Q=0;Q<M.length;Q++){let ne=w[Q];ne!==null&&(w[Q]=null,M[Q].disconnect(ne))}I=null,z=null,_.reset();for(let Q in g)delete g[Q];if(e.setRenderTarget(x),d=null,c=null,h=null,i=null,E=null,Le.stop(),r.isPresenting=!1,e.setPixelRatio(m),e.setSize(T.width,T.height,!1),y!==null){let Q=y.camera;Q.fov=y.fov,Q.zoom=y.zoom,Q.updateProjectionMatrix(),y=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){a=Q,r.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){s=Q,r.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return c!==null?c:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(x=e.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",K),i.addEventListener("inputsourceschange",W),p.xrCompatible!==!0&&await t.makeXRCompatible(),m=e.getPixelRatio(),e.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,ge=null,be=null;p.depth&&(be=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=p.stencil?ci:gi,ge=p.stencil?pa:Qr);let De={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:a};h=this.getBinding(),c=h.createProjectionLayer(De),i.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),E=new Dr(c.textureWidth,c.textureHeight,{format:$r,type:Tr,depthTexture:new ma(c.textureWidth,c.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let ne={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(i,t,ne),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new Dr(d.framebufferWidth,d.framebufferHeight,{format:$r,type:Tr,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await i.requestReferenceSpace(s),Le.setContext(i),Le.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function W(Q){for(let ne=0;ne<Q.removed.length;ne++){let ge=Q.removed[ne],be=w.indexOf(ge);be>=0&&(w[be]=null,M[be].disconnect(ge))}for(let ne=0;ne<Q.added.length;ne++){let ge=Q.added[ne],be=w.indexOf(ge);if(be===-1){for(let ue=0;ue<M.length;ue++)if(ue>=w.length){w.push(ge),be=ue;break}else if(w[ue]===null){w[ue]=ge,be=ue;break}if(be===-1)break}let De=M[be];De&&De.connect(ge)}}function $(Q,ne){ne===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ne.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let ne=Q.near,ge=Q.far;_.texture!==null&&(_.depthNear>0&&(ne=_.depthNear),_.depthFar>0&&(ge=_.depthFar)),B.near=L.near=R.near=ne,B.far=L.far=R.far=ge,(I!==B.near||z!==B.far)&&(i.updateRenderState({depthNear:B.near,depthFar:B.far}),I=B.near,z=B.far),B.layers.mask=Q.layers.mask|6,R.layers.mask=B.layers.mask&-5,L.layers.mask=B.layers.mask&-3;let be=Q.parent,De=B.cameras;$(B,be);for(let ue=0;ue<De.length;ue++)$(De[ue],be);B.projectionMatrix.copy(R.projectionMatrix),B.projectionMatrixInverse.copy(R.projectionMatrixInverse),y===null&&Q.isPerspectiveCamera&&(y={camera:Q,fov:Q.fov,zoom:Q.zoom}),j(Q,B,be)};function j(Q,ne,ge){ge===null?Q.matrix.copy(ne.matrixWorld):(Q.matrix.copy(ge.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ne.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ne.projectionMatrix),Q.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Oo*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(c===null&&d===null))return o},this.setFoveation=function(Q){o=Q,c!==null&&(c.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(B)},this.getCameraTexture=function(Q){return g[Q]};let Y=null;function Re(Q,ne){if(u=ne.getViewerPose(l||n),f=ne,u!==null){let ge=u.views;d!==null&&(e.setRenderTargetFramebuffer(E,d.framebuffer),e.setRenderTarget(E));let be=!1;ge.length!==B.cameras.length&&(B.cameras.length=0,be=!0);for(let ue=0;ue<ge.length;ue++){let rt=ge[ue],mt=null;if(d!==null)mt=d.getViewport(rt);else{let At=h.getViewSubImage(c,rt);mt=At.viewport,ue===0&&(e.setRenderTargetTextures(E,At.colorTexture,At.depthStencilTexture),e.setRenderTarget(E))}let Ne=N[ue];Ne===void 0&&(Ne=new Lr,Ne.layers.enable(ue),Ne.viewport=new zt,N[ue]=Ne),Ne.matrix.fromArray(rt.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(rt.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(mt.x,mt.y,mt.width,mt.height),ue===0&&(B.matrix.copy(Ne.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),be===!0&&B.cameras.push(Ne)}let De=i.enabledFeatures;if(De&&De.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){h=r.getBinding();let ue=h.getDepthInformation(ge[0]);ue&&ue.isValid&&ue.texture&&_.init(ue,i.renderState)}if(De&&De.includes("camera-access")&&v){e.state.unbindTexture(),h=r.getBinding();for(let ue=0;ue<ge.length;ue++){let rt=ge[ue].camera;if(rt){let mt=g[rt];mt||(mt=new Ou,g[rt]=mt);let Ne=h.getCameraImage(rt);mt.sourceTexture=Ne}}}}for(let ge=0;ge<M.length;ge++){let be=w[ge],De=M[ge];be!==null&&De!==void 0&&De.update(be,ne,l||n)}Y&&Y(Q,ne),ne.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ne}),f=null}let Le=new pc;Le.setAnimationLoop(Re),this.setAnimationLoop=function(Q){Y=Q},this.dispose=function(){}}},v_=new It,Tc=new st;Tc.set(-1,0,0,0,1,0,0,0,1);function __(e,t){function r(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,sc(e)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function a(g,p,x,E,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?n(g,p):p.isMeshLambertMaterial?(n(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(n(g,p),c(g,p)):p.isMeshPhongMaterial?(n(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(n(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,M)):p.isMeshMatcapMaterial?(n(g,p),v(g,p)):p.isMeshDepthMaterial?n(g,p):p.isMeshDistanceMaterial?(n(g,p),_(g,p)):p.isMeshNormalMaterial?n(g,p):p.isLineBasicMaterial?(s(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,x,E):p.isSpriteMaterial?u(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function n(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,r(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,r(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,r(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===yr&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,r(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===yr&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,r(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,r(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,r(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=t.get(p),E=x.envMap,M=x.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(v_.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Tc),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,r(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,r(p.aoMap,g.aoMapTransform))}function s(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,r(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,E){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=E*.5,p.map&&(g.map.value=p.map,r(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,r(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,r(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,r(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function c(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,r(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,r(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,x){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,r(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,r(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,r(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,r(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,r(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,r(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yr&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,r(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,r(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,r(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,r(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,r(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,r(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,r(p.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let x=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function M_(e,t,r,i){let a={},n={};function s(x,E){let M=E.program;i.uniformBlockBinding(x,M,a[x.id])}function o(x,E){let M=a[x.id];M===void 0&&(v(x),M=l(x),a[x.id]=M,x.addEventListener("dispose",g));let w=E.program;i.updateUBOMapping(x,w);let T=t.render.frame;n[x.id]!==T&&(u(x),n[x.id]=T)}function l(x){let E=e.createBuffer(),M=x.__size,w=x.usage;return e.bindBuffer(e.UNIFORM_BUFFER,E),e.bufferData(e.UNIFORM_BUFFER,M,w),e.bindBuffer(e.UNIFORM_BUFFER,null),E}function u(x){let E=a[x.id],M=x.uniforms,w=x.__cache;e.bindBuffer(e.UNIFORM_BUFFER,E);for(let T=0,m=M.length;T<m;T++){let y=M[T];if(Array.isArray(y))for(let R=0,L=y.length;R<L;R++)h(y[R],T,R,w);else h(y,T,0,w)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(x,E,M,w){if(d(x,E,M,w)===!0){let T=x.__offset,m=x.value;if(Array.isArray(m)){let y=0;for(let R=0;R<m.length;R++){let L=m[R],N=_(L,!0);c(L,x.__data,y),y+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else c(m,x.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,T,x.__data)}}function c(x,E,M){typeof x=="number"||typeof x=="boolean"?E[M]=x:x.isMatrix3?(E[M]=x.elements[0],E[M+1]=x.elements[1],E[M+2]=x.elements[2],E[M+3]=0,E[M+4]=x.elements[3],E[M+5]=x.elements[4],E[M+6]=x.elements[5],E[M+7]=0,E[M+8]=x.elements[6],E[M+9]=x.elements[7],E[M+10]=x.elements[8],E[M+11]=0):ArrayBuffer.isView(x)?E.set(x.subarray(0,E.length-M),M):x.toArray(E,M)}function d(x,E,M,w){let T=x.value,m=E+"_"+M;if(Array.isArray(T)){w[m]===void 0&&(w[m]=[]);let y=w[m],R=!1;for(let L=0;L<T.length;L++)f(T[L],y,L)===!0&&(R=!0);return R}return f(T,w,m)}function f(x,E,M){if(E[M]===void 0)return typeof x=="number"||typeof x=="boolean"?E[M]=x:ArrayBuffer.isView(x)?E[M]=x.slice():E[M]=x.clone(),!0;{let w=E[M];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return E[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function v(x){let E=x.uniforms,M=0,w=16;for(let m=0,y=E.length;m<y;m++){let R=Array.isArray(E[m])?E[m]:[E[m]];for(let L=0,N=R.length;L<N;L++){let B=R[L],I=Array.isArray(B.value)?B.value:[B.value],z=Array.isArray(E[m])||Array.isArray(B.value),V=M;for(let W=0,$=I.length;W<$;W++){let j=I[W],Y=_(j,z),Re=M%w,Le=Re%Y.boundary,Q=Re+Le;M+=Le,Q!==0&&w-Q<Y.storage&&(M+=w-Q),W===0&&(V=M),M+=Y.storage}let K=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new K((M-V)/Float32Array.BYTES_PER_ELEMENT),B.__offset=V}}let T=M%w;return T>0&&(M+=w-T),x.__size=M,x.__cache={},this}function _(x,E){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",x),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(x){let E=x.target;E.removeEventListener("dispose",g),e.deleteBuffer(a[E.id]),delete a[E.id],delete n[E.id]}function p(){for(let x in a)e.deleteBuffer(a[x]);a={},n={}}return{bind:s,update:o,dispose:p}}var x_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zr=null;function y_(){return Zr===null&&(Zr=new Qo(x_,16,16,Gi,Ur),Zr.name="DFG_LUT",Zr.minFilter=xr,Zr.magFilter=xr,Zr.wrapS=di,Zr.wrapT=di,Zr.generateMipmaps=!1,Zr.needsUpdate=!0),Zr}var wc=class{constructor(e={}){let{canvas:t=Fd(),context:r=null,depth:i=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:c=!1,outputBufferType:d=Tr}=e;this.isWebGLRenderer=!0;let f;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=r.getContextAttributes().alpha}else f=n;let v=d,_=new Set([jo,qo,Xo]),g=new Set([Tr,Qr,Ha,pa,Ho,Wo]),p=new Uint32Array(4),x=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,w=null,T=[],m=[],y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,N=null,B=null,I=null,z=null;this._outputColorSpace=$t;let V=0,K=0,W=null,$=-1,j=null,Y=new zt,Re=new zt,Le=null,Q=new ft(0),ne=0,ge=t.width,be=t.height,De=1,ue=null,rt=null,mt=new zt(0,0,ge,be),Ne=new zt(0,0,ge,be),At=!1,oe=new Xa,ce=new pp,he=!1,de=!1,we=new It,Ie=new F,Be=new zt,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function ut(){return W===null?De:1}let U=r;function Dt(S,P){return t.getContext(S,P)}let et,Oe,me,_t,Xe,Ze,ct,A,b,H,te,Z,_e,ve,O,ae,Ae,ke,C,se,re,fe,Pe;try{let S={alpha:!0,depth:i,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r188"),t.addEventListener("webglcontextlost",We,!1),t.addEventListener("webglcontextrestored",at,!1),t.addEventListener("webglcontextcreationerror",Ve,!1),U===null){let P="webgl2";if(U=Dt(P,S),U===null)throw Dt(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ee()}catch(S){throw t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),Ke("WebGLRenderer: "+S.message),S}function Ee(){et=new Tg(U),et.init(),re=new d_(U,et),Oe=new fg(U,et,e,re),me=new u_(U,et),Oe.reversedDepthBuffer&&c&&me.buffers.depth.setReversed(!0),B=U.createFramebuffer(),I=U.createFramebuffer(),z=U.createFramebuffer(),_t=new Rg(U),Xe=new Zv,Ze=new c_(U,et,me,Xe,Oe,re,_t),ct=new Eg(R),A=new wf(U),fe=new dg(U,A),b=new wg(U,A,_t,fe),H=new Pg(U,b,A,fe,_t),ke=new Cg(U,Oe,Ze),O=new mg(Xe),te=new Jv(R,ct,et,Oe,fe,O),Z=new __(R,Xe),_e=new $v,ve=new a_(et),Ae=new cg(R,ct,me,H,f,o),ae=new h_(R,H,Oe),Pe=new M_(U,_t,Oe,me),C=new pg(U,et,_t),se=new Ag(U,et,_t),_t.programs=te.programs,R.capabilities=Oe,R.extensions=et,R.properties=Xe,R.renderLists=_e,R.shadowMap=ae,R.state=me,R.info=_t}v!==Tr&&(y=new Ng(v,t.width,t.height,s,i,a));let ie=new g_(R,U);this.xr=ie,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let S=et.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=et.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return De},this.setPixelRatio=function(S){S===void 0||S===De||(De=S,this.setSize(ge,be,!1))},this.getSize=function(S){return S.set(ge,be)},this.setSize=function(S,P,X=!0){if(ie.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=S,be=P,t.width=Math.floor(S*De),t.height=Math.floor(P*De),X===!0&&(t.style.width=S+"px",t.style.height=P+"px"),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,S,P)},this.getDrawingBufferSize=function(S){return S.set(ge*De,be*De).floor()},this.setDrawingBufferSize=function(S,P,X){ge=S,be=P,De=X,t.width=Math.floor(S*X),t.height=Math.floor(P*X),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,S,P)},this.setEffects=function(S){if(v===Tr){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let P=0;P<S.length;P++)if(S[P].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(Y)},this.getViewport=function(S){return S.copy(mt)},this.setViewport=function(S,P,X,k){S.isVector4?mt.set(S.x,S.y,S.z,S.w):mt.set(S,P,X,k),me.viewport(Y.copy(mt).multiplyScalar(ut()).round())},this.getScissor=function(S){return S.copy(Ne)},this.setScissor=function(S,P,X,k){S.isVector4?Ne.set(S.x,S.y,S.z,S.w):Ne.set(S,P,X,k),me.scissor(Re.copy(Ne).multiplyScalar(ut()).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(S){me.setScissorTest(At=S)},this.setOpaqueSort=function(S){ue=S},this.setTransparentSort=function(S){rt=S},this.getClearColor=function(S){return S.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(S=!0,P=!0,X=!0){let k=0;if(S){let G=!1;if(W!==null){let le=W.texture.format;G=_.has(le)}if(G){let le=W.texture.type,xe=g.has(le),ye=Ae.getClearColor(),Ce=Ae.getClearAlpha(),$e=ye.r,ot=ye.g,St=ye.b;xe?(p[0]=$e,p[1]=ot,p[2]=St,p[3]=Ce,U.clearBufferuiv(U.COLOR,0,p)):(x[0]=$e,x[1]=ot,x[2]=St,x[3]=Ce,U.clearBufferiv(U.COLOR,0,x))}else k|=U.COLOR_BUFFER_BIT}P&&(k|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),N=S},this.dispose=function(){t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),y!==null&&y.dispose(),Ae.dispose(),_e.dispose(),ve.dispose(),Ze.dispose(),Xe.dispose(),ct.dispose(),H.dispose(),b.dispose(),fe.dispose(),Pe.dispose(),te.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Ge),ie.removeEventListener("sessionend",gt),je.stop()};function We(S){S.preventDefault(),Ql("WebGLRenderer: Context Lost."),L=!0}function at(){Ql("WebGLRenderer: Context Restored."),L=!1;let S=_t.autoReset,P=ae.enabled,X=ae.autoUpdate,k=ae.needsUpdate,G=ae.type;Ee(),_t.autoReset=S,ae.enabled=P,ae.autoUpdate=X,ae.needsUpdate=k,ae.type=G}function Ve(S){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function D(S){let P=S.target;P.removeEventListener("dispose",D),q(P)}function q(S){ee(S),Xe.remove(S)}function ee(S){let P=Xe.get(S).programs;P!==void 0&&(P.forEach(function(X){te.releaseProgram(X)}),(S.isShaderMaterial||S.isNodeMaterial)&&te.releaseShaderCache(S))}this.renderBufferDirect=function(S,P,X,k,G,le){P===null&&(P=nt);let xe=G.isMesh&&G.matrixWorld.determinantAffine()<0,ye=cr(S,P,X,k,G);me.setMaterial(k,xe);let Ce=X.index,$e=1;if(k.wireframe===!0){if(Ce=b.getWireframeAttribute(X),Ce===void 0)return;$e=2}let ot=X.drawRange,St=X.attributes.position,Fe=ot.start*$e,Tt=(ot.start+ot.count)*$e;le!==null&&(Fe=Math.max(Fe,le.start*$e),Tt=Math.min(Tt,(le.start+le.count)*$e)),Ce!==null?(Fe=Math.max(Fe,0),Tt=Math.min(Tt,Ce.count)):St!=null&&(Fe=Math.max(Fe,0),Tt=Math.min(Tt,St.count));let Gt=Tt-Fe;if(Gt<0||Gt===1/0)return;fe.setup(G,k,ye,X,Ce);let Ct,Nt=C;if(Ce!==null&&(Ct=A.get(Ce),Nt=se,Nt.setIndex(Ct)),G.isMesh)k.wireframe===!0?(me.setLineWidth(k.wireframeLinewidth*ut()),Nt.setMode(U.LINES)):Nt.setMode(U.TRIANGLES);else if(G.isLine){let Ht=k.linewidth;Ht===void 0&&(Ht=1),me.setLineWidth(Ht*ut()),G.isLineSegments?Nt.setMode(U.LINES):G.isLineLoop?Nt.setMode(U.LINE_LOOP):Nt.setMode(U.LINE_STRIP)}else G.isPoints?Nt.setMode(U.POINTS):G.isSprite&&Nt.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(et.get("WEBGL_multi_draw"))Nt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ht=G._multiDrawStarts,ze=G._multiDrawCounts,fr=G._multiDrawCount,Ni=Ce?A.get(Ce).bytesPerElement:1,Di=Xe.get(k).currentProgram.getUniforms();for(let ar=0;ar<fr;ar++)Di.setValue(U,"_gl_DrawID",ar),Nt.render(Ht[ar]/Ni,ze[ar])}else if(G.isInstancedMesh)Nt.renderInstances(Fe,Gt,G.count);else if(X.isInstancedBufferGeometry){let Ht=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,ze=Math.min(X.instanceCount,Ht);Nt.renderInstances(Fe,Gt,ze)}else Nt.render(Fe,Gt)};function Me(S,P,X,k){N!==null&&S.isNodeMaterial&&N.setObject(k,S),he===!0&&O.setState(S,X,!1),S.transparent===!0&&S.side===lr&&S.forceSinglePass===!1?(S.side=yr,S.needsUpdate=!0,Ot(S,P,k),S.side=ki,S.needsUpdate=!0,Ot(S,P,k),S.side=lr):Ot(S,P,k)}this.compile=function(S,P,X=null){X===null&&(X=S),N!==null&&N.renderStart(S,P,X),w=ve.get(X),w.init(P),m.push(w),X.traverseVisible(function(G){G.isLight&&G.layers.test(P.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),S!==X&&S.traverseVisible(function(G){G.isLight&&G.layers.test(P.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),de=this.localClippingEnabled,he=O.init(this.clippingPlanes,de),he===!0&&O.setGlobalState(this.clippingPlanes,P),N!==null&&ae.render(w.state.shadowsArray,X,P);let k=new Set;return S.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let le=G.material;if(le)if(Array.isArray(le))for(let xe=0;xe<le.length;xe++){let ye=le[xe];Me(ye,X,P,G),k.add(ye)}else Me(le,X,P,G),k.add(le)}),w=m.pop(),N!==null&&N.renderEnd(),k},this.compileAsync=function(S,P,X=null){let k=this.compile(S,P,X);return new Promise(G=>{function le(){if(k.forEach(function(xe){let ye=Xe.get(xe).currentProgram;(ye===void 0||ye.isReady())&&k.delete(xe)}),k.size===0){G(S);return}setTimeout(le,10)}et.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let Se=null;function Ue(S){Se&&Se(S)}function Ge(){je.stop()}function gt(){je.start()}let je=new pc;je.setAnimationLoop(Ue),typeof self<"u"&&je.setContext(self),this.setAnimationLoop=function(S){Se=S,ie.setAnimationLoop(S),S===null?je.stop():je.start()},ie.addEventListener("sessionstart",Ge),ie.addEventListener("sessionend",gt),this.render=function(S,P){if(P!==void 0&&P.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(S,P);let X=ie.enabled===!0&&ie.isPresenting===!0,k=y!==null&&(W===null||X)&&y.begin(R,W);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(P),P=ie.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,P,W),w=ve.get(S,m.length),w.init(P),w.state.textureUnits=Ze.getTextureUnits(),m.push(w),we.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?ce.setFromArrayCamera(P):oe.setFromProjectionMatrix(we,Xr,P.reversedDepth),de=this.localClippingEnabled,he=O.init(this.clippingPlanes,de),M=_e.get(S,T.length),M.init(),T.push(M),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let le=R.xr.getDepthSensingMesh();le!==null&&qe(le,P,-1/0,R.sortObjects)}qe(S,P,0,R.sortObjects),M.finish(),N!==null&&N.updateLights(w.state.lightsArray),R.sortObjects===!0&&M.sort(ue,rt),it=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,it&&Ae.addToRenderList(M,S),this.info.autoReset===!0&&this.info.reset(),he===!0&&O.beginShadows();let G=w.state.shadowsArray;if(ae.render(G,S,P),he===!0&&O.endShadows(),(k&&y.hasRenderPass())===!1){let le=M.opaque,xe=M.transmissive;if(w.setupLights(),P.isArrayCamera){let ye=P.cameras;if(xe.length>0)for(let Ce=0,$e=ye.length;Ce<$e;Ce++){let ot=ye[Ce];yt(le,xe,S,ot)}it&&Ae.render(S);for(let Ce=0,$e=ye.length;Ce<$e;Ce++){let ot=ye[Ce];Et(M,S,ot,ot.viewport)}}else xe.length>0&&yt(le,xe,S,P),it&&Ae.render(S),Et(M,S,P)}W!==null&&K===0&&(Ze.updateMultisampleRenderTarget(W),Ze.updateRenderTargetMipmap(W)),k&&y.end(R),S.isScene===!0&&S.onAfterRender(R,S,P),fe.resetDefaultState(),$=-1,j=null,m.pop(),m.length>0?(w=m[m.length-1],Ze.setTextureUnits(w.state.textureUnits),he===!0&&O.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,T.pop(),T.length>0?M=T[T.length-1]:M=null,N!==null&&N.renderEnd()};function qe(S,P,X,k){if(S.visible===!1)return;if(S.layers.test(P.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(P);else if(S.isLight)w.pushLight(S),S.castShadow&&w.pushShadow(S);else if(S.isSprite){let le=P.isArrayCamera?ce:oe;if(!S.frustumCulled||S.intersectsFrustum(le)){k&&Be.setFromMatrixPosition(S.matrixWorld).applyMatrix4(we);let xe=H.update(S),ye=S.material;ye.visible&&M.push(S,xe,ye,X,Be.z,null,P)}}else if(S.isMesh||S.isLine||S.isPoints){let le=P.isArrayCamera?ce:oe;if(!S.frustumCulled||S.intersectsFrustum(le)){let xe=H.update(S),ye=S.material;if(k&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Be.copy(S.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Be.copy(xe.boundingSphere.center)),Be.applyMatrix4(S.matrixWorld).applyMatrix4(we)),Array.isArray(ye)){let Ce=xe.groups;for(let $e=0,ot=Ce.length;$e<ot;$e++){let St=Ce[$e],Fe=ye[St.materialIndex];Fe&&Fe.visible&&M.push(S,xe,Fe,X,Be.z,St,P)}}else ye.visible&&M.push(S,xe,ye,X,Be.z,null,P)}}}let G=S.children;for(let le=0,xe=G.length;le<xe;le++)qe(G[le],P,X,k)}function Et(S,P,X,k){let{opaque:G,transmissive:le,transparent:xe}=S;w.setupLightsView(X),he===!0&&O.setGlobalState(R.clippingPlanes,X),k&&me.viewport(Y.copy(k)),G.length>0&&Ye(G,P,X),le.length>0&&Ye(le,P,X),xe.length>0&&Ye(xe,P,X),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function yt(S,P,X,k){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[k.id]===void 0){let St=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[k.id]=new Dr(1,1,{generateMipmaps:!0,type:St?Ur:Tr,minFilter:da,samples:Math.max(4,Oe.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Mt.workingColorSpace})}let G=w.state.transmissionRenderTarget[k.id],le=k.viewport||Y;G.setSize(le.z*R.transmissionResolutionScale,le.w*R.transmissionResolutionScale);let xe=R.getRenderTarget(),ye=R.getActiveCubeFace(),Ce=R.getActiveMipmapLevel();R.setRenderTarget(G),R.getClearColor(Q),ne=R.getClearAlpha(),ne<1&&R.setClearColor(16777215,.5),R.clear(),it&&Ae.render(X);let $e=R.toneMapping;R.toneMapping=fi;let ot=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),w.setupLightsView(k),he===!0&&O.setGlobalState(R.clippingPlanes,k),Ye(S,X,k),Ze.updateMultisampleRenderTarget(G),Ze.updateRenderTargetMipmap(G),et.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let Fe=0,Tt=P.length;Fe<Tt;Fe++){let Gt=P[Fe],{object:Ct,geometry:Nt,material:Ht,group:ze}=Gt;if(Ht.side===lr&&Ct.layers.test(k.layers)){let fr=Ht.side;Ht.side=yr,Ht.needsUpdate=!0,xt(Ct,X,k,Nt,Ht,ze),Ht.side=fr,Ht.needsUpdate=!0,St=!0}}St===!0&&(Ze.updateMultisampleRenderTarget(G),Ze.updateRenderTargetMipmap(G))}R.setRenderTarget(xe,ye,Ce),R.setClearColor(Q,ne),ot!==void 0&&(k.viewport=ot),R.toneMapping=$e}function Ye(S,P,X){let k=P.isScene===!0?P.overrideMaterial:null;for(let G=0,le=S.length;G<le;G++){let xe=S[G],{object:ye,geometry:Ce,group:$e}=xe,ot=xe.material;ot.allowOverride===!0&&k!==null&&(ot=k),ye.layers.test(X.layers)&&xt(ye,P,X,Ce,ot,$e)}}function xt(S,P,X,k,G,le){N!==null&&G.isNodeMaterial&&N.setObject(S,G),S.onBeforeRender(R,P,X,k,G,le),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),G.onBeforeRender(R,P,X,k,S,le),G.transparent===!0&&G.side===lr&&G.forceSinglePass===!1?(G.side=yr,G.needsUpdate=!0,R.renderBufferDirect(X,P,k,G,S,le),G.side=ki,G.needsUpdate=!0,R.renderBufferDirect(X,P,k,G,S,le),G.side=lr):R.renderBufferDirect(X,P,k,G,S,le),S.onAfterRender(R,P,X,k,G,le)}function Vt(S){let P=0;for(let X of S)X.texture!==null&&P++;return P}function Ot(S,P,X){P.isScene!==!0&&(P=nt);let k=Xe.get(S),G=w.state.lights,le=w.state.shadowsArray,xe=G.state.version,ye=te.getParameters(S,G.state,le,P,X,w.state.lightProbeGridArray),Ce=te.getProgramCacheKey(ye),$e=k.programs;k.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?P.environment:null,k.fog=P.fog;let ot=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;k.envMap=ct.get(S.envMap||k.environment,ot),k.envMapRotation=k.environment!==null&&S.envMap===null?P.environmentRotation:S.envMapRotation,$e===void 0&&(S.addEventListener("dispose",D),$e=new Map,k.programs=$e,k.programVariants=new Map);let St=$e.get(Ce);if(St!==void 0){if(k.currentProgram===St&&k.lightsStateVersion===xe)return er(S,ye),St}else ye.uniforms=te.getUniforms(S),N!==null&&S.isNodeMaterial&&N.build(S,X,ye),S.onBeforeCompile(ye,R),St=te.acquireProgram(ye,Ce),$e.set(Ce,St),k.uniforms=ye.uniforms;let Fe=k.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Fe.clippingPlanes=O.uniform),er(S,ye),k.needsLights=dr(S),k.lightsStateVersion=xe,k.needsLights&&(Fe.ambientLightColor.value=G.state.ambient,Fe.sunLights.value=G.state.sun,Fe.sunLightShadows.value=G.state.sunShadow,Fe.directionalLights.value=G.state.directional,Fe.directionalLightShadows.value=G.state.directionalShadow,Fe.spotLights.value=G.state.spot,Fe.spotLightShadows.value=G.state.spotShadow,Fe.rectAreaLights.value=G.state.rectArea,Fe.ltc_1.value=G.state.rectAreaLTC1,Fe.ltc_2.value=G.state.rectAreaLTC2,Fe.pointLights.value=G.state.point,Fe.pointLightShadows.value=G.state.pointShadow,Fe.hemisphereLights.value=G.state.hemi,Fe.sunShadowMatrix.value=G.state.sunShadowMatrix,Fe.sunShadowCascade.value=G.state.sunShadowCascade,Fe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Fe.spotLightMatrix.value=G.state.spotLightMatrix,Fe.spotLightMap.value=G.state.spotLightMap,Fe.pointShadowMatrix.value=G.state.pointShadowMatrix),k.numLightProbeGrids=Vt(w.state.lightProbeGridArray),k.currentProgram=St,k.uniformsList=null,St}function ur(S,P,X,k,G){let le=Xe.get(S),xe=le.currentProgram.id+","+k+","+G,ye=le.programVariants.get(xe);return ye===void 0?(ye=Ot(S,P,X),le.programVariants.set(xe,ye)):(le.currentProgram=ye,le.uniformsList=null,le.outputColorSpace=k,le.toneMapping=G),ye}function ir(S){if(S.uniformsList===null){let P=S.currentProgram.getUniforms();S.uniformsList=Xn.seqWithValue(P.seq,S.uniforms)}return S.uniformsList}function er(S,P){let X=Xe.get(S);X.outputColorSpace=P.outputColorSpace,X.batching=P.batching,X.batchingColor=P.batchingColor,X.instancing=P.instancing,X.instancingColor=P.instancingColor,X.instancingMorph=P.instancingMorph,X.skinning=P.skinning,X.morphTargets=P.morphTargets,X.morphNormals=P.morphNormals,X.morphColors=P.morphColors,X.morphTargetsCount=P.morphTargetsCount,X.numClippingPlanes=P.numClippingPlanes,X.numIntersection=P.numClipIntersection,X.vertexAlphas=P.vertexAlphas,X.vertexTangents=P.vertexTangents,X.toneMapping=P.toneMapping}function cr(S,P,X,k,G){P.isScene!==!0&&(P=nt),Ze.resetTextureUnits();let le=P.fog,xe=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?P.environment:null,ye=W===null?R.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Mt.workingColorSpace,Ce=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,$e=ct.get(k.envMap||xe,Ce),ot=k.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,St=!!X.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Fe=!!X.morphAttributes.position,Tt=!!X.morphAttributes.normal,Gt=!!X.morphAttributes.color,Ct=fi;k.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ct=R.toneMapping);let Nt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ht=Nt!==void 0?Nt.length:0,ze=Xe.get(k),fr=w.state.lights;if(he===!0&&(de===!0||S!==j)){let Pt=S===j&&k.id===$;O.setState(k,S,Pt)}let Ni=!1,Di=!1;k.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==fr.state.version||G.isBatchedMesh&&ze.batching===!1||!G.isBatchedMesh&&ze.batching===!0||G.isBatchedMesh&&ze.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&ze.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&ze.instancing===!1||!G.isInstancedMesh&&ze.instancing===!0||G.isSkinnedMesh&&ze.skinning===!1||!G.isSkinnedMesh&&ze.skinning===!0||G.isInstancedMesh&&ze.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&ze.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&ze.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&ze.instancingMorph===!1&&G.morphTexture!==null||ze.envMap!==$e||k.fog===!0&&ze.fog!==le||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==O.numPlanes||ze.numIntersection!==O.numIntersection)||ze.vertexAlphas!==ot||ze.vertexTangents!==St||ze.morphTargets!==Fe||ze.morphNormals!==Tt||ze.morphColors!==Gt||ze.morphTargetsCount!==Ht||ze.numLightProbeGrids!==Vt(w.state.lightProbeGridArray)?Ni=!0:(ze.outputColorSpace!==ye||ze.toneMapping!==Ct)&&(Di=!0):(Ni=!0,ze.__version=k.version);let ar=ze.currentProgram;(Ni===!0||Di===!0)&&(ar=Di===!0?ur(k,P,G,ye,Ct):Ot(k,P,G),N&&k.isNodeMaterial&&N.onUpdateProgram(k,ar,ze));let on=!1,yi=!1,Ui=!1,bt=ar.getUniforms(),Kt=ze.uniforms;if(me.useProgram(ar.program)&&(on=!0,yi=!0,Ui=!0),k.id!==$&&($=k.id,yi=!0),on||j!==S){me.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),bt.setValue(U,"projectionMatrix",S.projectionMatrix),bt.setValue(U,"viewMatrix",S.matrixWorldInverse);let Pt=bt.map.cameraPosition;Pt!==void 0&&Pt.setValue(U,Ie.setFromMatrixPosition(S.matrixWorld)),Oe.logarithmicDepthBuffer&&bt.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&bt.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),j!==S&&(j=S,yi=!0,Ui=!0)}if(ze.needsLights&&(fr.state.sunShadowMap.length>0&&bt.setValue(U,"sunShadowMap",fr.state.sunShadowMap,Ze),fr.state.directionalShadowMap.length>0&&bt.setValue(U,"directionalShadowMap",fr.state.directionalShadowMap,Ze),fr.state.spotShadowMap.length>0&&bt.setValue(U,"spotShadowMap",fr.state.spotShadowMap,Ze),fr.state.pointShadowMap.length>0&&bt.setValue(U,"pointShadowMap",fr.state.pointShadowMap,Ze)),G.isSkinnedMesh){bt.setOptional(U,G,"bindMatrix"),bt.setOptional(U,G,"bindMatrixInverse");let Pt=G.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),bt.setValue(U,"boneTexture",Pt.boneTexture,Ze))}G.isBatchedMesh&&(bt.setOptional(U,G,"batchingTexture"),bt.setValue(U,"batchingTexture",G._matricesTexture,Ze),bt.setOptional(U,G,"batchingIdTexture"),bt.setValue(U,"batchingIdTexture",G._indirectTexture,Ze),bt.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&bt.setValue(U,"batchingColorTexture",G._colorsTexture,Ze));let kr=X.morphAttributes;if((kr.position!==void 0||kr.normal!==void 0||kr.color!==void 0)&&ke.update(G,X,ar),(yi||ze.receiveShadow!==G.receiveShadow)&&(ze.receiveShadow=G.receiveShadow,bt.setValue(U,"receiveShadow",G.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&P.environment!==null&&(Kt.envMapIntensity.value=P.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=y_()),yi){if(bt.setValue(U,"toneMappingExposure",R.toneMappingExposure),ze.needsLights&&Mr(Kt,Ui),le&&k.fog===!0&&Z.refreshFogUniforms(Kt,le),Z.refreshMaterialUniforms(Kt,k,De,be,w.state.transmissionRenderTarget[S.id]),ze.needsLights&&ze.numLightProbeGrids>0){let Pt=E,nr=0;for(let jr of w.state.lightProbeGridArray)jr.texture!==null&&(Pt.textures[nr]=jr.texture,Pt.min[nr]=jr.boundingBox.min,Pt.max[nr]=jr.boundingBox.max,Pt.resolution[nr]=jr.resolution,Pt.intensity[nr]=jr.intensity,nr++);for(let jr in Pt)Pt[jr].length=nr;Kt.probesSH.value=Pt.textures,Kt.probesMin.value=Pt.min,Kt.probesMax.value=Pt.max,Kt.probesResolution.value=Pt.resolution,Kt.probesIntensity.value=Pt.intensity}Xn.upload(U,ir(ze),Kt,Ze)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Xn.upload(U,ir(ze),Kt,Ze),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&bt.setValue(U,"center",G.center),bt.setValue(U,"modelViewMatrix",G.modelViewMatrix),bt.setValue(U,"normalMatrix",G.normalMatrix),bt.setValue(U,"modelMatrix",G.matrixWorld),k.uniformsGroups!==void 0){let Pt=k.uniformsGroups;for(let nr=0,jr=Pt.length;nr<jr;nr++){let Vl=Pt[nr];Pe.update(Vl,ar),Pe.bind(Vl,ar)}}return ar}function Mr(S,P){S.ambientLightColor.needsUpdate=P,S.sunLights.needsUpdate=P,S.sunLightShadows.needsUpdate=P,S.directionalLights.needsUpdate=P,S.directionalLightShadows.needsUpdate=P,S.pointLights.needsUpdate=P,S.pointLightShadows.needsUpdate=P,S.spotLights.needsUpdate=P,S.spotLightShadows.needsUpdate=P,S.rectAreaLights.needsUpdate=P,S.hemisphereLights.needsUpdate=P}function dr(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(S,P,X){let k=Xe.get(S);k.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Xe.get(S.texture).__webglTexture=P,Xe.get(S.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:X,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,P){let X=Xe.get(S);X.__webglFramebuffer=P,X.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(S,P=0,X=0){W=S,V=P,K=X;let k=null,G=!1,le=!1;if(S){let xe=Xe.get(S);if(xe.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(U.FRAMEBUFFER,xe.__webglFramebuffer),Y.copy(S.viewport),Re.copy(S.scissor),Le=S.scissorTest,me.viewport(Y),me.scissor(Re),me.setScissorTest(Le),$=-1;return}else if(xe.__webglFramebuffer===void 0)Ze.setupRenderTarget(S);else if(xe.__hasExternalTextures)Ze.rebindTextures(S,Xe.get(S.texture).__webglTexture,Xe.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let $e=S.depthTexture;if(xe.__boundDepthTexture!==$e){if($e!==null&&Xe.has($e)&&(S.width!==$e.image.width||S.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(S)}}let ye=S.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(le=!0);let Ce=Xe.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ce[P])?k=Ce[P][X]:k=Ce[P],G=!0):S.samples>0&&Ze.useMultisampledRTT(S)===!1?k=Xe.get(S).__webglMultisampledFramebuffer:Array.isArray(Ce)?k=Ce[X]:k=Ce,Y.copy(S.viewport),Re.copy(S.scissor),Le=S.scissorTest}else Y.copy(mt).multiplyScalar(De).round(),Re.copy(Ne).multiplyScalar(De).round(),Le=At;if(X!==0&&(k=B),me.bindFramebuffer(U.FRAMEBUFFER,k)&&me.drawBuffers(S,k),me.viewport(Y),me.scissor(Re),me.setScissorTest(Le),G){let xe=Xe.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+P,xe.__webglTexture,X)}else if(le){let xe=P;for(let ye=0;ye<S.textures.length;ye++){let Ce=Xe.get(S.textures[ye]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+ye,Ce.__webglTexture,X,xe)}}else if(S!==null&&X!==0){let xe=Xe.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,xe.__webglTexture,X)}$=-1};function pr(S){let P=Xe.get(S);return(P.__readFormat!==S.format||P.__readType!==S.type)&&(P.__readFormat=S.format,P.__readType=S.type,P.__formatReadable=Oe.textureFormatReadable(S.format),P.__typeReadable=Oe.textureTypeReadable(S.type)),P}this.readRenderTargetPixels=function(S,P,X,k,G,le,xe,ye=0){if(!(S&&S.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Xe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xe!==void 0&&(Ce=Ce[xe]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce){let $e=me.getBoundFramebuffer(U.READ_FRAMEBUFFER);me.bindFramebuffer(U.READ_FRAMEBUFFER,Ce);try{let ot=S.textures[ye],St=ot.format,Fe=ot.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ye);let Tt=pr(ot);if(Tt.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Tt.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=S.width-k&&X>=0&&X<=S.height-G&&U.readPixels(P,X,k,G,re.convert(St),re.convert(Fe),le)}finally{me.bindFramebuffer(U.READ_FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(S,P,X,k,G,le,xe,ye=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Xe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xe!==void 0&&(Ce=Ce[xe]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce)if(P>=0&&P<=S.width-k&&X>=0&&X<=S.height-G){let $e=me.getBoundFramebuffer(U.READ_FRAMEBUFFER);me.bindFramebuffer(U.READ_FRAMEBUFFER,Ce);let ot=S.textures[ye],St=ot.format,Fe=ot.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ye);let Tt=pr(ot);if(Tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Gt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Gt),U.bufferData(U.PIXEL_PACK_BUFFER,le.byteLength,U.STREAM_READ),U.readPixels(P,X,k,G,re.convert(St),re.convert(Fe),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(U.READ_FRAMEBUFFER,$e);let Ct=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Bd(U,Ct,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Gt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,le),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Gt),U.deleteSync(Ct),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,P=null,X=0){let k=Math.pow(2,-X),G=Math.floor(S.image.width*k),le=Math.floor(S.image.height*k),xe=P!==null?P.x:0,ye=P!==null?P.y:0;Ze.setTexture2D(S,0),me.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,xe,ye,G,le),me.unbindTexture()},this.copyTextureToTexture=function(S,P,X=null,k=null,G=0,le=0){let xe,ye,Ce,$e,ot,St,Fe,Tt,Gt,Ct=S.isCompressedTexture?S.mipmaps[le]:S.image;if(X!==null)xe=X.max.x-X.min.x,ye=X.max.y-X.min.y,Ce=X.isBox3?X.max.z-X.min.z:1,$e=X.min.x,ot=X.min.y,St=X.isBox3?X.min.z:0;else{let bt=Math.pow(2,-G);xe=Math.floor(S.width*bt),ye=Math.floor(S.height*bt),S.isDataArrayTexture?Ce=Ct.depth:S.isData3DTexture?Ce=Math.floor(Ct.depth*bt):Ce=1,$e=0,ot=0,St=0}k!==null?(Fe=k.x,Tt=k.y,Gt=k.z):(Fe=0,Tt=0,Gt=0);let Nt=re.convert(P.format),Ht=re.convert(P.type),ze;P.isData3DTexture?(Ze.setTexture3D(P,0),ze=U.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Ze.setTexture2DArray(P,0),ze=U.TEXTURE_2D_ARRAY):(Ze.setTexture2D(P,0),ze=U.TEXTURE_2D),me.activeTexture(U.TEXTURE0),me.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,P.flipY),me.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),me.pixelStorei(U.UNPACK_ALIGNMENT,P.unpackAlignment);let fr=me.getParameter(U.UNPACK_ROW_LENGTH),Ni=me.getParameter(U.UNPACK_IMAGE_HEIGHT),Di=me.getParameter(U.UNPACK_SKIP_PIXELS),ar=me.getParameter(U.UNPACK_SKIP_ROWS),on=me.getParameter(U.UNPACK_SKIP_IMAGES);me.pixelStorei(U.UNPACK_ROW_LENGTH,Ct.width),me.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ct.height),me.pixelStorei(U.UNPACK_SKIP_PIXELS,$e),me.pixelStorei(U.UNPACK_SKIP_ROWS,ot),me.pixelStorei(U.UNPACK_SKIP_IMAGES,St);let yi=S.isDataArrayTexture||S.isData3DTexture,Ui=P.isDataArrayTexture||P.isData3DTexture;if(S.isDepthTexture){let bt=Xe.get(S),Kt=Xe.get(P),kr=Xe.get(bt.__renderTarget),Pt=Xe.get(Kt.__renderTarget);me.bindFramebuffer(U.READ_FRAMEBUFFER,kr.__webglFramebuffer),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let nr=0;nr<Ce;nr++)yi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xe.get(S).__webglTexture,G,St+nr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xe.get(P).__webglTexture,le,Gt+nr)),U.blitFramebuffer($e,ot,$e+xe,ot+ye,Fe,Tt,Fe+xe,Tt+ye,U.DEPTH_BUFFER_BIT,U.NEAREST);me.bindFramebuffer(U.READ_FRAMEBUFFER,null),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||S.isRenderTargetTexture||Xe.has(S)){let bt=Xe.get(S),Kt=Xe.get(P);me.bindFramebuffer(U.READ_FRAMEBUFFER,I),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,z);for(let kr=0;kr<Ce;kr++)yi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,bt.__webglTexture,G,St+kr):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,bt.__webglTexture,G),Ui?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Kt.__webglTexture,le,Gt+kr):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Kt.__webglTexture,le),G!==0?U.blitFramebuffer($e,ot,$e+xe,ot+ye,Fe,Tt,Fe+xe,Tt+ye,U.COLOR_BUFFER_BIT,U.NEAREST):Ui?U.copyTexSubImage3D(ze,le,Fe,Tt,Gt+kr,$e,ot,xe,ye):U.copyTexSubImage2D(ze,le,Fe,Tt,$e,ot,xe,ye);me.bindFramebuffer(U.READ_FRAMEBUFFER,null),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ui?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(ze,le,Fe,Tt,Gt,xe,ye,Ce,Nt,Ht,Ct.data):P.isCompressedArrayTexture?U.compressedTexSubImage3D(ze,le,Fe,Tt,Gt,Ct.width,Ct.height,Ce,Nt,Ct.data):U.texSubImage3D(ze,le,Fe,Tt,Gt,xe,ye,Ce,Nt,Ht,Ct):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,le,Fe,Tt,xe,ye,Nt,Ht,Ct.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,le,Fe,Tt,Ct.width,Ct.height,Nt,Ct.data):U.texSubImage2D(U.TEXTURE_2D,le,Fe,Tt,xe,ye,Nt,Ht,Ct);me.pixelStorei(U.UNPACK_ROW_LENGTH,fr),me.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ni),me.pixelStorei(U.UNPACK_SKIP_PIXELS,Di),me.pixelStorei(U.UNPACK_SKIP_ROWS,ar),me.pixelStorei(U.UNPACK_SKIP_IMAGES,on),le===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&U.generateMipmap(ze),me.unbindTexture()},this.initRenderTarget=function(S){Xe.get(S).__webglFramebuffer===void 0&&Ze.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ze.setTextureCube(S,0):S.isData3DTexture?Ze.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ze.setTexture2DArray(S,0):Ze.setTexture2D(S,0),me.unbindTexture()},this.resetState=function(){V=0,K=0,W=null,me.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}},Ua=new F;function Pr(e,t,r,i,a,n){let s=2*Math.PI*a/4,o=Math.max(n-2*a,0),l=Math.PI/4;Ua.copy(t),Ua[i]=0,Ua.normalize();let u=.5*s/(s+o),h=1-Ua.angleTo(e)/l;return Math.sign(Ua[r])===1?h*u:o/(s+o)+u+u*(1-h)}var Ac=class Rc extends rs{constructor(t=1,r=1,i=1,a=2,n=.1){let s=a*2+1;if(n=Math.min(t/2,r/2,i/2,n),super(1,1,1,s,s,s),this.type="RoundedBoxGeometry",this.parameters={width:t,height:r,depth:i,segments:a,radius:n},s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new F,u=new F,h=new F(t,r,i).divideScalar(2).subScalar(n),c=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,v=c.length/6,_=new F,g=.5/s;for(let p=0,x=0;p<c.length;p+=3,x+=2)switch(l.fromArray(c,p),u.copy(l),u.x-=Math.sign(u.x)*g,u.y-=Math.sign(u.y)*g,u.z-=Math.sign(u.z)*g,u.normalize(),c[p+0]=h.x*Math.sign(l.x)+u.x*n,c[p+1]=h.y*Math.sign(l.y)+u.y*n,c[p+2]=h.z*Math.sign(l.z)+u.z*n,d[p+0]=u.x,d[p+1]=u.y,d[p+2]=u.z,Math.floor(p/v)){case 0:_.set(1,0,0),f[x+0]=Pr(_,u,"z","y",n,i),f[x+1]=1-Pr(_,u,"y","z",n,r);break;case 1:_.set(-1,0,0),f[x+0]=1-Pr(_,u,"z","y",n,i),f[x+1]=1-Pr(_,u,"y","z",n,r);break;case 2:_.set(0,1,0),f[x+0]=1-Pr(_,u,"x","z",n,t),f[x+1]=Pr(_,u,"z","x",n,i);break;case 3:_.set(0,-1,0),f[x+0]=1-Pr(_,u,"x","z",n,t),f[x+1]=1-Pr(_,u,"z","x",n,i);break;case 4:_.set(0,0,1),f[x+0]=1-Pr(_,u,"x","y",n,t),f[x+1]=1-Pr(_,u,"y","x",n,r);break;case 5:_.set(0,0,-1),f[x+0]=Pr(_,u,"x","y",n,t),f[x+1]=1-Pr(_,u,"y","x",n,r);break}}static fromJSON(t){return new Rc(t.width,t.height,t.depth,t.segments,t.radius)}};function Cc(e,t=!1){let r=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),n={},s={},o=e[0].morphTargetsRelative,l=new Qt;l.morphTargetsRelative=o;let u=0;for(let h=0;h<e.length;++h){let c=e[h],d=0,f=0;if(r!==(c.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let v in c.attributes){if(!i.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+v+'" attribute exists among all geometries, or in none of them.'),null;n[v]===void 0&&(n[v]=[]),n[v].push(c.attributes[v]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==c.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let v in c.morphAttributes){if(!a.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(c.morphAttributes[v].length!==e[0].morphAttributes[v].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+v+'" morph attribute.'),null;s[v]===void 0&&(s[v]=[]),s[v].push(c.morphAttributes[v]),f++}if(f!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let v;if(r)v=c.index.count;else if(c.attributes.position!==void 0)v=c.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,v,h),u+=v}}if(r){let h=0,c=[];for(let d=0;d<e.length;++d){let f=e[d].index;for(let v=0;v<f.count;++v)c.push(f.getX(v)+h);h+=e[d].attributes.position.count}l.setIndex(c)}for(let h in n){let c=tu(n[h]);if(!c)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,c)}for(let h in s){let c=s[h][0].length;if(c!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<c;++d){let f=[];for(let _=0;_<s[h].length;++_)f.push(s[h][_][d]);let v=tu(f);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(v)}}}return l}function tu(e){let t,r,i,a=-1,n=0;for(let u=0;u<e.length;++u){let h=e[u];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(r===void 0&&(r=h.itemSize),r!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let c=h.isInterleavedBufferAttribute?Nr:h.gpuType;if(a===-1&&(a=c),a!==c)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;n+=h.count*r}let s=new t(n),o=new Xt(s,r,i),l=0;for(let u=0;u<e.length;++u){let h=e[u];if(h.isInterleavedBufferAttribute){let c=l/r;for(let d=0,f=h.count;d<f;d++)for(let v=0;v<r;v++){let _=h.getComponent(d,v);o.setComponent(d+c,v,_)}}else s.set(h.array,l);l+=h.count*r}return a!==void 0&&(o.gpuType=a),o}var Pc=new Float64Array(1),ru=new Int32Array(Pc.buffer);function Lc(e,t=1e-4){t=Math.max(t,Number.EPSILON);let r=e.getIndex(),i=Object.values(e.attributes),a=0;for(let T of i)a+=T.itemSize;let n=i.length>0?i[0].count:0,s=r?r.count:n,o=t*.5,l=Math.pow(10,Math.log10(1/t)),u=o*l,h=new Float64Array(n*a),c=0;for(let T of i){let m=T.itemSize;for(let y=0;y<n;y++)for(let R=0;R<m;R++){let L=Math.trunc(T.getComponent(y,R)*l+u)+0;h[y*a+c+R]=L===L?L:.5}c+=m}let d=1;for(;d<n*2;)d<<=1;let f=d-1,v=new Uint32Array(d).fill(4294967295),_=new Uint32Array(n).fill(4294967295),g=new Uint32Array(n),p=new Uint32Array(s),x=0;for(let T=0;T<s;T++){let m=r?r.getX(T):T,y=_[m];if(y===4294967295){let R=m*a,L=-2128831035;for(let B=0;B<a;B++)Pc[0]=h[R+B],L^=ru[0]^ru[1],L=Math.imul(L,2654435761),L^=L>>>16;L=Math.imul(L,2246822507),L^=L>>>13,L=Math.imul(L,3266489909),L^=L>>>16;let N=L&f;for(;;){let B=v[N];if(B===4294967295){g[x]=m,y=x++,v[N]=m;break}let I=B*a,z=!0;for(let V=0;V<a;V++)if(h[I+V]!==h[R+V]){z=!1;break}if(z){y=_[B];break}N=N+1&f}_[m]=y}p[T]=y}let E=g.subarray(0,x),M=new Map,w=e.clone();for(let T in e.attributes)w.setAttribute(T,iu(e.attributes[T],E,M));for(let T in e.morphAttributes)w.morphAttributes[T]=e.morphAttributes[T].map(m=>iu(m,E,M));return w.setIndex(x>65535?new Ko(p.buffer,1):new Zo(p,1)),w}function iu(e,t,r=new Map){let i=e.isInterleavedBufferAttribute,a=i?e.data:e,n=i?a.stride:e.itemSize,s=i?r.get(a):void 0;if(s===void 0){let l=new a.array.constructor(t.length*n);for(let u=0;u<t.length;u++)for(let h=0;h<n;h++)l[u*n+h]=a.array[t[u]*n+h];s=i?new a.constructor(l,n,a.meshPerAttribute):new e.constructor(l,e.itemSize,e.normalized,e.meshPerAttribute),s.setUsage(a.usage),i&&r.set(a,s)}let o=i?new e.constructor(s,e.itemSize,e.offset,e.normalized):s;return o.name=e.name,i||(o.gpuType=e.gpuType),o}async function hl(e,t=()=>{}){if(e=await e,!e.ok)throw new Error(`${e.url}: ${e.status}`);let r=e.body.getReader(),i=[],a=0;for(let p;!(p=await r.read()).done;)i.push(p.value),t(a+=p.value.length);let{parts:n,data:s}=JSON.parse(await new Blob(i).text()),o=new Blob([Uint8Array.from(atob(s),p=>p.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream("gzip")),l=new Uint8Array(await new Response(o).arrayBuffer()),u=n.reduce((p,x)=>p+x[1]*3,0),h=n.reduce((p,x)=>p+x[2],0),c=u,d=2*u,f=3*u,v=f+h,_=0,g=0;return n.map(([p,x,E])=>{let M=new Float32Array(x*3),w=new Float32Array(x*3),T=new Uint16Array(E);for(let m=0;m<3;m++)for(let y=0,R=0,L=0;y<x;y++,_++){let N=l[_]|l[c+_]<<8;R=R+(N>>>1^-(N&1))<<16>>16,M[y*3+m]=R*5e-4,L=L+l[d+_]<<24>>24,w[y*3+m]=L/127}for(let m=0,y=0;m<E;m++,g++){let R=y-(l[f+g]|l[v+g]<<8);T[m]=R,R===y&&y++}return{name:p,position:M,normal:w,index:T}})}var Sl={};ed(Sl,{C:()=>J,battery:()=>vl,camera:()=>gl,cloud:()=>yl,controller:()=>cl,gps:()=>pl,lora:()=>fl,mainRover:()=>xl,miniRover:()=>Ml,motor:()=>_l,speedControl:()=>dl,tag:()=>ba,videoSender:()=>ml});var S_=`
uniform float uDot;
`,b_=`
  float lum = dot(reflectedLight.directDiffuse, vec3(1.)) / max(dot(diffuseColor.rgb, vec3(1.)), 1e-3);
  float fw = max(fwidth(lum), .012);
  float day = smoothstep(.1 - fw, .1 + fw, lum), noon = smoothstep(.62 - fw, .62 + fw, lum);
  vec3 base = diffuseColor.rgb, shade = base * vec3(.62, .5, .47);
  float d = (gl_FragCoord.x + gl_FragCoord.y) / uDot;
  float hatch = smoothstep(.62, .8, abs(fract(d / 7.) - .5) * 2.);
  shade = mix(shade, base * vec3(.3, .2, .17), hatch * .5);
  vec3 col = mix(shade, base * .9, day);
  col = mix(col, mix(base, vec3(1., .95, .8), .06), noon);
  #if NUM_DIR_LIGHTS > 0 && !defined(USE_MAP)
    vec3 hv = normalize(directionalLights[0].direction + normalize(vViewPosition));
    float gl = dot(normal, hv), gw = max(fwidth(gl), .002);
    col = mix(col, vec3(1., .98, .9), smoothstep(.985 - gw, .985 + gw, gl) * day * .5);
  #endif
  outgoingLight = col;
  #include <opaque_fragment>`,Nc={uDot:{value:1}};function Sa(e={}){let t=new oc({vertexColors:!0,side:lr,...e});return t.onBeforeCompile=r=>{r.uniforms.uDot=Nc.uDot,r.fragmentShader=S_+r.fragmentShader.replace("#include <opaque_fragment>",b_)},t}var E_=new vr({side:lr,vertexShader:`attribute float aid; varying float vId, vZ; varying vec3 vN;
    void main() { vId = aid; vN = normalMatrix * normal; vec4 p = modelViewMatrix * vec4(position, 1.); vZ = -p.z; gl_Position = projectionMatrix * p; }`,fragmentShader:`varying float vId, vZ; varying vec3 vN;
    void main() { vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; gl_FragColor = vec4(n.xy, floor(vId + .5), vZ); }`}),ss=class{constructor(t){this.r=t,this.target=new Dr(4,4,{type:Ur,minFilter:Ut,magFilter:Ut}),this.pen=new vr({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{g:{value:this.target.texture},px:{value:new pe},dpr:{value:1},near:{value:10},color:{value:new ft("#1f1209")}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`uniform sampler2D g; uniform vec2 px; uniform float dpr, near; uniform vec3 color; varying vec2 vUv;
        vec4 at(vec2 o) { vec4 t = texture2D(g, vUv + o * px); if (t.b == 0.) t.a = 400.; return t; }
        void main() {
          vec4 c = at(vec2(0.)); float thick = 0., thin = 0., zMin = c.a;
          float zNear = c.a, any = abs(c.b);
          for (int i = 0; i < 8; i++) { float a = float(i) * .7854; vec4 s = at(vec2(cos(a), sin(a)) * 2. * dpr); any += abs(s.b); if (i % 2 == 0) zNear = min(zNear, s.a); }
          if (any == 0.) discard; // bare paper, which is most of the picture: nothing to draw here
          float bold = clamp(.75 + near / zNear * 1.05, 1., 1.8); // far things get a finer pen
          float wob = 1. + .16 * sin(vUv.x * 37. + sin(vUv.y * 29.) * 3.);       // the pen is not a machine
          vec4 A[8], B[8]; 
          for (int i = 0; i < 8; i++) { float a = float(i) * .3927 + .2; vec2 o = vec2(cos(a), sin(a)) * bold * wob * dpr; A[i] = at(o); B[i] = at(-o); zMin = min(zMin, min(A[i].a, B[i].a)); }
          for (int i = 0; i < 8; i++) {
            float bend = abs(A[i].a + B[i].a - 2. * c.a) / zMin;
            if (bend > .055) thick += 1.;
          }
          float r = clamp(near / zMin * 1.5, .75, 1.45) * dpr;
          for (int i = 0; i < 8; i++) {
            float a = float(i) * .7854; vec4 s = at(vec2(cos(a), sin(a)) * r);
            if (s.b != c.b) thin += 1.;
            else if (c.b != 0.) {
              vec3 n = vec3(c.rg, sqrt(max(0., 1. - dot(c.rg, c.rg)))), m = vec3(s.rg, sqrt(max(0., 1. - dot(s.rg, s.rg))));
              if (dot(n, m) < (c.b > 0. ? .72 : .5)) thin += .8;
            }
          }
          float a = max(clamp(thick / 2.2, 0., 1.), clamp(thin / 2.6, 0., 1.) * clamp(near / zMin * 1.7, .45, 1.));
          gl_FragColor = vec4(color, a);
          #include <colorspace_fragment>
        }`}),this.quad=new qt(new ri(2,2),this.pen),this.quad.frustumCulled=!1,this.page=new ts().add(this.quad),this.eye=new is}size(t,r,i){this.target.setSize(t*i,r*i),this.pen.uniforms.px.value.set(1/(t*i),1/(r*i)),this.pen.uniforms.dpr.value=Nc.uDot.value=i}draw(t,r,i){let a=this.r;this.pen.uniforms.near.value=i,r.layers.enableAll(),a.setRenderTarget(null),a.autoClear=!0,a.render(t,r),r.layers.set(0),t.overrideMaterial=E_,a.setRenderTarget(this.target),a.render(t,r),t.overrideMaterial=null,a.setRenderTarget(null),a.autoClear=!1,a.render(this.page,this.eye),a.autoClear=!0}};var J={bone:"#fbf1d8",red:"#c2371f",sea:"#2f7f79",slate:"#4a4440",dark:"#2c2623",steel:"#c9c4b8",silver:"#e9e4d6",gold:"#e2a52b",copper:"#d9762e",blue:"#2c5f9e",plum:"#7a3f78",leaf:"#3c8a5b",white:"#fffaf0",wire:"#1f1a18"},Ir=1,wt=Math.PI/2;function ba(e,t,r=Ir++,i=!0){let a=e.attributes.position.count,n=new ft(t),s=new Float32Array(a*3);for(let o=0;o<a;o++)n.toArray(s,o*3);return e.setAttribute("color",new Xt(s,3)),e.setAttribute("aid",new Xt(new Float32Array(a).fill(i?r:-r),1)),e}var Je=(e,t,r,i=.6)=>new Ac(e,t,r,Math.min(e,t,r)<2.6?1:2,Math.min(i,e/2.01,t/2.01,r/2.01)),lt=(e,t,r=e,i=e<2.2?12:e<5?20:36)=>new el(r,e,t,i),Ea=(e,t=40)=>new Qu(e.map(([r,i])=>new pe(r,i)),t),vi=(e,t=1.1)=>new ic(new il(e.map(r=>new F(...r))),16,t,6);function en(e,t,r,{r:i=3,hole:a=0,inset:n=4}={}){let s=new al,o=e/2,l=t/2;if(s.moveTo(-o+i,-l).lineTo(o-i,-l).quadraticCurveTo(o,-l,o,-l+i).lineTo(o,l-i).quadraticCurveTo(o,l,o-i,l).lineTo(-o+i,l).quadraticCurveTo(-o,l,-o,l-i).lineTo(-o,-l+i).quadraticCurveTo(-o,-l,-o+i,-l),a)for(let u of[-1,1])for(let h of[-1,1])s.holes.push(new Qn().absarc(u*(o-n),h*(l-n),a,0,7,!0));return new Ku(s,{depth:r,bevelEnabled:!1,curveSegments:10}).rotateX(wt).translate(0,r,0)}var Ar=class{list=[];group=new gr;add(t,r,i=[0,0,0],a=[0,0,0],n){t=t.index?t.toNonIndexed():t;for(let s of Object.keys(t.attributes))s!=="position"&&s!=="normal"&&t.deleteAttribute(s);return this.last=n??Ir++,t.applyMatrix4(new It().compose(new F(...i),new _r().setFromEuler(new wr(...a)),new F(1,1,1))),this.list.push(ba(t,r,this.last)),this}row(t,r,i,a,n,s=0){let o=Ir++;for(let l=0;l<t;l++){let u=[...n];u[s]+=(l-(t-1)/2)*r,this.add(i(),a,u,[0,0,0],o)}return this}print(t,r,i,a,n){let s=document.createElement("canvas");s.width=t*10,s.height=r*10;let o=s.getContext("2d");o.scale(10,10),o.textAlign="center",o.textBaseline="middle",n(o,t,r);let l=new Xi(s);l.colorSpace=$t,l.anisotropy=8;let u=ba(new ri(t,r),"#fff",this.last);return u.applyMatrix4(new It().compose(new F(...i),new _r().setFromEuler(new wr(...a)),new F(1,1,1))).scale(.01,.01,.01),this.group.add(new qt(u,Sa({map:l,transparent:!0,alphaTest:.5}))),this}done(){let t=new qt(Lc(Cc(this.list).scale(.01,.01,.01),1e-5),Sa());return t.castShadow=t.receiveShadow=!0,this.group.add(t),this.group}},ul=[-wt,0,0],qi=(e,t,r,i,a,n,s,o=0,l=J.dark)=>{if(o)for(let u of[-1,1])e.row(o,(t-1.5)/o,()=>Je(.6,.6,1.8,.1),J.silver,[a,n+.4,s+u*(r/2+.5)]),e.row(o,(r-1.5)/o,()=>Je(1.8,.6,.6,.1),J.silver,[a+u*(t/2+.5),n+.4,s],2);return e.add(Je(t,i,r,.5),l,[a,n+i/2,s])},os=(e,t,r,i,a=0,n=4)=>{let s=n*1.5+2;e.add(Je(s,4,5,.6),J.white,[t,r+2,i],[0,a,0]),e.add(Je(s-2,2.2,1.2,.2),J.dark,[t+Math.sin(a)*2.3,r+2.1,i+Math.cos(a)*2.3],[0,a,0])};function cl(){let e=new Ar;e.add(en(38,38,1.8,{hole:2,inset:4}),J.sea,[0,-7,0]),qi(e,12,9,1.6,0,-5.2,0,0,J.slate);for(let t of[-1,1])for(let r of[-1,1])e.add(lt(3.1,9,3.1,24),J.red,[t*15,-2.2,r*15]),e.add(lt(2.9,2,2.9,24),J.red,[t*15,4.6,r*15]).add(lt(1.5,3,1.5,6),J.steel,[t*15,6,r*15]);return e.add(en(38,38,1.8,{hole:1.6,inset:4}),J.sea,[0,1.6,0]),qi(e,11,11,1.9,-1,3.4,1,9),e.print(9,9,[-1,5.36,1],ul,t=>{t.fillStyle="#f2e6c8",t.beginPath(),t.moveTo(4.5,1.4),t.lineTo(7.2,5.2),t.lineTo(5.4,5.2),t.lineTo(5.4,7.6),t.lineTo(3.6,7.6),t.lineTo(3.6,5.2),t.lineTo(1.8,5.2),t.fill()}),qi(e,4,4,1.4,9.5,3.4,-4,0,J.slate),qi(e,5,3.4,1.3,-11,3.4,-5,0),qi(e,3.4,5,1.3,9.6,3.4,4.5,0),e.add(Je(9.4,3.4,7.6,1.6),J.silver,[0,5,16.4]).add(Je(7.4,1.6,1,.7),J.dark,[0,5,20]),os(e,0,3.4,-15.6,Math.PI,6),os(e,-16,3.4,1,-wt,5),os(e,16,3.4,0,wt,5),e.row(5,2.2,()=>Je(1.3,.8,2,.2),J.gold,[-1,3.7,-9.6]).row(4,2.4,()=>Je(1.4,1.2,.9,.2),J.copper,[-1,3.9,10]),e.add(lt(1,1.4,1,14),J.red,[10.4,4,9.6]).add(lt(1,1.4,1,14),J.gold,[-10.4,4,9.6]).add(Je(3,1.8,2,.3),J.steel,[-11,4.2,-9.6]),e.done()}function dl(){let e=new Ar;e.add(en(20,44,1.6,{r:2}),J.plum,[0,-1,0]);let t=Ir++;for(let r=0;r<3;r++)for(let i of[-1,1])e.add(Je(6.4,2,5.6,.4),J.dark,[i*5,1.6,9-r*7.4]),e.add(Je(4.4,.5,1.4,.1),J.silver,[i*5,2.4,11-r*7.4],[0,0,0],t);return qi(e,7,7,1.6,0,.6,-14,6),e.row(3,6,()=>Je(3.6,.9,4,.3),J.gold,[0,.8,19]),[[-6,J.red],[0,J.gold],[6,J.blue]].forEach(([r,i])=>{e.add(vi([[r,2,19],[r*1.1,3,26],[r*1.25,1,33],[r*1.3,1,40]],1.6),i),e.add(lt(2.1,8,2.1,20),J.gold,[r*1.3,1,43],[wt,0,0])}),e.add(lt(5,15,5,32),J.blue,[0,5.4,-27],[0,0,wt]).add(lt(4.3,.8,4.3,32),J.silver,[7.8,5.4,-27],[0,0,wt]).add(lt(5.15,1.2,5.15,32),J.dark,[-6,5.4,-27],[0,0,wt]),e.add(vi([[-6,1,-20],[-7,1,-32],[-5,2,-42],[-4,1,-52]],2),J.red).add(vi([[6,1,-20],[7,1,-32],[5,2,-42],[4,1,-52]],2),J.wire),e.done()}function pl(){let e=new Ar;e.add(Ea([[0,-7],[19,-7],[22,-5],[22,2],[20.5,4],[18,4],[18,1],[0,1]],48),J.slate),e.add(lt(18,1.2,18,48),J.leaf,[0,1.4,0]),e.add(Je(24,4.4,24,.8),"#ecd3a0",[0,4.2,0]).add(Je(19,.7,19,.3),J.silver,[0,6.6,0]).add(lt(1.3,1,1.3,18),J.gold,[2,7.2,1.6]);for(let t of[0,1,2,3])e.add(lt(1.7,1.4,1.7,6),J.steel,[Math.cos(t*wt+.785)*0+[15.2,0,-15.2,0][t],2.4,[0,15.2,0,-15.2][t]]);return e.add(lt(.9,1.4,.9,12),J.blue,[11,2.4,-11.4]).add(lt(.9,1.4,.9,12),J.red,[-11,2.4,-11.4]),e.add(new zu(3.4,6,3).scale(1,1,.4),J.red,[0,-1.4,23],[wt,0,0]),e.add(Je(9,5,5,1),J.dark,[0,-3,-22]),[J.red,J.gold,J.leaf,J.wire].forEach((t,r)=>e.add(vi([[-3+r*2,-3,-23],[-4+r*2.4,-4,-32],[-2+r*1.6,-2,-42],[-3+r*2,-3,-50]],.9),t)),e.add(Je(10,4,6,.6),J.white,[0,-2.6,-52]),e.done()}function fl(){let e=new Ar;e.add(en(27,46,1.6,{r:2,hole:1.4,inset:3}),J.blue,[0,-1,0]),e.add(Je(17,3.4,20,.8),J.silver,[0,2.3,2]),e.print(15,18,[0,4.06,2],ul,(t,r,i)=>{t.strokeStyle=t.fillStyle="#2c2018",t.lineWidth=.5,t.font='5.4px "Almendra SC"',t.fillText("LoRa",r/2,5);for(let a of[2,3.6,5.2])t.beginPath(),t.arc(r/2,15,a,-2.5,-.64),t.stroke();t.beginPath(),t.arc(r/2,15,.7,0,7),t.fill()});for(let t of[-1,1])e.row(9,3.4,()=>lt(1,2,1,12),J.gold,[t*11.6,.6,0],2);return e.row(6,2.8,()=>Je(2.5,5,2.5,.3),J.dark,[0,3,-19.4]).row(6,2.8,()=>Je(.7,6,.7,.1),J.gold,[0,7.6,-19.4]),qi(e,4,3,1.2,-6,.6,-11.5),e.row(3,2.6,()=>Je(1.4,1,.9,.2),J.copper,[4,1.1,-11.5]),e.add(Je(8,5,6,.8),J.gold,[0,2.6,21]).add(lt(3.6,9,3.6,6),J.gold,[0,3,28],[wt,0,0]),e.add(lt(4.4,9,4.2,28),J.dark,[0,3,36],[wt,0,0]).add(lt(4.2,6,3.4,28),J.slate,[0,3,43.5],[wt,0,0]).add(lt(3.4,40,2.6,28),J.dark,[0,3,66],[wt,0,0]).add(new Ja(2.6,20,12),J.red,[0,3,86]),e.done()}function ml(){let e=new Ar;e.add(en(34,34,1.8,{r:3}),J.dark,[0,-5,0]).add(Je(32,5,32,1),J.red,[0,-.6,0]),e.row(8,4,()=>Je(1.5,7,31,.4),J.red,[0,5,0]),e.add(Ea([[8.6,7],[10.4,7],[10.4,10.4],[8.6,10.4],[8.6,7]],36),J.dark).add(lt(8.6,1,8.6,32),J.slate,[0,8,0]).add(lt(3,3,3,24),J.gold,[0,9.4,0]);let t=Ir++;for(let r=0;r<7;r++){let i=r*.8976;e.add(Je(5.4,.6,2.6,.2),J.bone,[Math.cos(i)*5.4,9.2,Math.sin(i)*5.4],[.5,-i,0],t)}return os(e,-8,-3.2,-16,Math.PI,5),e.add(lt(1.3,2,1.3,14),J.gold,[10,-2,-16.6],[wt,0,0]).add(Je(2.4,1.4,1.4,.3),J.sea,[5,-2.4,-16.6]),e.add(lt(3.4,8,3.4,6),J.gold,[0,-1,20],[wt,0,0]).add(lt(4,5,4,6),J.gold,[0,-1,25.6],[wt,0,0]),e.add(vi([[0,-1,27],[0,-1,36],[0,1,44],[0,2,52]],1.5),J.wire),e.add(Ea([[0,11],[5,10],[10,7],[13,2],[13.4,-1],[12,-2.4],[0,-2.4]],44),J.bone,[0,2,55],[wt,0,0]).add(lt(13.7,1.8,13.7,44),J.red,[0,2,53.4],[wt,0,0]),e.done()}function gl(){let e=new Ar;e.add(Je(19,19,14,2),J.slate,[0,0,-4]).add(Je(15,15,3,1),J.dark,[0,0,4]),e.add(lt(7.2,6,7.2,40),J.dark,[0,0,8],[wt,0,0]),e.add(Ea([[5.4,0],[8.4,0],[8.8,1],[8.8,5],[8,6],[6,6],[5.4,3],[5.4,0]],44),J.gold,[0,0,10],[wt,0,0]),e.add(new Ja(6.6,32,16,0,7,0,1).translate(0,-3.4,0),J.blue,[0,0,11.6],[wt,0,0]);for(let t of[-1,1])e.add(lt(2,3,2,6),J.steel,[t*10.4,0,-4],[0,0,wt]);return e.add(Je(9,4,3,.6),J.white,[0,-4,-12]),[J.red,J.wire,J.gold].forEach((t,r)=>e.add(vi([[-2+2*r,-4,-13],[-3+3*r,-5,-22],[-2+2*r,-3,-32]],.9),t)),e.done()}function vl(){let e=new Ar,t=Ir++;for(let r of[-20.5,0,20.5])for(let i of[-10,10]){e.add(lt(10.6,112,10.6,36),J.gold,[r,i,0],[wt,0,0],t);for(let a of[-1,1])e.add(lt(9.6,3,9.6,36),J.bone,[r,i,a*57],[wt,0,0]).add(lt(4,2,4,24),J.silver,[r,i,a*59],[wt,0,0])}e.add(Je(41,38,111.6,.5),J.gold,[0,0,0],[0,0,0],t).add(Je(62,20,111.6,.5),J.gold,[0,0,0],[0,0,0],t),e.add(Je(40,1.4,62,.5),J.bone,[0,20.6,8]),e.print(38,60,[0,21.4,8],ul,(r,i,a)=>{r.strokeStyle=r.fillStyle="#2c2018",r.lineWidth=.8,r.strokeRect(2,2,i-4,a-4),r.lineWidth=.35,r.strokeRect(3.6,3.6,i-7.2,a-7.2),r.font='9px "Almendra SC"',r.fillText("Battery",i/2,50),r.fillStyle="#c2371f",r.lineWidth=.9,r.lineJoin="round",r.beginPath();for(let[n,s]of[[22,8],[10,28],[18,28],[14,43],[28,21],[20,21],[24,8]])r.lineTo(n,s);r.closePath(),r.fill(),r.stroke()});for(let r of[-38])e.add(Je(68,46,12,4),J.dark,[0,0,r]).add(Je(16,4,15,1),J.steel,[0,23.4,r]);return e.add(vi([[-7,6,-58],[-8,10,-70],[-4,12,-80],[-4,10,-88]],2.4),J.red).add(vi([[7,6,-58],[8,10,-70],[4,12,-80],[4,10,-88]],2.4),J.wire),e.add(Je(17,9,15,1.6),J.gold,[0,10,-94]).add(Je(14,6,6,.8),J.copper,[0,10,-102]),e.done()}function _l(e=J.red){let t=new Ar,r=new Ar;t.add(lt(12,2.4,11,40),J.slate,[0,1.2,0]);let i=Ir++,a=Ir++;for(let s=0;s<4;s++){let o=s*wt+.785;t.add(Je(8,2,5,1),J.slate,[Math.cos(o)*11.4,1,Math.sin(o)*11.4],[0,-o,0],i).add(lt(1.4,1.2,1.4,6),J.steel,[Math.cos(o)*13,2.4,Math.sin(o)*13])}t.add(lt(4.6,13,4.6,28),J.steel,[0,8,0]);for(let s=0;s<12;s++){let o=s*Math.PI/6,l=(u,h)=>[Math.cos(o)*u,h,Math.sin(o)*u];t.add(Je(4.6,6.8,3.2,1.4),J.copper,l(7.2,8),[0,-o,0],a+s%2*0).add(Je(1.5,6,4.9,.4),J.steel,l(10.2,8),[0,-o,0])}Ir++,[[-3,J.red],[0,J.gold],[3,J.blue]].forEach(([s,o])=>t.add(vi([[s,3,-9],[s,1.6,-15],[s*1.3,0,-22]],1.1),o)),t.add(lt(1.5,24,1.5,18),J.silver,[0,14,0]),r.add(Ea([[12.4,4],[14,4],[14,15],[13,17],[12.4,17],[12.4,4]],48),e).add(Ea([[14.05,5],[14.5,5.3],[14.5,6.7],[14.05,7]],48),J.gold);let n=Ir++;r.add(lt(5,3,4.4,30),e,[0,17.4,0],[0,0,0],n);for(let s=0;s<6;s++){let o=s*Math.PI/3;r.add(Je(9.4,1.8,3.4,.6),e,[Math.cos(o)*8.6,16.6,Math.sin(o)*8.6],[0,-o,0],n)}for(let s=0;s<14;s++){let o=s*Math.PI/7;r.add(Je(.9,7,4.4,.2),J.silver,[Math.cos(o)*11.9,9,Math.sin(o)*11.9],[0,-o,0])}return r.add(lt(3,2.4,3,6),J.gold,[0,20,0]),{stator:t.done(),bell:r.done()}}function Ml(e){let t={shell:J.bone,dark:J.dark,rubber:J.wire,rim:J.steel,seam:J.dark,ice:J.sea,red:J.red},r=new gr;for(let{name:i,position:a,normal:n,index:s}of e){let o=new Qt;o.setAttribute("position",new Xt(a,3)),o.setAttribute("normal",new Xt(n,3)),o.setIndex(new Xt(s,1));let l=new qt(ba(o,t[i],void 0,!1),Sa());l.castShadow=l.receiveShadow=!0,r.add(l)}return r}function xl(e){let t=new Ar;for(let a of[-520,0,520])for(let n of[-1,1]){t.add(lt(170,130,170,40),J.dark,[n*470,170,a],[0,0,wt]).add(lt(96,140,96,28),J.steel,[n*470,170,a],[0,0,wt]).add(lt(34,152,34,6),J.gold,[n*470,170,a],[0,0,wt]);let s=Ir++;for(let o=0;o<14;o++){let l=o/14*Math.PI*2;t.add(Je(136,26,34,6),J.wire,[n*470,170+Math.cos(l)*172,a+Math.sin(l)*172],[l,0,0],s)}}t.add(Je(700,210,1480,50),J.bone,[0,265,0]).add(Je(860,50,1560,24),J.sea,[0,390,0]);for(let a of[-1,1])t.add(Je(26,60,1360,10),J.red,[a*408,436,-30]).add(lt(46,26,46,28),J.gold,[a*230,285,748],[wt,0,0]).add(lt(34,30,34,28),J.white,[a*230,285,750],[wt,0,0]);t.add(Je(250,60,20,8),J.dark,[0,285,744]).add(lt(12,330,9),J.steel,[-330,580,-640]).add(new Ja(26,20,12),J.red,[-330,752,-640]),t.add(Je(460,26,320,10),J.steel,[0,428,360]),t.row(9,42,()=>Je(32,8,150,4),J.dark,[0,444,330]),t.add(Je(460,300,20,10),J.dark,[0,570,556],[.28,0,0]).add(Je(416,252,8,4),"#9fc9bd",[0,571,543],[.28,0,0]);let r=t.done(),i=e.clone();return i.position.set(0,4.15,-3.4),i.scale.setScalar(2.1),r.add(i),r}function yl(e){let t=new Ar,r=Ir++;for(let i=0;i<9;i++){let a=i/8*2-1,n=Math.abs(Math.sin(e*9.1+i*4.7)),s=62+62*(1-a*a)+26*n;t.add(new Ja(s,24,16),J.white,[a*270,s*.55+i%2*34*(1-a*a),Math.sin(e+i*2.2)*50],[0,0,0],r)}return t.done()}var bl=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2];function El(e,{side:t,up:r,fwd:i},a,n,s){let o=1/0,l=-1/0,u=1/0,h=-1/0;for(let c of e){let d=1/((s-bl(c,i))*a),f=bl(c,t)*d/n,v=bl(c,r)*d;o=Math.min(o,f),l=Math.max(l,f),u=Math.min(u,v),h=Math.max(h,v)}return[(o+l)/2,(u+h)/2,(l-o)/2,(h-u)/2]}function Dc(e,t,r,i,a,n){let s=40;for(let o=0;o<8;o++){let[,,l,u]=El(e,t,r,i,s);s=Math.max(16,s*Math.max(l/a,u/n))}return s}var Uc=[[6.7,.4,1.6],[6.7,.1,.75],[5.8,.2,2.4],[0,-.1,5.3],[0,.6,3.4],[2.25,1.5,-5.25],[2,1.3,-4.4],[0,-.4,-5.3],[4.35,.7,3.6],[3.1,.7,4.9],[3.1,-1.1,4.2],[3.1,1.4,4.2],[0,.4,-3.1]].flatMap(([e,t,r])=>e?[[e,t,r],[-e,t,r]]:[[e,t,r]]);var tn=e=>()=>((e=e*16807%2147483647)-1)/2147483646,ls=(()=>{let e=tn(77);return Float32Array.from({length:65536},()=>e()*2-1)})();function hr(e,t){let r=Math.floor(e),i=Math.floor(t),a=e-r,n=t-i,s=a*a*(3-2*a),o=n*n*(3-2*n),l=r&255,u=r+1&255,h=(i&255)<<8,c=(i+1&255)<<8;return(ls[l+h]*(1-s)+ls[u+h]*s)*(1-o)+(ls[l+c]*(1-s)+ls[u+c]*s)*o}var hs=(e,t)=>hr(e,t)*.55+hr(e*2.1+9,t*2.1)*.28+hr(e*4.3,t*4.3+5)*.17;function Fc(e,t,r){let i=Math.ceil(e/6)+2,a=new Float32Array(i*(Math.ceil(t/6)+2));for(let n=0;n<a.length;n++)a[n]=r(n%i*6,Math.floor(n/i)*6);return(n,s)=>{let o=n/6|0,l=s/6|0,u=n/6-o,h=s/6-l,c=l*i+o;return(a[c]*(1-u)+a[c+1]*u)*(1-h)+(a[c+i]*(1-u)+a[c+i+1]*u)*h}}var T_=(()=>{let e=tn(20261);return Float32Array.from({length:262144},(t,r)=>(e()-.5)*.045+.012*hr((r&511)*.9,(r>>9)*.16))})();function Ic(e,t,r,i,a,n=0,s=r){let o=Math.min(1,Math.sqrt(16e5/(t*r))),l=e.width=Math.round(t*o),u=e.height=Math.round(r*o),h=e.getContext("2d",{willReadFrequently:!0}),c=tn(20261),d=1/(620*o),f=null;if(i){let M=Math.max(t,s)*1.04*o,w=(s*o-M)*.35-n*o;for(let T=w%M-M;T<u;T+=M)h.drawImage(i,(l-M)*.5,T,M,M);f=h.getImageData(0,0,l,u).data}let v=h.createImageData(l,u),_=v.data,g=M=>Fc(l,u,(w,T)=>M(w*d,(T+n*o)*d)),p=g((M,w)=>hs(M*1.3+20,w*1.3)),x=g((M,w)=>hs(M*.75+60,w*.75+7)+.05*hr(M*14,w*14)),E=g((M,w)=>.05*hs(M*1.1+5,w*1.1+30));for(let M=0,w=0;M<u;M++)for(let T=0;T<l;T++,w++){let m=a?Math.min(1,Math.min(u-M,n?M:u)/(240*o)):1,y=f?f[w*4]/128-1:0,R=p(T,M),L=x(T,M),N=Math.max(0,Math.min(1,(L-.24)*9)),B=Math.exp(-(((L-.25)*34)**2)),I=m*E(T,M),z=y*(y<0?.13:.1)+I,V=T/l-.48,K=a?0:M/u-.42,W=Math.min(1,(V*V+K*K)*2.3),$=Math.max(0,-y-.25)*.2,j=W*.5+m*(R*.2+N*.1+B*.16)+$,Y=1+z+T_[(M&511)<<9|T&511];_[w*4]=(236-48*j)*Y,_[w*4+1]=(214-62*j)*Y,_[w*4+2]=(167-74*j)*Y,_[w*4+3]=255}h.putImageData(v,0,0),h.scale(o,o);for(let M=0;M<t*r/9e3;M++){let w=c()*t,T=c()*r;hs(w*.006+90,T*.006)<.05||(h.fillStyle=`rgba(98,52,18,${.08+c()*.2})`,h.beginPath(),h.ellipse(w,T,.5+c()*c()*2.6,.5+c()*c()*2,c()*3,0,7),h.fill())}}var Ta=150,Tl=null;function w_(e,t){if(Tl?.width===e)return Tl;let r=172*t,i=Math.round(6*r),a=Tl=document.createElement("canvas");a.width=e,a.height=i;let n=a.getContext("2d"),s=n.createImageData(e,i),o=s.data,l=[.2,.63,.985,.01,.84,.4],u=190*t|0;for(let h=0;h<6;h++){let c=Math.round(h*r),d=Math.round((h+1)*r),f=h*53.7,v=.5+.17*hr(f,4.2),_=70+30*hr(h*7.3,2),g=E=>Fc(e,d-c,(M,w)=>E(M/t,(w+c)/t)),p=g((E,M)=>15*hr(E*.0032+f,M*.011)+5*hr(E*.011+f,M*.03)),x=g((E,M)=>.1*hr(E*.004,M*.01));for(let E=c;E<d;E++){let M=E/t,w=M-h*172,T=w-_,m=Math.min(w,172-w),y=m<1.6?.42:m<4&&w<20?1.13:m<7?.9:1;for(let R=0;R<e;R++){R===u&&E>190&&(R=Math.max(R,e-u));let L=R/t,N=(R-l[h]*e)/t/2.1,B=N*N+T*T,I=B<3e4?Math.sqrt(B):0,z=M+p(R,E-c)+(I?(T>0?1:-1)*26*Math.exp(-I/24):0),V=I&&I<30?Math.exp(-((I/8.5)**2)):0,K=.5*Math.sin(z*.42+2.4*hr(L*.002+f,z*.05)),W=hr(L*.007+f,z*.55),$=Math.max(0,hr(L*.03+f,z*1.7)-.28),j=Math.max(0,Math.min(1,v+.17*K+.2*W+x(R,E-c)-$*.55-V*.5)),Y=(E*e+R)*4;o[Y]=(82+104*j)*y,o[Y+1]=(47+78*j)*y,o[Y+2]=(23+49*j)*y,o[Y+3]=255}}}return n.putImageData(s,0,0),a}function wl(e,t,r,i,a){let n=i[0]-r[0],s=i[1]-r[1],o=Math.hypot(n,s);if(o<2.4){e.push(i);return}let l=.35+t()*.3,u=(t()+t()-1)*o*a,h=[r[0]+n*l-s/o*u,r[1]+s*l+n/o*u],c=a*(o>60?.95:1.06);wl(e,t,r,h,c),wl(e,t,h,i,c)}function A_(e,t,r){let i=tn(90210),a=e<760?.5:1,n=[],s=[],o=(p,x,E)=>wl(n,i,p,x,E),l=(p,x,E)=>p===0?[x,E]:p===1?[e-E,x]:p===2?[e-x,t-E]:[E,t-x],u={0:[[.71*e,78,13]],1:[],2:[],3:[]},h={0:[.47*e],1:[],2:[.36*e],3:[]},c=[[14,11],[62,38],[22,30],[34,52]];for(let p=.4*r,x=0;p<t-160;p+=r*(.62+.5*i()),x++)u[x%2?3:1].push([x%2?t-p:p,38+i()*20,8]),h[x%2?1:3].push(x%2?p:t-p);let d=l(0,c[0][0]*a,c[0][1]*a);n.push(d);let f=(p,x)=>{o(d,p,x),d=p};for(let p=0;p<4;p++){let x=p%2?t:e,E=x-c[(p+1)%4][p%2?1:0]*a,M=[];for(let m=60*a;m<E-40*a;m+=(45+i()*i()*330)*a)M.push({x:m,deep:(5+i()*i()*17)*a});for(let m of h[p]){let y=20+i()*9;M.push({x:m-34*a,deep:8*a},{x:m-8*a,deep:y*a,rough:.2},{x:m+31*a,deep:y*.7*a,rough:.2},{x:m+52*a,deep:7*a,rough:.2})}for(let[m,y,R]of u[p])M.push({x:m,rip:y*a,wide:R*a});M.sort((m,y)=>m.x-y.x);for(let m of M){if(!m.rip){f(l(p,m.x,m.deep),m.rough||[.025,.05,.09,.14][i()*4|0]);continue}let y=[],R=m.x,L=(i()-.5)*.9;for(let I=7*a;I<m.rip;I+=9*a)y.push([R,I]),L+=(i()-.5)*.9,R+=L*5*a;let N=n.length,B=I=>m.wide*(1-I/y.length)**.8*(.8+i()*.4);y.forEach(([I,z],V)=>f(l(p,I-B(V),z),.1)),f(l(p,R,m.rip),.1),y.reverse().forEach(([I,z],V)=>f(l(p,I+B(y.length-1-V),z),.1)),s.push([N,n.length])}let w=(p+1)%4,T=c[w];f(l(p,E,T[p%2?0:1]*a),.09),w?f(l(w,T[w%2?1:0]*a,T[w%2?0:1]*a),.17):f(n[0],.06)}let v=e<760?7:Math.min(30,e*.02);n.forEach(p=>{p[0]=v+p[0]*(1-2*v/e),p[1]=v+p[1]*(1-2*v/t)});let _={l:0,r:0,t:0,b:0,rip:0},g=14*Math.max(.7,a);n.forEach(([p,x],E)=>{let M=s.some(([T,m])=>E>=T&&E<m),w=Math.min(p,e-p,x,t-x);w===p?_.l=Math.max(_.l,p):w===e-p?_.r=Math.max(_.r,e-p):w===t-x?_.b=Math.max(_.b,t-x):(_.rip=Math.max(_.rip,x),M||(_.t=Math.max(_.t,x)))});for(let p in _)_[p]=Math.ceil(_[p]+g);return{line:n,inner:_,s:a,W:e,H:t}}function Oc(e,{line:t,s:r,W:i,H:a},n,s,o,l){let u=Math.min(2,devicePixelRatio||1),h=e.getContext("2d"),c=tn(77);e.width=o*u,e.height=l*u,h.scale(u,u),h.translate(-n,-s),h.lineJoin="round";let d=p=>{let x=new Path2D;return p.forEach((E,M)=>M?x.lineTo(...E):x.moveTo(...E)),x.closePath(),x},f=d(t),v=d(t.map(([p,x],E)=>{let M=t[(E-4+t.length)%t.length],w=t[(E+4)%t.length],T=w[0]-M[0],m=w[1]-M[1],y=Math.hypot(T,m)||1,R=Math.max(.5,hr(E*.021,3)*9+hr(E*.11,8)*4+hr(E*.5,1)*1.6+2.2)*r;return[p-m/y*R,x+T/y*R]})),_=p=>{let x=new Path2D;return x.rect(-300,-300,i+600,a+600),x.addPath(p),x};h.save(),h.clip(f);for(let[p,x]of[[80,.26],[22,.28]])h.shadowColor=`rgba(120,72,30,${x})`,h.shadowBlur=p*r*u,h.fillStyle="#7a4a20",h.fill(_(f),"evenodd");h.shadowColor="rgba(96,56,22,.45)",h.shadowBlur=3*u,h.fillStyle="#efdcb1",h.fill(_(v),"evenodd"),h.shadowColor="transparent";for(let[p,x]of t)c()>.62&&x>s-9&&x<s+l+9&&(h.strokeStyle=c()>.5?"rgba(255,248,226,.8)":"rgba(150,100,52,.4)",h.lineWidth=.6,h.beginPath(),h.moveTo(p,x),h.lineTo(p+(c()-.5)*9*r,x+(c()-.5)*9*r),h.stroke());h.restore(),h.save(),h.clip(_(f),"evenodd"),h.fillStyle=h.createPattern(w_(i,r),"repeat");let g=a-Ta;s<g&&h.fillRect(n,s,o,Math.min(l,g-s)),s+l>g&&(h.translate(0,g),h.fillRect(n,0,o,Ta)),h.restore(),h.save(),h.clip(_(f),"evenodd"),h.shadowColor="rgba(34,16,5,.7)",h.shadowBlur=13*r*u,h.shadowOffsetX=3*r*u,h.shadowOffsetY=6*r*u,h.fillStyle="#6b4622",h.fill(f),h.restore(),h.strokeStyle="rgba(92,56,24,.6)",h.lineWidth=.8,h.stroke(f)}var Al=(self.early?.creases||fetch("creases.webp")).then(e=>e.blob()).then(createImageBitmap);function Bc(e,t,r,i){let a="",n="",s,o=null,l=!1,u=[],h="",c=()=>{let _=e.clientWidth,g=e.clientHeight,p=i.offsetHeight,x=[_,g,p].join();if(x===a||!_)return;a=x;let E=A_(_,g+p,g),M=Math.ceil(Math.max(E.inner.l,E.inner.r)+60*E.s);p&&(E.inner.b=12);for(let[T,m]of Object.entries(e.inner=E.inner))document.documentElement.style.setProperty(`--${T}`,`${m}px`);d(),Oc(r,E,0,0,_,g),u.forEach(T=>T.remove()),u=[];let w=(T,m,y,R)=>{let L=document.createElement("canvas");L.className="edge",L.style.cssText=`left:${T}px;top:${m-g}px;width:${y}px;height:${R}px`,Oc(L,E,T,m,y,R),i.append(L),u.push(L)};if(p){for(let T=g;T<g+p-Ta;T+=2e3){let m=Math.min(2e3,g+p-Ta-T);w(0,T,M,m),w(_-M,T,M,m)}w(0,g+p-Ta,_,Ta)}e.dispatchEvent(new Event("laid"))},d=()=>{let _=e.clientWidth,g=e.clientHeight,p=i.offsetHeight>0,x=[_,g,p].join();!l||!_||x===n||(n=x,Ic(t,_,g,o,p),p&&f())},f=()=>{let _=e.clientWidth,g=e.clientHeight,p=document.createElement("canvas");Ic(p,_,Math.max(_,g)*1.04,o,!0,g,g),p.toBlob(x=>{URL.revokeObjectURL(h),h=URL.createObjectURL(x),i.style.setProperty("--parchment",`url(${h})`)},"image/jpeg",.86)},v=new ResizeObserver(()=>{clearTimeout(s),s=setTimeout(c,140)});return v.observe(e),v.observe(i),Al.then(_=>{o=_}).catch(_=>console.warn("creases.webp",_)).finally(()=>{l=!0,d()}),c}function zc(e,t,r){let i=[],a=()=>{if(!e.offsetHeight)return;let s=e.getBoundingClientRect(),o=g=>{let p=g.getBoundingClientRect();return{l:p.left-s.left,r:p.right-s.left,t:p.top-s.top,b:p.bottom-s.top}},l=s.width,u=matchMedia("(max-width: 820px)").matches,h=[[l/2,-30]];for(let g of e.querySelectorAll(".leg")){if(!g.offsetHeight)continue;let p=o(g.querySelector("h2")),x=o(g),E=x.l+(u?9:34),M=u?null:g.querySelector(".trek");if(h.push([E,p.t+6]),!M){for(let m=p.t+190,y=0;m<x.b-60;m+=210,y++)h.push([E+(y%2?-1:1)*(u?4:15),m]);continue}let w=(x.l+x.r)/2,T=o(M).t;h.push([E-6,T-128],[E+60,T-74],[w-70,T-50]),[...M.children].forEach((m,y)=>{let R=o(m);h.push([w+(y%2?1:-1)*34,(R.t+R.b)/2])})}let c=o([...e.querySelectorAll("footer a")].find(g=>g.offsetHeight)),d=h.at(-1)[0];h.push([d,c.t-62],[(d+l/2)/2,c.t-34],[l/2,c.t]);let f=`M${h[0]}`;for(let g=0;g<h.length-1;g++){let[p,x,E,M]=[h[g-1]||h[g],h[g],h[g+1],h[g+2]||h[g+1]];f+=`C${x[0]+(E[0]-p[0])/7},${x[1]+(E[1]-p[1])/7} ${E[0]-(M[0]-x[0])/7},${E[1]-(M[1]-x[1])/7} ${E}`}t.setAttribute("viewBox",`0 0 ${l} ${e.offsetHeight}`),t.querySelectorAll("path").forEach(g=>g.setAttribute("d",f));let v=t.querySelector("path"),_=v.getTotalLength();i=Array.from({length:401},(g,p)=>v.getPointAtLength(_*p/400)),n()},n=()=>{if(!i.length||!e.offsetHeight)return;let s=innerHeight*.46-e.getBoundingClientRect().top,o=Math.max(1,i.findIndex(u=>u.y>=s)),l=s>i.at(-1).y?i.at(-1):i[o];r.style.transform=`translate(${l.x}px,${l.y}px) translate(-50%,-50%) rotate(${Math.max(-16,Math.min(16,(i[Math.min(400,o+4)].x-l.x)*.5))}deg)`,r.style.opacity=s>40?1:0};return addEventListener("scroll",n,{passive:!0}),a}var tr="#2c190d",Rr=Math.PI*2,Cl=["peakA","peakA2","peakB","peakB2","peakC","peakC2","hill","hill2","pines","pines2","wood","wood2","grove","grove2","house","church","village","village2","castle","castle2","mill","sails","ship","serpent","stones","lighthouse","wave","birds"],Aa=6,Gc=5,R_={peakA:.62,peakA2:.3,peakB:.45,peakB2:.5,peakC:.65,peakC2:.3,hill:.4,hill2:.5,pines:.24,pines2:.3,wood:.24,wood2:.3,grove:.25,grove2:.3,house:.42,church:.36,village:.3,village2:.34,castle:.3,castle2:.36,mill:.42,lighthouse:.45,stones:.25,ship:.16},C_={pines:1,pines2:1,wood:1,wood2:1,grove:1,grove2:1,ship:2,serpent:2,sails:3,wave:4,birds:5},kc=5,Vc=()=>((kc=kc*16807%2147483647)-1)/2147483646,tt=(e,t,r,i=.07)=>{e.beginPath(),t.forEach(a=>e.lineTo(...a)),e.closePath(),e.fillStyle=r,e.fill(),i&&(e.lineWidth=i,e.stroke())};function _i(e,t,r,i,a=!0){let n=h=>Array.from({length:7},(c,d)=>{let f=d/6;return[t+h*r*f**.85+(d&&d<6?(Vc()-.5)*r*.16:0),-i*(1-f)+(d&&d<6?(Vc()-.5)*i*.05:0)]}),s=n(-1),o=n(1),l=s.map((h,c)=>[t+(c%2?.13:-.07)*r*(c/6+.4)+c*.03*r,h[1]]),u=e.createLinearGradient(0,-i,0,0);if(l[0]=s[0],u.addColorStop(0,"#efe3c6"),u.addColorStop(.45,"#cfa877"),u.addColorStop(1,"#a9a56b"),tt(e,[...s,...o.slice().reverse()],u,.1),tt(e,[...s,...l.slice().reverse()],"rgba(96,60,40,.42)",0),a){let h=(c,d)=>d<3;tt(e,[...s.filter(h),[t-r*.16,-i*.56],[t-r*.04,-i*.7],[t+r*.1,-i*.55],[t+r*.2,-i*.68],...o.filter(h).reverse()],"rgba(255,250,236,.92)",.05),tt(e,[...s.filter(h),[t-r*.16,-i*.56],...l.filter(h).reverse()],"rgba(120,130,140,.34)",0)}e.lineWidth=.05,e.beginPath();for(let h=1;h<6;h++)for(let c=0;c<3;c++){let d=l[h],f=s[h],v=.15+c*.28,_=d[0]+(f[0]-d[0])*v,g=d[1]+(f[1]-d[1])*v;e.moveTo(_,g),e.lineTo(_-r*.07,g+i*.12)}e.stroke(),e.lineWidth=.07,e.beginPath(),l.forEach(h=>e.lineTo(...h)),e.stroke()}function rn(e,t,r,i){e.lineWidth=.13,e.beginPath(),e.moveTo(t,r),e.lineTo(t,r-i*.3),e.stroke();for(let a=0;a<3;a++){let n=r-i+a*i*.24,s=n+i*.42,o=i*(.17+a*.075);tt(e,[[t,n],[t+o*.6,s-i*.09],[t+o,s],[t+o*.4,s-.05],[t,s+.07],[t-o*.4,s-.05],[t-o,s],[t-o*.6,s-i*.09]],"#6f8f5c"),tt(e,[[t,n],[t,s+.07],[t-o*.4,s-.05],[t-o,s],[t-o*.6,s-i*.09]],"rgba(30,54,40,.45)",0)}}function wa(e,t,r,i,a){e.lineWidth=.15,e.beginPath(),e.moveTo(t,r),e.lineTo(t,r-i*1.2),e.stroke();let n=r-i*1.9;(o=>{e.beginPath();for(let l=0;l<9;l++){let u=l/9*Rr;e.arc(t+Math.cos(u)*i*.66*o,n+Math.sin(u)*i*.62*o,i*.4*o,u-1.1,u+1.1)}e.closePath()})(1),e.fillStyle=a,e.fill(),e.lineWidth=.08,e.stroke(),e.save(),e.clip(),e.fillStyle="rgba(50,58,28,.4)",e.beginPath(),e.arc(t-i*.62,n+i*.4,i*.95,0,Rr),e.fill(),e.restore(),e.lineWidth=.05,e.beginPath();for(let[o,l]of[[.3,-.4],[-.2,-.1],[.45,.2]])e.moveTo(t+o*i+i*.2,n+l*i),e.arc(t+o*i,n+l*i,i*.2,0,2.4);e.stroke()}function Pi(e,t,r,i,a="#b4482f"){let n=i*.62;tt(e,[[t-i/2,r],[t-i/2,r-n],[t+i/2,r-n],[t+i/2,r]],"#f3e4be"),tt(e,[[t-i/2,r],[t-i/2,r-n],[t-i*.22,r-n],[t-i*.22,r]],"rgba(110,72,44,.3)",0),tt(e,[[t+i*.2,r-n-.1],[t+i*.2,r-n*2.05],[t+i*.36,r-n*2.05],[t+i*.36,r-n-.1]],"#c9a274",.06),tt(e,[[t-i*.62,r-n],[t-i*.36,r-n*1.85],[t+i*.36,r-n*1.85],[t+i*.62,r-n]],a),e.lineWidth=.035,e.beginPath();for(let s=1;s<6;s++){let o=s/6;e.moveTo(t-i*.62+i*1.24*o,r-n),e.lineTo(t-i*.36+i*.72*o,r-n*1.85)}e.stroke(),e.fillStyle=tr,e.beginPath(),e.arc(t+i*.06,r-n*.36,i*.09,Math.PI,0),e.lineTo(t+i*.15,r),e.lineTo(t-i*.03,r),e.fill(),e.fillRect(t+i*.26,r-n*.68,i*.13,i*.15),e.fillRect(t-i*.36,r-n*.68,i*.12,i*.15)}function an(e,t,r,i,a,n){tt(e,[[t-r,0],[t-r,-i],[t+r,-i],[t+r,0]],"#e2cfa4",.09),tt(e,[[t-r,0],[t-r,-i],[t-r*.25,-i],[t-r*.25,0]],"rgba(100,66,42,.34)",0),e.lineWidth=.04,e.beginPath();for(let s=0;s<i*4;s++){let o=-i+.2+s*.25,l=s*.37%1*r;e.moveTo(t-r*.1+l-r*.5,o),e.lineTo(t+l-r*.2,o)}if(e.stroke(),a)tt(e,[[t-r*1.3,-i],[t,-i-r*2.9],[t+r*1.3,-i]],"#33756f",.09),tt(e,[[t-r*1.3,-i],[t,-i-r*2.9],[t-r*.2,-i]],"rgba(20,40,40,.4)",0);else for(let s=0;s<4;s++)tt(e,[[t-r*1.1+s*r*.6,-i],[t-r*1.1+s*r*.6,-i-.3],[t-r*.72+s*r*.6,-i-.3],[t-r*.72+s*r*.6,-i]],"#e2cfa4",.06);if(n){let s=-i-r*2.9;e.lineWidth=.07,e.beginPath(),e.moveTo(t,s),e.lineTo(t,s-.8),e.stroke(),tt(e,[[t,s-.8],[t+.75,s-.62],[t+.5,s-.5],[t+.75,s-.32],[t,s-.36]],"#b4331f",.05)}e.fillStyle=tr,e.beginPath(),e.arc(t+r*.1,-i*.66,.09,Math.PI,0),e.lineTo(t+r*.1+.09,-i*.66+.26),e.lineTo(t+r*.1-.09,-i*.66+.26),e.fill()}function Rl(e,t,r,i){e.beginPath(),e.moveTo(t-r,0),e.bezierCurveTo(t-r*.6,-i*1.3,t+r*.5,-i*1.4,t+r,0),e.closePath(),e.fillStyle="#b9b47a",e.fill(),e.lineWidth=.09,e.stroke(),e.lineWidth=.05,e.beginPath();for(let a=0;a<7;a++){let n=a/7;e.moveTo(t-r*(.72-n*.5),-i*(.4+n*.55)),e.lineTo(t-r*(.76-n*.44),-i*(.1+n*.55))}e.stroke()}var nn=["#93a45e","#a9a457","#7f9a62"],P_={peakA(e){_i(e,0,1.95,5.2)},peakA2(e){_i(e,-1.5,1.2,2.5),_i(e,1.45,1.35,2.1,!1)},peakB(e){_i(e,1.05,1.6,4.2),_i(e,-.95,1.8,4.9)},peakB2(e){_i(e,.35,1.5,2.3,!1)},peakC(e){_i(e,0,2.2,5.4)},peakC2(e){_i(e,1.5,1.25,2.4),_i(e,-1.3,1.3,1.8,!1)},hill(e){Rl(e,-.9,1.7,1.9),Rl(e,1,1.8,2.3)},hill2(e){Rl(e,0,2,1.3)},pines(e){for(let[t,r]of[[-1.7,3],[.1,3.9],[1.7,3.2],[-.8,3.3]])rn(e,t,0,r)},pines2(e){for(let[t,r]of[[-2.2,2],[-.95,2.6],[.75,2.8],[2.1,2.1]])rn(e,t,0,r)},wood(e){for(let[t,r,i]of[[-1.5,1.05,0],[1.5,1.1,1],[0,1.3,2]])wa(e,t,0,r,nn[i])},wood2(e){for(let[t,r,i]of[[-2.1,.75,1],[-.7,.88,0],[.8,.82,2],[2.1,.7,0]])wa(e,t,0,r,nn[i])},grove(e){wa(e,-1.2,0,1.05,nn[1]),rn(e,.5,0,3.6),rn(e,1.7,0,2.8)},grove2(e){wa(e,-.3,0,.75,nn[2]),wa(e,2,0,.62,nn[0]),rn(e,-2.1,0,1.9)},house(e){Pi(e,0,0,2.6),wa(e,-2,0,.62,"#93a45e")},church(e){Pi(e,.9,-.1,2.3,"#8a6a4a"),tt(e,[[-1.3,0],[-1.3,-2.5],[-.1,-2.5],[-.1,0]],"#f3e4be",.09),tt(e,[[-1.3,0],[-1.3,-2.5],[-.85,-2.5],[-.85,0]],"rgba(110,72,44,.32)",0),tt(e,[[-1.5,-2.5],[-.7,-4.6],[.1,-2.5]],"#33756f",.09),e.lineWidth=.08,e.beginPath(),e.moveTo(-.7,-4.6),e.lineTo(-.7,-5.2),e.moveTo(-.92,-4.98),e.lineTo(-.48,-4.98),e.stroke(),e.beginPath(),e.arc(-.7,-1.8,.24,0,Rr),e.fillStyle="#fff6dc",e.fill(),e.stroke(),e.fillStyle=tr,e.fillRect(-.88,-.75,.36,.75)},village(e){Pi(e,-1.6,0,1.8,"#8a6a4a"),Pi(e,1.5,0,1.9),tt(e,[[-.35,0],[-.35,-2.6],[.35,-2.6],[.35,0]],"#f3e4be",.08),tt(e,[[-.5,-2.6],[0,-3.9],[.5,-2.6]],"#33756f",.08)},village2(e){Pi(e,-.6,0,1.7,"#33756f"),Pi(e,1.7,0,1.5,"#8a6a4a"),Pi(e,-2.2,0,1.2)},castle(e){an(e,0,.62,3.9,!0,!0),an(e,-1.15,.45,3,!0),an(e,1.15,.45,3.2,!0)},castle2(e){tt(e,[[-2.1,0],[-2.1,-1.5],[2.1,-1.5],[2.1,0]],"#e2cfa4",.09);for(let t=0;t<7;t++)tt(e,[[-1.95+t*.6,-1.5],[-1.95+t*.6,-1.8],[-1.6+t*.6,-1.8],[-1.6+t*.6,-1.5]],"#e2cfa4",.06);an(e,-2.1,.55,2.1,!0,!0),an(e,2.1,.55,2.1,!0),e.fillStyle=tr,e.beginPath(),e.arc(0,-.72,.44,Math.PI,0),e.lineTo(.44,0),e.lineTo(-.44,0),e.fill()},mill(e){tt(e,[[-1.05,0],[-.62,-3.1],[.62,-3.1],[1.05,0]],"#f3e4be",.1),tt(e,[[-1.05,0],[-.62,-3.1],[-.2,-3.1],[-.35,0]],"rgba(110,72,44,.32)",0),e.beginPath(),e.moveTo(-.8,-3.1),e.quadraticCurveTo(0,-4.7,.8,-3.1),e.closePath(),e.fillStyle="#b4482f",e.fill(),e.lineWidth=.09,e.stroke(),e.fillStyle=tr,e.fillRect(-.24,-.8,.48,.8),e.fillRect(.1,-1.9,.26,.32),Pi(e,1.9,0,1.2)},sails(e){e.translate(0,-3),e.beginPath(),e.arc(0,0,.62,0,Rr),e.fillStyle="#f8ebcb",e.fill();for(let t=0;t<4;t++){e.save(),e.rotate(t*Rr/4+.3),tt(e,[[.1,-.5],[.72,-.5],[.72,-2.7],[.1,-2.7]],"#fbf0d2",.07),e.lineWidth=.045,e.beginPath();for(let r=0;r<6;r++)e.moveTo(.1,-.8-r*.36),e.lineTo(.72,-.8-r*.36);e.moveTo(.41,-.5),e.lineTo(.41,-2.7),e.stroke(),e.lineWidth=.13,e.beginPath(),e.moveTo(0,0),e.lineTo(0,-2.8),e.stroke(),e.restore()}e.beginPath(),e.arc(0,0,.26,0,Rr),e.fillStyle="#b98a3c",e.fill(),e.lineWidth=.09,e.stroke()},ship(e){e.lineWidth=.1,e.beginPath();for(let r of[-1.2,.15,1.4])e.moveTo(r,-.9),e.lineTo(r,r===.15?-5:-4.1);e.moveTo(1.9,-1.2),e.lineTo(2.85,-2),e.stroke();let t=(r,i,a,n,s)=>{e.beginPath(),e.moveTo(r-a,i),e.lineTo(r+a*.8,i),e.bezierCurveTo(r+a*1.5,i+n*.35,r+a*1.5,i+n*.8,r+a,i+n),e.lineTo(r-a*.85,i+n),e.bezierCurveTo(r-a*.3,i+n*.7,r-a*.4,i+n*.3,r-a,i),e.closePath(),e.fillStyle="#fbf0d2",e.fill(),e.save(),e.clip(),e.fillStyle="rgba(140,96,60,.3)",e.fillRect(r-a*1.2,i,a*.95,n),s&&(e.strokeStyle="#b4331f",e.lineWidth=.17,e.beginPath(),e.moveTo(r+a*.25,i+n*.22),e.lineTo(r+a*.25,i+n*.8),e.moveTo(r-a*.1,i+n*.46),e.lineTo(r+a*.6,i+n*.46),e.stroke(),e.strokeStyle=tr),e.restore(),e.lineWidth=.08,e.stroke()};t(-1.2,-3.8,.62,1),t(-1.2,-2.6,.75,1.3),t(1.4,-3.8,.55,1),t(1.4,-2.6,.68,1.2),t(.15,-4.7,.62,1),t(.15,-3.5,.9,2,!0),tt(e,[[.15,-5],[.15,-5.45],[1,-5.2],[.15,-5]],"#b4331f",.05),e.beginPath(),e.moveTo(-2.3,-1.75),e.lineTo(-1.6,-1.6),e.quadraticCurveTo(0,-.8,1.7,-1.2),e.lineTo(2.2,-1.35),e.quadraticCurveTo(1.9,-.2,1.4,0),e.lineTo(-1.6,0),e.quadraticCurveTo(-2.3,-.6,-2.3,-1.75),e.closePath(),e.fillStyle="#a06a3e",e.fill(),e.lineWidth=.1,e.stroke(),e.lineWidth=.05,e.beginPath();for(let r=0;r<3;r++)e.moveTo(-2.1+r*.12,-1+r*.3),e.quadraticCurveTo(0,-.5+r*.25,1.9-r*.1,-.85+r*.3);e.stroke(),e.strokeStyle="#2f6a6c",e.lineWidth=.09,e.beginPath();for(let r=-2.7;r<2.6;r+=.7)e.moveTo(r,.02),e.quadraticCurveTo(r+.35,-.3,r+.7,.02);e.stroke(),e.strokeStyle=tr},serpent(e){let t=(r,i,a)=>{e.beginPath(),e.moveTo(r-i,0),e.bezierCurveTo(r-i,-a*1.35,r+i,-a*1.35,r+i,0),e.lineTo(r+i*.5,0),e.bezierCurveTo(r+i*.45,-a*.72,r-i*.45,-a*.72,r-i*.5,0),e.closePath(),e.fillStyle="#4f8a6e",e.fill(),e.lineWidth=.1,e.stroke();for(let n=-2;n<3;n++)tt(e,[[r+n*i*.25-.13,-a+Math.abs(n)*a*.09],[r+n*i*.27,-a-.36+Math.abs(n)*a*.12],[r+n*i*.25+.13,-a+Math.abs(n)*a*.09]],"#b4482f",.05)};t(-2.1,.55,1),t(-.75,.75,1.7),e.beginPath(),e.moveTo(.55,0),e.bezierCurveTo(.5,-1.8,.7,-3.2,1.6,-3.4),e.bezierCurveTo(2.3,-3.5,2.8,-3,2.85,-2.6),e.lineTo(2,-2.55),e.bezierCurveTo(1.3,-2.5,1.3,-1.4,1.35,0),e.closePath(),e.fillStyle="#4f8a6e",e.fill(),e.lineWidth=.1,e.stroke(),e.fillStyle="#fff6dc",e.beginPath(),e.arc(1.85,-3.02,.17,0,Rr),e.fill(),e.lineWidth=.05,e.stroke(),e.fillStyle=tr,e.beginPath(),e.arc(1.9,-3.02,.07,0,Rr),e.fill(),e.strokeStyle="#b4331f",e.lineWidth=.08,e.beginPath(),e.moveTo(2.8,-2.62),e.lineTo(3,-2.4),e.stroke(),e.strokeStyle="#2f6a6c",e.lineWidth=.09,e.beginPath();for(let r=-2.9;r<2.4;r+=.7)e.moveTo(r,.02),e.quadraticCurveTo(r+.35,-.3,r+.7,.02);e.stroke(),e.strokeStyle=tr},stones(e){for(let[t,r,i]of[[-2,1.5,.35],[-.9,2.2,.4],[.35,2.3,.42],[1.6,1.7,.4]])tt(e,[[t-i,0],[t-i*.8,-r],[t+i*.7,-r*1.06],[t+i,0]],"#cbb891",.09),tt(e,[[t-i,0],[t-i*.8,-r],[t-i*.2,-r],[t-i*.3,0]],"rgba(90,64,44,.36)",0);tt(e,[[-1.3,-2.2],[-1.25,-2.65],[.8,-2.75],[.85,-2.35]],"#cbb891",.09)},lighthouse(e){tt(e,[[-1.7,0],[-1.2,-.7],[1.1,-.8],[1.8,0]],"#b59a72",.09);for(let t=0;t<5;t++){let r=.85-t*.09,i=-.7-t*.7;tt(e,[[-r,i],[-r+.09,i-.7],[r-.09,i-.7],[r,i]],t%2?"#fbf0d2":"#b4331f",.08)}tt(e,[[-.85,-.7],[-.4,-4.2],[-.12,-4.2],[-.25,-.7]],"rgba(60,30,20,.3)",0),tt(e,[[-.4,-4.2],[-.4,-4.85],[.4,-4.85],[.4,-4.2]],"#f2c14a",.08),tt(e,[[-.6,-4.85],[0,-5.5],[.6,-4.85]],"#33756f",.08)},ruin(e){tt(e,[[-1.9,0],[-1.75,-2.1],[1.55,-2.35],[1.9,0]],"#f3e4be",.1),tt(e,[[-1.9,0],[-1.75,-2.1],[-1.05,-2.15],[-1.1,0]],"rgba(110,72,44,.32)",0),e.lineWidth=.05,e.beginPath();for(let t=1;t<6;t++)e.moveTo(-1.86+t*.02,-t*.38),e.lineTo(1.84-t*.05,-t*.38-.04*t);e.stroke();for(let[t,r,i,a]of[[-.75,-1.72,1.1,.03],[.6,-.86,1.15,-.05],[-1.25,-.42,.9,.04]])e.save(),e.translate(t,r),e.rotate(a),e.fillStyle=tr,e.fillRect(0,-.17,i,.34),e.restore();e.fillStyle=tr,e.fillRect(-.95,-1.05,.62,1.05),tt(e,[[-2.35,-2],[-1.35,-3.75],[-.2,-3.95],[-.45,-3.3],[.05,-3.05],[-.35,-2.55],[.1,-2.2]],"#b4482f",.1),tt(e,[[.75,-2.3],[.55,-2.9],[.95,-3.2],[.8,-3.85],[1.35,-3.95],[2.2,-2.45]],"#b4482f",.1),e.lineWidth=.13,e.beginPath(),e.moveTo(-.35,-3.85),e.lineTo(.95,-3.8),e.moveTo(0,-2.2),e.lineTo(.45,-3.75),e.moveTo(.5,-2.3),e.lineTo(.62,-3.75),e.stroke(),e.lineWidth=.08,e.beginPath(),e.moveTo(1.2,-2.3),e.lineTo(1,-1.75),e.lineTo(1.3,-1.4),e.lineTo(1.1,-.95),e.lineTo(1.35,-.4),e.stroke();for(let[t,r,i]of[[1.75,-1.35,.5],[2.1,-.75,-.35]])e.save(),e.translate(t,r),e.rotate(i),tt(e,[[-.55,-.1],[.55,-.1],[.55,.1],[-.55,.1]],"#d8bd86",.06),e.restore()},check(e){tt(e,[[-2.7,-.7],[-2.7,-4.7],[2.7,-4.7],[2.7,-.7]],"#4a4440",.1),tt(e,[[-2.35,-1.05],[-2.35,-4.35],[2.35,-4.35],[2.35,-1.05]],"#c3c98f",.06),tt(e,[[-.5,-.7],[-.9,0],[.9,0],[.5,-.7]],"#4a4440",.08),e.beginPath(),e.moveTo(-2.35,-2.1),e.bezierCurveTo(-1,-3,0,-1.4,2.35,-2.5),e.strokeStyle="#6d9c96",e.lineWidth=.4,e.stroke(),e.strokeStyle="#9c2a17",e.setLineDash([.3,.2]),e.lineWidth=.1,e.strokeRect(-1.6,-3.7,1.5,1.7),e.setLineDash([]),e.strokeStyle=tr,e.beginPath(),e.arc(-.85,-3.2,.24,0,Rr),e.fillStyle="#fbf0d2",e.fill(),e.lineWidth=.08,e.stroke(),tt(e,[[-1.2,-2.2],[-1.1,-2.85],[-.6,-2.85],[-.5,-2.2]],"#fbf0d2",.08);for(let[t,r]of[[.62,tr],[.4,"#c2371f"]])e.strokeStyle=r,e.lineWidth=t,e.beginPath(),e.moveTo(.35,-2.9),e.lineTo(1.05,-2),e.lineTo(2.5,-5),e.stroke();e.strokeStyle=tr},doubt(e){let t=[.1,.1,.45,.85,.1,.25,.85,.6,.1,.1,.4,.2,.6,.1,.1,.1];tt(e,[[-2.6,-.1],[-2.4,-4.8],[2.4,-4.8],[2.6,-.1]],"#f3e4bf",.1),t.forEach((r,i)=>{let a=-2+i%4,n=-4.4+Math.floor(i/4);e.fillStyle=`rgba(156,42,23,${r})`,e.fillRect(a,n,1,1),e.lineWidth=.05,e.strokeRect(a,n,1,1)}),e.fillStyle=tr,e.font='2px "Almendra SC"',e.textAlign="center",e.fillText("?",1,-2.75)},report(e){tt(e,[[-1.9,-.5],[-1.9,-4.9],[1.9,-4.9],[1.9,-.5]],"#f3e4bf",.09);for(let t of[-4.9,-.45])e.beginPath(),e.roundRect(-2.4,t-.32,4.8,.64,.3),e.fillStyle="#dcc08a",e.fill(),e.lineWidth=.09,e.stroke();e.lineWidth=.09;for(let t=0;t<4;t++){let r=-4.05+t*.75;e.beginPath(),e.arc(-1.35,r,.17,0,Rr),e.fillStyle=t<3?"#33756f":"#fbf0d2",e.fill(),e.stroke(),e.beginPath(),e.moveTo(-.9,r),e.lineTo(t%2?.9:1.4,r),e.stroke()}e.beginPath(),e.arc(1.35,-.75,.62,0,Rr),e.fillStyle="#b4331f",e.fill(),e.stroke()},wave(e){e.strokeStyle="rgba(38,84,86,.85)",e.lineWidth=.2;for(let[t,r]of[[-1.6,-1.6],[.6,-.6]])e.beginPath(),e.moveTo(t-1,r),e.quadraticCurveTo(t-.4,r-.8,t+.2,r),e.quadraticCurveTo(t+.8,r-.8,t+1.4,r),e.stroke()},birds(e){e.lineWidth=.15;for(let[t,r,i]of[[0,-3.6,1],[-1.3,-2.8,.8],[1.3,-2.7,.85],[-2.2,-1.9,.65],[2.3,-1.7,.7]])e.beginPath(),e.moveTo(t-.75*i,r-.3*i),e.quadraticCurveTo(t-.3*i,r-.55*i,t,r),e.quadraticCurveTo(t+.3*i,r-.55*i,t+.75*i,r-.3*i),e.stroke()}};function Pl(e,t){let r=t/6.6,i=document.createElement("canvas");i.width=i.height=t;let a=i.getContext("2d");return a.translate(t/2,t-.3*r),a.scale(r,r),a.lineCap=a.lineJoin="round",a.strokeStyle=tr,P_[e](a),e==="wave"||e==="birds"?i:L_(i,r)}function L_(e,t){let r=document.createElement("canvas");r.width=e.width,r.height=e.height;let i=r.getContext("2d");for(let[a,n]of[[.17,tr],[.11,"#f8ebcb"]]){let s=document.createElement("canvas");s.width=e.width,s.height=e.height;let o=s.getContext("2d");for(let l=0;l<20;l++)o.drawImage(e,Math.cos(l/20*Rr)*a*t,Math.sin(l/20*Rr)*a*t);o.globalCompositeOperation="source-in",o.fillStyle=n,o.fillRect(0,0,e.width,e.height),i.drawImage(s,0,0)}return i.drawImage(e,0,0),r}function N_(e){let t=document.createElement("canvas");t.width=Aa*e,t.height=Gc*e;let r=t.getContext("2d");return Cl.forEach((i,a)=>r.drawImage(Pl(i,e),a%Aa*e,Math.floor(a/Aa)*e)),t}function Hc(e,t,r,i){let a=e.flatMap(l=>l.kind==="mill"?[l,{...l,kind:"sails",front:.25,size:l.size*.86,lift:l.size*.5}]:Cl.includes(l.kind+"2")?[l,{...l,kind:l.kind+"2",front:l.size*.2}]:[l]).map(l=>({front:0,...l})).sort((l,u)=>l.z+l.front-u.z-u.front),n=new dc;n.index=new Xt(new Uint16Array([0,1,4,0,4,3,1,2,5,1,5,4]),1),n.setAttribute("position",new Xt(new Float32Array([-.5,0,0,0,0,0,.5,0,0,-.5,1,0,0,1,0,.5,1,0]),3));let s=(l,u,h)=>n.setAttribute(l,new Nu(new Float32Array(a.flatMap(h)),u));s("at",3,l=>[l.x,l.lift||0,l.z]),s("look",4,(l,u)=>{let h=Cl.indexOf(l.kind);return[h%Aa,Math.floor(h/Aa),l.size,C_[l.kind]||0]}),s("own3",3,l=>[Math.abs(l.x*7.3+l.z*3.1)%6.283,R_[l.kind]||0,l.front]),n.instanceCount=a.length;let o=new Xi(N_(r));return o.colorSpace=$t,o.anisotropy=Math.min(4,i),[!0,!1].map(l=>{let u=new vr({uniforms:{...t,map:{value:o}},transparent:!0,depthWrite:!1,side:lr,defines:l?{SHADOW:1}:{},vertexShader:`attribute vec3 at; attribute vec4 look; attribute vec3 own3; uniform vec2 uShift; uniform float uTime, uYaw, uStand, uUp; varying vec2 vUv; varying float vD, vUp, vX, vFold;
        void main() {
          float own = own3.x; vX = position.x; vFold = own3.y;
          vec2 p = position.xy, cell = look.xy; vUv = vec2((cell.x + p.x + .5) / ${Aa}., 1. - (cell.y + 1. - p.y) / ${Gc}.);
          vec3 base = vec3(at.x - uShift.x, 0., at.z - uShift.y); float kind = look.w, far = length(base.xz * vec2(1., .9) + vec2(0., 4.));
          float s = 1. - smoothstep(19., 31., far + sin(own * 5.) * 3.); s = s + sin(s * 3.1416) * .16 * s; s *= uUp; float deep = own3.z * min(s, 1.);                 // rises, goes a little too far, settles
          p *= look.z; float lift = at.y;
          if (kind == 3.) { float a = uTime * .9 + own; p.y -= look.z * .5; p = mat2(cos(a), sin(a), -sin(a), cos(a)) * p; }
          if (kind == 1.) p.x += p.y * p.y * .008 * sin(uTime * 1.1 + own);
          if (kind == 2.) { float a = .07 * sin(uTime * .9 + own); p = mat2(cos(a), sin(a), -sin(a), cos(a)) * p; p.y += .12 * sin(uTime * 1.3 + own) - .1; base.x += .6 * sin(uTime * .16 + own); }
          if (kind == 4.) { base.x += .5 * sin(uTime * .5 + own); s = 0.; }
          if (kind == 5.) { base.x += mod(uTime * .9 + own * 6., 44.) - 22.; p.y = p.y * (.8 + .35 * sin(uTime * 5. + own)); s = uUp; }
          float a = s * uStand, yaw = uYaw * min(s, 1.), h = p.y + (kind == 3. ? lift : 0.); vec3 side = vec3(cos(yaw), 0., -sin(yaw)), away = vec3(-sin(yaw), 0., -cos(yaw));
          vUp = clamp(s, 0., 1.); base -= away * deep; float back = abs(position.x) * look.z * own3.y * vUp;                 // the halves lean back from the fold
          #ifdef SHADOW
            vec3 q = base + side * p.x + away * back + (vec3(-.42, 0., -.5) * vUp + away * (1. - vUp)) * h; q.y = .05; if (kind == 5.) q += vec3(-lift * .4, 0., -lift * .4); if (kind == 4.) q.x += 999.;
          #else
            vec3 q = base + side * p.x + away * (h * cos(a) + back); q.y = .06 + h * sin(a) + (kind == 5. ? lift : 0.);
          #endif
          vD = length(q.xz); gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.);
        }`,fragmentShader:`uniform sampler2D map; uniform float uFade, uMist, uUp; varying vec2 vUv; varying float vD, vUp, vX, vFold;
        void main() { vec4 t = texture2D(map, vUv); float seen = (1. - smoothstep(uFade * .5, uFade, vD)) * smoothstep(0., .2, uUp); if (t.a * seen < .01) discard;
          #ifdef SHADOW
            gl_FragColor = vec4(.2, .1, .03, t.a * .3 * vUp * seen);
          #else
            float lit = 1. + vFold * vUp * (vX > 0. ? .16 : -.5) - smoothstep(.012, 0., abs(vX)) * .12 * step(.01, vFold) * vUp;
            gl_FragColor = vec4(mix(t.rgb * lit, vec3(.80, .66, .38), uMist), t.a * seen);
          #endif
          #include <colorspace_fragment>
        }`}),h=new qt(n,u);return h.frustumCulled=!1,h.renderOrder=l?-2:1,h.layers.set(1),h})}var He={w:60,z0:-34,z1:162},Or="#3d2413",Nl="#9c2a17",Li=Math.PI*2,Dl=7,Il=()=>((Dl=Dl*16807%2147483647)-1)/2147483646,Ft=(e,t)=>e+(t-e)*Il(),ai=e=>5.5*Math.sin(e*.062)+2*Math.sin(e*.151+1),Xc=(e,t)=>{let r=Math.sin(e*127.1+t*311.7)*43758.5453;return r-Math.floor(r)},Ll=new Float64Array(262144).fill(-1),us=(e,t)=>{let r=(t&511)<<9|e&511;return Ll[r]<0?Ll[r]=Xc(e,t):Ll[r]},Fr=(e,t)=>{let r=Math.floor(e),i=Math.floor(t),a=e-r,n=t-i,s=a*a*(3-2*a),o=n*n*(3-2*n);return(us(r,i)*(1-s)+us(r+1,i)*s)*(1-o)+(us(r,i+1)*(1-s)+us(r+1,i+1)*s)*o},xi=(e,t)=>Fr(e*.075,t*.075)*.62+Fr(e*.17+9,t*.17)*.26+Fr(e*.45,t*.45+5)*.12,qr=e=>16.5+3.6*Math.sin(e*.055+.6)+1.7*Math.sin(e*.16)+.9*(Fr(e*.45,3)-.5)+.7*(Fr(e*1.3,8)-.5),Mi=e=>-13+5*Math.sin(e*.05+2)+2*Math.sin(e*.17),sn=71,Ul=e=>sn+1.8*Math.sin(e*.28)+.7*Math.sin(e*.7),D_=e=>Math.max(0,Math.min(1,(-e-15)/8)),Ol=(e,t)=>Fr(e*.13+50,t*.13),qc=[["Sea of Crosswinds",22.2,34,1.5,1.35],["Propwash Bay",21.6,92,1.15,1.3],["Thermal Downs",-7.5,32,1,.1],["Lost Signal Wood",9.5,52,.95,-.12],["Sonar Hollow",-6,63.5,.9,.08],["Rover Reach",-5.5,88,.95,-.08],["Cape Aileron",11.8,105,.9,.12],["The High Lift Range",-21.5,58,1.2,1.45],["Waypoint End",9.5,128,.95,.06],["Tailwind Vale",-6,129,1,-.06]];function U_(){let t=He.w*8,r=(He.z1-He.z0)*8,i=document.createElement("canvas");i.width=t,i.height=r;let a=i.getContext("2d"),n=a.createImageData(t,r),s=n.data,o=(g,p,x)=>[g[0]+(p[0]-g[0])*x,g[1]+(p[1]-g[1])*x,g[2]+(p[2]-g[2])*x],l=g=>Math.max(0,Math.min(1,g)),u=[233,211,163],h=[186,187,122],c=[140,158,98],d=[196,150,100],f=[128,172,163],v=[94,146,146],_=Array.from({length:r},(g,p)=>qr(p/8+He.z0));for(let g=0,p=0;g<r;g++)for(let x=0;x<t;x++,p+=4){let E=x/8-He.w/2,M=g/8+He.z0,w=E-_[g]+.5*(Fr(E*1.4,M*1.4)-.5),T=Fr(E*.3+30,M*.3)*.6+Fr(E*1.1,M*1.1+40)*.4,m=.93+.14*Xc(x,g),y;if(w>0)y=o(o(v,f,l(w/1.6)),u,.12+.34*T+.12*l(w/9-.6));else{let R=xi(E,M),L=xi(E+.5,M+.3)-xi(E-.5,M-.3),N=D_(E)*.75+l((R-.56)*4)*.6;y=o(u,h,l(.72-N)*(.3+.62*T)),y=o(y,c,l((Ol(E,M)-.56)*7)*(1-l(N))*.62),y=o(y,d,l(N)*(.25+.5*T));let B=L*3.4;y=y.map(I=>I*(1+Math.max(-.17,Math.min(.1,B)))),w>-.7&&(y=o(y,d,.42*(1+w/.7)))}for(let R=0;R<3;R++)s[p+R]=y[R]*m;s[p+3]=255}return a.putImageData(n,0,0),i}function I_(){let e=[],r=[],i=[];for(let s=-26;s<26+.42;s+=.42)r.push(s);for(let s=He.z0+2;s<He.z1-2+.42;s+=.42)i.push(s);let a=i.map(s=>r.map(o=>xi(o,s))),n=i.map(s=>Math.min(26,qr(s)-.8));for(let s=.3,o=0;s<.8;s+=.075,o++){let l=new Path2D;for(let u=0;u+1<i.length;u++)for(let h=0;h+1<r.length&&r[h]<n[u];h++){let c=r[h],d=i[u],f=a[u][h]-s,v=a[u][h+1]-s,_=a[u+1][h+1]-s,g=a[u+1][h]-s,p=[];f>0!=v>0&&p.push([c+.42*f/(f-v),d]),v>0!=_>0&&p.push([c+.42,d+.42*v/(v-_)]),_>0!=g>0&&p.push([c+.42*g/(g-_),d+.42]),g>0!=f>0&&p.push([c,d+.42*f/(f-g)]);for(let x=0;x+1<p.length;x+=2)l.moveTo(...p[x]),l.lineTo(...p[x+1])}e.push([l,o%3===0])}return e}function O_(e){let t=[],r=(a,n,s,o)=>Math.abs(a)+s<26&&n>He.z0+4&&n<He.z1-4&&(o?a-s>qr(n)+.6:a+s<qr(n)-.4&&Math.abs(a-ai(n))>2.6+s&&Math.abs(a-Mi(n))>1+s*.7&&!(a>Mi(n)&&Math.abs(n-Ul(a))<1+s*.6))&&t.every(l=>Math.hypot(l.x-a,(l.z-n)*1.5)>(l.r+s)*.86)&&e.every(l=>Math.abs(l.x-a)>5+s||Math.abs(l.z-1.4-n)>3+s*.5)&&qc.every(([,l,u,,h])=>Math.abs(h)>1?Math.abs(l-a)>1+s*.5||Math.abs(u-n)>8:Math.abs(l-a)>4+s||Math.abs(u-.3-n)>1+s*.4),i=(a,n,s,o,l=()=>!0,u=!1)=>{for(let h=0,c=0;c<s&&h<6e3;h++){let d=Ft(-26,26),f=Ft(He.z0,He.z1);l(d,f)&&r(d,f,n,u)&&(t.push({kind:a[Math.floor(Il()*a.length)],x:d,z:f,r:n,size:o*Ft(.86,1.18)}),c++)}};for(let[a,n]of[["lighthouse","house"],["castle"],["mill","church"],["mill"]].entries())n.forEach((s,o)=>{let l=e[a],u=(a+o)%2?-1:1,h=s==="lighthouse"?qr(l.z-4)-1.4:l.x+u*7.6;t.push({kind:s,x:h,z:l.z-4,r:2.6,size:s==="castle"?7:5.6})});i(["castle"],2.6,3,6),i(["peakA","peakB","peakC"],2.4,44,7.2,a=>a<-16),i(["peakA","peakC","hill"],2.2,13,5.2,(a,n)=>xi(a,n)>.53),i(["church","village"],2,11,4.8),i(["mill"],1.8,5,4.8),i(["pines","wood","grove"],1.75,70,4.6,(a,n)=>Ol(a,n)>.5),i(["stones"],1.4,5,3.6),i(["house"],1.1,18,3.2),i(["pines","grove"],1.5,26,3.8),i(["ship"],1.9,9,5,void 0,!0),i(["serpent"],2,3,5.4,void 0,!0),i(["wave"],.7,60,1.9,void 0,!0);for(let a=0;a<9;a++)t.push({kind:"birds",x:Ft(-16,16),z:He.z0+14+a*20,r:0,size:3,lift:Ft(3,5.5)});return t}var Wc=(e,t,r,i=0)=>{for(let a=1;a<t.length;a++)e.lineWidth=r*(.55+.9*Fr(a*.21+i,i)),e.beginPath(),e.moveTo(...t[a-1]),e.lineTo(...t[a]),e.stroke()},cs=(e,t,r,i)=>{let a=[];for(let n=e;n<=t;n+=r)a.push(i(n));return a};function F_(e){e.lineWidth=.07,e.fillStyle="rgba(240,222,176,.72)",e.beginPath(),e.arc(0,0,5.6,0,Li),e.fill();for(let t of[5.6,5.3,3.9])e.beginPath(),e.arc(0,0,t,0,Li),e.stroke();e.beginPath();for(let t=0;t<72;t++){let r=t/72*Li,i=t%6?5.1:4.7;e.moveTo(Math.cos(r)*5.3,Math.sin(r)*5.3),e.lineTo(Math.cos(r)*i,Math.sin(r)*i)}e.stroke();for(let[t,r,i,a]of[[8,3.2,Li/16,"#b98a3c"],[4,4.2,Li/8,"#3f7d78"],[4,6.6,0,Nl]])for(let n=0;n<t;n++){e.save(),e.rotate(n/t*Li+i);for(let s of[-1,1])e.beginPath(),e.moveTo(0,-r),e.lineTo(s*r*.13,-r*.17),e.lineTo(0,0),e.closePath(),e.fillStyle=s>0?a:"#f1e0b4",e.fill(),e.stroke();e.restore()}e.fillStyle=Or,e.font='1.5px "Almendra SC"',e.fillText("N",0,-7.4)}function B_(e,t,r,i){e.lineCap=e.lineJoin="round",e.textAlign="center",e.textBaseline="middle",e.imageSmoothingEnabled=!0,e.imageSmoothingQuality="high",Dl=99,e.drawImage(i,-He.w/2,He.z0,He.w,He.z1-He.z0),e.strokeStyle=Or;for(let[h,c]of r)e.globalAlpha=c?.4:.22,e.lineWidth=c?.07:.045,e.stroke(h);e.globalAlpha=.2,e.strokeStyle=Nl,e.lineWidth=.05,e.beginPath();for(let h=He.z0+5;h<He.z1;h+=12)e.moveTo(-26,h),e.lineTo(26,h);for(let h=-24;h<26;h+=12)e.moveTo(h,He.z0+2),e.lineTo(h,He.z1-2);e.stroke(),e.globalAlpha=1,e.strokeStyle=Or;let a=cs(He.z0+1,He.z1-1,.16,h=>[qr(h),h]);Wc(e,a,.2,4);for(let[h,c,d]of[[.34,.075,.75],[.75,.06,.55],[1.28,.05,.4],[1.95,.045,.28],[2.8,.04,.18]]){e.globalAlpha=d,e.lineWidth=c,e.beginPath();for(let f=He.z0+1;f<He.z1-1;f+=.3){let v=qr(f)+h+h*.3*(Fr(f*.5,h*9)-.5);Fr(f*1.1,h*5)>.2?e.lineTo(v,f):e.moveTo(v,f)}e.stroke()}e.globalAlpha=1;let n=(h,c)=>{for(let[d,f,v]of[[c+.24,Or,1],[c,"#8db5a9",1],[c*.5,"#a9c8b8",.8]])e.globalAlpha=v,e.strokeStyle=f,e.lineWidth=d,e.beginPath(),h.forEach(_=>e.lineTo(..._)),e.stroke();e.globalAlpha=1,e.strokeStyle=Or};for(let h=0;h<11;h++){let c=He.z0+10+h*17,d=Mi(c);Wc(e,cs(0,1,.04,f=>[-26+(d+26)*f,c-5*(1-f)+.9*Math.sin(f*13+h)]),.16,h)}let s=cs(0,1,.02,h=>{let c=Mi(sn)+(qr(sn)+.6-Mi(sn))*h;return[c,Ul(c)]});n(s,1),n(cs(He.z0+2,He.z1-2,.4,h=>[Mi(h),h]),1.25),e.strokeStyle="rgba(38,72,72,.6)",e.lineWidth=.05,e.beginPath();for(let h=He.z0+4;h<He.z1-4;h+=.9){let c=Mi(h)+.3*Math.sin(h*3);e.moveTo(c,h),e.quadraticCurveTo(c+.12,h+.3,c-.04,h+.6)}e.stroke(),e.strokeStyle=Or;for(let h=0,c=0;h<900&&c<46;h++){let d=Ft(-11,12),f=Ft(He.z0+4,He.z1-5),v=Ft(1.1,2),_=Ft(.8,1.4);if(!(d+v>qr(f)-1.2||Math.abs(d-ai(f))<2+v||Math.abs(f-sn)<5||Math.abs(d-Mi(f))<2.6||Ol(d,f)>.53)){c++,e.save(),e.translate(d,f),e.rotate(Ft(-.4,.4)),e.beginPath(),e.moveTo(-v,-_),e.lineTo(v*Ft(.8,1.1),-_*Ft(.8,1.1)),e.lineTo(v,_),e.lineTo(-v*Ft(.8,1.1),_*.9),e.closePath(),e.fillStyle=["rgba(214,170,84,.42)","rgba(150,164,92,.4)","rgba(190,130,78,.34)"][c%3],e.fill(),e.lineWidth=.05,e.globalAlpha=.7,e.stroke(),e.clip(),e.rotate(Ft(0,3)),e.globalAlpha=.34,e.lineWidth=.04,e.beginPath();for(let g=-3;g<3;g+=.26)e.moveTo(-3,g),e.lineTo(3,g+Ft(-.05,.05));e.stroke(),e.restore()}}for(let[h,c]of[[.5,"rgba(74,42,20,.5)"],[.34,"#ead3a0"]]){e.lineWidth=h,e.strokeStyle=c,e.beginPath();for(let d=He.z0+2;d<He.z1-2;d+=.5)e.lineTo(ai(d+5)*.55-3.4+.6*Math.sin(d*.4),d);e.stroke()}e.strokeStyle=Or;{let h=Ul(-3),c=ai(h+5)*.55-3.4+.6*Math.sin(h*.4);e.save(),e.translate(c,h),e.fillStyle="#d8bd86",e.lineWidth=.09,e.beginPath(),e.rect(-.55,-1.1,1.1,2.2),e.fill(),e.stroke(),e.lineWidth=.05,e.beginPath();for(let d=-.9;d<1;d+=.3)e.moveTo(-.55,d),e.lineTo(.55,d);e.stroke(),e.restore()}e.globalAlpha=.6,e.lineWidth=.05,e.beginPath();for(let h=0;h<520;h++){let c=Ft(-26,18),d=Ft(He.z0+3,He.z1-3);if(!(c>qr(d)-1||Math.abs(c-Mi(d))<1.4))for(let f=-1;f<2;f++)e.moveTo(c+f*.12,d),e.lineTo(c+f*.2,d-.34+Math.abs(f)*.08)}e.stroke(),e.globalAlpha=.34,e.beginPath();for(let h=0;h<5200;h++){let c=Ft(-26,16),d=Ft(He.z0+3,He.z1-3),f=xi(c+.4,d)-xi(c-.4,d),v=xi(c,d+.4)-xi(c,d-.4),_=Math.hypot(f,v);if(_<.05||f+v>.01||c>qr(d)-1)continue;let g=Math.min(.8,_*6);e.moveTo(c,d),e.lineTo(c-f/_*g,d-v/_*g)}e.stroke(),e.globalAlpha=1;for(let[h,c,d,f,v]of qc)e.save(),e.translate(c,d),e.rotate(v),e.font=`italic ${f}px Fell`,e.letterSpacing=`${f*.12}px`,e.lineWidth=.34,e.strokeStyle=c>18?"rgba(164,194,180,.7)":"rgba(232,212,164,.75)",e.strokeText(h,0,0),e.fillStyle=Or,e.fillText(h,0,0),e.restore();e.letterSpacing="0px";for(let h of t)e.save(),e.translate(h.x,h.z),e.strokeStyle=Nl,e.lineWidth=.16,e.setLineDash([.5,.36]),e.beginPath(),e.ellipse(0,0,3.4,1.9,0,0,Li),e.stroke(),e.setLineDash([]),e.font='1.6px "Almendra SC"',e.lineWidth=.5,e.strokeStyle="#ead4a2",e.strokeText(h.name,0,-3),e.fillStyle=Or,e.fillText(h.name,0,-3),e.restore();for(let[h,c,d]of[[21.8,9,.62],[21.5,121,.62]])e.save(),e.translate(h,c),e.scale(d,d),e.strokeStyle=Or,F_(e),e.restore();let o=27,l=He.z0+1,u=He.z1-1;e.strokeStyle=Or,e.fillStyle="#e7cf9c";for(let h of[-o,o-1.1])e.fillRect(h,l,1.1,u-l);e.fillStyle="rgba(231,207,156,1)",e.fillRect(-o-4,l-2,4,u-l+4),e.fillRect(o,l-2,4,u-l+4),e.lineWidth=.2,e.strokeRect(-o,l,2*o,u-l),e.lineWidth=.07,e.strokeRect(-o+.4,l+.4,2*o-.8,u-l-.8),e.strokeRect(-o+1.1,l+1.1,2*o-2.2,u-l-2.2),e.fillStyle=Or;for(let h=l+1.1,c=0;h<u-2;h+=2,c++)if(c%2)for(let d of[-o+.4,o-1.1])e.fillRect(d,h,.7,2);for(let h=-28;h<He.z1;h+=14)for(let c=0;c<90;c++){let d=Ft(-27,27),f=Ft(.03,.17)*(Il()>.9?2:1),v=h+Ft(-.15,.15);e.fillStyle=`rgba(240,222,178,${Ft(.35,.85)})`,e.beginPath();for(let _=0;_<7;_++){let g=_/7*Li,p=f*Ft(.4,1.3);e.lineTo(d+Math.cos(g)*p*2,v+Math.sin(g)*p)}e.fill()}}function jc(e,t,r,i,a){let n=O_(e),s=new gr,o=I_(),l=U_(),u=4,h=(He.z1-He.z0)/u,c=new Qo(new Uint8Array([128,128,128,255]),1,1);c.needsUpdate=!0;let d={uFold:{value:0},uShift:{value:new pe},uFade:{value:60},uTime:{value:0},uYaw:{value:0},uStand:{value:1.2},uUp:{value:0},uMist:{value:0},creases:{value:c}},f=[],v=[];for(let p=0;p<u;p++){let x=new Xi(document.createElement("canvas"));x.colorSpace=$t,x.anisotropy=r;let E=()=>{let m=x.image;m.width=Math.round(He.w*t),m.height=Math.round(h*t);let y=m.getContext("2d");y.scale(t,t),y.translate(He.w/2,-(He.z0+p*h)),B_(y,e,o,l),x.onUpdate=()=>{m.width=m.height=1,x.onUpdate=null},x.needsUpdate=!0,T.userData.ready=!0},M=new ri(He.w,h,1,56).rotateX(-Math.PI/2).translate(0,0,He.z0+(p+.5)*h),w=new vr({uniforms:{...d,map:{value:x}},transparent:!0,depthWrite:!1,vertexShader:`uniform float uFold; uniform vec2 uShift; varying vec2 vUv, vAt; varying float vZ, vSide;
        void main() { vUv = uv; vec3 p = position; vAt = p.xz; float w = 7., q = p.z / w, f = floor(q), t = fract(q); vSide = mod(f, 2.) * 2. - 1.;
          float rel = p.z - uShift.y; p.z = rel * cos(uFold); p.y = (vSide > 0. ? t : 1. - t) * w * sin(uFold); p.x -= uShift.x;
          vec4 v = modelViewMatrix * vec4(p, 1.); vZ = length(p.xz); gl_Position = projectionMatrix * v; }`,fragmentShader:`uniform sampler2D map, creases; uniform float uFold, uFade, uMist; varying vec2 vUv, vAt; varying float vZ, vSide;
        void main() { vec3 t = texture2D(map, vUv).rgb; float lean = texture2D(creases, vAt / 27.).r * 2. - 1.; t = mix(t, vec3(.80, .66, .38), uMist * .8); t *= 1. + lean * (lean < 0. ? .42 : .3);
          float ragged = lean * 1.4 + .5 * sin(vAt.y * 1.3) * sin(vAt.y * .37), rim = smoothstep(29.6 , 27.4, abs(vAt.x) + ragged * .5) * smoothstep(${He.z0.toFixed(1)}, ${(He.z0+2).toFixed(1)}, vAt.y + ragged * .5) * smoothstep(${He.z1.toFixed(1)}, ${(He.z1-2).toFixed(1)}, vAt.y + ragged * .5);
          float dark = (vSide > 0. ? .42 : .04) * sin(uFold); gl_FragColor = vec4(mix(t, vec3(.2, .1, .03), dark), .93 * rim * (1. - smoothstep(uFade * .5, uFade, vZ)));
          #include <colorspace_fragment>
        }`}),T=new qt(M,w);T.frustumCulled=!1,T.renderOrder=-3,T.layers.set(1),T.userData={from:He.z0+p*h,to:He.z0+(p+1)*h,ready:!1},s.add(T),v.push(T),p<2?E():f.push(E)}let _=()=>{let p=f.shift();p&&(p(),a(),setTimeout(_,350))};return setTimeout(_,5200),s.add(...Hc(n,d,i?256:448,r)),{group:s,sheets:v,uniforms:d,relief:p=>{let x=new Sr(p);x.wrapS=x.wrapT=Ga,x.anisotropy=Math.min(4,r),x.needsUpdate=!0,d.creases.value=x}}}var Fl="M3 23C11 24 18 23 22.5 19.5C28 15 26 6.5 19.5 7C14 7.5 14.5 15 19.8 14";function Yc(e,t){let r=document.createElement("canvas");r.width=r.height=128;let i=r.getContext("2d");i.translate(64,64),i.rotate(Math.PI/2),i.scale(4,4),i.translate(-16,-16),i.strokeStyle="#fff",i.lineWidth=3.6,i.lineCap="round",i.stroke(new Path2D(Fl));let a=[],n=[],s=[],o=[];for(let c=e,d=0;c<t;c+=1.25,d++){let f=Math.atan2(ai(c+.3)-ai(c),.3),v=(d%2?1:-1)*.52+.12*Math.sin(d*2.3),_=.62,g=ai(c)+Math.cos(f)*v,p=c-Math.sin(f)*v,x=a.length/3;for(let[E,M]of[[-1,-1],[1,-1],[1,1],[-1,1]])a.push(g+_*(E*Math.cos(f)+M*Math.sin(f)),0,p+_*(-E*Math.sin(f)+M*Math.cos(f))),n.push((1+E*(d%2?1:-1))/2,(M+1)/2),s.push(c);o.push(x,x+2,x+1,x,x+3,x+2)}let l=new Qt;l.setAttribute("position",new Lt(a,3)),l.setAttribute("uv",new Lt(n,2)),l.setAttribute("at",new Lt(s,1)),l.setIndex(o);let u=new vr({side:lr,transparent:!0,depthWrite:!1,uniforms:{map:{value:new Xi(r)},uGo:{value:0},uShift:{value:new pe},uFade:{value:60}},vertexShader:"attribute float at; uniform vec2 uShift; varying vec2 vUv; varying float vAt, vD; void main() { vUv = uv; vAt = at; vec3 p = position - vec3(uShift.x, 0., uShift.y); vD = length(p.xz); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }",fragmentShader:`uniform sampler2D map; uniform float uGo, uFade; varying vec2 vUv; varying float vAt, vD; void main() { float a = texture2D(map, vUv).a * smoothstep(0., .9, uGo - vAt) * (1. - smoothstep(uFade * .55, uFade, vD)); gl_FragColor = vec4(.48, .06, .03, a * .92);
#include <colorspace_fragment>
}`}),h=new qt(l,u);return h.frustumCulled=!1,h.renderOrder=-1,h.layers.set(1),h}var pt=e=>document.getElementById(e),Br=matchMedia("(prefers-reduced-motion: reduce)").matches,ni=e=>Math.max(0,Math.min(1,e)),jt=e=>(e=ni(e),e*e*(3-2*e)),Bt=(e,t,r)=>ni((e-t)/(r-t)),rr=(e,t,r)=>e+(t-e)*r,Bl=e=>(e=ni(e),e<.8?1.045*jt(e/.8):1+.045*(1-jt((e-.8)/.2))),vt=(e,t,r)=>new F(e,t,r),fs={rover:["The rover","What is settled: it carries the laptop and the mini rover to the area. Later, Vayu is to land and charge on it. The shape shown here is a sketch."],"mini-rover":["The mini rover","What is planned: 18 cm long and 12 cm wide, steered like a car. Four ultrasonic sensors, a radar that notices small movements, three microphones, and a LoRa radio link."],together:["All three together","The rover brings the team, Vayu searches from the air, and the mini rover looks where the drone could not."]},Jc=()=>{let e=location.hash.slice(1);return e==="vayu"||fs[e]?e:"nexus"},zr=Jc(),Ra=[{t:1,short:"Airframe",place:"Shipwright's Yard",name:"Airframe",text:"Hull, wings and V\u2011tail are printed in sections. They slide onto one line and lock at the root."},{t:2,short:"Electronics",place:"Commander's Keep",name:"Electronics",text:"The controller flies, and the ESCs drive the motors. GPS finds the place, LoRa reports far, and the VTX sends what the camera sees."},{t:3,short:"Power",place:"Powder Store",name:"Power",text:"The battery goes far forward to balance the tail. Two motors stand on tilting mounts at the front, one at the back."},{t:4.05,short:"Take-off",place:"The Long Field",name:"It flies",text:"Three propellers lift it straight up. Then the front two tilt forward, the rear one stops, and the wings take over. Scroll on to read about Vayu."}],ms=4.7,zl=e=>-8+e*29,ds=-9;pt("notes").innerHTML=Ra.map(e=>`<section class="note"><p class="place">${e.place}</p><h2>${e.name}</h2><p>${e.text}</p></section>`).join("");pt("notes").lastElementChild.insertAdjacentHTML("beforeend",'<button id="again">Take it apart again</button>');pt("trail").innerHTML=Ra.map(e=>`<button aria-label="${e.short}"><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="7"/><path d="${Fl}"/></svg><b>${e.short}</b></button>`).join("");var ps=[...pt("notes").children],Zc=[...pt("trail").children],kl=()=>Math.max(1,pt("track").offsetHeight-innerHeight),Kc=e=>scrollTo({top:e/ms*kl(),behavior:Br?"auto":"smooth"});Zc.forEach((e,t)=>{e.onclick=()=>Kc(Ra[t].t)});pt("again").onclick=()=>Kc(0);var z_=zc(pt("more"),pt("route"),pt("scout"));pt("stage").addEventListener("laid",z_);var k_=Bc(pt("stage"),pt("paper"),pt("edge"),pt("more"));document.querySelectorAll("[data-go]").forEach(e=>{e.onclick=t=>{t.preventDefault(),pt(e.dataset.go).scrollIntoView({behavior:Br?"auto":"smooth",block:e.dataset.go==="choose"?"nearest":"start"}),e.dataset.go==="choose"&&!Br&&document.querySelectorAll("#choose b").forEach((r,i)=>r.animate({scale:[1,1.12,1]},{duration:420,delay:i*130,easing:"ease-in-out"}))}});document.querySelectorAll("[data-like]").forEach(e=>e.replaceWith(document.querySelector(`.${e.dataset.like}`).cloneNode(!0)));var V_=new IntersectionObserver(e=>e.forEach(t=>t.target.classList.toggle("off",!t.isIntersecting)));document.querySelectorAll(".life").forEach(e=>V_.observe(e.parentElement));var $c=()=>{zr=Jc(),document.body.dataset.view=fs[zr]?"later":zr,fs[zr]&&([pt("later-name").textContent,pt("facts").textContent]=fs[zr]),pt("track").style.height=zr==="vayu"?`${ms*100+100}vh`:"",scrollTo(0,0),k_()};$c();G_().catch(e=>{console.error(e),document.body.classList.add("still"),pt("wait").textContent="The 3D view could not open here, so this is the written chart."});async function G_(){let e=new wc({canvas:pt("scene"),antialias:!0,alpha:!0,powerPreference:"default"});e.setClearColor(0,0),e.shadowMap.enabled=!0,e.shadowMap.type=ha;let t=Math.min(innerWidth,screen.width)<760,[r,i]=await Promise.all([hl(self.early?.vayu||fetch("vayu.json"),D=>{pt("wait").textContent=`Unrolling the chart, ${Math.round(D/1e3)} of 226 kB`}),hl(self.early?.mini||fetch("mini.json")),...['20px "Almendra SC"',"20px Fondamento","italic 20px Fell"].map(D=>document.fonts.load(D))]),a=new ts,n=new Lr(30,1,.5,400),s=new ss(e),o=new gr;a.add(o);let l=new cc("#fff",Math.PI);l.castShadow=!0,l.shadow.mapSize.setScalar(t?1536:2048),l.shadow.bias=-4e-4,l.shadow.normalBias=.02,l.position.set(7,24,9),e.shadowMap.autoUpdate=!1,a.add(l);let u=Ra.map(D=>({name:D.place,z:zl(D.t),x:ai(zl(D.t))})),h=jc(u,t?28:58,Math.min(8,e.capabilities.getMaxAnisotropy()),t,()=>at()),c=Yc(-32,150);Al.then(h.relief).catch(()=>{}),h.group.position.y=ds,c.position.y=ds+.02,a.add(h.group,c);let d=new qt(new ri(200,200).rotateX(-Math.PI/2),new nc({color:"#4a2408",opacity:.34,depthWrite:!1}));d.position.y=ds+.03,d.receiveShadow=!0,d.layers.set(1),a.add(d);let{C:f}=Sl,v=Sa(),_={},g=D=>/^(tip|rudder|aileron)|^nose$|latch/.test(D)?f.red:/^hatch|noseTop/.test(D)?f.sea:/^(holder|mount|rearMount|lock|horn|knob|tail)/.test(D)?f.slate:/^(rotor|boom|lens)/.test(D)?f.dark:f.bone;for(let{name:D,position:q,normal:ee,index:Me}of r){let Se=new Qt;Se.setAttribute("position",new Xt(q,3)),Se.setAttribute("normal",new Xt(ee,3)),Se.setIndex(new Xt(Me,1)),ba(Se,g(D),void 0,!1),_[D]=new qt(Se,v),_[D].castShadow=_[D].receiveShadow=!0}let p=[],x=(D,q,ee,Me,Se,{turn:Ue=[0,0,0],big:Ge=1,show:gt,parent:je=o,homeTurn:qe=[0,0,0],mid:Et}={})=>{let yt=new gr().add(D);je.add(yt);let Ye={o:yt,inner:D,home:q,out:ee.clone(),away:q.clone().add(ee),parent:je,q0:new _r().setFromEuler(new wr(...Ue)),q1:new _r().setFromEuler(new wr(...qe)),a:Me,b:Se,big:Ge,show:gt,mid:Et,seed:p.length*1.7},xt=new Ci().setFromObject(D);return Ye.middle=xt.getCenter(vt(0,0,0)),Ye.reach=xt.getSize(vt(0,0,0)).length()*.36,Ge>1&&(Ye.middle.multiplyScalar(Ge),Ye.reach*=Ge),p.push(Ye),Ye},E=vt(0,0,0),M=(D,q,ee,Me,Se,Ue,Ge,gt)=>x(_[D],E.clone(),vt(q,ee,Me),Se,Ue,{turn:Ge,...gt});M("fus3",0,0,0,0,.1),M("fus2",0,0,1.1,.12,.5),M("fus4",0,0,-1.1,.15,.53),M("fus1",0,0,2.3,.2,.6),M("fus5",0,0,-2.3,.23,.63),M("nose",0,0,3.7,.3,.7),M("lens",0,0,5.3,.36,.76),M("noseTop",0,1.7,3.9,.38,.78),M("knob",0,0,-3,.28,.68),M("boom",0,0,-4,.31,.7),M("rearMount",0,1.1,-3.7,.36,.74),M("tail1",0,0,-5,.36,.74),M("tail2",0,0,-6,.4,.78);for(let[D,q,ee,Me]of[["F",1.7,.9,0],["R",-1.8,-.9,.04]])M("hatch"+D,ee,2.9,q,3.2+Me,3.4+Me,[0,0,-ee*.2]),M("latch"+D,ee,3.7,q,3.25+Me,3.45+Me);for(let[D,q]of[["L",1],["R",-1]])M("wing1"+D,q*1.7,0,0,.42,.8),M("wing2"+D,q*3,.1,0,.5,.88),M("wing3"+D,q*4.4,.2,0,.58,.96),M("tip"+D,q*5.8,.4,0,.66,1.04),M("aileron"+D,q*3.4,-.3,-1.9,.72,1.1),M("lockF"+D,q*1,1.5,.5,.78,1.12),M("lockR"+D,q*1,1.5,-.5,.8,1.14),M("vtail"+D,q*1.6,1.4,-4.8,.5,.92),M("rudder"+D,q*2.1,1.9,-6.4,.62,1.04),M("horn"+D,q*1,.2,-5.6,.62,1.02),M("mount"+D,q*2.4,-1.3,1.6,.7,1.1);let w=[],T=[],m=[],y=D=>{let q=new gr;return q.position.set(D*3.08,.8446,3.6422),o.add(q),w.push(q),q};[["L",1],["R",-1],["B",0]].forEach(([D,q],ee)=>{let Me=q?y(q):o,Se=_l(),Ue=ee*.06,Ge=q?vt(0,.23,0):vt(0,.74,-1.808);q&&x(_["holder"+D],E.clone(),vt(q*2.6,-.2,2.6),2.62+Ue,2.95+Ue,{parent:Me});let gt=q?vt(q*2.8,1.7,2.6):vt(0,3,-3.6),je=q?void 0:{a:2.52,b:2.8,c:3.12,d:3.4,shelf:1,slot:1,long:.74};x(Se.stator,Ge,gt,2.72+Ue,3.05+Ue,{parent:Me,big:2,show:je,homeTurn:q?[0,0,0]:[0,Math.PI,0]});let qe=x(Se.bell,Ge.clone(),gt.clone().add(vt(0,.95,0)),2.8+Ue,3.12+Ue,{parent:Me,big:2,show:je});m.push([qe,ee]);let Et=new gr().add(_["rotor"+D]);T.push([Et,Se.bell,ee,q]),x(Et,q?vt(0,.49,0):vt(0,1.0036,-1.808),gt.clone().add(vt(0,q?2:2.2,0)),q?3.12+Ue:3.36,q?3.4+Ue:3.58,{parent:Me,turn:[.12*(q||1),0,.1]})});let R=[],L=(D,q,ee=1.15)=>{let Me=document.createElement("span");pt("tags").append(Me),R.push({it:D,e:Me,dy:ee,text:q})},N=0,B=(D,q,ee,Me,Se,Ue={})=>{let Ge=N++*.022;return x(D,q,ee.sub(q),0,0,{big:1.9,show:{a:1.2+Ge,b:1.62+Ge,c:2.2+Ge,d:2.5+Ge,long:Me,shelf:0,slot:Se},...Ue})};L(B(cl(),vt(0,.52,1.92),vt(-5.9,4.3,2),.5,0,{big:2.7,turn:[.5,.5,.2]}),"Flight controller"),[-1,0,1].forEach(D=>{let q=B(dl(),vt(D*.27,.5,1.2),vt(6.7+D*1.25,5.7-D*.2,-1.6+D*.4),1.05,1,{turn:[.6,-.3,.1*D],big:2.1,homeTurn:[0,Math.PI,0]});q.fan=D,D||L(q,"Speed controllers",1.2)}),L(B(pl(),vt(0,.92,.95),vt(-.9,7.1,0),.85,2,{big:2.7,turn:[.7,.3,0]}),"GPS"),L(B(fl(),vt(.27,.62,2.95),vt(2.2,7.6,1),1.42,3,{turn:[.6,.7,-.5],big:2.1}),"LoRa",1.5),L(B(ml(),vt(-.25,.62,2.95),vt(-3.6,5.9,0),1.08,4,{big:2.3,turn:[.6,.6,.2]}),"Video transmitter",1.6),L(B(gl(),vt(0,.565,5.02),vt(-3.2,2.965,6.62),.55,5,{turn:[.2,-.5,0],big:2}),"Camera",.7),L(x(vl(),vt(0,.48,3.75),vt(.4,-1.9,.3),0,0,{turn:[.1,.9,.1],big:1.5,show:{a:2.45,b:2.75,c:3,d:3.22,long:1.75,shelf:1,slot:0}}),"Battery",1.2);for(let D of[0,1])L(p.find(q=>q.inner===m[D][0].inner),"Motor",1);let I=[0,1,2,3,4,5,6,7].map(D=>{let q=yl(D+1);return q.traverse(ee=>{ee.castShadow=!1}),q.scale.setScalar(.42+.3*(D*.37%1)),a.add(q),q}),z=Ml(i),V=[["rover",xl(z),.5],["mini",z,-.55]].map(([D,q,ee])=>{let Me=new Ci().setFromObject(q),Se=Me.getCenter(vt(0,0,0)),Ue=Me.getSize(vt(0,0,0)).multiplyScalar(.5).toArray(),Ge=new gr;return q.position.sub(Se),Ge.add(q),a.add(Ge),{name:D,g:Ge,h:Ue,turned:ee}}),K={vayu:{on:0},rover:{on:0},mini:{on:0}},W={},$=zr==="vayu"?0:1,j=[[0,38,27,1],[.2,37,28,1],[.95,32,38,1],[1.25,28,42,1],[1.85,22,44,1],[2.4,6,46,1],[2.85,-24,34,1],[3.35,24,28,1.02],[3.75,40,14,1.06],[4.15,36,16,1.12],[4.7,6,62,1.75]],Y=(D,q)=>{let ee=0;for(;ee<D.length-2&&q>D[ee+1][0];)ee++;let Me=jt(Bt(q,D[ee][0],D[ee+1][0]));return D[ee].map((Se,Ue)=>rr(Se,D[ee+1][Ue],Me))},Re=[],Le=vt(0,.7,0),Q=vt(0,1,0),ne=Math.tan(Math.PI/12),ge=0,be=0,De=!1,ue=[],rt=[],mt=1,Ne=1,At=matchMedia("(max-aspect-ratio: 1/1), (max-width: 760px) and (min-height: 561px)"),oe=()=>{let D=mt*Ne;e.setPixelRatio(D),e.setSize(ge,be,!1),s.size(ge,be,D)},ce=()=>{ge=pt("stage").clientWidth,be=pt("stage").clientHeight,De=At.matches,n.aspect=ge/be,mt=Math.min(devicePixelRatio||1,1.75),oe();let D=pt("stage").inner,q=D.l,ee=ge-D.r,Me=D.t,Se=pt("trail").offsetTop-(De?30:34),Ue=P=>({right:P.offsetLeft+P.offsetWidth,top:P.offsetTop}),Ge=P=>{let X=Ue(ps[P]);return De?[q,ee,Me,X.top-14]:[X.right+14,ee,Me,Se]},gt=pt("hero").offsetTop+pt("hero").offsetHeight,je=De?[q,ee,gt+14,Se-6]:[ge*.25,ee,be*.13,Se],qe=[0,1,2,3].map(Ge),Et=([P,X,k,G],le,xe)=>Array.from({length:le*xe},(ye,Ce)=>({x:P+(X-P)*(Ce%le+.5)/le,y:k+(G-k)*(Math.floor(Ce/le)+.5)/xe,w:(X-P)/le,h:(G-k)/xe})),yt,Ye,xt=Ue(ps[2]).top-12;if(De){let P=qe[1][3]-Me,X=Math.min(P*.5,(ee-q)/3*2),k=Math.min(qe[2][3]-Me,1e4)*.44;yt=Et([q,ee,Me,Me+X],3,2),qe[1]=[q,ee,Me+X+4,qe[1][3]],Ye=Et([q,ee,Me,Me+k],2,1),qe[2]=[q,ee,Me+k+4,qe[2][3]]}else{let P=Math.min((Se-Me)*.34,(ee-q)/6*1.2);yt=Et([q,ee,Me,Me+P],6,1),qe[1][2]=Me+P+6,Ye=xt-Me>130?Et([q,Ue(ps[2]).right,Me,xt],2,1):Et([qe[2][0],ee,Me,Me+(Se-Me)*.4],2,1),xt-Me<=130&&(qe[2][2]=Me+(Se-Me)*.42)}rt=[yt,Ye],ue=[[0,...je],[.15,...je],[.6,...qe[0]],[1.2,...qe[0]],[1.55,...qe[1]],[2.3,...qe[1]],[2.62,...qe[2]],[3.1,...qe[2]],[3.4,...qe[3]],[4.7,...qe[3]]];for(let P of p)P.away.copy(P.out),De&&P.away.multiply(Be.set(.62,1.2,.8)),P.away.add(P.home);Re=p.flatMap(P=>{let X=P.away.clone().add(P.parent.position).add(P.middle).sub(Le).toArray();return[1,-1].map(k=>X.map(G=>G+k*P.reach))});let Vt=!De,Ot=pt("stage").getBoundingClientRect(),ur=P=>{let X=document.querySelector(`#choose [href="#${P}"] i`).getBoundingClientRect();return[X.left-Ot.left,X.right-Ot.left,X.top-Ot.top,X.bottom-Ot.top]},ir=Ue(pt("later")),er=Vt?[ir.right+24,ee,Me+10,be-D.b]:[q,ee,Me+44,ir.top-16],[cr,Mr,dr,pr]=er,S=dr+(pr-dr)*.52;W={nexus:{vayu:ur("vayu"),rover:ur("rover"),mini:ur("mini-rover")},rover:{rover:er},"mini-rover":{mini:er},together:{vayu:[cr,Mr,dr,S],rover:[cr,cr+(Mr-cr)*.6,S,pr],mini:[cr+(Mr-cr)*.64,Mr,S+(pr-S)*.2,pr]}};for(let P of R)P.e.textContent=ge<1e3&&{"Video transmitter":"VTX","Speed controllers":"ESCs","Flight controller":"Controller"}[P.text]||P.text;for(let P of R)P.w=P.e.offsetWidth/2,P.h=P.e.offsetHeight},he=p.filter(D=>D.show&&D.home.y<1&&D.o.parent===o&&!m.some(q=>q[0]===D)&&D.b<1&&D.home.z!==5.02&&D.home.z>0),de=vt(),we=new _r,Ie=vt(),Be=vt(),nt=vt(),it=vt(),ut=vt(),U=new wr,Dt=new _r,et=Math.PI/180;ce(),new ResizeObserver(()=>{ce(),at()}).observe(pt("stage")),pt("stage").addEventListener("laid",()=>{ce(),at()}),document.fonts.ready.then(ce);let Oe=scrollY/kl()*ms,me=0,_t=0,Xe=0,Ze=0,ct=0,A=0,b=0,H=!1,te=!1,Z=!0,_e=0,ve=.016,O=0,ae=D=>{let q=zr==="vayu"?ni(scrollY/kl())*ms:0,ee=D/1e3,Me=Math.abs(q-Oe)>4e-4||ct-_t<4.2||!te;if(Me&&(A=ee),ee-me<(Me?1/62:Oe>3.4?1/31:1/24.5)-.002)return;if(ee-A>(Br?.5:25)||!Z){H=!1,e.setAnimationLoop(null);return}let Se=Math.min(.4,ee-me);me=ee,ct+=Se,_t||=ct,Oe=Br?q:Oe+(q-Oe)*(1-Math.exp(-Se*8));let Ue=Br?0:1,Ge=Bt(Oe,.02,.4),gt=Br?1:Math.max(Ge,jt((ct-_t-.2)/2)),je=Br?1:Math.max(Ge,jt((ct-_t-.9)/1.7));Ae(Se);let qe=jt(Bt(Oe,3.55,3.85)),Et=jt(Bt(Oe,3.92,4.2)),yt=C(qe);se(qe,Et,Ue,Se),yt.away=jt(Bt(Oe,.25,.7))*(1-jt(Bt(Oe,2.45,2.8)));for(let Ye of p)Ye.show?fe(Ye,yt,Ue):re(Ye,yt,Ue),$&&(de.lerp(Ye.home,$),we.slerp(Ye.q1,$),Ye.o.scale.setScalar(rr(Ye.o.scale.x,1,$))),je<1&&(de.y=rr(ds+.4,de.y,Bl(ni(je*1.5-Ye.seed%5*.1))),Ye.o.scale.multiplyScalar(rr(.3,1,je))),Ye.o.position.copy(de),Ye.o.quaternion.copy(we);ke(yt,je,Ue),he.forEach(Ye=>{Ye.o.visible=Oe<3.52&&$<.98}),Pe(yt,Et,gt,Ge),Ee(yt.D),e.shadowMap.needsUpdate=Me||Oe>3.4||Se>.09||b++%3===0,ie(Me,ee),s.draw(a,n,11),We(je)},Ae=D=>{let q=Br?1:1-Math.exp(-D*5),ee=W[zr]||{},Me=zr==="vayu"?0:1;te=Math.abs($-Me)<.001,$=te?Me:rr($,Me,q);for(let[Se,Ue]of Object.entries(K)){let Ge=ee[Se]||(Se==="vayu"&&zr!=="vayu"?Object.values(ee)[0]:null),gt=ee[Se]||Se==="vayu"&&zr==="vayu"?1:0;Ge&&(Ue.box=Ue.box&&Ue.on>.02?Ue.box.map((je,qe)=>rr(je,Ge[qe],q)):Ge),Math.abs(Ue.on-gt)>.001||Ge&&Ge.some((je,qe)=>Math.abs(je-Ue.box[qe])>.5)?te=!1:Ue.on=gt,Ue.on=rr(Ue.on,gt,q)}o.visible=K.vayu.on>.01,o.scale.setScalar(Math.max(.01,K.vayu.on))},ke=({D,sx:q,sy:ee},Me,Se)=>{let Ue=D*.5,Ge=ne*Ue;for(let{name:gt,g:je,h:qe,turned:Et}of V){let{on:yt,box:Ye}=K[gt];if(je.visible=yt>.01&&Me>.02,!je.visible)continue;let xt=Et+Se*.16*Math.sin(ct*.5+Et*4),Vt=Math.abs(Math.cos(xt)),Ot=Math.abs(Math.sin(xt)),ur=qe[0]*Vt+qe[2]*Ot,ir=qe[1]*.92+(qe[0]*Ot+qe[2]*Vt)*.42,er=Math.min((Ye[1]-Ye[0])/ge*Ge*n.aspect/ur,(Ye[3]-Ye[2])/be*Ge/ir)*.92;je.position.copy(n.position).addScaledVector(ut,-Ue).addScaledVector(nt,((Ye[0]+Ye[1])/ge-1-q)*Ge*n.aspect).addScaledVector(it,(1-(Ye[2]+Ye[3])/be-ee)*Ge+Se*.02*Ge*Math.sin(ct*.9+Et)),je.quaternion.copy(n.quaternion).multiply(Dt.setFromEuler(U.set(.4,0,0))).multiply(we.setFromAxisAngle(Q,xt)),je.scale.setScalar(er*yt*Me)}},C=D=>{let q=Y(j,Oe),ee=Y(ue,Oe).slice(1),Me=K.vayu.box||ee,[Se,Ue,Ge,gt]=ee.map((S,P)=>rr(S,Me[P],$)),je=rr(q[1],34,$),qe=rr(q[2],26,$),Et=q[3],yt=je*et,Ye=qe*et,xt=Math.max($,jt(Bt(Oe,.3,1.1)));ut.set(Math.sin(yt)*Math.cos(Ye),Math.sin(Ye),Math.cos(yt)*Math.cos(Ye)),nt.set(Math.cos(yt),0,-Math.sin(yt)),it.crossVectors(ut,nt);let Vt={fwd:ut.toArray(),side:nt.toArray(),up:it.toArray()},Ot=(Ue-Se)/ge,ur=(gt-Ge)/be,ir=S=>{let P=S(Uc);if(xt===1)return P;let X=S(Re);return P.map((k,G)=>rr(X[G],k,xt))},er=ir(S=>[Dc(S,Vt,ne,n.aspect,Ot,ur)])[0]*Et,[cr,Mr]=ir(S=>El(S,Vt,ne,n.aspect,er)),dr=(Se+Ue)/ge-1-cr,pr=1-(Ge+gt)/be-Mr;return de.copy(Le),de.y+=D*2.2,n.position.copy(de).addScaledVector(ut,er),n.lookAt(de),n.setViewOffset(ge,be,-dr*ge/2,pr*be/2,ge,be),n.updateMatrixWorld(),{D:er,a:yt,el:qe,sx:dr,sy:pr}},se=(D,q,ee,Me)=>{let Se=ee*D,Ue=Me*ee*(26*Bt(Oe,3.45,3.65)+7*$);o.position.set(0,D*2.2+Se*.12*Math.sin(ct*1.7),0),o.rotation.set(q*.05+Se*.015*Math.sin(ct*1.1),0,Se*.03*Math.sin(ct*1.3)),w.forEach(gt=>{gt.rotation.x=q*Math.PI/2}),Xe+=Ue,Ze+=Ue*(1-q);let Ge=Oe>2.5&&Oe<3.4?ct*.9*ee*(1-Bt(Oe,3.2,3.4)):0;for(let[gt,je,,qe]of T)gt.rotation.y=qe?Xe*qe:Ze,je.rotation.y=gt.rotation.y+Ge},re=(D,q,ee)=>{let Me=Bl(Bt(Oe,D.a,D.b)),Se=1-ni(Me);de.lerpVectors(D.away,D.home,Me),we.slerpQuaternions(D.q0,D.q1,1-Se),D.o.scale.setScalar(rr(1,D.big,Se)),Se&&(D.a>1.2&&D.o.scale.multiplyScalar(1.001-q.away),de.y+=ee*Se*.1*Math.sin(ct*.9+D.seed),Dt.setFromEuler(U.set(ee*Se*.05*Math.sin(ct*.7+D.seed),ee*Se*.06*Math.sin(ct*.5+D.seed*2),0)),we.multiply(Dt))},fe=(D,{D:q,a:ee,el:Me,sx:Se,sy:Ue,away:Ge},gt)=>{let{a:je,b:qe,c:Et,d:yt,long:Ye,shelf:xt,slot:Vt}=D.show,Ot=jt(Bt(Oe,je,qe)),ur=Bl(Bt(Oe,Et,yt)),ir=ni(ur),er=Bt(Oe,je,yt),cr=D.b>2,Mr=q*.5,dr=ne*Mr,pr=rt[xt][Vt],S=Math.min(pr.w*.94,pr.h-30)/be*2*dr,P=S/Ye;Ie.copy(n.position).addScaledVector(ut,-Mr).addScaledVector(nt,(pr.x/ge*2-1-Se)*dr*n.aspect+(D.fan||0)*P*.34).addScaledVector(it,(1-(pr.y-13)/be*2-Ue)*dr),de.copy(D.away),de.y+=gt*(1-Ot)*.12*Math.sin(ct*.8+D.seed),we.copy(D.q0),cr?(Ie.addScaledVector(it,D===m[2][0]?P*(.06+.2*jt(Bt(Oe,2.72,2.9))*(1-jt(Bt(Oe,3.02,3.14)))):-P*.16),Dt.setFromEuler(U.set(0,ee+(er-.5)*1.5,0))):(we.multiply(Dt.setFromEuler(U.set(0,gt*(1-Ot)*.25*Math.sin(ct*.35+D.seed),0))),Dt.setFromEuler(U.set((Me+22)*et*.25+.42,ee+(er-.5)*1.5+(D.fan||0)*.06,0))),de.lerp(Ie,Ot).lerp(D.home,ur),de.y+=Math.sin(Math.PI*ir)*.7,we.slerp(Dt,Ot).slerp(D.q1,ir),D.o.scale.setScalar(rr(rr(D.big*(1.001-Ge),P,Ot),1,ir)),D.come=Ot*(1-ni(ur*2.5)),D.drop=S*.5},Pe=({D,a:q,el:ee},Me,Se,Ue)=>{let Ge=zl(Oe),gt=ai(Ge),je=h.uniforms,qe=c.material.uniforms,Et=Math.max(rr(52,110,jt(Bt(Oe,4.25,4.7))),D*1.55),yt=(xt,Vt)=>Br?1:Math.max(Ue,jt((ct-_t-xt)/Vt));je.uShift.value.set(gt,Ge),qe.uShift.value.set(gt,Ge),je.uFade.value=qe.uFade.value=Et,je.uTime.value=Br?0:ct,je.uYaw.value=q*.8,je.uStand.value=(90-ee*.5)*et,je.uMist.value=rr(.6,.48,$)*yt(2.6,1.4)*(1-jt(Bt(Oe,.05,.55)))+.46*jt(Bt(Oe,1.3,1.7))*(1-jt(Bt(Oe,3.2,3.6))),je.uUp.value=yt(1.9,1.1),je.uFold.value=(1-Se)*1.32,qe.uGo.value=Se<1?-99:Ge+1.4+Me*2,h.sheets.forEach(xt=>{xt.visible=xt.userData.ready&&Ge+Et>xt.userData.from&&Ge-Et<xt.userData.to});let Ye=jt(Bt(Oe,3.5,3.8))*(1-jt(Bt(Oe,4.35,4.5)));I.forEach((xt,Vt)=>{if(xt.visible=Ye>0,xt.scale.setScalar((.42+.3*(Vt*.37%1))*Ye||1),xt.position.set((Vt%2?1:-1)*(9+Vt*3.1%9),[-3.5,1,-4.5,4][Vt%4],12-(Vt*9.7+(Oe-3.7)*60+(Br?0:ct*2.4))%78),!Ye)return;let{l:Ot,r:ur,t:ir,b:er}=pt("stage").inner;Be.copy(xt.position).project(n);let cr=(Be.x+1)/2*ge,Mr=(1-Be.y)/2*be,dr=2.6/n.position.distanceTo(xt.position)/ne*be/2;xt.scale.multiplyScalar(Math.max(.001,jt(Bt(Math.min(cr-Ot,ge-ur-cr,Mr-ir,be-er-Mr),dr*.4,dr*1.3))))})},Ee=D=>{let q=Math.min(34,D*.62),ee=l.shadow.camera;Math.abs(ee.right-q)<.3||(ee.left=ee.bottom=-q,ee.right=ee.top=q,ee.near=1,ee.far=70,ee.updateProjectionMatrix())},ie=(D,q)=>{D&&_e&&(ve=rr(ve,Math.min(.06,q-_e),.1)),_e=D?q:0,D&&ve>.024&&Ne>.6&&q-O>.6&&(Ne*=.8,O=q,oe()),!D&&Ne<1&&q-A>.25&&(Ne=1,ve=.016,oe())},We=D=>{let q=1-Bt(Oe,.06,.3),ee=ni(D*4-3)*(1-Bt(Oe,.04,.2))*ni(1-$*5);pt("hero").style.opacity=q,pt("hero").style.visibility=q?"visible":"hidden";let Me=Ra.findLastIndex(Se=>Oe>Se.t-.47);ps.forEach((Se,Ue)=>Se.classList.toggle("on",Math.abs(Oe-Ra[Ue].t)<.47||Ue===3&&Oe>3.6)),Zc.forEach((Se,Ue)=>{Se.classList.toggle("been",Ue<=Me),Ue===Me?Se.setAttribute("aria-current","step"):Se.removeAttribute("aria-current")});for(let{it:Se,e:Ue,dy:Ge,w:gt,h:je}of R){let qe=Se.show&&Se.come>.9?(Se.come-.9)*10:0,Et=Math.max(ee,qe);if(Ue.style.opacity=Et,Ue.style.visibility=Et?"visible":"hidden",Et){let{l:yt,r:Ye,t:xt,b:Vt}=pt("stage").inner;Se.o.getWorldPosition(de),de.addScaledVector(it,qe?-Se.drop:-Ge*(De?1.2:1)).project(n),Ue.style.transform=`translate(${Math.max(yt,Math.min(ge-Ye-2*gt,(de.x+1)/2*ge-gt))}px,${Math.max(xt,Math.min(be-Vt-je,(1-de.y)/2*be))}px)`}}},at=()=>{A=performance.now()/1e3,!H&&Z&&(H=!0,me=A-.03,e.setAnimationLoop(ae))};for(let D of["scroll","pointermove","pointerdown","keydown","resize","focus"])addEventListener(D,at,{passive:!0});new IntersectionObserver(([D])=>{Z=D.isIntersecting,Z&&at()}).observe(pt("stage"));let Ve=new IntersectionObserver(D=>D.forEach(({target:q,isIntersecting:ee})=>{ee&&(Ve.unobserve(q),q.prepend(Pl(q.dataset.art,360)))}),{rootMargin:"900px"});document.querySelectorAll("[data-art]").forEach(D=>Ve.observe(D)),addEventListener("hashchange",()=>{$c(),ce(),at()}),at(),pt("wait").remove()}
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
