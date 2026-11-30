(()=>{var Xs=["\u767D\u7403","\u7EA2\u7403","\u9EC4\u7403","\u7EFF\u7403","\u68D5\u7403","\u84DD\u7403","\u7C89\u7403","\u9ED1\u7403"],ji={0:[-1.235,-.126],2:[-1.09,-.29],3:[-1.09,.29],4:[-1.09,0],5:[0,0],6:[.86,0],7:[1.46,0]},eu=[-1.8,0,1.8].flatMap(i=>[-.9,.9].map(t=>[i,t]));function io(){let i=Object.entries(ji).map(([t,[e,n]])=>Hl(+t,e,n));for(let t=0;t<5;t++)for(let e=0;e<=t;e++)i.push(Hl(1,.928+t*.029*1.747,(e-t/2)*.029*2.018));return i}function Hl(i,t,e){return{v:i,x:t,y:e,vx:0,vy:0,inPlay:!0}}function Wl(i,t,e,n){let s=!1;for(let r of i){if(!r.inPlay||!r.vx&&!r.vy)continue;let a=Math.hypot(r.vx,r.vy),o=Math.max(0,a-.3*t)/a;if(r.vx*=o,r.vy*=o,r.x+=r.vx*t,r.y+=r.vy*t,eu.find(([f,h])=>Math.hypot(r.x-f,r.y-h)<.072)||Math.abs(r.x)>1.785+.085||Math.abs(r.y)>.881+.085){r.inPlay=!1,r.vx=r.vy=0,e.potted.push(r),n?.("pocket",a);continue}let c=Math.abs(r.x)<.068||Math.abs(r.x)>1.785-.076,u=Math.abs(r.y)>.881-.074;!c&&Math.abs(r.y)>.881-.029&&r.vy*r.y>0&&(r.y=Math.sign(r.y)*(.881-.029),r.vy*=-.81,n?.("rail",a)),!u&&Math.abs(r.x)>1.785-.029&&r.vx*r.x>0&&(r.x=Math.sign(r.x)*(1.785-.029),r.vx*=-.81,n?.("rail",a)),(r.vx||r.vy)&&(s=!0)}for(let r=0;r<i.length;r++){let a=i[r];if(a.inPlay)for(let o=r+1;o<i.length;o++){let l=i[o];if(!l.inPlay)continue;let c=l.x-a.x,u=l.y-a.y,f=Math.hypot(c,u);if(f>=2*.029||f<1e-9)continue;let h=c/f,p=u/f,_=(2*.029-f)/2;a.x-=h*_,a.y-=p*_,l.x+=h*_,l.y+=p*_;let y=((a.vx-l.vx)*h+(a.vy-l.vy)*p)*.975;y<=0||(a.vx-=y*h,a.vy-=y*p,l.vx+=y*h,l.vy+=y*p,e.first===null&&(a.v===0||l.v===0)&&(e.first=(a.v===0?l:a).v),n?.("click",y),s=!0)}}return s}function no(i,t){let e=(r,a)=>t.every(o=>!o.inPlay||o===i||Math.hypot(r-o.x,a-o.y)>.058100000000000006),s=(i.v===0?[ji[0]]:[ji[i.v],...[7,6,5,4,3,2].map(r=>ji[r])]).find(([r,a])=>e(r,a));if(!s&&i.v===0){for(let r=-1.09;r>=-1.37&&!s;r-=.012)for(let a=-.28;a<=.28;a+=.012)if(Math.hypot(r+1.09,a)<=.29&&e(r,a)){s=[r,a];break}}if(!s)for(let r of[1,-1]){for(let a=ji[i.v][0];Math.abs(a)<1.785-.029;a+=r*.003)if(e(a,0)){s=[a,0];break}if(s)break}s&&([i.x,i.y]=s,i.vx=i.vy=0,i.inPlay=!0)}function Xl(i,t,e){let{potted:n,first:s}=e,r=i.on,a=r==="colour"?s>=2?s:2:r,l=(r==="colour"?s===null||s<2:s!==r)||n.some(_=>_.v!==a)||a>1&&n.length>1,c=l?Math.max(4,a,s||0,...n.map(_=>_.v)):n.reduce((_,y)=>_+y.v,0),u=i.turn,f=1-u;i.scores[l?f:u]+=c;let h=t.some(_=>_.v===1&&_.inPlay);for(let _ of n)(!_.v||_.v>1&&(l||r===1||r==="colour"))&&no(_,t);let p=!1;if(typeof r=="number"&&r===7&&(l||c))if(i.scores[0]===i.scores[1]){let _=t.find(y=>y.v===7);_.inPlay=!1,no(_,t),no(t[0],t),i.turn=f}else p=!0;else r===1?i.on=!l&&c?"colour":h?1:2:r==="colour"?i.on=h?1:2:!l&&c&&(i.on=r+1),(l||!c)&&(i.turn=f);return{foul:l,points:c,end:p,player:u}}var gc=0,ko=1,_c=2;var Ps=1,xc=2,qi=3,Pn=0,Ne=1,Je=2,_n=0,ui=1,Go=2,Ho=3,Wo=4,vc=5;var qn=100,yc=101,Mc=102,Sc=103,bc=104,Tc=200,Ac=201,Ec=202,wc=203,mr=204,gr=205,Cc=206,Rc=207,Pc=208,Ic=209,Lc=210,Dc=211,Nc=212,Uc=213,Fc=214,_r=0,xr=1,vr=2,di=3,yr=4,Mr=5,Sr=6,br=7,Xo=0,Oc=1,Bc=2,rn=0,qo=1,Yo=2,Zo=3,$o=4,Jo=5,Ko=6,Qo=7;var jo=300,jn=301,mi=302,Jr=303,Kr=304,Is=306,Tr=1e3,fn=1001,Ar=1002,Me=1003,zc=1004;var Ls=1005;var be=1006,Qr=1007;var ti=1008;var Be=1009,tl=1010,el=1011,Yi=1012,jr=1013,an=1014,on=1015,xn=1016,ta=1017,ea=1018,Zi=1020,nl=35902,il=35899,sl=1021,rl=1022,Ke=1023,pn=1026,ei=1027,al=1028,na=1029,ni=1030,ia=1031;var sa=1033,Ds=33776,Ns=33777,Us=33778,Fs=33779,ra=35840,aa=35841,oa=35842,la=35843,ca=36196,ha=37492,ua=37496,da=37488,fa=37489,Os=37490,pa=37491,ma=37808,ga=37809,_a=37810,xa=37811,va=37812,ya=37813,Ma=37814,Sa=37815,ba=37816,Ta=37817,Aa=37818,Ea=37819,wa=37820,Ca=37821,Ra=36492,Pa=36494,Ia=36495,La=36283,Da=36284,Bs=36285,Na=36286;var as=2300,Er=2301,pr=2302,Po=2303,Io=2400,Lo=2401,Do=2402;var Vc=3200;var Ua=0,kc=1,Nn="",Ge="srgb",os="srgb-linear",ls="linear",$t="srgb";var ci=7680;var No=519,Gc=512,Hc=513,Wc=514,Fa=515,Xc=516,qc=517,Oa=518,Yc=519,Uo=35044;var ol="300 es",sn=2e3,Bi=2001;function nu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function iu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function cs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zc(){let i=cs("canvas");return i.style.display="block",i}var ql={},zi=null;function ll(...i){let t="THREE."+i.shift();zi?zi("log",t,...i):console.log(t,...i)}function $c(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Rt(...i){i=$c(i);let t="THREE."+i.shift();if(zi)zi("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function It(...i){i=$c(i);let t="THREE."+i.shift();if(zi)zi("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function hi(...i){let t=i.join(" ");t in ql||(ql[t]=!0,Rt(...i))}function Jc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Kc={[_r]:xr,[vr]:Sr,[yr]:br,[di]:Mr,[xr]:_r,[Sr]:vr,[br]:yr,[Mr]:di},mn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var so=Math.PI/180,wr=180/Math.PI;function zs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ee[i&255]+Ee[i>>8&255]+Ee[i>>16&255]+Ee[i>>24&255]+"-"+Ee[t&255]+Ee[t>>8&255]+"-"+Ee[t>>16&15|64]+Ee[t>>24&255]+"-"+Ee[e&63|128]+Ee[e>>8&255]+"-"+Ee[e>>16&255]+Ee[e>>24&255]+Ee[n&255]+Ee[n>>8&255]+Ee[n>>16&255]+Ee[n>>24&255]).toLowerCase()}function Xt(i,t,e){return Math.max(t,Math.min(e,i))}function su(i,t){return(i%t+t)%t}function ro(i,t,e){return(1-e)*i+e*t}function ts(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Oe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Vt=class i{static{i.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],p=r[a+1],_=r[a+2],y=r[a+3];if(f!==y||l!==h||c!==p||u!==_){let m=l*h+c*p+u*_+f*y;m<0&&(h=-h,p=-p,_=-_,y=-y,m=-m);let d=1-o;if(m<.9995){let E=Math.acos(m),C=Math.sin(E);d=Math.sin(d*E)/C,o=Math.sin(o*E)/C,l=l*d+h*o,c=c*d+p*o,u=u*d+_*o,f=f*d+y*o}else{l=l*d+h*o,c=c*d+p*o,u=u*d+_*o,f=f*d+y*o;let E=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=E,c*=E,u*=E,f*=E}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],h=r[a+1],p=r[a+2],_=r[a+3];return t[e]=o*_+u*f+l*p-c*h,t[e+1]=l*_+u*h+c*f-o*p,t[e+2]=c*_+u*p+o*h-l*f,t[e+3]=u*_-o*f-l*h-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),h=l(n/2),p=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*p*_,this._y=c*p*f-h*u*_,this._z=c*u*_+h*p*f,this._w=c*u*f-h*p*_;break;case"YXZ":this._x=h*u*f+c*p*_,this._y=c*p*f-h*u*_,this._z=c*u*_-h*p*f,this._w=c*u*f+h*p*_;break;case"ZXY":this._x=h*u*f-c*p*_,this._y=c*p*f+h*u*_,this._z=c*u*_+h*p*f,this._w=c*u*f-h*p*_;break;case"ZYX":this._x=h*u*f-c*p*_,this._y=c*p*f+h*u*_,this._z=c*u*_-h*p*f,this._w=c*u*f+h*p*_;break;case"YZX":this._x=h*u*f+c*p*_,this._y=c*p*f+h*u*_,this._z=c*u*_-h*p*f,this._w=c*u*f-h*p*_;break;case"XZY":this._x=h*u*f-c*p*_,this._y=c*p*f-h*u*_,this._z=c*u*_+h*p*f,this._w=c*u*f+h*p*_;break;default:Rt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=n+o+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{static{i.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ao.copy(this).projectOnVector(t),this.sub(ao)}reflect(t){return this.sub(ao.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ao=new F,Yl=new gn,Dt=class i{static{i.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],p=n[5],_=n[8],y=s[0],m=s[3],d=s[6],E=s[1],C=s[4],M=s[7],A=s[2],S=s[5],w=s[8];return r[0]=a*y+o*E+l*A,r[3]=a*m+o*C+l*S,r[6]=a*d+o*M+l*w,r[1]=c*y+u*E+f*A,r[4]=c*m+u*C+f*S,r[7]=c*d+u*M+f*w,r[2]=h*y+p*E+_*A,r[5]=h*m+p*C+_*S,r[8]=h*d+p*M+_*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,h=o*l-u*r,p=c*r-a*l,_=e*f+n*h+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return t[0]=f*y,t[1]=(s*c-u*n)*y,t[2]=(o*n-s*a)*y,t[3]=h*y,t[4]=(u*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=p*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(oo.makeScale(t,e)),this}rotate(t){return hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(oo.makeRotation(-t)),this}translate(t,e){return hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(oo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},oo=new Dt,Zl=new Dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$l=new Dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ru(){let i={enabled:!0,workingColorSpace:os,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===$t&&(s.r=Rn(s.r),s.g=Rn(s.g),s.b=Rn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===$t&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Nn?ls:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return hi("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return hi("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[os]:{primaries:t,whitePoint:n,transfer:ls,toXYZ:Zl,fromXYZ:$l,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:n,transfer:$t,toXYZ:Zl,fromXYZ:$l,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),i}var Ht=ru();function Rn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Oi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ai,Cr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ai===void 0&&(Ai=cs("canvas")),Ai.width=t.width,Ai.height=t.height;let s=Ai.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ai}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=cs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Rn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Rn(e[n]/255)*255):e[n]=Rn(e[n]);return{data:e,width:t.width,height:t.height}}else return Rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},au=0,Vi=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:au++}),this.uuid=zs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(lo(s[a].image)):r.push(lo(s[a]))}else r=lo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function lo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Cr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Rt("Texture: Unable to serialize Texture."),{})}var ou=0,co=new F,Le=class i extends mn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=fn,s=fn,r=be,a=ti,o=Ke,l=Be,c=i.DEFAULT_ANISOTROPY,u=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=zs(),this.name="",this.source=new Vi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(co).x}get height(){return this.source.getSize(co).y}get depth(){return this.source.getSize(co).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Rt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Rt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Tr:t.x=t.x-Math.floor(t.x);break;case fn:t.x=t.x<0?0:1;break;case Ar:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Tr:t.y=t.y-Math.floor(t.y);break;case fn:t.y=t.y<0?0:1;break;case Ar:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Le.DEFAULT_IMAGE=null;Le.DEFAULT_MAPPING=jo;Le.DEFAULT_ANISOTROPY=1;var ae=class i{static{i.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],_=l[9],y=l[2],m=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-y)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+y)<.1&&Math.abs(_+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(c+1)/2,M=(p+1)/2,A=(d+1)/2,S=(u+h)/4,w=(f+y)/4,x=(_+m)/4;return C>M&&C>A?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=S/n,r=w/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=x/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=w/r,s=x/r),this.set(n,s,r,e),this}let E=Math.sqrt((m-_)*(m-_)+(f-y)*(f-y)+(h-u)*(h-u));return Math.abs(E)<.001&&(E=1),this.x=(m-_)/E,this.y=(f-y)/E,this.z=(h-u)/E,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rr=class extends mn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:be,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new Le(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:be,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vi(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},We=class extends Rr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},hs=class extends Le{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Me,this.minFilter=Me,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pr=class extends Le{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Me,this.minFilter=Me,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var re=class i{static{i.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,u,f,h,p,_,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,f,h,p,_,y,m)}set(t,e,n,s,r,a,o,l,c,u,f,h,p,_,y,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=_,d[11]=y,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ei.setFromMatrixColumn(t,0).length(),r=1/Ei.setFromMatrixColumn(t,1).length(),a=1/Ei.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=a*u,p=a*f,_=o*u,y=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=p+_*c,e[5]=h-y*c,e[9]=-o*l,e[2]=y-h*c,e[6]=_+p*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,p=l*f,_=c*u,y=c*f;e[0]=h+y*o,e[4]=_*o-p,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=p*o-_,e[6]=y+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,p=l*f,_=c*u,y=c*f;e[0]=h-y*o,e[4]=-a*f,e[8]=_+p*o,e[1]=p+_*o,e[5]=a*u,e[9]=y-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,p=a*f,_=o*u,y=o*f;e[0]=l*u,e[4]=_*c-p,e[8]=h*c+y,e[1]=l*f,e[5]=y*c+h,e[9]=p*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,p=a*c,_=o*l,y=o*c;e[0]=l*u,e[4]=y-h*f,e[8]=_*f+p,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*f+_,e[10]=h-y*f}else if(t.order==="XZY"){let h=a*l,p=a*c,_=o*l,y=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+y,e[5]=a*u,e[9]=p*f-_,e[2]=_*f-p,e[6]=o*u,e[10]=y*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lu,t,cu)}lookAt(t,e,n){let s=this.elements;return Ve.subVectors(t,e),Ve.lengthSq()===0&&(Ve.z=1),Ve.normalize(),zn.crossVectors(n,Ve),zn.lengthSq()===0&&(Math.abs(n.z)===1?Ve.x+=1e-4:Ve.z+=1e-4,Ve.normalize(),zn.crossVectors(n,Ve)),zn.normalize(),qs.crossVectors(Ve,zn),s[0]=zn.x,s[4]=qs.x,s[8]=Ve.x,s[1]=zn.y,s[5]=qs.y,s[9]=Ve.y,s[2]=zn.z,s[6]=qs.z,s[10]=Ve.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],p=n[13],_=n[2],y=n[6],m=n[10],d=n[14],E=n[3],C=n[7],M=n[11],A=n[15],S=s[0],w=s[4],x=s[8],T=s[12],R=s[1],P=s[5],N=s[9],W=s[13],X=s[2],B=s[6],O=s[10],k=s[14],Y=s[3],tt=s[7],et=s[11],it=s[15];return r[0]=a*S+o*R+l*X+c*Y,r[4]=a*w+o*P+l*B+c*tt,r[8]=a*x+o*N+l*O+c*et,r[12]=a*T+o*W+l*k+c*it,r[1]=u*S+f*R+h*X+p*Y,r[5]=u*w+f*P+h*B+p*tt,r[9]=u*x+f*N+h*O+p*et,r[13]=u*T+f*W+h*k+p*it,r[2]=_*S+y*R+m*X+d*Y,r[6]=_*w+y*P+m*B+d*tt,r[10]=_*x+y*N+m*O+d*et,r[14]=_*T+y*W+m*k+d*it,r[3]=E*S+C*R+M*X+A*Y,r[7]=E*w+C*P+M*B+A*tt,r[11]=E*x+C*N+M*O+A*et,r[15]=E*T+C*W+M*k+A*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],p=t[14],_=t[3],y=t[7],m=t[11],d=t[15],E=l*p-c*h,C=o*p-c*f,M=o*h-l*f,A=a*p-c*u,S=a*h-l*u,w=a*f-o*u;return e*(y*E-m*C+d*M)-n*(_*E-m*A+d*S)+s*(_*C-y*A+d*w)-r*(_*M-y*S+m*w)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],p=t[11],_=t[12],y=t[13],m=t[14],d=t[15],E=e*o-n*a,C=e*l-s*a,M=e*c-r*a,A=n*l-s*o,S=n*c-r*o,w=s*c-r*l,x=u*y-f*_,T=u*m-h*_,R=u*d-p*_,P=f*m-h*y,N=f*d-p*y,W=h*d-p*m,X=E*W-C*N+M*P+A*R-S*T+w*x;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/X;return t[0]=(o*W-l*N+c*P)*B,t[1]=(s*N-n*W-r*P)*B,t[2]=(y*w-m*S+d*A)*B,t[3]=(h*S-f*w-p*A)*B,t[4]=(l*R-a*W-c*T)*B,t[5]=(e*W-s*R+r*T)*B,t[6]=(m*M-_*w-d*C)*B,t[7]=(u*w-h*M+p*C)*B,t[8]=(a*N-o*R+c*x)*B,t[9]=(n*R-e*N-r*x)*B,t[10]=(_*S-y*M+d*E)*B,t[11]=(f*M-u*S-p*E)*B,t[12]=(o*T-a*P-l*x)*B,t[13]=(e*P-n*T+s*x)*B,t[14]=(y*C-_*A-m*E)*B,t[15]=(u*A-f*C+h*E)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,h=r*c,p=r*u,_=r*f,y=a*u,m=a*f,d=o*f,E=l*c,C=l*u,M=l*f,A=n.x,S=n.y,w=n.z;return s[0]=(1-(y+d))*A,s[1]=(p+M)*A,s[2]=(_-C)*A,s[3]=0,s[4]=(p-M)*S,s[5]=(1-(h+d))*S,s[6]=(m+E)*S,s[7]=0,s[8]=(_+C)*w,s[9]=(m-E)*w,s[10]=(1-(h+y))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ei.set(s[0],s[1],s[2]).length(),o=Ei.set(s[4],s[5],s[6]).length(),l=Ei.set(s[8],s[9],s[10]).length();r<0&&(a=-a),tn.copy(this);let c=1/a,u=1/o,f=1/l;return tn.elements[0]*=c,tn.elements[1]*=c,tn.elements[2]*=c,tn.elements[4]*=u,tn.elements[5]*=u,tn.elements[6]*=u,tn.elements[8]*=f,tn.elements[9]*=f,tn.elements[10]*=f,e.setFromRotationMatrix(tn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=sn,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(n-s),h=(e+t)/(e-t),p=(n+s)/(n-s),_,y;if(l)_=r/(a-r),y=a*r/(a-r);else if(o===sn)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Bi)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=sn,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-s),h=-(e+t)/(e-t),p=-(n+s)/(n-s),_,y;if(l)_=1/(a-r),y=a/(a-r);else if(o===sn)_=-2/(a-r),y=-(a+r)/(a-r);else if(o===Bi)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ei=new F,tn=new re,lu=new F(0,0,0),cu=new F(1,1,1),zn=new F,qs=new F,Ve=new F,Jl=new re,Kl=new gn,In=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Jl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kl.setFromEuler(this),this.setFromQuaternion(Kl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var ki=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hu=0,Ql=new F,wi=new gn,bn=new re,Ys=new F,es=new F,uu=new F,du=new gn,jl=new F(1,0,0),tc=new F(0,1,0),ec=new F(0,0,1),nc={type:"added"},fu={type:"removed"},Ci={type:"childadded",child:null},ho={type:"childremoved",child:null},Re=class i extends mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new In,n=new gn,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Dt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ki,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wi.setFromAxisAngle(t,e),this.quaternion.multiply(wi),this}rotateOnWorldAxis(t,e){return wi.setFromAxisAngle(t,e),this.quaternion.premultiply(wi),this}rotateX(t){return this.rotateOnAxis(jl,t)}rotateY(t){return this.rotateOnAxis(tc,t)}rotateZ(t){return this.rotateOnAxis(ec,t)}translateOnAxis(t,e){return Ql.copy(t).applyQuaternion(this.quaternion),this.position.add(Ql.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jl,t)}translateY(t){return this.translateOnAxis(tc,t)}translateZ(t){return this.translateOnAxis(ec,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ys.copy(t):Ys.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(es,Ys,this.up):bn.lookAt(Ys,es,this.up),this.quaternion.setFromRotationMatrix(bn),s&&(bn.extractRotation(s.matrixWorld),wi.setFromRotationMatrix(bn),this.quaternion.premultiply(wi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(It("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nc),Ci.child=t,this.dispatchEvent(Ci),Ci.child=null):It("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fu),ho.child=t,this.dispatchEvent(ho),ho.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nc),Ci.child=t,this.dispatchEvent(Ci),Ci.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,t,uu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,du,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),h=a(t.skeletons),p=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Re.DEFAULT_UP=new F(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Cn=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},pu={type:"move"},Gi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),d=this._getHandJoint(c,y);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,_=.005;c.inputState.pinching&&h>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Cn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Qc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},Zs={h:0,s:0,l:0};function uo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ht.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ht.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ht.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ht.workingColorSpace){if(t=su(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=uo(a,r,t+1/3),this.g=uo(a,r,t),this.b=uo(a,r,t-1/3)}return Ht.colorSpaceToWorking(this,s),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&Rt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Rt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Rt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let n=Qc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Rt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Rn(t.r),this.g=Rn(t.g),this.b=Rn(t.b),this}copyLinearToSRGB(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return Ht.workingToColorSpace(we.copy(this),t),Math.round(Xt(we.r*255,0,255))*65536+Math.round(Xt(we.g*255,0,255))*256+Math.round(Xt(we.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ht.workingColorSpace){Ht.workingToColorSpace(we.copy(this),e);let n=we.r,s=we.g,r=we.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Ht.workingColorSpace){return Ht.workingToColorSpace(we.copy(this),e),t.r=we.r,t.g=we.g,t.b=we.b,t}getStyle(t=Ge){Ht.workingToColorSpace(we.copy(this),t);let e=we.r,n=we.g,s=we.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Vn),this.setHSL(Vn.h+t,Vn.s+e,Vn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vn),t.getHSL(Zs);let n=ro(Vn.h,Zs.h,e),s=ro(Vn.s,Zs.s,e),r=ro(Vn.l,Zs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},we=new Ot;Ot.NAMES=Qc;var us=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},en=new F,Tn=new F,fo=new F,An=new F,Ri=new F,Pi=new F,ic=new F,po=new F,mo=new F,go=new F,_o=new ae,xo=new ae,vo=new ae,Xn=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),en.subVectors(t,e),s.cross(en);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){en.subVectors(s,e),Tn.subVectors(n,e),fo.subVectors(t,e);let a=en.dot(en),o=en.dot(Tn),l=en.dot(fo),c=Tn.dot(Tn),u=Tn.dot(fo),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,p=(c*l-o*u)*h,_=(a*u-o*l)*h;return r.set(1-p-_,_,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,An.x),l.addScaledVector(a,An.y),l.addScaledVector(o,An.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return _o.setScalar(0),xo.setScalar(0),vo.setScalar(0),_o.fromBufferAttribute(t,e),xo.fromBufferAttribute(t,n),vo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(_o,r.x),a.addScaledVector(xo,r.y),a.addScaledVector(vo,r.z),a}static isFrontFacing(t,e,n,s){return en.subVectors(n,e),Tn.subVectors(t,e),en.cross(Tn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return en.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),en.cross(Tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ri.subVectors(s,n),Pi.subVectors(r,n),po.subVectors(t,n);let l=Ri.dot(po),c=Pi.dot(po);if(l<=0&&c<=0)return e.copy(n);mo.subVectors(t,s);let u=Ri.dot(mo),f=Pi.dot(mo);if(u>=0&&f<=u)return e.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(Ri,a);go.subVectors(t,r);let p=Ri.dot(go),_=Pi.dot(go);if(_>=0&&p<=_)return e.copy(r);let y=p*c-l*_;if(y<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Pi,o);let m=u*_-p*f;if(m<=0&&f-u>=0&&p-_>=0)return ic.subVectors(r,s),o=(f-u)/(f-u+(p-_)),e.copy(s).addScaledVector(ic,o);let d=1/(m+y+h);return a=y*d,o=h*d,e.copy(n).addScaledVector(Ri,a).addScaledVector(Pi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,nn):nn.fromBufferAttribute(r,a),nn.applyMatrix4(t.matrixWorld),this.expandByPoint(nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$s.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$s.copy(n.boundingBox)),$s.applyMatrix4(t.matrixWorld),this.union($s)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,nn),nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ns),Js.subVectors(this.max,ns),Ii.subVectors(t.a,ns),Li.subVectors(t.b,ns),Di.subVectors(t.c,ns),kn.subVectors(Li,Ii),Gn.subVectors(Di,Li),ri.subVectors(Ii,Di);let e=[0,-kn.z,kn.y,0,-Gn.z,Gn.y,0,-ri.z,ri.y,kn.z,0,-kn.x,Gn.z,0,-Gn.x,ri.z,0,-ri.x,-kn.y,kn.x,0,-Gn.y,Gn.x,0,-ri.y,ri.x,0];return!yo(e,Ii,Li,Di,Js)||(e=[1,0,0,0,1,0,0,0,1],!yo(e,Ii,Li,Di,Js))?!1:(Ks.crossVectors(kn,Gn),e=[Ks.x,Ks.y,Ks.z],yo(e,Ii,Li,Di,Js))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(En),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},En=[new F,new F,new F,new F,new F,new F,new F,new F],nn=new F,$s=new Yn,Ii=new F,Li=new F,Di=new F,kn=new F,Gn=new F,ri=new F,ns=new F,Js=new F,Ks=new F,ai=new F;function yo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ai.fromArray(i,r);let o=s.x*Math.abs(ai.x)+s.y*Math.abs(ai.y)+s.z*Math.abs(ai.z),l=t.dot(ai),c=e.dot(ai),u=n.dot(ai);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var ge=new F,Qs=new Vt,mu=0,He=class extends mn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Uo,this.updateRanges=[],this.gpuType=on,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qs.fromBufferAttribute(this,e),Qs.applyMatrix3(t),this.setXY(e,Qs.x,Qs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix3(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix4(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyNormalMatrix(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.transformDirection(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ts(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ts(e,this.array)),e}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ts(e,this.array)),e}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ts(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ts(e,this.array)),e}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array),r=Oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Uo&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}};var ds=class extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var fs=class extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var de=class extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}},gu=new Yn,is=new F,Mo=new F,fi=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):gu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;is.subVectors(t,this.center);let e=is.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(is,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(is.copy(t.center).add(Mo)),this.expandByPoint(is.copy(t.center).sub(Mo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},_u=0,Ze=new re,So=new Re,Ni=new F,ke=new Yn,ss=new Yn,ye=new F,Pe=class i extends mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nu(t)?fs:ds)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Dt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ze.makeRotationFromQuaternion(t),this.applyMatrix4(Ze),this}rotateX(t){return Ze.makeRotationX(t),this.applyMatrix4(Ze),this}rotateY(t){return Ze.makeRotationY(t),this.applyMatrix4(Ze),this}rotateZ(t){return Ze.makeRotationZ(t),this.applyMatrix4(Ze),this}translate(t,e,n){return Ze.makeTranslation(t,e,n),this.applyMatrix4(Ze),this}scale(t,e,n){return Ze.makeScale(t,e,n),this.applyMatrix4(Ze),this}lookAt(t){return So.lookAt(t),So.updateMatrix(),this.applyMatrix4(So.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ni).negate(),this.translate(Ni.x,Ni.y,Ni.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new de(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){It("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ke.setFromBufferAttribute(r),this.morphTargetsRelative?(ye.addVectors(this.boundingBox.min,ke.min),this.boundingBox.expandByPoint(ye),ye.addVectors(this.boundingBox.max,ke.max),this.boundingBox.expandByPoint(ye)):(this.boundingBox.expandByPoint(ke.min),this.boundingBox.expandByPoint(ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&It('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){It("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(ke.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ss.setFromBufferAttribute(o),this.morphTargetsRelative?(ye.addVectors(ke.min,ss.min),ke.expandByPoint(ye),ye.addVectors(ke.max,ss.max),ke.expandByPoint(ye)):(ke.expandByPoint(ss.min),ke.expandByPoint(ss.max))}ke.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ye.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ye));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ye.fromBufferAttribute(o,c),l&&(Ni.fromBufferAttribute(t,c),ye.add(Ni)),s=Math.max(s,n.distanceToSquared(ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&It('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){It("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new He(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let x=0;x<n.count;x++)o[x]=new F,l[x]=new F;let c=new F,u=new F,f=new F,h=new Vt,p=new Vt,_=new Vt,y=new F,m=new F;function d(x,T,R){c.fromBufferAttribute(n,x),u.fromBufferAttribute(n,T),f.fromBufferAttribute(n,R),h.fromBufferAttribute(r,x),p.fromBufferAttribute(r,T),_.fromBufferAttribute(r,R),u.sub(c),f.sub(c),p.sub(h),_.sub(h);let P=1/(p.x*_.y-_.x*p.y);isFinite(P)&&(y.copy(u).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(P),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(P),o[x].add(y),o[T].add(y),o[R].add(y),l[x].add(m),l[T].add(m),l[R].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let x=0,T=E.length;x<T;++x){let R=E[x],P=R.start,N=R.count;for(let W=P,X=P+N;W<X;W+=3)d(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let C=new F,M=new F,A=new F,S=new F;function w(x){A.fromBufferAttribute(s,x),S.copy(A);let T=o[x];C.copy(T),C.sub(A.multiplyScalar(A.dot(T))).normalize(),M.crossVectors(S,T);let P=M.dot(l[x])<0?-1:1;a.setXYZW(x,C.x,C.y,C.z,P)}for(let x=0,T=E.length;x<T;++x){let R=E[x],P=R.start,N=R.count;for(let W=P,X=P+N;W<X;W+=3)w(t.getX(W+0)),w(t.getX(W+1)),w(t.getX(W+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,u=new F,f=new F;if(t)for(let h=0,p=t.count;h<p;h+=3){let _=t.getX(h+0),y=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=e.count;h<p;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ye.fromBufferAttribute(t,e),ye.normalize(),t.setXYZ(e,ye.x,ye.y,ye.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),p=0,_=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*u;for(let d=0;d<u;d++)h[_++]=c[p++]}return new He(h,u,f)}if(this.index===null)return Rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],p=t(h,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let p=c[f];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var xu=0,Ln=class extends mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=zs(),this.name="",this.type="Material",this.blending=ui,this.side=Pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mr,this.blendDst=gr,this.blendEquation=qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=di,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=No,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ci,this.stencilZFail=ci,this.stencilZPass=ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Rt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Rt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ui&&(n.blending=this.blending),this.side!==Pn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==mr&&(n.blendSrc=this.blendSrc),this.blendDst!==gr&&(n.blendDst=this.blendDst),this.blendEquation!==qn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==di&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==No&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ci&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ci&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ci&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Vt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Vt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var wn=new F,bo=new F,js=new F,Hn=new F,To=new F,tr=new F,Ao=new F,Hi=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wn.copy(this.origin).addScaledVector(this.direction,e),wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){bo.copy(t).add(e).multiplyScalar(.5),js.copy(e).sub(t).normalize(),Hn.copy(this.origin).sub(bo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(js),o=Hn.dot(this.direction),l=-Hn.dot(js),c=Hn.lengthSq(),u=Math.abs(1-a*a),f,h,p,_;if(u>0)if(f=a*l-o,h=a*o-l,_=r*u,f>=0)if(h>=-_)if(h<=_){let y=1/u;f*=y,h*=y,p=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;else h<=-_?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c):h<=_?(f=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(bo).addScaledVector(js,h),p}intersectSphere(t,e){wn.subVectors(t.center,this.origin);let n=wn.dot(this.direction),s=wn.dot(wn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,wn)!==null}intersectTriangle(t,e,n,s,r){To.subVectors(e,t),tr.subVectors(n,t),Ao.crossVectors(To,tr);let a=this.direction.dot(Ao),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Hn.subVectors(this.origin,t);let l=o*this.direction.dot(tr.crossVectors(Hn,tr));if(l<0)return null;let c=o*this.direction.dot(To.cross(Hn));if(c<0||l+c>a)return null;let u=-o*Hn.dot(Ao);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zn=class extends Ln{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Xo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},sc=new re,oi=new Hi,er=new fi,rc=new F,nr=new F,ir=new F,sr=new F,Eo=new F,rr=new F,ac=new F,ar=new F,Te=class extends Re{constructor(t=new Pe,e=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){rr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(Eo.fromBufferAttribute(f,t),a?rr.addScaledVector(Eo,u):rr.addScaledVector(Eo.sub(e),u))}e.add(rr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),er.copy(n.boundingSphere),er.applyMatrix4(r),oi.copy(t.ray).recast(t.near),!(er.containsPoint(oi.origin)===!1&&(oi.intersectSphere(er,rc)===null||oi.origin.distanceToSquared(rc)>(t.far-t.near)**2))&&(sc.copy(r).invert(),oi.copy(t.ray).applyMatrix4(sc),!(n.boundingBox!==null&&oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,oi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=h.length;_<y;_++){let m=h[_],d=a[m.materialIndex],E=Math.max(m.start,p.start),C=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=E,A=C;M<A;M+=3){let S=o.getX(M),w=o.getX(M+1),x=o.getX(M+2);s=or(this,d,t,n,c,u,f,S,w,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let m=_,d=y;m<d;m+=3){let E=o.getX(m),C=o.getX(m+1),M=o.getX(m+2);s=or(this,a,t,n,c,u,f,E,C,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,y=h.length;_<y;_++){let m=h[_],d=a[m.materialIndex],E=Math.max(m.start,p.start),C=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=E,A=C;M<A;M+=3){let S=M,w=M+1,x=M+2;s=or(this,d,t,n,c,u,f,S,w,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=_,d=y;m<d;m+=3){let E=m,C=m+1,M=m+2;s=or(this,a,t,n,c,u,f,E,C,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function vu(i,t,e,n,s,r,a,o){let l;if(t.side===Ne?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Pn,o),l===null)return null;ar.copy(o),ar.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ar);return c<e.near||c>e.far?null:{distance:c,point:ar.clone(),object:i}}function or(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,nr),i.getVertexPosition(l,ir),i.getVertexPosition(c,sr);let u=vu(i,t,e,n,nr,ir,sr,ac);if(u){let f=new F;Xn.getBarycoord(ac,nr,ir,sr,f),s&&(u.uv=Xn.getInterpolatedAttribute(s,o,l,c,f,new Vt)),r&&(u.uv1=Xn.getInterpolatedAttribute(r,o,l,c,f,new Vt)),a&&(u.normal=Xn.getInterpolatedAttribute(a,o,l,c,f,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new F,materialIndex:0};Xn.getNormal(nr,ir,sr,h.normal),u.face=h,u.barycoord=f}return u}var Ir=class extends Le{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Me,u=Me,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wo=new F,yu=new F,Mu=new Dt,$e=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=wo.subVectors(n,e).cross(yu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(wo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Mu.getNormalMatrix(t),s=this.coplanarPoint(wo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},li=new fi,Su=new Vt(.5,.5),lr=new F,Wi=class{constructor(t=new $e,e=new $e,n=new $e,s=new $e,r=new $e,a=new $e){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=sn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],p=r[7],_=r[8],y=r[9],m=r[10],d=r[11],E=r[12],C=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-a,p-u,d-_,A-E).normalize(),s[1].setComponents(c+a,p+u,d+_,A+E).normalize(),s[2].setComponents(c+o,p+f,d+y,A+C).normalize(),s[3].setComponents(c-o,p-f,d-y,A-C).normalize(),n)s[4].setComponents(l,h,m,M).normalize(),s[5].setComponents(c-l,p-h,d-m,A-M).normalize();else if(s[4].setComponents(c-l,p-h,d-m,A-M).normalize(),e===sn)s[5].setComponents(c+l,p+h,d+m,A+M).normalize();else if(e===Bi)s[5].setComponents(l,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(li)}intersectsSprite(t){li.center.set(0,0,0);let e=Su.distanceTo(t.center);return li.radius=.7071067811865476+e,li.applyMatrix4(t.matrixWorld),this.intersectsSphere(li)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(lr.x=s.normal.x>0?t.max.x:t.min.x,lr.y=s.normal.y>0?t.max.y:t.min.y,lr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(lr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ps=class extends Ln{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Lr=new F,Dr=new F,oc=new re,rs=new Hi,cr=new fi,Co=new F,lc=new F,ms=class extends Re{constructor(t=new Pe,e=new ps){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Lr.fromBufferAttribute(e,s-1),Dr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Lr.distanceTo(Dr);t.setAttribute("lineDistance",new de(n,1))}else Rt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cr.copy(n.boundingSphere),cr.applyMatrix4(s),cr.radius+=r,t.ray.intersectsSphere(cr)===!1)return;oc.copy(s).invert(),rs.copy(t.ray).applyMatrix4(oc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let y=p,m=_-1;y<m;y+=c){let d=u.getX(y),E=u.getX(y+1),C=hr(this,t,rs,l,d,E,y);C&&e.push(C)}if(this.isLineLoop){let y=u.getX(_-1),m=u.getX(p),d=hr(this,t,rs,l,y,m,_-1);d&&e.push(d)}}else{let p=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let y=p,m=_-1;y<m;y+=c){let d=hr(this,t,rs,l,y,y+1,y);d&&e.push(d)}if(this.isLineLoop){let y=hr(this,t,rs,l,_-1,p,_-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function hr(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Lr.fromBufferAttribute(o,s),Dr.fromBufferAttribute(o,r),e.distanceSqToSegment(Lr,Dr,Co,lc)>n)return;Co.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Co);if(!(c<t.near||c>t.far))return{distance:c,point:lc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var gs=class extends Le{constructor(t=[],e=jn,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_s=class extends Le{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Dn=class extends Le{constructor(t,e,n=an,s,r,a,o=Me,l=Me,c,u=pn,f=1){if(u!==pn&&u!==ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Nr=class extends Dn{constructor(t,e=an,n=jn,s,r,a=Me,o=Me,l,c=pn){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},xs=class extends Le{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Xi=class i extends Pe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,p=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(f,2));function _(y,m,d,E,C,M,A,S,w,x,T){let R=M/w,P=A/x,N=M/2,W=A/2,X=S/2,B=w+1,O=x+1,k=0,Y=0,tt=new F;for(let et=0;et<O;et++){let it=et*P-W;for(let mt=0;mt<B;mt++){let kt=mt*R-N;tt[y]=kt*E,tt[m]=it*C,tt[d]=X,c.push(tt.x,tt.y,tt.z),tt[y]=0,tt[m]=0,tt[d]=S>0?1:-1,u.push(tt.x,tt.y,tt.z),f.push(mt/w),f.push(1-et/x),k+=1}}for(let et=0;et<x;et++)for(let it=0;it<w;it++){let mt=h+it+B*et,kt=h+it+B*(et+1),ne=h+(it+1)+B*(et+1),Wt=h+(it+1)+B*et;l.push(mt,kt,Wt),l.push(kt,ne,Wt),Y+=6}o.addGroup(p,Y,T),p+=Y,h+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var vs=class i extends Pe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],p=[],_=0,y=[],m=n/2,d=0;E(),a===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(u),this.setAttribute("position",new de(f,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(p,2));function E(){let M=new F,A=new F,S=0,w=(e-t)/n;for(let x=0;x<=r;x++){let T=[],R=x/r,P=R*(e-t)+t;for(let N=0;N<=s;N++){let W=N/s,X=W*l+o,B=Math.sin(X),O=Math.cos(X);A.x=P*B,A.y=-R*n+m,A.z=P*O,f.push(A.x,A.y,A.z),M.set(B,w,O).normalize(),h.push(M.x,M.y,M.z),p.push(W,1-R),T.push(_++)}y.push(T)}for(let x=0;x<s;x++)for(let T=0;T<r;T++){let R=y[T][x],P=y[T+1][x],N=y[T+1][x+1],W=y[T][x+1];(t>0||T!==0)&&(u.push(R,P,W),S+=3),(e>0||T!==r-1)&&(u.push(P,N,W),S+=3)}c.addGroup(d,S,0),d+=S}function C(M){let A=_,S=new Vt,w=new F,x=0,T=M===!0?t:e,R=M===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,m*R,0),h.push(0,R,0),p.push(.5,.5),_++;let P=_;for(let N=0;N<=s;N++){let X=N/s*l+o,B=Math.cos(X),O=Math.sin(X);w.x=T*O,w.y=m*R,w.z=T*B,f.push(w.x,w.y,w.z),h.push(0,R,0),S.x=B*.5+.5,S.y=O*.5*R+.5,p.push(S.x,S.y),_++}for(let N=0;N<s;N++){let W=A+N,X=P+N;M===!0?u.push(X,X+1,W):u.push(X+1,X,W),x+=3}c.addGroup(d,x,M===!0?1:2),d+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var pi=class i extends Pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=t/o,h=e/l,p=[],_=[],y=[],m=[];for(let d=0;d<u;d++){let E=d*h-a;for(let C=0;C<c;C++){let M=C*f-r;_.push(M,-E,0),y.push(0,0,1),m.push(C/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let E=0;E<o;E++){let C=E+c*d,M=E+c*(d+1),A=E+1+c*(d+1),S=E+1+c*d;p.push(C,M,S),p.push(M,A,S)}this.setIndex(p),this.setAttribute("position",new de(_,3)),this.setAttribute("normal",new de(y,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ys=class i extends Pe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],f=t,h=(e-t)/s,p=new F,_=new Vt;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){let d=r+m/n*a;p.x=f*Math.cos(d),p.y=f*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),_.x=(p.x/e+1)/2,_.y=(p.y/e+1)/2,u.push(_.x,_.y)}f+=h}for(let y=0;y<s;y++){let m=y*(n+1);for(let d=0;d<n;d++){let E=d+m,C=E,M=E+n+1,A=E+n+2,S=E+1;o.push(C,M,S),o.push(M,A,S)}}this.setIndex(o),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ms=class i extends Pe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new F,h=new F,p=[],_=[],y=[],m=[];for(let d=0;d<=n;d++){let E=[],C=d/n,M=a+C*o,A=t*Math.cos(M),S=Math.sqrt(t*t-A*A),w=0;d===0&&a===0?w=.5/e:d===n&&l===Math.PI&&(w=-.5/e);for(let x=0;x<=e;x++){let T=x/e,R=s+T*r;f.x=-S*Math.cos(R),f.y=A,f.z=S*Math.sin(R),_.push(f.x,f.y,f.z),h.copy(f).normalize(),y.push(h.x,h.y,h.z),m.push(T+w,1-C),E.push(c++)}u.push(E)}for(let d=0;d<n;d++)for(let E=0;E<e;E++){let C=u[d][E+1],M=u[d][E],A=u[d+1][E],S=u[d+1][E+1];(d!==0||a>0)&&p.push(C,M,S),(d!==n-1||l<Math.PI)&&p.push(M,A,S)}this.setIndex(p),this.setAttribute("position",new de(_,3)),this.setAttribute("normal",new de(y,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function gi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(cc(s))s.isRenderTargetTexture?(Rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(cc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ie(i){let t={};for(let e=0;e<i.length;e++){let n=gi(i[e]);for(let s in n)t[s]=n[s]}return t}function cc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function bu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function cl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ht.workingColorSpace}var jc={clone:gi,merge:Ie},Tu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Au=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,De=class extends Ln{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tu,this.fragmentShader=Au,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gi(t.uniforms),this.uniformsGroups=bu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ot().setHex(s.value);break;case"v2":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new re().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ur=class extends De{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ss=class extends Ln{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ua,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Fr=class extends Ln{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Or=class extends Ln{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};var bs=class extends ps{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function ur(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}var $n=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Br=class extends $n{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Io,endingEnd:Io}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lo:r=t,o=2*e-n;break;case Do:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lo:a=t,l=2*n-e;break;case Do:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,_=(n-e)/(s-e),y=_*_,m=y*_,d=-h*m+2*h*y-h*_,E=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*_+1,C=(-1-p)*m+(1.5+p)*y+.5*_,M=p*m-p*y;for(let A=0;A!==o;++A)r[A]=d*a[u+A]+E*a[c+A]+C*a[l+A]+M*a[f+A];return r}},zr=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},Vr=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},kr=class extends $n{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let _=(n-e)/(s-e),y=1-_;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*_;return r}let h=o*2,p=t-1;for(let _=0;_!==o;++_){let y=a[c+_],m=a[l+_],d=p*h+_*2,E=f[d],C=f[d+1],M=t*h+_*2,A=u[M],S=u[M+1],w=(n-e)/(s-e),x,T,R,P,N;for(let W=0;W<8;W++){x=w*w,T=x*w,R=1-w,P=R*R,N=P*R;let B=N*e+3*P*w*E+3*R*x*A+T*s-n;if(Math.abs(B)<1e-10)break;let O=3*P*(E-e)+6*R*w*(A-E)+3*x*(s-A);if(Math.abs(O)<1e-10)break;w=w-B/O,w=Math.max(0,Math.min(1,w))}r[_]=N*y+3*P*w*C+3*R*x*S+T*m}return r}},Xe=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ur(e,this.TimeBufferType),this.values=ur(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ur(t.times,Array),values:ur(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Vr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Br(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new kr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case as:e=this.InterpolantFactoryMethodDiscrete;break;case Er:e=this.InterpolantFactoryMethodLinear;break;case pr:e=this.InterpolantFactoryMethodSmooth;break;case Po:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Rt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return as;case this.InterpolantFactoryMethodLinear:return Er;case this.InterpolantFactoryMethodSmooth:return pr;case this.InterpolantFactoryMethodBezier:return Po}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(It("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(It("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){It("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){It("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&iu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){It("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,h=f-n,p=f+n;for(let _=0;_!==n;++_){let y=e[f+_];if(y!==e[h+_]||y!==e[p+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,h=a*n;for(let p=0;p!==n;++p)e[h+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Xe.prototype.ValueTypeName="";Xe.prototype.TimeBufferType=Float32Array;Xe.prototype.ValueBufferType=Float32Array;Xe.prototype.DefaultInterpolation=Er;var Jn=class extends Xe{constructor(t,e,n){super(t,e,n)}};Jn.prototype.ValueTypeName="bool";Jn.prototype.ValueBufferType=Array;Jn.prototype.DefaultInterpolation=as;Jn.prototype.InterpolantFactoryMethodLinear=void 0;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Gr=class extends Xe{constructor(t,e,n,s){super(t,e,n,s)}};Gr.prototype.ValueTypeName="color";var Hr=class extends Xe{constructor(t,e,n,s){super(t,e,n,s)}};Hr.prototype.ValueTypeName="number";var Wr=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)gn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ts=class extends Xe{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Wr(this.times,this.values,this.getValueSize(),t)}};Ts.prototype.ValueTypeName="quaternion";Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Kn=class extends Xe{constructor(t,e,n){super(t,e,n)}};Kn.prototype.ValueTypeName="string";Kn.prototype.ValueBufferType=Array;Kn.prototype.DefaultInterpolation=as;Kn.prototype.InterpolantFactoryMethodLinear=void 0;Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var Xr=class extends Xe{constructor(t,e,n,s){super(t,e,n,s)}};Xr.prototype.ValueTypeName="vector";var qr=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let p=c[f],_=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},th=new qr,Yr=class{constructor(t){this.manager=t!==void 0?t:th,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Yr.DEFAULT_MATERIAL_NAME="__DEFAULT";var As=class extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Ro=new re,hc=new F,uc=new F,Fo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.mapType=Be,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wi,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;hc.setFromMatrixPosition(t.matrixWorld),e.position.copy(hc),uc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(uc),e.updateMatrixWorld(),Ro.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ro,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===Bi||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ro)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},dr=new F,fr=new gn,dn=new F,Es=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(dr,fr,dn),dn.x===1&&dn.y===1&&dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dr,fr,dn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(dr,fr,dn),dn.x===1&&dn.y===1&&dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dr,fr,dn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Wn=new F,dc=new Vt,fc=new Vt,Ce=class extends Es{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(so*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wr*2*Math.atan(Math.tan(so*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z),Wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z)}getViewSize(t,e){return this.getViewBounds(t,dc,fc),e.subVectors(fc,dc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(so*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Qn=class extends Es{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Oo=class extends Fo{constructor(){super(new Qn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ws=class extends As{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new Oo}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Cs=class extends As{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ui=-90,Fi=1,Zr=class extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ce(Ui,Fi,t,e);s.layers=this.layers,this.add(s);let r=new Ce(Ui,Fi,t,e);r.layers=this.layers,this.add(r);let a=new Ce(Ui,Fi,t,e);a.layers=this.layers,this.add(a);let o=new Ce(Ui,Fi,t,e);o.layers=this.layers,this.add(o);let l=new Ce(Ui,Fi,t,e);l.layers=this.layers,this.add(l);let c=new Ce(Ui,Fi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Bi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,h,p),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},$r=class extends Ce{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var hl="\\[\\]\\.:\\/",Eu=new RegExp("["+hl+"]","g"),ul="[^"+hl+"]",wu="[^"+hl.replace("\\.","")+"]",Cu=/((?:WC+[\/:])*)/.source.replace("WC",ul),Ru=/(WCOD+)?/.source.replace("WCOD",wu),Pu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ul),Iu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ul),Lu=new RegExp("^"+Cu+Ru+Pu+Iu+"$"),Du=["material","materials","bones","map"],Bo=class{constructor(t,e,n){let s=n||se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Eu,"")}static parseTrackName(t){let e=Lu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Du.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){It("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){It("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){It("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){It("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){It("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){It("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){It("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;It("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};se.Composite=Bo;se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};se.prototype.GetterByBindingType=[se.prototype._getValue_direct,se.prototype._getValue_array,se.prototype._getValue_arrayElement,se.prototype._getValue_toArray];se.prototype.SetterByBindingTypeAndVersioning=[[se.prototype._setValue_direct,se.prototype._setValue_direct_setNeedsUpdate,se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[se.prototype._setValue_array,se.prototype._setValue_array_setNeedsUpdate,se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[se.prototype._setValue_arrayElement,se.prototype._setValue_arrayElement_setNeedsUpdate,se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[se.prototype._setValue_fromArray,se.prototype._setValue_fromArray_setNeedsUpdate,se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ng=new Float32Array(1);var pc=new re,Rs=class{constructor(t,e,n=0,s=1/0){this.ray=new Hi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ki,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):It("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return pc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pc),this}intersectObject(t,e=!0,n=[]){return zo(t,this,n,e),n.sort(mc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)zo(t[s],this,n,e);return n.sort(mc),n}};function mc(i,t){return i.distance-t.distance}function zo(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)zo(r[a],t,e,!0)}}var Vo=class i{static{i.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function dl(i,t,e,n){let s=Nu(n);switch(e){case sl:return i*t;case al:return i*t/s.components*s.byteLength;case na:return i*t/s.components*s.byteLength;case ni:return i*t*2/s.components*s.byteLength;case ia:return i*t*2/s.components*s.byteLength;case rl:return i*t*3/s.components*s.byteLength;case Ke:return i*t*4/s.components*s.byteLength;case sa:return i*t*4/s.components*s.byteLength;case Ds:case Ns:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Us:case Fs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case aa:case la:return Math.max(i,16)*Math.max(t,8)/4;case ra:case oa:return Math.max(i,8)*Math.max(t,8)/2;case ca:case ha:case da:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ua:case Os:case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ga:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _a:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case va:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ya:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ma:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Sa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ba:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ea:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case wa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ca:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ra:case Pa:case Ia:return Math.ceil(i/4)*Math.ceil(t/4)*16;case La:case Da:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Bs:case Na:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Nu(i){switch(i){case Be:case tl:return{byteLength:1,components:1};case Yi:case el:case xn:return{byteLength:2,components:1};case ta:case ea:return{byteLength:2,components:4};case an:case jr:case on:return{byteLength:4,components:1};case nl:case il:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}}));typeof window<"u"&&(window.__THREE__?Rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185");function bh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Fu(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,f=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,u);else{f.sort((p,_)=>p.start-_.start);let h=0;for(let p=1;p<f.length;p++){let _=f[h],y=f[p];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++h,f[h]=y)}f.length=h+1;for(let p=0,_=f.length;p<_;p++){let y=f[p];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ou=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bu=`#ifdef USE_ALPHAHASH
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
#endif`,zu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ku=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hu=`#ifdef USE_AOMAP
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
#endif`,Wu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xu=`#ifdef USE_BATCHING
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
#endif`,qu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$u=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ju=`#ifdef USE_IRIDESCENCE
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
#endif`,Ku=`#ifdef USE_BUMPMAP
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
#endif`,Qu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ju=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ed=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,id=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ad=`#define PI 3.141592653589793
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
} // validated`,od=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ld=`vec3 transformedNormal = objectNormal;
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
#endif`,cd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ud=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fd="gl_FragColor = linearToOutputTexel( gl_FragColor );",pd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,md=`#ifdef USE_ENVMAP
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
#endif`,gd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,_d=`#ifdef USE_ENVMAP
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
#endif`,xd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vd=`#ifdef USE_ENVMAP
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
#endif`,yd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Md=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Td=`#ifdef USE_GRADIENTMAP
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
}`,Ad=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ed=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cd=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,Rd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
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
#endif`,Pd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ld=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,Ud=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
	vec3 f0 = material.specularColorBlended;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Fd=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Od=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,Bd=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zd=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Vd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yd=`#if defined( USE_POINTS_UV )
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
#endif`,Zd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$d=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jd=`#ifdef USE_MORPHTARGETS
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
#endif`,tf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ef=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,af=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,of=`#ifdef USE_NORMALMAP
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
#endif`,lf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,df=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ff=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_f=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Mf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,bf=`float getShadowMask() {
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
}`,Tf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Af=`#ifdef USE_SKINNING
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
#endif`,Ef=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wf=`#ifdef USE_SKINNING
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
#endif`,Cf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,If=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lf=`#ifdef USE_TRANSMISSION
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
#endif`,Df=`#ifdef USE_TRANSMISSION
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
#endif`,Nf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ff=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Of=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zf=`uniform sampler2D t2D;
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
}`,Vf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kf=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wf=`#include <common>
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
}`,Xf=`#if DEPTH_PACKING == 3200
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
}`,qf=`#define DISTANCE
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
}`,Yf=`#define DISTANCE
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
}`,Zf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$f=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jf=`uniform float scale;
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
}`,Kf=`uniform vec3 diffuse;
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
}`,Qf=`#include <common>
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
}`,jf=`uniform vec3 diffuse;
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
}`,tp=`#define LAMBERT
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
}`,ep=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,np=`#define MATCAP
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
}`,ip=`#define MATCAP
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
}`,sp=`#define NORMAL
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
}`,rp=`#define NORMAL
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
}`,ap=`#define PHONG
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
}`,op=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,lp=`#define STANDARD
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
}`,cp=`#define STANDARD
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
}`,hp=`#define TOON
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
}`,up=`#define TOON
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
}`,dp=`uniform float size;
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
}`,fp=`uniform vec3 diffuse;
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
}`,pp=`#include <common>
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
}`,mp=`uniform vec3 color;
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
}`,gp=`uniform float rotation;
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
}`,_p=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:Ou,alphahash_pars_fragment:Bu,alphamap_fragment:zu,alphamap_pars_fragment:Vu,alphatest_fragment:ku,alphatest_pars_fragment:Gu,aomap_fragment:Hu,aomap_pars_fragment:Wu,batching_pars_vertex:Xu,batching_vertex:qu,begin_vertex:Yu,beginnormal_vertex:Zu,bsdfs:$u,iridescence_fragment:Ju,bumpmap_pars_fragment:Ku,clipping_planes_fragment:Qu,clipping_planes_pars_fragment:ju,clipping_planes_pars_vertex:td,clipping_planes_vertex:ed,color_fragment:nd,color_pars_fragment:id,color_pars_vertex:sd,color_vertex:rd,common:ad,cube_uv_reflection_fragment:od,defaultnormal_vertex:ld,displacementmap_pars_vertex:cd,displacementmap_vertex:hd,emissivemap_fragment:ud,emissivemap_pars_fragment:dd,colorspace_fragment:fd,colorspace_pars_fragment:pd,envmap_fragment:md,envmap_common_pars_fragment:gd,envmap_pars_fragment:_d,envmap_pars_vertex:xd,envmap_physical_pars_fragment:Rd,envmap_vertex:vd,fog_vertex:yd,fog_pars_vertex:Md,fog_fragment:Sd,fog_pars_fragment:bd,gradientmap_pars_fragment:Td,lightmap_pars_fragment:Ad,lights_lambert_fragment:Ed,lights_lambert_pars_fragment:wd,lights_pars_begin:Cd,lights_toon_fragment:Pd,lights_toon_pars_fragment:Id,lights_phong_fragment:Ld,lights_phong_pars_fragment:Dd,lights_physical_fragment:Nd,lights_physical_pars_fragment:Ud,lights_fragment_begin:Fd,lights_fragment_maps:Od,lights_fragment_end:Bd,lightprobes_pars_fragment:zd,logdepthbuf_fragment:Vd,logdepthbuf_pars_fragment:kd,logdepthbuf_pars_vertex:Gd,logdepthbuf_vertex:Hd,map_fragment:Wd,map_pars_fragment:Xd,map_particle_fragment:qd,map_particle_pars_fragment:Yd,metalnessmap_fragment:Zd,metalnessmap_pars_fragment:$d,morphinstance_vertex:Jd,morphcolor_vertex:Kd,morphnormal_vertex:Qd,morphtarget_pars_vertex:jd,morphtarget_vertex:tf,normal_fragment_begin:ef,normal_fragment_maps:nf,normal_pars_fragment:sf,normal_pars_vertex:rf,normal_vertex:af,normalmap_pars_fragment:of,clearcoat_normal_fragment_begin:lf,clearcoat_normal_fragment_maps:cf,clearcoat_pars_fragment:hf,iridescence_pars_fragment:uf,opaque_fragment:df,packing:ff,premultiplied_alpha_fragment:pf,project_vertex:mf,dithering_fragment:gf,dithering_pars_fragment:_f,roughnessmap_fragment:xf,roughnessmap_pars_fragment:vf,shadowmap_pars_fragment:yf,shadowmap_pars_vertex:Mf,shadowmap_vertex:Sf,shadowmask_pars_fragment:bf,skinbase_vertex:Tf,skinning_pars_vertex:Af,skinning_vertex:Ef,skinnormal_vertex:wf,specularmap_fragment:Cf,specularmap_pars_fragment:Rf,tonemapping_fragment:Pf,tonemapping_pars_fragment:If,transmission_fragment:Lf,transmission_pars_fragment:Df,uv_pars_fragment:Nf,uv_pars_vertex:Uf,uv_vertex:Ff,worldpos_vertex:Of,background_vert:Bf,background_frag:zf,backgroundCube_vert:Vf,backgroundCube_frag:kf,cube_vert:Gf,cube_frag:Hf,depth_vert:Wf,depth_frag:Xf,distance_vert:qf,distance_frag:Yf,equirect_vert:Zf,equirect_frag:$f,linedashed_vert:Jf,linedashed_frag:Kf,meshbasic_vert:Qf,meshbasic_frag:jf,meshlambert_vert:tp,meshlambert_frag:ep,meshmatcap_vert:np,meshmatcap_frag:ip,meshnormal_vert:sp,meshnormal_frag:rp,meshphong_vert:ap,meshphong_frag:op,meshphysical_vert:lp,meshphysical_frag:cp,meshtoon_vert:hp,meshtoon_frag:up,points_vert:dp,points_frag:fp,shadow_vert:pp,shadow_frag:mp,sprite_vert:gp,sprite_frag:_p},ut={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Dt}},envmap:{envMap:{value:null},envMapRotation:{value:new Dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Dt},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new F},probesMax:{value:new F},probesResolution:{value:new F}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0},uvTransform:{value:new Dt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}}},yn={basic:{uniforms:Ie([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:Ie([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:Ie([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:Ie([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:Ie([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:Ie([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:Ie([ut.points,ut.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:Ie([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:Ie([ut.common,ut.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:Ie([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:Ie([ut.sprite,ut.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Dt}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distance:{uniforms:Ie([ut.common,ut.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distance_vert,fragmentShader:Bt.distance_frag},shadow:{uniforms:Ie([ut.lights,ut.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};yn.physical={uniforms:Ie([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Dt},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Dt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Dt},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Dt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Dt},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Dt}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};var Ba={r:0,b:0,g:0},xp=new re,Th=new Dt;Th.set(-1,0,0,0,1,0,0,0,1);function vp(i,t,e,n,s,r){let a=new Ot(0),o=s===!0?0:1,l,c,u=null,f=0,h=null;function p(E){let C=E.isScene===!0?E.background:null;if(C&&C.isTexture){let M=E.backgroundBlurriness>0;C=t.get(C,M)}return C}function _(E){let C=!1,M=p(E);M===null?m(a,o):M&&M.isColor&&(m(M,1),C=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||C)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(E,C){let M=p(C);M&&(M.isCubeTexture||M.mapping===Is)?(c===void 0&&(c=new Te(new Xi(1,1,1),new De({name:"BackgroundCubeMaterial",uniforms:gi(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:Ne,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(xp.makeRotationFromEuler(C.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Th),c.material.toneMapped=Ht.getTransfer(M.colorSpace)!==$t,(u!==M||f!==M.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,h=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Te(new pi(2,2),new De({name:"BackgroundMaterial",uniforms:gi(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=Ht.getTransfer(M.colorSpace)!==$t,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,h=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function m(E,C){E.getRGB(Ba,cl(i)),e.buffers.color.setClear(Ba.r,Ba.g,Ba.b,C,r)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,C=1){a.set(E),o=C,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,m(a,o)},render:_,addToRenderList:y,dispose:d}}function yp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(P,N,W,X,B){let O=!1,k=f(P,X,W,N);r!==k&&(r=k,c(r.object)),O=p(P,X,W,B),O&&_(P,X,W,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,M(P,N,W,X),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function f(P,N,W,X){let B=X.wireframe===!0,O=n[N.id];O===void 0&&(O={},n[N.id]=O);let k=P.isInstancedMesh===!0?P.id:0,Y=O[k];Y===void 0&&(Y={},O[k]=Y);let tt=Y[W.id];tt===void 0&&(tt={},Y[W.id]=tt);let et=tt[B];return et===void 0&&(et=h(l()),tt[B]=et),et}function h(P){let N=[],W=[],X=[];for(let B=0;B<e;B++)N[B]=0,W[B]=0,X[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:W,attributeDivisors:X,object:P,attributes:{},index:null}}function p(P,N,W,X){let B=r.attributes,O=N.attributes,k=0,Y=W.getAttributes();for(let tt in Y)if(Y[tt].location>=0){let it=B[tt],mt=O[tt];if(mt===void 0&&(tt==="instanceMatrix"&&P.instanceMatrix&&(mt=P.instanceMatrix),tt==="instanceColor"&&P.instanceColor&&(mt=P.instanceColor)),it===void 0||it.attribute!==mt||mt&&it.data!==mt.data)return!0;k++}return r.attributesNum!==k||r.index!==X}function _(P,N,W,X){let B={},O=N.attributes,k=0,Y=W.getAttributes();for(let tt in Y)if(Y[tt].location>=0){let it=O[tt];it===void 0&&(tt==="instanceMatrix"&&P.instanceMatrix&&(it=P.instanceMatrix),tt==="instanceColor"&&P.instanceColor&&(it=P.instanceColor));let mt={};mt.attribute=it,it&&it.data&&(mt.data=it.data),B[tt]=mt,k++}r.attributes=B,r.attributesNum=k,r.index=X}function y(){let P=r.newAttributes;for(let N=0,W=P.length;N<W;N++)P[N]=0}function m(P){d(P,0)}function d(P,N){let W=r.newAttributes,X=r.enabledAttributes,B=r.attributeDivisors;W[P]=1,X[P]===0&&(i.enableVertexAttribArray(P),X[P]=1),B[P]!==N&&(i.vertexAttribDivisor(P,N),B[P]=N)}function E(){let P=r.newAttributes,N=r.enabledAttributes;for(let W=0,X=N.length;W<X;W++)N[W]!==P[W]&&(i.disableVertexAttribArray(W),N[W]=0)}function C(P,N,W,X,B,O,k){k===!0?i.vertexAttribIPointer(P,N,W,B,O):i.vertexAttribPointer(P,N,W,X,B,O)}function M(P,N,W,X){y();let B=X.attributes,O=W.getAttributes(),k=N.defaultAttributeValues;for(let Y in O){let tt=O[Y];if(tt.location>=0){let et=B[Y];if(et===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(et=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(et=P.instanceColor)),et!==void 0){let it=et.normalized,mt=et.itemSize,kt=t.get(et);if(kt===void 0)continue;let ne=kt.buffer,Wt=kt.type,$=kt.bytesPerElement,st=Wt===i.INT||Wt===i.UNSIGNED_INT||et.gpuType===jr;if(et.isInterleavedBufferAttribute){let Q=et.data,St=Q.stride,gt=et.offset;if(Q.isInstancedInterleavedBuffer){for(let _t=0;_t<tt.locationSize;_t++)d(tt.location+_t,Q.meshPerAttribute);P.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let _t=0;_t<tt.locationSize;_t++)m(tt.location+_t);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let _t=0;_t<tt.locationSize;_t++)C(tt.location+_t,mt/tt.locationSize,Wt,it,St*$,(gt+mt/tt.locationSize*_t)*$,st)}else{if(et.isInstancedBufferAttribute){for(let Q=0;Q<tt.locationSize;Q++)d(tt.location+Q,et.meshPerAttribute);P.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Q=0;Q<tt.locationSize;Q++)m(tt.location+Q);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Q=0;Q<tt.locationSize;Q++)C(tt.location+Q,mt/tt.locationSize,Wt,it,mt*$,mt/tt.locationSize*Q*$,st)}}else if(k!==void 0){let it=k[Y];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(tt.location,it);break;case 3:i.vertexAttrib3fv(tt.location,it);break;case 4:i.vertexAttrib4fv(tt.location,it);break;default:i.vertexAttrib1fv(tt.location,it)}}}}E()}function A(){T();for(let P in n){let N=n[P];for(let W in N){let X=N[W];for(let B in X){let O=X[B];for(let k in O)u(O[k].object),delete O[k];delete X[B]}}delete n[P]}}function S(P){if(n[P.id]===void 0)return;let N=n[P.id];for(let W in N){let X=N[W];for(let B in X){let O=X[B];for(let k in O)u(O[k].object),delete O[k];delete X[B]}}delete n[P.id]}function w(P){for(let N in n){let W=n[N];for(let X in W){let B=W[X];if(B[P.id]===void 0)continue;let O=B[P.id];for(let k in O)u(O[k].object),delete O[k];delete B[P.id]}}}function x(P){for(let N in n){let W=n[N],X=P.isInstancedMesh===!0?P.id:0,B=W[X];if(B!==void 0){for(let O in B){let k=B[O];for(let Y in k)u(k[Y].object),delete k[Y];delete B[O]}delete W[X],Object.keys(W).length===0&&delete n[N]}}}function T(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:x,releaseStatesOfProgram:w,initAttributes:y,enableAttribute:m,disableUnusedAttributes:E}}function Mp(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let p=0;p<u;p++)h+=c[p];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Sp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==Ke&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let x=w===xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Be&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==on&&!x)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Rt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&h===!1&&Rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:E,maxVaryings:C,maxFragmentUniforms:M,maxSamples:A,samples:S}}function bp(i){let t=this,e=null,n=0,s=!1,r=!1,a=new $e,o=new Dt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||n!==0||s;return s=h,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,p){let _=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||_===null||_.length===0||r&&!m)r?u(null):c();else{let E=r?0:n,C=E*4,M=d.clippingState||null;l.value=M,M=u(_,h,C,p);for(let A=0;A!==C;++A)M[A]=e[A];d.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,p,_){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,_!==!0||m===null){let d=p+y*4,E=h.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<d)&&(m=new Float32Array(d));for(let C=0,M=p;C!==y;++C,M+=4)a.copy(f[C]).applyMatrix4(E,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var ii=4,eh=[.125,.215,.35,.446,.526,.582],_i=20,Tp=256,Vs=new Qn,nh=new Ot,fl=null,pl=0,ml=0,gl=!1,Ap=new F,Va=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Ap}=r;fl=this._renderer.getRenderTarget(),pl=this._renderer.getActiveCubeFace(),ml=this._renderer.getActiveMipmapLevel(),gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(fl,pl,ml),this._renderer.xr.enabled=gl,t.scissorTest=!1,$i(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===jn||t.mapping===mi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fl=this._renderer.getRenderTarget(),pl=this._renderer.getActiveCubeFace(),ml=this._renderer.getActiveMipmapLevel(),gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:be,minFilter:be,generateMipmaps:!1,type:xn,format:Ke,colorSpace:os,depthBuffer:!1},s=ih(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ih(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Ep(r)),this._blurMaterial=Cp(r,t,e),this._ggxMaterial=wp(r,t,e)}return s}_compileMaterial(t){let e=new Te(new Pe,t);this._renderer.compile(e,Vs)}_sceneToCubeUV(t,e,n,s,r){let l=new Ce(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,p=f.toneMapping;f.getClearColor(nh),f.toneMapping=rn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Te(new Xi,new Zn({name:"PMREM.Background",side:Ne,depthWrite:!1,depthTest:!1})));let y=this._backgroundBox,m=y.material,d=!1,E=t.background;E?E.isColor&&(m.color.copy(E),t.background=null,d=!0):(m.color.copy(nh),d=!0);for(let C=0;C<6;C++){let M=C%3;M===0?(l.up.set(0,c[C],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[C],r.y,r.z)):M===1?(l.up.set(0,0,c[C]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[C],r.z)):(l.up.set(0,c[C],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[C]));let A=this._cubeSize;$i(s,M*A,C>2?A:0,A,A),f.setRenderTarget(s),d&&f.render(y,l),f.render(t,l)}f.toneMapping=p,f.autoClear=h,t.background=E}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===jn||t.mapping===mi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;$i(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Vs)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),u=e/(this._lodMeshes.length-1),f=Math.sqrt(c*c-u*u),h=0+c*1.25,p=f*h,{_lodMax:_}=this,y=this._sizeLods[n],m=3*y*(n>_-ii?n-_+ii:0),d=4*(this._cubeSize-y);l.envMap.value=t.texture,l.roughness.value=p,l.mipInt.value=_-e,$i(r,m,d,3*y,2*y),s.setRenderTarget(r),s.render(o,Vs),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=_-n,$i(t,m,d,3*y,2*y),s.setRenderTarget(t),s.render(o,Vs)}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&It("blur direction must be either latitudinal or longitudinal!");let u=3,f=this._lodMeshes[s];f.material=c;let h=c.uniforms,p=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*_i-1),y=r/_,m=isFinite(r)?1+Math.floor(u*y):_i;m>_i&&Rt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${_i}`);let d=[],E=0;for(let w=0;w<_i;++w){let x=w/y,T=Math.exp(-x*x/2);d.push(T),w===0?E+=T:w<m&&(E+=2*T)}for(let w=0;w<d.length;w++)d[w]=d[w]/E;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=d,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:C}=this;h.dTheta.value=_,h.mipInt.value=C-n;let M=this._sizeLods[s],A=3*M*(s>C-ii?s-C+ii:0),S=4*(this._cubeSize-M);$i(e,A,S,3*M,2*M),l.setRenderTarget(e),l.render(f,Vs)}};function Ep(i){let t=[],e=[],n=[],s=i,r=i-ii+1+eh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-ii?l=eh[a-i+ii-1]:a===0&&(l=0),e.push(l);let c=1/(o-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,_=6,y=3,m=2,d=1,E=new Float32Array(y*_*p),C=new Float32Array(m*_*p),M=new Float32Array(d*_*p);for(let S=0;S<p;S++){let w=S%3*2/3-1,x=S>2?0:-1,T=[w,x,0,w+2/3,x,0,w+2/3,x+1,0,w,x,0,w+2/3,x+1,0,w,x+1,0];E.set(T,y*_*S),C.set(h,m*_*S);let R=[S,S,S,S,S,S];M.set(R,d*_*S)}let A=new Pe;A.setAttribute("position",new He(E,y)),A.setAttribute("uv",new He(C,m)),A.setAttribute("faceIndex",new He(M,d)),n.push(new Te(A,null)),s>ii&&s--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function ih(i,t,e){let n=new We(i,t,e);return n.texture.mapping=Is,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $i(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function wp(i,t,e){return new De({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Tp,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ha(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:_n,depthTest:!1,depthWrite:!1})}function Cp(i,t,e){let n=new Float32Array(_i),s=new F(0,1,0);return new De({name:"SphericalGaussianBlur",defines:{n:_i,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ha(),fragmentShader:`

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
		`,blending:_n,depthTest:!1,depthWrite:!1})}function sh(){return new De({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ha(),fragmentShader:`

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
		`,blending:_n,depthTest:!1,depthWrite:!1})}function rh(){return new De({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ha(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_n,depthTest:!1,depthWrite:!1})}function Ha(){return`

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
	`}var ka=class extends We{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new gs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xi(5,5,5),r=new De({name:"CubemapFromEquirect",uniforms:gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ne,blending:_n});r.uniforms.tEquirect.value=e;let a=new Te(s,r),o=e.minFilter;return e.minFilter===ti&&(e.minFilter=be),new Zr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}};function Rp(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===Jr||p===Kr)if(t.has(h)){let _=t.get(h).texture;return o(_,h.mapping)}else{let _=h.image;if(_&&_.height>0){let y=new ka(_.height);return y.fromEquirectangularTexture(i,h),t.set(h,y),h.addEventListener("dispose",c),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let p=h.mapping,_=p===Jr||p===Kr,y=p===jn||p===mi;if(_||y){let m=e.get(h),d=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return n===null&&(n=new Va(i)),m=_?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let E=h.image;return _&&E&&E.height>0||y&&E&&l(E)?(n===null&&(n=new Va(i)),m=_?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,p){return p===Jr?h.mapping=jn:p===Kr&&(h.mapping=mi),h}function l(h){let p=0,_=6;for(let y=0;y<_;y++)h[y]!==void 0&&p++;return p===_}function c(h){let p=h.target;p.removeEventListener("dispose",c);let _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Pp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&hi("WebGLRenderer: "+n+" extension not supported."),s}}}function Ip(i,t,e,n){let s={},r=new WeakMap;function a(f){let h=f.target;h.index!==null&&t.remove(h.index);for(let _ in h.attributes)t.remove(h.attributes[_]);h.removeEventListener("dispose",a),delete s[h.id];let p=r.get(h);p&&(t.remove(p),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(f,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,e.memory.geometries++),h}function l(f){let h=f.attributes;for(let p in h)t.update(h[p],i.ARRAY_BUFFER)}function c(f){let h=[],p=f.index,_=f.attributes.position,y=0;if(_===void 0)return;if(p!==null){let E=p.array;y=p.version;for(let C=0,M=E.length;C<M;C+=3){let A=E[C+0],S=E[C+1],w=E[C+2];h.push(A,S,S,w,w,A)}}else{let E=_.array;y=_.version;for(let C=0,M=E.length/3-1;C<M;C+=3){let A=C+0,S=C+1,w=C+2;h.push(A,S,S,w,w,A)}}let m=new(_.count>=65535?fs:ds)(h,1);m.version=y;let d=r.get(f);d&&t.remove(d),r.set(f,m)}function u(f){let h=r.get(f);if(h){let p=f.index;p!==null&&h.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function Lp(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*a),e.update(h,n,1)}function c(f,h,p){p!==0&&(i.drawElementsInstanced(n,h,r,f*a,p),e.update(h,n,p))}function u(f,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,p);let y=0;for(let m=0;m<p;m++)y+=h[m];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Dp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:It("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Np(i,t,e){let n=new WeakMap,s=new ae;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let T=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],C=0;p===!0&&(C=1),_===!0&&(C=2),y===!0&&(C=3);let M=o.attributes.position.count*C,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*A*4*f),w=new hs(S,M,A,f);w.type=on,w.needsUpdate=!0;let x=C*4;for(let R=0;R<f;R++){let P=m[R],N=d[R],W=E[R],X=M*A*4*R;for(let B=0;B<P.count;B++){let O=B*x;p===!0&&(s.fromBufferAttribute(P,B),S[X+O+0]=s.x,S[X+O+1]=s.y,S[X+O+2]=s.z,S[X+O+3]=0),_===!0&&(s.fromBufferAttribute(N,B),S[X+O+4]=s.x,S[X+O+5]=s.y,S[X+O+6]=s.z,S[X+O+7]=0),y===!0&&(s.fromBufferAttribute(W,B),S[X+O+8]=s.x,S[X+O+9]=s.y,S[X+O+10]=s.z,S[X+O+11]=W.itemSize===4?s.w:1)}}h={count:f,texture:w,size:new Vt(M,A)},n.set(o,h),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Up(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Fp={[qo]:"LINEAR_TONE_MAPPING",[Yo]:"REINHARD_TONE_MAPPING",[Zo]:"CINEON_TONE_MAPPING",[$o]:"ACES_FILMIC_TONE_MAPPING",[Ko]:"AGX_TONE_MAPPING",[Qo]:"NEUTRAL_TONE_MAPPING",[Jo]:"CUSTOM_TONE_MAPPING"};function Op(i,t,e,n,s,r){let a=new We(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,depthTexture:s?new Dn(t,e):void 0}),o=new We(t,e,{type:xn,depthBuffer:!1,stencilBuffer:!1}),l=new Pe;l.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new de([0,2,0,0,2,0],2));let c=new Ur({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Te(l,c),f=new Qn(-1,1,1,-1,0,1),h=null,p=null,_=!1,y,m=null,d=[],E=!1;this.setSize=function(C,M){a.setSize(C,M),o.setSize(C,M);for(let A=0;A<d.length;A++){let S=d[A];S.setSize&&S.setSize(C,M)}},this.setEffects=function(C){d=C,E=d.length>0&&d[0].isRenderPass===!0;let M=a.width,A=a.height;for(let S=0;S<d.length;S++){let w=d[S];w.setSize&&w.setSize(M,A)}},this.begin=function(C,M){if(_||C.toneMapping===rn&&d.length===0)return!1;if(m=M,M!==null){let A=M.width,S=M.height;(a.width!==A||a.height!==S)&&this.setSize(A,S)}return E===!1&&C.setRenderTarget(a),y=C.toneMapping,C.toneMapping=rn,!0},this.hasRenderPass=function(){return E},this.end=function(C,M){C.toneMapping=y,_=!0;let A=a,S=o;for(let w=0;w<d.length;w++){let x=d[w];if(x.enabled!==!1&&(x.render(C,S,A,M),x.needsSwap!==!1)){let T=A;A=S,S=T}}if(h!==C.outputColorSpace||p!==C.toneMapping){h=C.outputColorSpace,p=C.toneMapping,c.defines={},Ht.getTransfer(h)===$t&&(c.defines.SRGB_TRANSFER="");let w=Fp[p];w&&(c.defines[w]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=A.texture,C.setRenderTarget(m),C.render(u,f),m=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.depthTexture&&a.depthTexture.dispose(),a.dispose(),o.dispose(),l.dispose(),c.dispose()}}var Ah=new Le,vl=new Dn(1,1),Eh=new hs,wh=new Pr,Ch=new gs,ah=[],oh=[],lh=new Float32Array(16),ch=new Float32Array(9),hh=new Float32Array(4);function Ki(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ah[s];if(r===void 0&&(r=new Float32Array(s),ah[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function _e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Wa(i,t){let e=oh[t];e===void 0&&(e=new Int32Array(t),oh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Bp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function zp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;i.uniform2fv(this.addr,t),xe(e,t)}}function Vp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_e(e,t))return;i.uniform3fv(this.addr,t),xe(e,t)}}function kp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;i.uniform4fv(this.addr,t),xe(e,t)}}function Gp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),xe(e,t)}else{if(_e(e,n))return;hh.set(n),i.uniformMatrix2fv(this.addr,!1,hh),xe(e,n)}}function Hp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),xe(e,t)}else{if(_e(e,n))return;ch.set(n),i.uniformMatrix3fv(this.addr,!1,ch),xe(e,n)}}function Wp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),xe(e,t)}else{if(_e(e,n))return;lh.set(n),i.uniformMatrix4fv(this.addr,!1,lh),xe(e,n)}}function Xp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function qp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;i.uniform2iv(this.addr,t),xe(e,t)}}function Yp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;i.uniform3iv(this.addr,t),xe(e,t)}}function Zp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;i.uniform4iv(this.addr,t),xe(e,t)}}function $p(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Jp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;i.uniform2uiv(this.addr,t),xe(e,t)}}function Kp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;i.uniform3uiv(this.addr,t),xe(e,t)}}function Qp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;i.uniform4uiv(this.addr,t),xe(e,t)}}function jp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(vl.compareFunction=e.isReversedDepthBuffer()?Oa:Fa,r=vl):r=Ah,e.setTexture2D(t||r,s)}function tm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||wh,s)}function em(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ch,s)}function nm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Eh,s)}function im(i){switch(i){case 5126:return Bp;case 35664:return zp;case 35665:return Vp;case 35666:return kp;case 35674:return Gp;case 35675:return Hp;case 35676:return Wp;case 5124:case 35670:return Xp;case 35667:case 35671:return qp;case 35668:case 35672:return Yp;case 35669:case 35673:return Zp;case 5125:return $p;case 36294:return Jp;case 36295:return Kp;case 36296:return Qp;case 35678:case 36198:case 36298:case 36306:case 35682:return jp;case 35679:case 36299:case 36307:return tm;case 35680:case 36300:case 36308:case 36293:return em;case 36289:case 36303:case 36311:case 36292:return nm}}function sm(i,t){i.uniform1fv(this.addr,t)}function rm(i,t){let e=Ki(t,this.size,2);i.uniform2fv(this.addr,e)}function am(i,t){let e=Ki(t,this.size,3);i.uniform3fv(this.addr,e)}function om(i,t){let e=Ki(t,this.size,4);i.uniform4fv(this.addr,e)}function lm(i,t){let e=Ki(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function cm(i,t){let e=Ki(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function hm(i,t){let e=Ki(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function um(i,t){i.uniform1iv(this.addr,t)}function dm(i,t){i.uniform2iv(this.addr,t)}function fm(i,t){i.uniform3iv(this.addr,t)}function pm(i,t){i.uniform4iv(this.addr,t)}function mm(i,t){i.uniform1uiv(this.addr,t)}function gm(i,t){i.uniform2uiv(this.addr,t)}function _m(i,t){i.uniform3uiv(this.addr,t)}function xm(i,t){i.uniform4uiv(this.addr,t)}function vm(i,t,e){let n=this.cache,s=t.length,r=Wa(e,s);_e(n,r)||(i.uniform1iv(this.addr,r),xe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=vl:a=Ah;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ym(i,t,e){let n=this.cache,s=t.length,r=Wa(e,s);_e(n,r)||(i.uniform1iv(this.addr,r),xe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||wh,r[a])}function Mm(i,t,e){let n=this.cache,s=t.length,r=Wa(e,s);_e(n,r)||(i.uniform1iv(this.addr,r),xe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Ch,r[a])}function Sm(i,t,e){let n=this.cache,s=t.length,r=Wa(e,s);_e(n,r)||(i.uniform1iv(this.addr,r),xe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Eh,r[a])}function bm(i){switch(i){case 5126:return sm;case 35664:return rm;case 35665:return am;case 35666:return om;case 35674:return lm;case 35675:return cm;case 35676:return hm;case 5124:case 35670:return um;case 35667:case 35671:return dm;case 35668:case 35672:return fm;case 35669:case 35673:return pm;case 5125:return mm;case 36294:return gm;case 36295:return _m;case 36296:return xm;case 35678:case 36198:case 36298:case 36306:case 35682:return vm;case 35679:case 36299:case 36307:return ym;case 35680:case 36300:case 36308:case 36293:return Mm;case 36289:case 36303:case 36311:case 36292:return Sm}}var yl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=im(e.type)}},Ml=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bm(e.type)}},Sl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},_l=/(\w+)(\])?(\[|\.)?/g;function uh(i,t){i.seq.push(t),i.map[t.id]=t}function Tm(i,t,e){let n=i.name,s=n.length;for(_l.lastIndex=0;;){let r=_l.exec(n),a=_l.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){uh(e,c===void 0?new yl(o,i,t):new Ml(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Sl(o),uh(e,f)),e=f}}}var Ji=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Tm(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function dh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Am=37297,Em=0;function wm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var fh=new Dt;function Cm(i){Ht._getMatrix(fh,Ht.workingColorSpace,i);let t=`mat3( ${fh.elements.map(e=>e.toFixed(4))} )`;switch(Ht.getTransfer(i)){case ls:return[t,"LinearTransferOETF"];case $t:return[t,"sRGBTransferOETF"];default:return Rt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ph(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+wm(i.getShaderSource(t),o)}else return r}function Rm(i,t){let e=Cm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var Pm={[qo]:"Linear",[Yo]:"Reinhard",[Zo]:"Cineon",[$o]:"ACESFilmic",[Ko]:"AgX",[Qo]:"Neutral",[Jo]:"Custom"};function Im(i,t){let e=Pm[t];return e===void 0?(Rt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var za=new F;function Lm(){Ht.getLuminanceCoefficients(za);let i=za.x.toFixed(4),t=za.y.toFixed(4),e=za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)}function Nm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Um(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Gs(i){return i!==""}function mh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Fm=/^[ \t]*#include +<([\w\d./]+)>/gm;function bl(i){return i.replace(Fm,Bm)}var Om=new Map;function Bm(i,t){let e=Bt[t];if(e===void 0){let n=Om.get(t);if(n!==void 0)e=Bt[n],Rt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return bl(e)}var zm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _h(i){return i.replace(zm,Vm)}function Vm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var km={[Ps]:"SHADOWMAP_TYPE_PCF",[qi]:"SHADOWMAP_TYPE_VSM"};function Gm(i){return km[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Hm={[jn]:"ENVMAP_TYPE_CUBE",[mi]:"ENVMAP_TYPE_CUBE",[Is]:"ENVMAP_TYPE_CUBE_UV"};function Wm(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Hm[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var Xm={[mi]:"ENVMAP_MODE_REFRACTION"};function qm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Xm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ym={[Xo]:"ENVMAP_BLENDING_MULTIPLY",[Oc]:"ENVMAP_BLENDING_MIX",[Bc]:"ENVMAP_BLENDING_ADD"};function Zm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ym[i.combine]||"ENVMAP_BLENDING_NONE"}function $m(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Jm(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Gm(e),c=Wm(e),u=qm(e),f=Zm(e),h=$m(e),p=Dm(e),_=Nm(r),y=s.createProgram(),m,d,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Gs).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Gs).join(`
`),d.length>0&&(d+=`
`)):(m=[xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),d=[xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==rn?"#define TONE_MAPPING":"",e.toneMapping!==rn?Bt.tonemapping_pars_fragment:"",e.toneMapping!==rn?Im("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,Rm("linearToOutputTexel",e.outputColorSpace),Lm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gs).join(`
`)),a=bl(a),a=mh(a,e),a=gh(a,e),o=bl(o),o=mh(o,e),o=gh(o,e),a=_h(a),o=_h(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===ol?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ol?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let C=E+m+a,M=E+d+o,A=dh(s,s.VERTEX_SHADER,C),S=dh(s,s.FRAGMENT_SHADER,M);s.attachShader(y,A),s.attachShader(y,S),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function w(P){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(y)||"",W=s.getShaderInfoLog(A)||"",X=s.getShaderInfoLog(S)||"",B=N.trim(),O=W.trim(),k=X.trim(),Y=!0,tt=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,A,S);else{let et=ph(s,A,"vertex"),it=ph(s,S,"fragment");It("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+B+`
`+et+`
`+it)}else B!==""?Rt("WebGLProgram: Program Info Log:",B):(O===""||k==="")&&(tt=!1);tt&&(P.diagnostics={runnable:Y,programLog:B,vertexShader:{log:O,prefix:m},fragmentShader:{log:k,prefix:d}})}s.deleteShader(A),s.deleteShader(S),x=new Ji(s,y),T=Um(s,y)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(y,Am)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Em++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=A,this.fragmentShader=S,this}var Km=0,Tl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Al(t),e.set(t,n)),n}},Al=class{constructor(t){this.id=Km++,this.code=t,this.usedTimes=0}};function Qm(i){return i===ni||i===Os||i===Bs}function jm(i,t,e,n,s,r){let a=new ki,o=new Tl,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return l.add(x),x===0?"uv":`uv${x}`}function y(x,T,R,P,N,W){let X=P.fog,B=N.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Y=t.get(x.envMap||O,k),tt=Y&&Y.mapping===Is?Y.image.height:null,et=p[x.type];x.precision!==null&&(h=n.getMaxPrecision(x.precision),h!==x.precision&&Rt("WebGLProgram.getParameters:",x.precision,"not supported, using",h,"instead."));let it=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,mt=it!==void 0?it.length:0,kt=0;B.morphAttributes.position!==void 0&&(kt=1),B.morphAttributes.normal!==void 0&&(kt=2),B.morphAttributes.color!==void 0&&(kt=3);let ne,Wt,$,st;if(et){let yt=yn[et];ne=yt.vertexShader,Wt=yt.fragmentShader}else{ne=x.vertexShader,Wt=x.fragmentShader;let yt=o.getVertexShaderStage(x),he=o.getFragmentShaderStage(x);o.update(x,yt,he),$=yt.id,st=he.id}let Q=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),gt=N.isInstancedMesh===!0,_t=N.isBatchedMesh===!0,qt=!!x.map,Lt=!!x.matcap,Zt=!!Y,Gt=!!x.aoMap,Nt=!!x.lightMap,le=!!x.bumpMap&&x.wireframe===!1,ie=!!x.normalMap,ve=!!x.displacementMap,Se=!!x.emissiveMap,ce=!!x.metalnessMap,me=!!x.roughnessMap,L=x.anisotropy>0,Fe=x.clearcoat>0,Jt=x.dispersion>0,b=x.iridescence>0,g=x.sheen>0,U=x.transmission>0,G=L&&!!x.anisotropyMap,q=Fe&&!!x.clearcoatMap,nt=Fe&&!!x.clearcoatNormalMap,at=Fe&&!!x.clearcoatRoughnessMap,Z=b&&!!x.iridescenceMap,K=b&&!!x.iridescenceThicknessMap,ot=g&&!!x.sheenColorMap,At=g&&!!x.sheenRoughnessMap,ht=!!x.specularMap,lt=!!x.specularColorMap,Ct=!!x.specularIntensityMap,Pt=U&&!!x.transmissionMap,Ut=U&&!!x.thicknessMap,I=!!x.gradientMap,rt=!!x.alphaMap,J=x.alphaTest>0,ct=!!x.alphaHash,pt=!!x.extensions,j=rn;x.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(j=i.toneMapping);let bt={shaderID:et,shaderType:x.type,shaderName:x.name,vertexShader:ne,fragmentShader:Wt,defines:x.defines,customVertexShaderID:$,customFragmentShaderID:st,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:h,batching:_t,batchingColor:_t&&N._colorsTexture!==null,instancing:gt,instancingColor:gt&&N.instanceColor!==null,instancingMorph:gt&&N.morphTexture!==null,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ht.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:qt,matcap:Lt,envMap:Zt,envMapMode:Zt&&Y.mapping,envMapCubeUVHeight:tt,aoMap:Gt,lightMap:Nt,bumpMap:le,normalMap:ie,displacementMap:ve,emissiveMap:Se,normalMapObjectSpace:ie&&x.normalMapType===kc,normalMapTangentSpace:ie&&x.normalMapType===Ua,packedNormalMap:ie&&x.normalMapType===Ua&&Qm(x.normalMap.format),metalnessMap:ce,roughnessMap:me,anisotropy:L,anisotropyMap:G,clearcoat:Fe,clearcoatMap:q,clearcoatNormalMap:nt,clearcoatRoughnessMap:at,dispersion:Jt,iridescence:b,iridescenceMap:Z,iridescenceThicknessMap:K,sheen:g,sheenColorMap:ot,sheenRoughnessMap:At,specularMap:ht,specularColorMap:lt,specularIntensityMap:Ct,transmission:U,transmissionMap:Pt,thicknessMap:Ut,gradientMap:I,opaque:x.transparent===!1&&x.blending===ui&&x.alphaToCoverage===!1,alphaMap:rt,alphaTest:J,alphaHash:ct,combine:x.combine,mapUv:qt&&_(x.map.channel),aoMapUv:Gt&&_(x.aoMap.channel),lightMapUv:Nt&&_(x.lightMap.channel),bumpMapUv:le&&_(x.bumpMap.channel),normalMapUv:ie&&_(x.normalMap.channel),displacementMapUv:ve&&_(x.displacementMap.channel),emissiveMapUv:Se&&_(x.emissiveMap.channel),metalnessMapUv:ce&&_(x.metalnessMap.channel),roughnessMapUv:me&&_(x.roughnessMap.channel),anisotropyMapUv:G&&_(x.anisotropyMap.channel),clearcoatMapUv:q&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:nt&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Z&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:K&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:At&&_(x.sheenRoughnessMap.channel),specularMapUv:ht&&_(x.specularMap.channel),specularColorMapUv:lt&&_(x.specularColorMap.channel),specularIntensityMapUv:Ct&&_(x.specularIntensityMap.channel),transmissionMapUv:Pt&&_(x.transmissionMap.channel),thicknessMapUv:Ut&&_(x.thicknessMap.channel),alphaMapUv:rt&&_(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ie||L),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(qt||rt),fog:!!X,useFog:x.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&ie===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:St,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:kt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:W.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:j,decodeVideoTexture:qt&&x.map.isVideoTexture===!0&&Ht.getTransfer(x.map.colorSpace)===$t,decodeVideoTextureEmissive:Se&&x.emissiveMap.isVideoTexture===!0&&Ht.getTransfer(x.emissiveMap.colorSpace)===$t,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Je,flipSided:x.side===Ne,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:pt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&x.extensions.multiDraw===!0||_t)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return bt.vertexUv1s=l.has(1),bt.vertexUv2s=l.has(2),bt.vertexUv3s=l.has(3),l.clear(),bt}function m(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)T.push(R),T.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(d(T,x),E(T,x),T.push(i.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function d(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapCubeUVHeight),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.morphAttributeCount),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function E(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function C(x){let T=p[x.type],R;if(T){let P=yn[T];R=jc.clone(P.uniforms)}else R=x.uniforms;return R}function M(x,T){let R=u.get(T);return R!==void 0?++R.usedTimes:(R=new Jm(i,T,x,s),c.push(R),u.set(T,R)),R}function A(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function S(x){o.remove(x)}function w(){o.dispose()}return{getParameters:y,getProgramCacheKey:m,getUniforms:C,acquireProgram:M,releaseProgram:A,releaseShaderCache:S,programs:c,dispose:w}}function tg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function eg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function vh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function yh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,_,y,m,d){let E=i[t];return E===void 0?(E={id:h.id,object:h,geometry:p,material:_,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:m,group:d},i[t]=E):(E.id=h.id,E.object=h,E.geometry=p,E.material=_,E.materialVariant=a(h),E.groupOrder=y,E.renderOrder=h.renderOrder,E.z=m,E.group=d),t++,E}function l(h,p,_,y,m,d){let E=o(h,p,_,y,m,d);_.transmission>0?n.push(E):_.transparent===!0?s.push(E):e.push(E)}function c(h,p,_,y,m,d){let E=o(h,p,_,y,m,d);_.transmission>0?n.unshift(E):_.transparent===!0?s.unshift(E):e.unshift(E)}function u(h,p,_){e.length>1&&e.sort(h||eg),n.length>1&&n.sort(p||vh),s.length>1&&s.sort(p||vh),_&&(e.reverse(),n.reverse(),s.reverse())}function f(){for(let h=t,p=i.length;h<p;h++){let _=i[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function ng(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new yh,i.set(n,[a])):s>=r.length?(a=new yh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function ig(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Ot};break;case"SpotLight":e={position:new F,direction:new F,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function sg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var rg=0;function ag(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function og(i){let t=new ig,e=sg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new re,a=new re;function o(c){let u=0,f=0,h=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let p=0,_=0,y=0,m=0,d=0,E=0,C=0,M=0,A=0,S=0,w=0;c.sort(ag);for(let T=0,R=c.length;T<R;T++){let P=c[T],N=P.color,W=P.intensity,X=P.distance,B=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ni?B=P.shadow.map.texture:B=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=N.r*W,f+=N.g*W,h+=N.b*W;else if(P.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(P.sh.coefficients[O],W);w++}else if(P.isDirectionalLight){let O=t.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let k=P.shadow,Y=e.get(P);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,n.directionalShadow[p]=Y,n.directionalShadowMap[p]=B,n.directionalShadowMatrix[p]=P.shadow.matrix,E++}n.directional[p]=O,p++}else if(P.isSpotLight){let O=t.get(P);O.position.setFromMatrixPosition(P.matrixWorld),O.color.copy(N).multiplyScalar(W),O.distance=X,O.coneCos=Math.cos(P.angle),O.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),O.decay=P.decay,n.spot[y]=O;let k=P.shadow;if(P.map&&(n.spotLightMap[A]=P.map,A++,k.updateMatrices(P),P.castShadow&&S++),n.spotLightMatrix[y]=k.matrix,P.castShadow){let Y=e.get(P);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,n.spotShadow[y]=Y,n.spotShadowMap[y]=B,M++}y++}else if(P.isRectAreaLight){let O=t.get(P);O.color.copy(N).multiplyScalar(W),O.halfWidth.set(P.width*.5,0,0),O.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=O,m++}else if(P.isPointLight){let O=t.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),O.distance=P.distance,O.decay=P.decay,P.castShadow){let k=P.shadow,Y=e.get(P);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,Y.shadowCameraNear=k.camera.near,Y.shadowCameraFar=k.camera.far,n.pointShadow[_]=Y,n.pointShadowMap[_]=B,n.pointShadowMatrix[_]=P.shadow.matrix,C++}n.point[_]=O,_++}else if(P.isHemisphereLight){let O=t.get(P);O.skyColor.copy(P.color).multiplyScalar(W),O.groundColor.copy(P.groundColor).multiplyScalar(W),n.hemi[d]=O,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let x=n.hash;(x.directionalLength!==p||x.pointLength!==_||x.spotLength!==y||x.rectAreaLength!==m||x.hemiLength!==d||x.numDirectionalShadows!==E||x.numPointShadows!==C||x.numSpotShadows!==M||x.numSpotMaps!==A||x.numLightProbes!==w)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=m,n.point.length=_,n.hemi.length=d,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=C,n.pointShadowMap.length=C,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=C,n.spotLightMatrix.length=M+A-S,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=w,x.directionalLength=p,x.pointLength=_,x.spotLength=y,x.rectAreaLength=m,x.hemiLength=d,x.numDirectionalShadows=E,x.numPointShadows=C,x.numSpotShadows=M,x.numSpotMaps=A,x.numLightProbes=w,n.version=rg++)}function l(c,u){let f=0,h=0,p=0,_=0,y=0,m=u.matrixWorldInverse;for(let d=0,E=c.length;d<E;d++){let C=c[d];if(C.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(C.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(C.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(C.isRectAreaLight){let M=n.rectArea[_];M.position.setFromMatrixPosition(C.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(C.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(C.width*.5,0,0),M.halfHeight.set(0,C.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),_++}else if(C.isPointLight){let M=n.point[h];M.position.setFromMatrixPosition(C.matrixWorld),M.position.applyMatrix4(m),h++}else if(C.isHemisphereLight){let M=n.hemi[y];M.direction.setFromMatrixPosition(C.matrixWorld),M.direction.transformDirection(m),y++}}}return{setup:o,setupView:l,state:n}}function Mh(i){let t=new og(i),e=[],n=[],s=[];function r(h){f.camera=h,e.length=0,n.length=0,s.length=0}function a(h){e.push(h)}function o(h){n.push(h)}function l(h){s.push(h)}function c(){t.setup(e)}function u(h){t.setupView(e,h)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function lg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Mh(i),t.set(s,[o])):r>=a.length?(o=new Mh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var cg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hg=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ug=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],dg=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Sh=new re,ks=new F,xl=new F;function fg(i,t,e){let n=new Wi,s=new Vt,r=new Vt,a=new ae,o=new Fr,l=new Or,c={},u=e.maxTextureSize,f={[Pn]:Ne,[Ne]:Pn,[Je]:Je},h=new De({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:cg,fragmentShader:hg}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let _=new Pe;_.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Te(_,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ps;let d=this.type;this.render=function(S,w,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===xc&&(Rt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ps);let T=i.getRenderTarget(),R=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),N=i.state;N.setBlending(_n),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let W=d!==this.type;W&&w.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(B=>B.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,B=S.length;X<B;X++){let O=S[X],k=O.shadow;if(k===void 0){Rt("WebGLShadowMap:",O,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Y=k.getFrameExtents();s.multiply(Y),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Y.x),s.x=r.x*Y.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Y.y),s.y=r.y*Y.y,k.mapSize.y=r.y));let tt=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=tt,k.map===null||W===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===qi){if(O.isPointLight){Rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new We(s.x,s.y,{format:ni,type:xn,minFilter:be,magFilter:be,generateMipmaps:!1}),k.map.texture.name=O.name+".shadowMap",k.map.depthTexture=new Dn(s.x,s.y,on),k.map.depthTexture.name=O.name+".shadowMapDepth",k.map.depthTexture.format=pn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Me,k.map.depthTexture.magFilter=Me}else O.isPointLight?(k.map=new ka(s.x),k.map.depthTexture=new Nr(s.x,an)):(k.map=new We(s.x,s.y),k.map.depthTexture=new Dn(s.x,s.y,an)),k.map.depthTexture.name=O.name+".shadowMap",k.map.depthTexture.format=pn,this.type===Ps?(k.map.depthTexture.compareFunction=tt?Oa:Fa,k.map.depthTexture.minFilter=be,k.map.depthTexture.magFilter=be):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Me,k.map.depthTexture.magFilter=Me);k.camera.updateProjectionMatrix()}let et=k.map.isWebGLCubeRenderTarget?6:1;for(let it=0;it<et;it++){if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,it),i.clear();else{it===0&&(i.setRenderTarget(k.map),i.clear());let mt=k.getViewport(it);a.set(r.x*mt.x,r.y*mt.y,r.x*mt.z,r.y*mt.w),N.viewport(a)}if(O.isPointLight){let mt=k.camera,kt=k.matrix,ne=O.distance||mt.far;ne!==mt.far&&(mt.far=ne,mt.updateProjectionMatrix()),ks.setFromMatrixPosition(O.matrixWorld),mt.position.copy(ks),xl.copy(mt.position),xl.add(ug[it]),mt.up.copy(dg[it]),mt.lookAt(xl),mt.updateMatrixWorld(),kt.makeTranslation(-ks.x,-ks.y,-ks.z),Sh.multiplyMatrices(mt.projectionMatrix,mt.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Sh,mt.coordinateSystem,mt.reversedDepth)}else k.updateMatrices(O);n=k.getFrustum(),M(w,x,k.camera,O,this.type)}k.isPointLightShadow!==!0&&this.type===qi&&E(k,x),k.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(T,R,P)};function E(S,w){let x=t.update(y);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new We(s.x,s.y,{format:ni,type:xn})),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value=S.mapSize,h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(w,null,x,h,y,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(w,null,x,p,y,null)}function C(S,w,x,T){let R=null,P=x.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)R=P;else if(R=x.isPointLight===!0?l:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let N=R.uuid,W=w.uuid,X=c[N];X===void 0&&(X={},c[N]=X);let B=X[W];B===void 0&&(B=R.clone(),X[W]=B,w.addEventListener("dispose",A)),R=B}if(R.visible=w.visible,R.wireframe=w.wireframe,T===qi?R.side=w.shadowSide!==null?w.shadowSide:w.side:R.side=w.shadowSide!==null?w.shadowSide:f[w.side],R.alphaMap=w.alphaMap,R.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,R.map=w.map,R.clipShadows=w.clipShadows,R.clippingPlanes=w.clippingPlanes,R.clipIntersection=w.clipIntersection,R.displacementMap=w.displacementMap,R.displacementScale=w.displacementScale,R.displacementBias=w.displacementBias,R.wireframeLinewidth=w.wireframeLinewidth,R.linewidth=w.linewidth,x.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=i.properties.get(R);N.light=x}return R}function M(S,w,x,T,R){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===qi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,S.matrixWorld);let W=t.update(S),X=S.material;if(Array.isArray(X)){let B=W.groups;for(let O=0,k=B.length;O<k;O++){let Y=B[O],tt=X[Y.materialIndex];if(tt&&tt.visible){let et=C(S,tt,T,R);S.onBeforeShadow(i,S,w,x,W,et,Y),i.renderBufferDirect(x,null,W,et,S,Y),S.onAfterShadow(i,S,w,x,W,et,Y)}}}else if(X.visible){let B=C(S,X,T,R);S.onBeforeShadow(i,S,w,x,W,B,null),i.renderBufferDirect(x,null,W,B,S,null),S.onAfterShadow(i,S,w,x,W,B,null)}}let N=S.children;for(let W=0,X=N.length;W<X;W++)M(N[W],w,x,T,R)}function A(S){S.target.removeEventListener("dispose",A);for(let x in c){let T=c[x],R=S.target.uuid;R in T&&(T[R].dispose(),delete T[R])}}}function pg(i,t){function e(){let I=!1,rt=new ae,J=null,ct=new ae(0,0,0,0);return{setMask:function(pt){J!==pt&&!I&&(i.colorMask(pt,pt,pt,pt),J=pt)},setLocked:function(pt){I=pt},setClear:function(pt,j,bt,yt,he){he===!0&&(pt*=yt,j*=yt,bt*=yt),rt.set(pt,j,bt,yt),ct.equals(rt)===!1&&(i.clearColor(pt,j,bt,yt),ct.copy(rt))},reset:function(){I=!1,J=null,ct.set(-1,0,0,0)}}}function n(){let I=!1,rt=!1,J=null,ct=null,pt=null;return{setReversed:function(j){if(rt!==j){let bt=t.get("EXT_clip_control");j?bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.ZERO_TO_ONE_EXT):bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.NEGATIVE_ONE_TO_ONE_EXT),rt=j;let yt=pt;pt=null,this.setClear(yt)}},getReversed:function(){return rt},setTest:function(j){j?Q(i.DEPTH_TEST):St(i.DEPTH_TEST)},setMask:function(j){J!==j&&!I&&(i.depthMask(j),J=j)},setFunc:function(j){if(rt&&(j=Kc[j]),ct!==j){switch(j){case _r:i.depthFunc(i.NEVER);break;case xr:i.depthFunc(i.ALWAYS);break;case vr:i.depthFunc(i.LESS);break;case di:i.depthFunc(i.LEQUAL);break;case yr:i.depthFunc(i.EQUAL);break;case Mr:i.depthFunc(i.GEQUAL);break;case Sr:i.depthFunc(i.GREATER);break;case br:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=j}},setLocked:function(j){I=j},setClear:function(j){pt!==j&&(pt=j,rt&&(j=1-j),i.clearDepth(j))},reset:function(){I=!1,J=null,ct=null,pt=null,rt=!1}}}function s(){let I=!1,rt=null,J=null,ct=null,pt=null,j=null,bt=null,yt=null,he=null;return{setTest:function(te){I||(te?Q(i.STENCIL_TEST):St(i.STENCIL_TEST))},setMask:function(te){rt!==te&&!I&&(i.stencilMask(te),rt=te)},setFunc:function(te,cn,hn){(J!==te||ct!==cn||pt!==hn)&&(i.stencilFunc(te,cn,hn),J=te,ct=cn,pt=hn)},setOp:function(te,cn,hn){(j!==te||bt!==cn||yt!==hn)&&(i.stencilOp(te,cn,hn),j=te,bt=cn,yt=hn)},setLocked:function(te){I=te},setClear:function(te){he!==te&&(i.clearStencil(te),he=te)},reset:function(){I=!1,rt=null,J=null,ct=null,pt=null,j=null,bt=null,yt=null,he=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},f={},h={},p=new WeakMap,_=[],y=null,m=!1,d=null,E=null,C=null,M=null,A=null,S=null,w=null,x=new Ot(0,0,0),T=0,R=!1,P=null,N=null,W=null,X=null,B=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Y=0,tt=i.getParameter(i.VERSION);tt.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(tt)[1]),k=Y>=1):tt.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),k=Y>=2);let et=null,it={},mt=i.getParameter(i.SCISSOR_BOX),kt=i.getParameter(i.VIEWPORT),ne=new ae().fromArray(mt),Wt=new ae().fromArray(kt);function $(I,rt,J,ct){let pt=new Uint8Array(4),j=i.createTexture();i.bindTexture(I,j),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let bt=0;bt<J;bt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(rt+bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return j}let st={};st[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),st[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),st[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(i.DEPTH_TEST),a.setFunc(di),le(!1),ie(ko),Q(i.CULL_FACE),Gt(_n);function Q(I){u[I]!==!0&&(i.enable(I),u[I]=!0)}function St(I){u[I]!==!1&&(i.disable(I),u[I]=!1)}function gt(I,rt){return h[I]!==rt?(i.bindFramebuffer(I,rt),h[I]=rt,I===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=rt),I===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function _t(I,rt){let J=_,ct=!1;if(I){J=p.get(rt),J===void 0&&(J=[],p.set(rt,J));let pt=I.textures;if(J.length!==pt.length||J[0]!==i.COLOR_ATTACHMENT0){for(let j=0,bt=pt.length;j<bt;j++)J[j]=i.COLOR_ATTACHMENT0+j;J.length=pt.length,ct=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,ct=!0);ct&&i.drawBuffers(J)}function qt(I){return y!==I?(i.useProgram(I),y=I,!0):!1}let Lt={[qn]:i.FUNC_ADD,[yc]:i.FUNC_SUBTRACT,[Mc]:i.FUNC_REVERSE_SUBTRACT};Lt[Sc]=i.MIN,Lt[bc]=i.MAX;let Zt={[Tc]:i.ZERO,[Ac]:i.ONE,[Ec]:i.SRC_COLOR,[mr]:i.SRC_ALPHA,[Lc]:i.SRC_ALPHA_SATURATE,[Pc]:i.DST_COLOR,[Cc]:i.DST_ALPHA,[wc]:i.ONE_MINUS_SRC_COLOR,[gr]:i.ONE_MINUS_SRC_ALPHA,[Ic]:i.ONE_MINUS_DST_COLOR,[Rc]:i.ONE_MINUS_DST_ALPHA,[Dc]:i.CONSTANT_COLOR,[Nc]:i.ONE_MINUS_CONSTANT_COLOR,[Uc]:i.CONSTANT_ALPHA,[Fc]:i.ONE_MINUS_CONSTANT_ALPHA};function Gt(I,rt,J,ct,pt,j,bt,yt,he,te){if(I===_n){m===!0&&(St(i.BLEND),m=!1);return}if(m===!1&&(Q(i.BLEND),m=!0),I!==vc){if(I!==d||te!==R){if((E!==qn||A!==qn)&&(i.blendEquation(i.FUNC_ADD),E=qn,A=qn),te)switch(I){case ui:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Go:i.blendFunc(i.ONE,i.ONE);break;case Ho:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:It("WebGLState: Invalid blending: ",I);break}else switch(I){case ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Go:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ho:It("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wo:It("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:It("WebGLState: Invalid blending: ",I);break}C=null,M=null,S=null,w=null,x.set(0,0,0),T=0,d=I,R=te}return}pt=pt||rt,j=j||J,bt=bt||ct,(rt!==E||pt!==A)&&(i.blendEquationSeparate(Lt[rt],Lt[pt]),E=rt,A=pt),(J!==C||ct!==M||j!==S||bt!==w)&&(i.blendFuncSeparate(Zt[J],Zt[ct],Zt[j],Zt[bt]),C=J,M=ct,S=j,w=bt),(yt.equals(x)===!1||he!==T)&&(i.blendColor(yt.r,yt.g,yt.b,he),x.copy(yt),T=he),d=I,R=!1}function Nt(I,rt){I.side===Je?St(i.CULL_FACE):Q(i.CULL_FACE);let J=I.side===Ne;rt&&(J=!J),le(J),I.blending===ui&&I.transparent===!1?Gt(_n):Gt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ct=I.stencilWrite;o.setTest(ct),ct&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Se(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):St(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(I){P!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),P=I)}function ie(I){I!==gc?(Q(i.CULL_FACE),I!==N&&(I===ko?i.cullFace(i.BACK):I===_c?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):St(i.CULL_FACE),N=I}function ve(I){I!==W&&(k&&i.lineWidth(I),W=I)}function Se(I,rt,J){I?(Q(i.POLYGON_OFFSET_FILL),(X!==rt||B!==J)&&(X=rt,B=J,a.getReversed()&&(rt=-rt),i.polygonOffset(rt,J))):St(i.POLYGON_OFFSET_FILL)}function ce(I){I?Q(i.SCISSOR_TEST):St(i.SCISSOR_TEST)}function me(I){I===void 0&&(I=i.TEXTURE0+O-1),et!==I&&(i.activeTexture(I),et=I)}function L(I,rt,J){J===void 0&&(et===null?J=i.TEXTURE0+O-1:J=et);let ct=it[J];ct===void 0&&(ct={type:void 0,texture:void 0},it[J]=ct),(ct.type!==I||ct.texture!==rt)&&(et!==J&&(i.activeTexture(J),et=J),i.bindTexture(I,rt||st[I]),ct.type=I,ct.texture=rt)}function Fe(){let I=it[et];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Jt(){try{i.compressedTexImage2D(...arguments)}catch(I){It("WebGLState:",I)}}function b(){try{i.compressedTexImage3D(...arguments)}catch(I){It("WebGLState:",I)}}function g(){try{i.texSubImage2D(...arguments)}catch(I){It("WebGLState:",I)}}function U(){try{i.texSubImage3D(...arguments)}catch(I){It("WebGLState:",I)}}function G(){try{i.compressedTexSubImage2D(...arguments)}catch(I){It("WebGLState:",I)}}function q(){try{i.compressedTexSubImage3D(...arguments)}catch(I){It("WebGLState:",I)}}function nt(){try{i.texStorage2D(...arguments)}catch(I){It("WebGLState:",I)}}function at(){try{i.texStorage3D(...arguments)}catch(I){It("WebGLState:",I)}}function Z(){try{i.texImage2D(...arguments)}catch(I){It("WebGLState:",I)}}function K(){try{i.texImage3D(...arguments)}catch(I){It("WebGLState:",I)}}function ot(I){return f[I]!==void 0?f[I]:i.getParameter(I)}function At(I,rt){f[I]!==rt&&(i.pixelStorei(I,rt),f[I]=rt)}function ht(I){ne.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),ne.copy(I))}function lt(I){Wt.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Wt.copy(I))}function Ct(I,rt){let J=c.get(rt);J===void 0&&(J=new WeakMap,c.set(rt,J));let ct=J.get(I);ct===void 0&&(ct=i.getUniformBlockIndex(rt,I.name),J.set(I,ct))}function Pt(I,rt){let ct=c.get(rt).get(I);l.get(rt)!==ct&&(i.uniformBlockBinding(rt,ct,I.__bindingPointIndex),l.set(rt,ct))}function Ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},et=null,it={},h={},p=new WeakMap,_=[],y=null,m=!1,d=null,E=null,C=null,M=null,A=null,S=null,w=null,x=new Ot(0,0,0),T=0,R=!1,P=null,N=null,W=null,X=null,B=null,ne.set(0,0,i.canvas.width,i.canvas.height),Wt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:St,bindFramebuffer:gt,drawBuffers:_t,useProgram:qt,setBlending:Gt,setMaterial:Nt,setFlipSided:le,setCullFace:ie,setLineWidth:ve,setPolygonOffset:Se,setScissorTest:ce,activeTexture:me,bindTexture:L,unbindTexture:Fe,compressedTexImage2D:Jt,compressedTexImage3D:b,texImage2D:Z,texImage3D:K,pixelStorei:At,getParameter:ot,updateUBOMapping:Ct,uniformBlockBinding:Pt,texStorage2D:nt,texStorage3D:at,texSubImage2D:g,texSubImage3D:U,compressedTexSubImage2D:G,compressedTexSubImage3D:q,scissor:ht,viewport:lt,reset:Ut}}function mg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Vt,u=new WeakMap,f=new Set,h,p=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(b,g){return _?new OffscreenCanvas(b,g):cs("canvas")}function m(b,g,U){let G=1,q=Jt(b);if((q.width>U||q.height>U)&&(G=U/Math.max(q.width,q.height)),G<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let nt=Math.floor(G*q.width),at=Math.floor(G*q.height);h===void 0&&(h=y(nt,at));let Z=g?y(nt,at):h;return Z.width=nt,Z.height=at,Z.getContext("2d").drawImage(b,0,0,nt,at),Rt("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+nt+"x"+at+")."),Z}else return"data"in b&&Rt("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),b;return b}function d(b){return b.generateMipmaps}function E(b){i.generateMipmap(b)}function C(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(b,g,U,G,q,nt=!1){if(b!==null){if(i[b]!==void 0)return i[b];Rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let at;G&&(at=t.get("EXT_texture_norm16"),at||Rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=g;if(g===i.RED&&(U===i.FLOAT&&(Z=i.R32F),U===i.HALF_FLOAT&&(Z=i.R16F),U===i.UNSIGNED_BYTE&&(Z=i.R8),U===i.UNSIGNED_SHORT&&at&&(Z=at.R16_EXT),U===i.SHORT&&at&&(Z=at.R16_SNORM_EXT)),g===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(Z=i.R8UI),U===i.UNSIGNED_SHORT&&(Z=i.R16UI),U===i.UNSIGNED_INT&&(Z=i.R32UI),U===i.BYTE&&(Z=i.R8I),U===i.SHORT&&(Z=i.R16I),U===i.INT&&(Z=i.R32I)),g===i.RG&&(U===i.FLOAT&&(Z=i.RG32F),U===i.HALF_FLOAT&&(Z=i.RG16F),U===i.UNSIGNED_BYTE&&(Z=i.RG8),U===i.UNSIGNED_SHORT&&at&&(Z=at.RG16_EXT),U===i.SHORT&&at&&(Z=at.RG16_SNORM_EXT)),g===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(Z=i.RG8UI),U===i.UNSIGNED_SHORT&&(Z=i.RG16UI),U===i.UNSIGNED_INT&&(Z=i.RG32UI),U===i.BYTE&&(Z=i.RG8I),U===i.SHORT&&(Z=i.RG16I),U===i.INT&&(Z=i.RG32I)),g===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),U===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),U===i.UNSIGNED_INT&&(Z=i.RGB32UI),U===i.BYTE&&(Z=i.RGB8I),U===i.SHORT&&(Z=i.RGB16I),U===i.INT&&(Z=i.RGB32I)),g===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),U===i.UNSIGNED_INT&&(Z=i.RGBA32UI),U===i.BYTE&&(Z=i.RGBA8I),U===i.SHORT&&(Z=i.RGBA16I),U===i.INT&&(Z=i.RGBA32I)),g===i.RGB&&(U===i.UNSIGNED_SHORT&&at&&(Z=at.RGB16_EXT),U===i.SHORT&&at&&(Z=at.RGB16_SNORM_EXT),U===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),g===i.RGBA){let K=nt?ls:Ht.getTransfer(q);U===i.FLOAT&&(Z=i.RGBA32F),U===i.HALF_FLOAT&&(Z=i.RGBA16F),U===i.UNSIGNED_BYTE&&(Z=K===$t?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT&&at&&(Z=at.RGBA16_EXT),U===i.SHORT&&at&&(Z=at.RGBA16_SNORM_EXT),U===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function A(b,g){let U;return b?g===null||g===an||g===Zi?U=i.DEPTH24_STENCIL8:g===on?U=i.DEPTH32F_STENCIL8:g===Yi&&(U=i.DEPTH24_STENCIL8,Rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===an||g===Zi?U=i.DEPTH_COMPONENT24:g===on?U=i.DEPTH_COMPONENT32F:g===Yi&&(U=i.DEPTH_COMPONENT16),U}function S(b,g){return d(b)===!0||b.isFramebufferTexture&&b.minFilter!==Me&&b.minFilter!==be?Math.log2(Math.max(g.width,g.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?g.mipmaps.length:1}function w(b){let g=b.target;g.removeEventListener("dispose",w),T(g),g.isVideoTexture&&u.delete(g),g.isHTMLTexture&&f.delete(g)}function x(b){let g=b.target;g.removeEventListener("dispose",x),P(g)}function T(b){let g=n.get(b);if(g.__webglInit===void 0)return;let U=b.source,G=p.get(U);if(G){let q=G[g.__cacheKey];q.usedTimes--,q.usedTimes===0&&R(b),Object.keys(G).length===0&&p.delete(U)}n.remove(b)}function R(b){let g=n.get(b);i.deleteTexture(g.__webglTexture);let U=b.source,G=p.get(U);delete G[g.__cacheKey],a.memory.textures--}function P(b){let g=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(g.__webglFramebuffer[G]))for(let q=0;q<g.__webglFramebuffer[G].length;q++)i.deleteFramebuffer(g.__webglFramebuffer[G][q]);else i.deleteFramebuffer(g.__webglFramebuffer[G]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[G])}else{if(Array.isArray(g.__webglFramebuffer))for(let G=0;G<g.__webglFramebuffer.length;G++)i.deleteFramebuffer(g.__webglFramebuffer[G]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let G=0;G<g.__webglColorRenderbuffer.length;G++)g.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[G]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let U=b.textures;for(let G=0,q=U.length;G<q;G++){let nt=n.get(U[G]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),a.memory.textures--),n.remove(U[G])}n.remove(b)}let N=0;function W(){N=0}function X(){return N}function B(b){N=b}function O(){let b=N;return b>=s.maxTextures&&Rt("WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),N+=1,b}function k(b){let g=[];return g.push(b.wrapS),g.push(b.wrapT),g.push(b.wrapR||0),g.push(b.magFilter),g.push(b.minFilter),g.push(b.anisotropy),g.push(b.internalFormat),g.push(b.format),g.push(b.type),g.push(b.generateMipmaps),g.push(b.premultiplyAlpha),g.push(b.flipY),g.push(b.unpackAlignment),g.push(b.colorSpace),g.join()}function Y(b,g){let U=n.get(b);if(b.isVideoTexture&&L(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&U.__version!==b.version){let G=b.image;if(G===null)Rt("WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)Rt("WebGLRenderer: Texture marked for update but image is incomplete");else{St(U,b,g);return}}else b.isExternalTexture&&(U.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+g)}function tt(b,g){let U=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){St(U,b,g);return}else b.isExternalTexture&&(U.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+g)}function et(b,g){let U=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){St(U,b,g);return}e.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+g)}function it(b,g){let U=n.get(b);if(b.isCubeDepthTexture!==!0&&b.version>0&&U.__version!==b.version){gt(U,b,g);return}e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+g)}let mt={[Tr]:i.REPEAT,[fn]:i.CLAMP_TO_EDGE,[Ar]:i.MIRRORED_REPEAT},kt={[Me]:i.NEAREST,[zc]:i.NEAREST_MIPMAP_NEAREST,[Ls]:i.NEAREST_MIPMAP_LINEAR,[be]:i.LINEAR,[Qr]:i.LINEAR_MIPMAP_NEAREST,[ti]:i.LINEAR_MIPMAP_LINEAR},ne={[Gc]:i.NEVER,[Yc]:i.ALWAYS,[Hc]:i.LESS,[Fa]:i.LEQUAL,[Wc]:i.EQUAL,[Oa]:i.GEQUAL,[Xc]:i.GREATER,[qc]:i.NOTEQUAL};function Wt(b,g){if(g.type===on&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===be||g.magFilter===Qr||g.magFilter===Ls||g.magFilter===ti||g.minFilter===be||g.minFilter===Qr||g.minFilter===Ls||g.minFilter===ti)&&Rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,mt[g.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,mt[g.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,mt[g.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,kt[g.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,kt[g.minFilter]),g.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,ne[g.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Me||g.minFilter!==Ls&&g.minFilter!==ti||g.type===on&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let U=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function $(b,g){let U=!1;b.__webglInit===void 0&&(b.__webglInit=!0,g.addEventListener("dispose",w));let G=g.source,q=p.get(G);q===void 0&&(q={},p.set(G,q));let nt=k(g);if(nt!==b.__cacheKey){q[nt]===void 0&&(q[nt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),q[nt].usedTimes++;let at=q[b.__cacheKey];at!==void 0&&(q[b.__cacheKey].usedTimes--,at.usedTimes===0&&R(g)),b.__cacheKey=nt,b.__webglTexture=q[nt].texture}return U}function st(b,g,U){return Math.floor(Math.floor(b/U)/g)}function Q(b,g,U,G){let nt=b.updateRanges;if(nt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,U,G,g.data);else{nt.sort((At,ht)=>At.start-ht.start);let at=0;for(let At=1;At<nt.length;At++){let ht=nt[at],lt=nt[At],Ct=ht.start+ht.count,Pt=st(lt.start,g.width,4),Ut=st(ht.start,g.width,4);lt.start<=Ct+1&&Pt===Ut&&st(lt.start+lt.count-1,g.width,4)===Pt?ht.count=Math.max(ht.count,lt.start+lt.count-ht.start):(++at,nt[at]=lt)}nt.length=at+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),ot=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let At=0,ht=nt.length;At<ht;At++){let lt=nt[At],Ct=Math.floor(lt.start/4),Pt=Math.ceil(lt.count/4),Ut=Ct%g.width,I=Math.floor(Ct/g.width),rt=Pt,J=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,I),e.texSubImage2D(i.TEXTURE_2D,0,Ut,I,rt,J,U,G,g.data)}b.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,ot)}}function St(b,g,U){let G=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(G=i.TEXTURE_3D);let q=$(b,g),nt=g.source;e.bindTexture(G,b.__webglTexture,i.TEXTURE0+U);let at=n.get(nt);if(nt.version!==at.__version||q===!0){if(e.activeTexture(i.TEXTURE0+U),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){let J=Ht.getPrimaries(Ht.workingColorSpace),ct=g.colorSpace===Nn?null:Ht.getPrimaries(g.colorSpace),pt=g.colorSpace===Nn||J===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt)}e.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment);let K=m(g.image,!1,s.maxTextureSize);K=Fe(g,K);let ot=r.convert(g.format,g.colorSpace),At=r.convert(g.type),ht=M(g.internalFormat,ot,At,g.normalized,g.colorSpace,g.isVideoTexture);Wt(G,g);let lt,Ct=g.mipmaps,Pt=g.isVideoTexture!==!0,Ut=at.__version===void 0||q===!0,I=nt.dataReady,rt=S(g,K);if(g.isDepthTexture)ht=A(g.format===ei,g.type),Ut&&(Pt?e.texStorage2D(i.TEXTURE_2D,1,ht,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,ht,K.width,K.height,0,ot,At,null));else if(g.isDataTexture)if(Ct.length>0){Pt&&Ut&&e.texStorage2D(i.TEXTURE_2D,rt,ht,Ct[0].width,Ct[0].height);for(let J=0,ct=Ct.length;J<ct;J++)lt=Ct[J],Pt?I&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,lt.width,lt.height,ot,At,lt.data):e.texImage2D(i.TEXTURE_2D,J,ht,lt.width,lt.height,0,ot,At,lt.data);g.generateMipmaps=!1}else Pt?(Ut&&e.texStorage2D(i.TEXTURE_2D,rt,ht,K.width,K.height),I&&Q(g,K,ot,At)):e.texImage2D(i.TEXTURE_2D,0,ht,K.width,K.height,0,ot,At,K.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){Pt&&Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,rt,ht,Ct[0].width,Ct[0].height,K.depth);for(let J=0,ct=Ct.length;J<ct;J++)if(lt=Ct[J],g.format!==Ke)if(ot!==null)if(Pt){if(I)if(g.layerUpdates.size>0){let pt=dl(lt.width,lt.height,g.format,g.type);for(let j of g.layerUpdates){let bt=lt.data.subarray(j*pt/lt.data.BYTES_PER_ELEMENT,(j+1)*pt/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,j,lt.width,lt.height,1,ot,bt)}g.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,lt.width,lt.height,K.depth,ot,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,ht,lt.width,lt.height,K.depth,0,lt.data,0,0);else Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pt?I&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,lt.width,lt.height,K.depth,ot,At,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,ht,lt.width,lt.height,K.depth,0,ot,At,lt.data)}else{Pt&&Ut&&e.texStorage2D(i.TEXTURE_2D,rt,ht,Ct[0].width,Ct[0].height);for(let J=0,ct=Ct.length;J<ct;J++)lt=Ct[J],g.format!==Ke?ot!==null?Pt?I&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,lt.width,lt.height,ot,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,J,ht,lt.width,lt.height,0,lt.data):Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pt?I&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,lt.width,lt.height,ot,At,lt.data):e.texImage2D(i.TEXTURE_2D,J,ht,lt.width,lt.height,0,ot,At,lt.data)}else if(g.isDataArrayTexture)if(Pt){if(Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,rt,ht,K.width,K.height,K.depth),I)if(g.layerUpdates.size>0){let J=dl(K.width,K.height,g.format,g.type);for(let ct of g.layerUpdates){let pt=K.data.subarray(ct*J/K.data.BYTES_PER_ELEMENT,(ct+1)*J/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,K.width,K.height,1,ot,At,pt)}g.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ot,At,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ht,K.width,K.height,K.depth,0,ot,At,K.data);else if(g.isData3DTexture)Pt?(Ut&&e.texStorage3D(i.TEXTURE_3D,rt,ht,K.width,K.height,K.depth),I&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ot,At,K.data)):e.texImage3D(i.TEXTURE_3D,0,ht,K.width,K.height,K.depth,0,ot,At,K.data);else if(g.isFramebufferTexture){if(Ut)if(Pt)e.texStorage2D(i.TEXTURE_2D,rt,ht,K.width,K.height);else{let J=K.width,ct=K.height;for(let pt=0;pt<rt;pt++)e.texImage2D(i.TEXTURE_2D,pt,ht,J,ct,0,ot,At,null),J>>=1,ct>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in i){let J=i.canvas;if(J.hasAttribute("layoutsubtree")||J.setAttribute("layoutsubtree","true"),K.parentNode!==J){J.appendChild(K),f.add(g),J.onpaint=ct=>{let pt=ct.changedElements;for(let j of f)pt.includes(j.image)&&(j.needsUpdate=!0)},J.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,K);else{let pt=i.RGBA,j=i.RGBA,bt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,pt,j,bt,K)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ct.length>0){if(Pt&&Ut){let J=Jt(Ct[0]);e.texStorage2D(i.TEXTURE_2D,rt,ht,J.width,J.height)}for(let J=0,ct=Ct.length;J<ct;J++)lt=Ct[J],Pt?I&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,ot,At,lt):e.texImage2D(i.TEXTURE_2D,J,ht,ot,At,lt);g.generateMipmaps=!1}else if(Pt){if(Ut){let J=Jt(K);e.texStorage2D(i.TEXTURE_2D,rt,ht,J.width,J.height)}I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot,At,K)}else e.texImage2D(i.TEXTURE_2D,0,ht,ot,At,K);d(g)&&E(G),at.__version=nt.version,g.onUpdate&&g.onUpdate(g)}b.__version=g.version}function gt(b,g,U){if(g.image.length!==6)return;let G=$(b,g),q=g.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+U);let nt=n.get(q);if(q.version!==nt.__version||G===!0){e.activeTexture(i.TEXTURE0+U);let at=Ht.getPrimaries(Ht.workingColorSpace),Z=g.colorSpace===Nn?null:Ht.getPrimaries(g.colorSpace),K=g.colorSpace===Nn||at===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ot=g.isCompressedTexture||g.image[0].isCompressedTexture,At=g.image[0]&&g.image[0].isDataTexture,ht=[];for(let j=0;j<6;j++)!ot&&!At?ht[j]=m(g.image[j],!0,s.maxCubemapSize):ht[j]=At?g.image[j].image:g.image[j],ht[j]=Fe(g,ht[j]);let lt=ht[0],Ct=r.convert(g.format,g.colorSpace),Pt=r.convert(g.type),Ut=M(g.internalFormat,Ct,Pt,g.normalized,g.colorSpace),I=g.isVideoTexture!==!0,rt=nt.__version===void 0||G===!0,J=q.dataReady,ct=S(g,lt);Wt(i.TEXTURE_CUBE_MAP,g);let pt;if(ot){I&&rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Ut,lt.width,lt.height);for(let j=0;j<6;j++){pt=ht[j].mipmaps;for(let bt=0;bt<pt.length;bt++){let yt=pt[bt];g.format!==Ke?Ct!==null?I?J&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,bt,0,0,yt.width,yt.height,Ct,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,bt,Ut,yt.width,yt.height,0,yt.data):Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,bt,0,0,yt.width,yt.height,Ct,Pt,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,bt,Ut,yt.width,yt.height,0,Ct,Pt,yt.data)}}}else{if(pt=g.mipmaps,I&&rt){pt.length>0&&ct++;let j=Jt(ht[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Ut,j.width,j.height)}for(let j=0;j<6;j++)if(At){I?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ht[j].width,ht[j].height,Ct,Pt,ht[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ut,ht[j].width,ht[j].height,0,Ct,Pt,ht[j].data);for(let bt=0;bt<pt.length;bt++){let he=pt[bt].image[j].image;I?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,bt+1,0,0,he.width,he.height,Ct,Pt,he.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,bt+1,Ut,he.width,he.height,0,Ct,Pt,he.data)}}else{I?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ct,Pt,ht[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ut,Ct,Pt,ht[j]);for(let bt=0;bt<pt.length;bt++){let yt=pt[bt];I?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,bt+1,0,0,Ct,Pt,yt.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,bt+1,Ut,Ct,Pt,yt.image[j])}}}d(g)&&E(i.TEXTURE_CUBE_MAP),nt.__version=q.version,g.onUpdate&&g.onUpdate(g)}b.__version=g.version}function _t(b,g,U,G,q,nt){let at=r.convert(U.format,U.colorSpace),Z=r.convert(U.type),K=M(U.internalFormat,at,Z,U.normalized,U.colorSpace),ot=n.get(g),At=n.get(U);if(At.__renderTarget=g,!ot.__hasExternalTextures){let ht=Math.max(1,g.width>>nt),lt=Math.max(1,g.height>>nt);q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?e.texImage3D(q,nt,K,ht,lt,g.depth,0,at,Z,null):e.texImage2D(q,nt,K,ht,lt,0,at,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),me(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,q,At.__webglTexture,0,ce(g)):(q===i.TEXTURE_2D||q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,q,At.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function qt(b,g,U){if(i.bindRenderbuffer(i.RENDERBUFFER,b),g.depthBuffer){let G=g.depthTexture,q=G&&G.isDepthTexture?G.type:null,nt=A(g.stencilBuffer,q),at=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(g),nt,g.width,g.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(g),nt,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,nt,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,b)}else{let G=g.textures;for(let q=0;q<G.length;q++){let nt=G[q],at=r.convert(nt.format,nt.colorSpace),Z=r.convert(nt.type),K=M(nt.internalFormat,at,Z,nt.normalized,nt.colorSpace);me(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(g),K,g.width,g.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(g),K,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,K,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(b,g,U){let G=g.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let q=n.get(g.depthTexture);if(q.__renderTarget=g,(!q.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),G){if(q.__webglInit===void 0&&(q.__webglInit=!0,g.depthTexture.addEventListener("dispose",w)),q.__webglTexture===void 0){q.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Wt(i.TEXTURE_CUBE_MAP,g.depthTexture);let ot=r.convert(g.depthTexture.format),At=r.convert(g.depthTexture.type),ht;g.depthTexture.format===pn?ht=i.DEPTH_COMPONENT24:g.depthTexture.format===ei&&(ht=i.DEPTH24_STENCIL8);for(let lt=0;lt<6;lt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,ht,g.width,g.height,0,ot,At,null)}}else Y(g.depthTexture,0);let nt=q.__webglTexture,at=ce(g),Z=G?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,K=g.depthTexture.format===ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(g.depthTexture.format===pn)me(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,Z,nt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,K,Z,nt,0);else if(g.depthTexture.format===ei)me(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,Z,nt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,K,Z,nt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Zt(b){let g=n.get(b),U=b.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==b.depthTexture){let G=b.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),G){let q=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,G.removeEventListener("dispose",q)};G.addEventListener("dispose",q),g.__depthDisposeCallback=q}g.__boundDepthTexture=G}if(b.depthTexture&&!g.__autoAllocateDepthBuffer)if(U)for(let G=0;G<6;G++)Lt(g.__webglFramebuffer[G],b,G);else{let G=b.texture.mipmaps;G&&G.length>0?Lt(g.__webglFramebuffer[0],b,0):Lt(g.__webglFramebuffer,b,0)}else if(U){g.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[G]),g.__webglDepthbuffer[G]===void 0)g.__webglDepthbuffer[G]=i.createRenderbuffer(),qt(g.__webglDepthbuffer[G],b,!1);else{let q=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=g.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,nt)}}else{let G=b.texture.mipmaps;if(G&&G.length>0?e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),qt(g.__webglDepthbuffer,b,!1);else{let q=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,nt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(b,g,U){let G=n.get(b);g!==void 0&&_t(G.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&Zt(b)}function Nt(b){let g=b.texture,U=n.get(b),G=n.get(g);b.addEventListener("dispose",x);let q=b.textures,nt=b.isWebGLCubeRenderTarget===!0,at=q.length>1;if(at||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=g.version,a.memory.textures++),nt){U.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer[Z]=[];for(let K=0;K<g.mipmaps.length;K++)U.__webglFramebuffer[Z][K]=i.createFramebuffer()}else U.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer=[];for(let Z=0;Z<g.mipmaps.length;Z++)U.__webglFramebuffer[Z]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(at)for(let Z=0,K=q.length;Z<K;Z++){let ot=n.get(q[Z]);ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&me(b)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let Z=0;Z<q.length;Z++){let K=q[Z];U.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[Z]);let ot=r.convert(K.format,K.colorSpace),At=r.convert(K.type),ht=M(K.internalFormat,ot,At,K.normalized,K.colorSpace,b.isXRRenderTarget===!0),lt=ce(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,ht,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,U.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),qt(U.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),Wt(i.TEXTURE_CUBE_MAP,g);for(let Z=0;Z<6;Z++)if(g.mipmaps&&g.mipmaps.length>0)for(let K=0;K<g.mipmaps.length;K++)_t(U.__webglFramebuffer[Z][K],b,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,K);else _t(U.__webglFramebuffer[Z],b,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);d(g)&&E(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(at){for(let Z=0,K=q.length;Z<K;Z++){let ot=q[Z],At=n.get(ot),ht=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ht=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,At.__webglTexture),Wt(ht,ot),_t(U.__webglFramebuffer,b,ot,i.COLOR_ATTACHMENT0+Z,ht,0),d(ot)&&E(ht)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(Z=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,G.__webglTexture),Wt(Z,g),g.mipmaps&&g.mipmaps.length>0)for(let K=0;K<g.mipmaps.length;K++)_t(U.__webglFramebuffer[K],b,g,i.COLOR_ATTACHMENT0,Z,K);else _t(U.__webglFramebuffer,b,g,i.COLOR_ATTACHMENT0,Z,0);d(g)&&E(Z),e.unbindTexture()}b.depthBuffer&&Zt(b)}function le(b){let g=b.textures;for(let U=0,G=g.length;U<G;U++){let q=g[U];if(d(q)){let nt=C(b),at=n.get(q).__webglTexture;e.bindTexture(nt,at),E(nt),e.unbindTexture()}}}let ie=[],ve=[];function Se(b){if(b.samples>0){if(me(b)===!1){let g=b.textures,U=b.width,G=b.height,q=i.COLOR_BUFFER_BIT,nt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=n.get(b),Z=g.length>1;if(Z)for(let ot=0;ot<g.length;ot++)e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer);let K=b.texture.mipmaps;K&&K.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let ot=0;ot<g.length;ot++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(q|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(q|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,at.__webglColorRenderbuffer[ot]);let At=n.get(g[ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,At,0)}i.blitFramebuffer(0,0,U,G,0,0,U,G,q,i.NEAREST),l===!0&&(ie.length=0,ve.length=0,ie.push(i.COLOR_ATTACHMENT0+ot),b.depthBuffer&&b.resolveDepthBuffer===!1&&(ie.push(nt),ve.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ve)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ie))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let ot=0;ot<g.length;ot++){e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,at.__webglColorRenderbuffer[ot]);let At=n.get(g[ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,At,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){let g=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function ce(b){return Math.min(s.maxSamples,b.samples)}function me(b){let g=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function L(b){let g=a.render.frame;u.get(b)!==g&&(u.set(b,g),b.update())}function Fe(b,g){let U=b.colorSpace,G=b.format,q=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||U!==os&&U!==Nn&&(Ht.getTransfer(U)===$t?(G!==Ke||q!==Be)&&Rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):It("WebGLTextures: Unsupported texture color space:",U)),g}function Jt(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=W,this.getTextureUnits=X,this.setTextureUnits=B,this.setTexture2D=Y,this.setTexture2DArray=tt,this.setTexture3D=et,this.setTextureCube=it,this.rebindTextures=Gt,this.setupRenderTarget=Nt,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=me,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function gg(i,t){function e(n,s=Nn){let r,a=Ht.getTransfer(s);if(n===Be)return i.UNSIGNED_BYTE;if(n===ta)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ea)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===il)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===tl)return i.BYTE;if(n===el)return i.SHORT;if(n===Yi)return i.UNSIGNED_SHORT;if(n===jr)return i.INT;if(n===an)return i.UNSIGNED_INT;if(n===on)return i.FLOAT;if(n===xn)return i.HALF_FLOAT;if(n===sl)return i.ALPHA;if(n===rl)return i.RGB;if(n===Ke)return i.RGBA;if(n===pn)return i.DEPTH_COMPONENT;if(n===ei)return i.DEPTH_STENCIL;if(n===al)return i.RED;if(n===na)return i.RED_INTEGER;if(n===ni)return i.RG;if(n===ia)return i.RG_INTEGER;if(n===sa)return i.RGBA_INTEGER;if(n===Ds||n===Ns||n===Us||n===Fs)if(a===$t)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ds)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ns)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ds)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ns)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ra||n===aa||n===oa||n===la)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===aa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===la)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ca||n===ha||n===ua||n===da||n===fa||n===Os||n===pa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ca||n===ha)return a===$t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ua)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===da)return r.COMPRESSED_R11_EAC;if(n===fa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Os)return r.COMPRESSED_RG11_EAC;if(n===pa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ma||n===ga||n===_a||n===xa||n===va||n===ya||n===Ma||n===Sa||n===ba||n===Ta||n===Aa||n===Ea||n===wa||n===Ca)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ma)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ga)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_a)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xa)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===va)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ya)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ma)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sa)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ba)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ta)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Aa)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ea)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wa)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ca)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ra||n===Pa||n===Ia)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ra)return a===$t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ia)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===La||n===Da||n===Bs||n===Na)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===La)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Da)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Na)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var _g=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xg=`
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

}`,El=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new xs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new De({vertexShader:_g,fragmentShader:xg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wl=class extends mn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,_=null,y=typeof XRWebGLBinding<"u",m=new El,d={},E=e.getContextAttributes(),C=null,M=null,A=[],S=[],w=new Vt,x=null,T=new Ce;T.viewport=new ae;let R=new Ce;R.viewport=new ae;let P=[T,R],N=new $r,W=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let st=A[$];return st===void 0&&(st=new Gi,A[$]=st),st.getTargetRaySpace()},this.getControllerGrip=function($){let st=A[$];return st===void 0&&(st=new Gi,A[$]=st),st.getGripSpace()},this.getHand=function($){let st=A[$];return st===void 0&&(st=new Gi,A[$]=st),st.getHandSpace()};function B($){let st=S.indexOf($.inputSource);if(st===-1)return;let Q=A[st];Q!==void 0&&(Q.update($.inputSource,$.frame,c||a),Q.dispatchEvent({type:$.type,data:$.inputSource}))}function O(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",k);for(let $=0;$<A.length;$++){let st=S[$];st!==null&&(S[$]=null,A[$].disconnect(st))}W=null,X=null,m.reset();for(let $ in d)delete d[$];t.setRenderTarget(C),p=null,h=null,f=null,s=null,M=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",O),s.addEventListener("inputsourceschange",k),E.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(w),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,St=null,gt=null;E.depth&&(gt=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=E.stencil?ei:pn,St=E.stencil?Zi:an);let _t={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(_t),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new We(h.textureWidth,h.textureHeight,{format:Ke,type:Be,depthTexture:new Dn(h.textureWidth,h.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let Q={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new We(p.framebufferWidth,p.framebufferHeight,{format:Ke,type:Be,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k($){for(let st=0;st<$.removed.length;st++){let Q=$.removed[st],St=S.indexOf(Q);St>=0&&(S[St]=null,A[St].disconnect(Q))}for(let st=0;st<$.added.length;st++){let Q=$.added[st],St=S.indexOf(Q);if(St===-1){for(let _t=0;_t<A.length;_t++)if(_t>=S.length){S.push(Q),St=_t;break}else if(S[_t]===null){S[_t]=Q,St=_t;break}if(St===-1)break}let gt=A[St];gt&&gt.connect(Q)}}let Y=new F,tt=new F;function et($,st,Q){Y.setFromMatrixPosition(st.matrixWorld),tt.setFromMatrixPosition(Q.matrixWorld);let St=Y.distanceTo(tt),gt=st.projectionMatrix.elements,_t=Q.projectionMatrix.elements,qt=gt[14]/(gt[10]-1),Lt=gt[14]/(gt[10]+1),Zt=(gt[9]+1)/gt[5],Gt=(gt[9]-1)/gt[5],Nt=(gt[8]-1)/gt[0],le=(_t[8]+1)/_t[0],ie=qt*Nt,ve=qt*le,Se=St/(-Nt+le),ce=Se*-Nt;if(st.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(ce),$.translateZ(Se),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),gt[10]===-1)$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let me=qt+Se,L=Lt+Se,Fe=ie-ce,Jt=ve+(St-ce),b=Zt*Lt/L*me,g=Gt*Lt/L*me;$.projectionMatrix.makePerspective(Fe,Jt,b,g,me,L),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function it($,st){st===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(st.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let st=$.near,Q=$.far;m.texture!==null&&(m.depthNear>0&&(st=m.depthNear),m.depthFar>0&&(Q=m.depthFar)),N.near=R.near=T.near=st,N.far=R.far=T.far=Q,(W!==N.near||X!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),W=N.near,X=N.far),N.layers.mask=$.layers.mask|6,T.layers.mask=N.layers.mask&-5,R.layers.mask=N.layers.mask&-3;let St=$.parent,gt=N.cameras;it(N,St);for(let _t=0;_t<gt.length;_t++)it(gt[_t],St);gt.length===2?et(N,T,R):N.projectionMatrix.copy(T.projectionMatrix),mt($,N,St)};function mt($,st,Q){Q===null?$.matrix.copy(st.matrixWorld):($.matrix.copy(Q.matrixWorld),$.matrix.invert(),$.matrix.multiply(st.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=wr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function($){l=$,h!==null&&(h.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function($){return d[$]};let kt=null;function ne($,st){if(u=st.getViewerPose(c||a),_=st,u!==null){let Q=u.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let St=!1;Q.length!==N.cameras.length&&(N.cameras.length=0,St=!0);for(let Lt=0;Lt<Q.length;Lt++){let Zt=Q[Lt],Gt=null;if(p!==null)Gt=p.getViewport(Zt);else{let le=f.getViewSubImage(h,Zt);Gt=le.viewport,Lt===0&&(t.setRenderTargetTextures(M,le.colorTexture,le.depthStencilTexture),t.setRenderTarget(M))}let Nt=P[Lt];Nt===void 0&&(Nt=new Ce,Nt.layers.enable(Lt),Nt.viewport=new ae,P[Lt]=Nt),Nt.matrix.fromArray(Zt.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(Zt.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),Lt===0&&(N.matrix.copy(Nt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),St===!0&&N.cameras.push(Nt)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let Lt=f.getDepthInformation(Q[0]);Lt&&Lt.isValid&&Lt.texture&&m.init(Lt,s.renderState)}if(gt&&gt.includes("camera-access")&&y){t.state.unbindTexture(),f=n.getBinding();for(let Lt=0;Lt<Q.length;Lt++){let Zt=Q[Lt].camera;if(Zt){let Gt=d[Zt];Gt||(Gt=new xs,d[Zt]=Gt);let Nt=f.getCameraImage(Zt);Gt.sourceTexture=Nt}}}}for(let Q=0;Q<A.length;Q++){let St=S[Q],gt=A[Q];St!==null&&gt!==void 0&&gt.update(St,st,c||a)}kt&&kt($,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),_=null}let Wt=new bh;Wt.setAnimationLoop(ne),this.setAnimationLoop=function($){kt=$},this.dispose=function(){}}},vg=new re,Rh=new Dt;Rh.set(-1,0,0,0,1,0,0,0,1);function yg(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,cl(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,E,C,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),h(m,d),d.isMeshPhysicalMaterial&&p(m,d,M)):d.isMeshMatcapMaterial?(r(m,d),_(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),y(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,E,C):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ne&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ne&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let E=t.get(d),C=E.envMap,M=E.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(vg.makeRotationFromEuler(M)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Rh),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,E,C){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*E,m.scale.value=C*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,E){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ne&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,d){d.matcap&&(m.matcap.value=d.matcap)}function y(m,d){let E=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Mg(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,A){let S=A.program;n.uniformBlockBinding(M,S)}function c(M,A){let S=s[M.id];S===void 0&&(m(M),S=u(M),s[M.id]=S,M.addEventListener("dispose",E));let w=A.program;n.updateUBOMapping(M,w);let x=t.render.frame;r[M.id]!==x&&(h(M),r[M.id]=x)}function u(M){let A=f();M.__bindingPointIndex=A;let S=i.createBuffer(),w=M.__size,x=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,w,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,S),S}function f(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return It("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){let A=s[M.id],S=M.uniforms,w=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let x=0,T=S.length;x<T;x++){let R=S[x];if(Array.isArray(R))for(let P=0,N=R.length;P<N;P++)p(R[P],x,P,w);else p(R,x,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,A,S,w){if(y(M,A,S,w)===!0){let x=M.__offset,T=M.value;if(Array.isArray(T)){let R=0;for(let P=0;P<T.length;P++){let N=T[P],W=d(N);_(N,M.__data,R),typeof N!="number"&&typeof N!="boolean"&&!N.isMatrix3&&!ArrayBuffer.isView(N)&&(R+=W.storage/Float32Array.BYTES_PER_ELEMENT)}}else _(T,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,M.__data)}}function _(M,A,S){typeof M=="number"||typeof M=="boolean"?A[0]=M:M.isMatrix3?(A[0]=M.elements[0],A[1]=M.elements[1],A[2]=M.elements[2],A[3]=0,A[4]=M.elements[3],A[5]=M.elements[4],A[6]=M.elements[5],A[7]=0,A[8]=M.elements[6],A[9]=M.elements[7],A[10]=M.elements[8],A[11]=0):ArrayBuffer.isView(M)?A.set(new M.constructor(M.buffer,M.byteOffset,A.length)):M.toArray(A,S)}function y(M,A,S,w){let x=M.value,T=A+"_"+S;if(w[T]===void 0)return typeof x=="number"||typeof x=="boolean"?w[T]=x:ArrayBuffer.isView(x)?w[T]=x.slice():w[T]=x.clone(),!0;{let R=w[T];if(typeof x=="number"||typeof x=="boolean"){if(R!==x)return w[T]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(R.equals(x)===!1)return R.copy(x),!0}}return!1}function m(M){let A=M.uniforms,S=0,w=16;for(let T=0,R=A.length;T<R;T++){let P=Array.isArray(A[T])?A[T]:[A[T]];for(let N=0,W=P.length;N<W;N++){let X=P[N],B=Array.isArray(X.value)?X.value:[X.value];for(let O=0,k=B.length;O<k;O++){let Y=B[O],tt=d(Y),et=S%w,it=et%tt.boundary,mt=et+it;S+=it,mt!==0&&w-mt<tt.storage&&(S+=w-mt),X.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=S,S+=tt.storage}}}let x=S%w;return x>0&&(S+=w-x),M.__size=S,M.__cache={},this}function d(M){let A={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(A.boundary=4,A.storage=4):M.isVector2?(A.boundary=8,A.storage=8):M.isVector3||M.isColor?(A.boundary=16,A.storage=12):M.isVector4?(A.boundary=16,A.storage=16):M.isMatrix3?(A.boundary=48,A.storage=48):M.isMatrix4?(A.boundary=64,A.storage=64):M.isTexture?Rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(A.boundary=16,A.storage=M.byteLength):Rt("WebGLRenderer: Unsupported uniform value type.",M),A}function E(M){let A=M.target;A.removeEventListener("dispose",E);let S=a.indexOf(A.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function C(){for(let M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:C}}var Sg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vn=null;function bg(){return vn===null&&(vn=new Ir(Sg,16,16,ni,xn),vn.name="DFG_LUT",vn.minFilter=be,vn.magFilter=be,vn.wrapS=fn,vn.wrapT=fn,vn.generateMipmaps=!1,vn.needsUpdate=!0),vn}var Ga=class{constructor(t={}){let{canvas:e=Zc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=Be}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let y=p,m=new Set([sa,ia,na]),d=new Set([Be,an,Yi,Zi,ta,ea]),E=new Uint32Array(4),C=new Int32Array(4),M=new F,A=null,S=null,w=[],x=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,N=null,W=null,X=null,B=null;this._outputColorSpace=Ge;let O=0,k=0,Y=null,tt=-1,et=null,it=new ae,mt=new ae,kt=null,ne=new Ot(0),Wt=0,$=e.width,st=e.height,Q=1,St=null,gt=null,_t=new ae(0,0,$,st),qt=new ae(0,0,$,st),Lt=!1,Zt=new Wi,Gt=!1,Nt=!1,le=new re,ie=new F,ve=new ae,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function me(){return Y===null?Q:1}let L=n;function Fe(v,D){return e.getContext(v,D)}try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"185"}`),e.addEventListener("webglcontextlost",he,!1),e.addEventListener("webglcontextrestored",te,!1),e.addEventListener("webglcontextcreationerror",cn,!1),L===null){let D="webgl2";if(L=Fe(D,v),L===null)throw Fe(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(v){throw It("WebGLRenderer: "+v.message),v}let Jt,b,g,U,G,q,nt,at,Z,K,ot,At,ht,lt,Ct,Pt,Ut,I,rt,J,ct,pt,j;function bt(){Jt=new Pp(L),Jt.init(),ct=new gg(L,Jt),b=new Sp(L,Jt,t,ct),g=new pg(L,Jt),b.reversedDepthBuffer&&h&&g.buffers.depth.setReversed(!0),W=L.createFramebuffer(),X=L.createFramebuffer(),B=L.createFramebuffer(),U=new Dp(L),G=new tg,q=new mg(L,Jt,g,G,b,ct,U),nt=new Rp(R),at=new Fu(L),pt=new yp(L,at),Z=new Ip(L,at,U,pt),K=new Up(L,Z,at,pt,U),I=new Np(L,b,q),Ct=new bp(G),ot=new jm(R,nt,Jt,b,pt,Ct),At=new yg(R,G),ht=new ng,lt=new lg(Jt),Ut=new vp(R,nt,g,K,_,l),Pt=new fg(R,K,b),j=new Mg(L,U,b,g),rt=new Mp(L,Jt,U),J=new Lp(L,Jt,U),U.programs=ot.programs,R.capabilities=b,R.extensions=Jt,R.properties=G,R.renderLists=ht,R.shadowMap=Pt,R.state=g,R.info=U}bt(),y!==Be&&(T=new Op(y,e.width,e.height,o,s,r));let yt=new wl(R,L);this.xr=yt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let v=Jt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Jt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(v){v!==void 0&&(Q=v,this.setSize($,st,!1))},this.getSize=function(v){return v.set($,st)},this.setSize=function(v,D,H=!0){if(yt.isPresenting){Rt("WebGLRenderer: Can't change size while VR device is presenting.");return}$=v,st=D,e.width=Math.floor(v*Q),e.height=Math.floor(D*Q),H===!0&&(e.style.width=v+"px",e.style.height=D+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,v,D)},this.getDrawingBufferSize=function(v){return v.set($*Q,st*Q).floor()},this.setDrawingBufferSize=function(v,D,H){$=v,st=D,Q=H,e.width=Math.floor(v*H),e.height=Math.floor(D*H),this.setViewport(0,0,v,D)},this.setEffects=function(v){if(y===Be){It("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let D=0;D<v.length;D++)if(v[D].isOutputPass===!0){Rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(it)},this.getViewport=function(v){return v.copy(_t)},this.setViewport=function(v,D,H,z){v.isVector4?_t.set(v.x,v.y,v.z,v.w):_t.set(v,D,H,z),g.viewport(it.copy(_t).multiplyScalar(Q).round())},this.getScissor=function(v){return v.copy(qt)},this.setScissor=function(v,D,H,z){v.isVector4?qt.set(v.x,v.y,v.z,v.w):qt.set(v,D,H,z),g.scissor(mt.copy(qt).multiplyScalar(Q).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(v){g.setScissorTest(Lt=v)},this.setOpaqueSort=function(v){St=v},this.setTransparentSort=function(v){gt=v},this.getClearColor=function(v){return v.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(v=!0,D=!0,H=!0){let z=0;if(v){let V=!1;if(Y!==null){let ft=Y.texture.format;V=m.has(ft)}if(V){let ft=Y.texture.type,vt=d.has(ft),dt=Ut.getClearColor(),Mt=Ut.getClearAlpha(),Et=dt.r,Ft=dt.g,zt=dt.b;vt?(E[0]=Et,E[1]=Ft,E[2]=zt,E[3]=Mt,L.clearBufferuiv(L.COLOR,0,E)):(C[0]=Et,C[1]=Ft,C[2]=zt,C[3]=Mt,L.clearBufferiv(L.COLOR,0,C))}else z|=L.COLOR_BUFFER_BIT}D&&(z|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(z|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&L.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),N=v},this.dispose=function(){e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",cn,!1),Ut.dispose(),ht.dispose(),lt.dispose(),G.dispose(),nt.dispose(),K.dispose(),pt.dispose(),j.dispose(),ot.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",Ul),yt.removeEventListener("sessionend",Fl),si.stop()};function he(v){v.preventDefault(),ll("WebGLRenderer: Context Lost."),P=!0}function te(){ll("WebGLRenderer: Context Restored."),P=!1;let v=U.autoReset,D=Pt.enabled,H=Pt.autoUpdate,z=Pt.needsUpdate,V=Pt.type;bt(),U.autoReset=v,Pt.enabled=D,Pt.autoUpdate=H,Pt.needsUpdate=z,Pt.type=V}function cn(v){It("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function hn(v){let D=v.target;D.removeEventListener("dispose",hn),Zh(D)}function Zh(v){$h(v),G.remove(v)}function $h(v){let D=G.get(v).programs;D!==void 0&&(D.forEach(function(H){ot.releaseProgram(H)}),v.isShaderMaterial&&ot.releaseShaderCache(v))}this.renderBufferDirect=function(v,D,H,z,V,ft){D===null&&(D=Se);let vt=V.isMesh&&V.matrixWorld.determinantAffine()<0,dt=Qh(v,D,H,z,V);g.setMaterial(z,vt);let Mt=H.index,Et=1;if(z.wireframe===!0){if(Mt=Z.getWireframeAttribute(H),Mt===void 0)return;Et=2}let Ft=H.drawRange,zt=H.attributes.position,wt=Ft.start*Et,Kt=(Ft.start+Ft.count)*Et;ft!==null&&(wt=Math.max(wt,ft.start*Et),Kt=Math.min(Kt,(ft.start+ft.count)*Et)),Mt!==null?(wt=Math.max(wt,0),Kt=Math.min(Kt,Mt.count)):zt!=null&&(wt=Math.max(wt,0),Kt=Math.min(Kt,zt.count));let fe=Kt-wt;if(fe<0||fe===1/0)return;pt.setup(V,z,dt,H,Mt);let ue,Qt=rt;if(Mt!==null&&(ue=at.get(Mt),Qt=J,Qt.setIndex(ue)),V.isMesh)z.wireframe===!0?(g.setLineWidth(z.wireframeLinewidth*me()),Qt.setMode(L.LINES)):Qt.setMode(L.TRIANGLES);else if(V.isLine){let Ae=z.linewidth;Ae===void 0&&(Ae=1),g.setLineWidth(Ae*me()),V.isLineSegments?Qt.setMode(L.LINES):V.isLineLoop?Qt.setMode(L.LINE_LOOP):Qt.setMode(L.LINE_STRIP)}else V.isPoints?Qt.setMode(L.POINTS):V.isSprite&&Qt.setMode(L.TRIANGLES);if(V.isBatchedMesh)if(Jt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Ae=V._multiDrawStarts,xt=V._multiDrawCounts,ze=V._multiDrawCount,Yt=Mt?at.get(Mt).bytesPerElement:1,Ye=G.get(z).currentProgram.getUniforms();for(let un=0;un<ze;un++)Ye.setValue(L,"_gl_DrawID",un),Qt.render(Ae[un]/Yt,xt[un])}else if(V.isInstancedMesh)Qt.renderInstances(wt,fe,V.count);else if(H.isInstancedBufferGeometry){let Ae=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,xt=Math.min(H.instanceCount,Ae);Qt.renderInstances(wt,fe,xt)}else Qt.render(wt,fe)};function Nl(v,D,H){v.transparent===!0&&v.side===Je&&v.forceSinglePass===!1?(v.side=Ne,v.needsUpdate=!0,Ws(v,D,H),v.side=Pn,v.needsUpdate=!0,Ws(v,D,H),v.side=Je):Ws(v,D,H)}this.compile=function(v,D,H=null){H===null&&(H=v),S=lt.get(H),S.init(D),x.push(S),H.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),v!==H&&v.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),S.setupLights();let z=new Set;return v.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ft=V.material;if(ft)if(Array.isArray(ft))for(let vt=0;vt<ft.length;vt++){let dt=ft[vt];Nl(dt,H,V),z.add(dt)}else Nl(ft,H,V),z.add(ft)}),S=x.pop(),z},this.compileAsync=function(v,D,H=null){let z=this.compile(v,D,H);return new Promise(V=>{function ft(){if(z.forEach(function(vt){G.get(vt).currentProgram.isReady()&&z.delete(vt)}),z.size===0){V(v);return}setTimeout(ft,10)}Jt.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let to=null;function Jh(v){to&&to(v)}function Ul(){si.stop()}function Fl(){si.start()}let si=new bh;si.setAnimationLoop(Jh),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(v){to=v,yt.setAnimationLoop(v),v===null?si.stop():si.start()},yt.addEventListener("sessionstart",Ul),yt.addEventListener("sessionend",Fl),this.render=function(v,D){if(D!==void 0&&D.isCamera!==!0){It("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(v,D);let H=yt.enabled===!0&&yt.isPresenting===!0,z=T!==null&&(Y===null||H)&&T.begin(R,Y);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(D),D=yt.getCamera()),v.isScene===!0&&v.onBeforeRender(R,v,D,Y),S=lt.get(v,x.length),S.init(D),S.state.textureUnits=q.getTextureUnits(),x.push(S),le.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Zt.setFromProjectionMatrix(le,sn,D.reversedDepth),Nt=this.localClippingEnabled,Gt=Ct.init(this.clippingPlanes,Nt),A=ht.get(v,w.length),A.init(),w.push(A),yt.enabled===!0&&yt.isPresenting===!0){let vt=R.xr.getDepthSensingMesh();vt!==null&&eo(vt,D,-1/0,R.sortObjects)}eo(v,D,0,R.sortObjects),A.finish(),R.sortObjects===!0&&A.sort(St,gt,D.reversedDepth),ce=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,ce&&Ut.addToRenderList(A,v),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Gt===!0&&Ct.beginShadows();let V=S.state.shadowsArray;if(Pt.render(V,v,D),Gt===!0&&Ct.endShadows(),(z&&T.hasRenderPass())===!1){let vt=A.opaque,dt=A.transmissive;if(S.setupLights(),D.isArrayCamera){let Mt=D.cameras;if(dt.length>0)for(let Et=0,Ft=Mt.length;Et<Ft;Et++){let zt=Mt[Et];Bl(vt,dt,v,zt)}ce&&Ut.render(v);for(let Et=0,Ft=Mt.length;Et<Ft;Et++){let zt=Mt[Et];Ol(A,v,zt,zt.viewport)}}else dt.length>0&&Bl(vt,dt,v,D),ce&&Ut.render(v),Ol(A,v,D)}Y!==null&&k===0&&(q.updateMultisampleRenderTarget(Y),q.updateRenderTargetMipmap(Y)),z&&T.end(R),v.isScene===!0&&v.onAfterRender(R,v,D),pt.resetDefaultState(),tt=-1,et=null,x.pop(),x.length>0?(S=x[x.length-1],q.setTextureUnits(S.state.textureUnits),Gt===!0&&Ct.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,w.pop(),w.length>0?A=w[w.length-1]:A=null,N!==null&&N.renderEnd()};function eo(v,D,H,z){if(v.visible===!1)return;if(v.layers.test(D.layers)){if(v.isGroup)H=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(D);else if(v.isLightProbeGrid)S.pushLightProbeGrid(v);else if(v.isLight)S.pushLight(v),v.castShadow&&S.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||Zt.intersectsSprite(v)){z&&ve.setFromMatrixPosition(v.matrixWorld).applyMatrix4(le);let vt=K.update(v),dt=v.material;dt.visible&&A.push(v,vt,dt,H,ve.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||Zt.intersectsObject(v))){let vt=K.update(v),dt=v.material;if(z&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),ve.copy(v.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),ve.copy(vt.boundingSphere.center)),ve.applyMatrix4(v.matrixWorld).applyMatrix4(le)),Array.isArray(dt)){let Mt=vt.groups;for(let Et=0,Ft=Mt.length;Et<Ft;Et++){let zt=Mt[Et],wt=dt[zt.materialIndex];wt&&wt.visible&&A.push(v,vt,wt,H,ve.z,zt)}}else dt.visible&&A.push(v,vt,dt,H,ve.z,null)}}let ft=v.children;for(let vt=0,dt=ft.length;vt<dt;vt++)eo(ft[vt],D,H,z)}function Ol(v,D,H,z){let{opaque:V,transmissive:ft,transparent:vt}=v;S.setupLightsView(H),Gt===!0&&Ct.setGlobalState(R.clippingPlanes,H),z&&g.viewport(it.copy(z)),V.length>0&&Hs(V,D,H),ft.length>0&&Hs(ft,D,H),vt.length>0&&Hs(vt,D,H),g.buffers.depth.setTest(!0),g.buffers.depth.setMask(!0),g.buffers.color.setMask(!0),g.setPolygonOffset(!1)}function Bl(v,D,H,z){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[z.id]===void 0){let wt=Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[z.id]=new We(1,1,{generateMipmaps:!0,type:wt?xn:Be,minFilter:ti,samples:Math.max(4,b.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ht.workingColorSpace})}let ft=S.state.transmissionRenderTarget[z.id],vt=z.viewport||it;ft.setSize(vt.z*R.transmissionResolutionScale,vt.w*R.transmissionResolutionScale);let dt=R.getRenderTarget(),Mt=R.getActiveCubeFace(),Et=R.getActiveMipmapLevel();R.setRenderTarget(ft),R.getClearColor(ne),Wt=R.getClearAlpha(),Wt<1&&R.setClearColor(16777215,.5),R.clear(),ce&&Ut.render(H);let Ft=R.toneMapping;R.toneMapping=rn;let zt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),S.setupLightsView(z),Gt===!0&&Ct.setGlobalState(R.clippingPlanes,z),Hs(v,H,z),q.updateMultisampleRenderTarget(ft),q.updateRenderTargetMipmap(ft),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let Kt=0,fe=D.length;Kt<fe;Kt++){let ue=D[Kt],{object:Qt,geometry:Ae,material:xt,group:ze}=ue;if(xt.side===Je&&Qt.layers.test(z.layers)){let Yt=xt.side;xt.side=Ne,xt.needsUpdate=!0,zl(Qt,H,z,Ae,xt,ze),xt.side=Yt,xt.needsUpdate=!0,wt=!0}}wt===!0&&(q.updateMultisampleRenderTarget(ft),q.updateRenderTargetMipmap(ft))}R.setRenderTarget(dt,Mt,Et),R.setClearColor(ne,Wt),zt!==void 0&&(z.viewport=zt),R.toneMapping=Ft}function Hs(v,D,H){let z=D.isScene===!0?D.overrideMaterial:null;for(let V=0,ft=v.length;V<ft;V++){let vt=v[V],{object:dt,geometry:Mt,group:Et}=vt,Ft=vt.material;Ft.allowOverride===!0&&z!==null&&(Ft=z),dt.layers.test(H.layers)&&zl(dt,D,H,Mt,Ft,Et)}}function zl(v,D,H,z,V,ft){v.onBeforeRender(R,D,H,z,V,ft),v.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),V.onBeforeRender(R,D,H,z,v,ft),V.transparent===!0&&V.side===Je&&V.forceSinglePass===!1?(V.side=Ne,V.needsUpdate=!0,R.renderBufferDirect(H,D,z,V,v,ft),V.side=Pn,V.needsUpdate=!0,R.renderBufferDirect(H,D,z,V,v,ft),V.side=Je):R.renderBufferDirect(H,D,z,V,v,ft),v.onAfterRender(R,D,H,z,V,ft)}function Ws(v,D,H){D.isScene!==!0&&(D=Se);let z=G.get(v),V=S.state.lights,ft=S.state.shadowsArray,vt=V.state.version,dt=ot.getParameters(v,V.state,ft,D,H,S.state.lightProbeGridArray),Mt=ot.getProgramCacheKey(dt),Et=z.programs;z.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?D.environment:null,z.fog=D.fog;let Ft=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;z.envMap=nt.get(v.envMap||z.environment,Ft),z.envMapRotation=z.environment!==null&&v.envMap===null?D.environmentRotation:v.envMapRotation,Et===void 0&&(v.addEventListener("dispose",hn),Et=new Map,z.programs=Et);let zt=Et.get(Mt);if(zt!==void 0){if(z.currentProgram===zt&&z.lightsStateVersion===vt)return kl(v,dt),zt}else dt.uniforms=ot.getUniforms(v),N!==null&&v.isNodeMaterial&&N.build(v,H,dt),v.onBeforeCompile(dt,R),zt=ot.acquireProgram(dt,Mt),Et.set(Mt,zt),z.uniforms=dt.uniforms;let wt=z.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(wt.clippingPlanes=Ct.uniform),kl(v,dt),z.needsLights=tu(v),z.lightsStateVersion=vt,z.needsLights&&(wt.ambientLightColor.value=V.state.ambient,wt.lightProbe.value=V.state.probe,wt.directionalLights.value=V.state.directional,wt.directionalLightShadows.value=V.state.directionalShadow,wt.spotLights.value=V.state.spot,wt.spotLightShadows.value=V.state.spotShadow,wt.rectAreaLights.value=V.state.rectArea,wt.ltc_1.value=V.state.rectAreaLTC1,wt.ltc_2.value=V.state.rectAreaLTC2,wt.pointLights.value=V.state.point,wt.pointLightShadows.value=V.state.pointShadow,wt.hemisphereLights.value=V.state.hemi,wt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,wt.spotLightMatrix.value=V.state.spotLightMatrix,wt.spotLightMap.value=V.state.spotLightMap,wt.pointShadowMatrix.value=V.state.pointShadowMatrix),z.lightProbeGrid=S.state.lightProbeGridArray.length>0,z.currentProgram=zt,z.uniformsList=null,zt}function Vl(v){if(v.uniformsList===null){let D=v.currentProgram.getUniforms();v.uniformsList=Ji.seqWithValue(D.seq,v.uniforms)}return v.uniformsList}function kl(v,D){let H=G.get(v);H.outputColorSpace=D.outputColorSpace,H.batching=D.batching,H.batchingColor=D.batchingColor,H.instancing=D.instancing,H.instancingColor=D.instancingColor,H.instancingMorph=D.instancingMorph,H.skinning=D.skinning,H.morphTargets=D.morphTargets,H.morphNormals=D.morphNormals,H.morphColors=D.morphColors,H.morphTargetsCount=D.morphTargetsCount,H.numClippingPlanes=D.numClippingPlanes,H.numIntersection=D.numClipIntersection,H.vertexAlphas=D.vertexAlphas,H.vertexTangents=D.vertexTangents,H.toneMapping=D.toneMapping}function Kh(v,D){if(v.length===0)return null;if(v.length===1)return v[0].texture!==null?v[0]:null;M.setFromMatrixPosition(D.matrixWorld);for(let H=0,z=v.length;H<z;H++){let V=v[H];if(V.texture!==null&&V.boundingBox.containsPoint(M))return V}return null}function Qh(v,D,H,z,V){D.isScene!==!0&&(D=Se),q.resetTextureUnits();let ft=D.fog,vt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?D.environment:null,dt=Y===null?R.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Ht.workingColorSpace,Mt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Et=nt.get(z.envMap||vt,Mt),Ft=z.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,zt=!!H.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),wt=!!H.morphAttributes.position,Kt=!!H.morphAttributes.normal,fe=!!H.morphAttributes.color,ue=rn;z.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(ue=R.toneMapping);let Qt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ae=Qt!==void 0?Qt.length:0,xt=G.get(z),ze=S.state.lights;if(Gt===!0&&(Nt===!0||v!==et)){let ee=v===et&&z.id===tt;Ct.setState(z,v,ee)}let Yt=!1;z.version===xt.__version?(xt.needsLights&&xt.lightsStateVersion!==ze.state.version||xt.outputColorSpace!==dt||V.isBatchedMesh&&xt.batching===!1||!V.isBatchedMesh&&xt.batching===!0||V.isBatchedMesh&&xt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&xt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&xt.instancing===!1||!V.isInstancedMesh&&xt.instancing===!0||V.isSkinnedMesh&&xt.skinning===!1||!V.isSkinnedMesh&&xt.skinning===!0||V.isInstancedMesh&&xt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&xt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&xt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&xt.instancingMorph===!1&&V.morphTexture!==null||xt.envMap!==Et||z.fog===!0&&xt.fog!==ft||xt.numClippingPlanes!==void 0&&(xt.numClippingPlanes!==Ct.numPlanes||xt.numIntersection!==Ct.numIntersection)||xt.vertexAlphas!==Ft||xt.vertexTangents!==zt||xt.morphTargets!==wt||xt.morphNormals!==Kt||xt.morphColors!==fe||xt.toneMapping!==ue||xt.morphTargetsCount!==Ae||!!xt.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(Yt=!0):(Yt=!0,xt.__version=z.version);let Ye=xt.currentProgram;Yt===!0&&(Ye=Ws(z,D,V),N&&z.isNodeMaterial&&N.onUpdateProgram(z,Ye,xt));let un=!1,Fn=!1,bi=!1,jt=Ye.getUniforms(),pe=xt.uniforms;if(g.useProgram(Ye.program)&&(un=!0,Fn=!0,bi=!0),z.id!==tt&&(tt=z.id,Fn=!0),xt.needsLights){let ee=Kh(S.state.lightProbeGridArray,V);xt.lightProbeGrid!==ee&&(xt.lightProbeGrid=ee,Fn=!0)}if(un||et!==v){g.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),jt.setValue(L,"projectionMatrix",v.projectionMatrix),jt.setValue(L,"viewMatrix",v.matrixWorldInverse);let Bn=jt.map.cameraPosition;Bn!==void 0&&Bn.setValue(L,ie.setFromMatrixPosition(v.matrixWorld)),b.logarithmicDepthBuffer&&jt.setValue(L,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&jt.setValue(L,"isOrthographic",v.isOrthographicCamera===!0),et!==v&&(et=v,Fn=!0,bi=!0)}if(xt.needsLights&&(ze.state.directionalShadowMap.length>0&&jt.setValue(L,"directionalShadowMap",ze.state.directionalShadowMap,q),ze.state.spotShadowMap.length>0&&jt.setValue(L,"spotShadowMap",ze.state.spotShadowMap,q),ze.state.pointShadowMap.length>0&&jt.setValue(L,"pointShadowMap",ze.state.pointShadowMap,q)),V.isSkinnedMesh){jt.setOptional(L,V,"bindMatrix"),jt.setOptional(L,V,"bindMatrixInverse");let ee=V.skeleton;ee&&(ee.boneTexture===null&&ee.computeBoneTexture(),jt.setValue(L,"boneTexture",ee.boneTexture,q))}V.isBatchedMesh&&(jt.setOptional(L,V,"batchingTexture"),jt.setValue(L,"batchingTexture",V._matricesTexture,q),jt.setOptional(L,V,"batchingIdTexture"),jt.setValue(L,"batchingIdTexture",V._indirectTexture,q),jt.setOptional(L,V,"batchingColorTexture"),V._colorsTexture!==null&&jt.setValue(L,"batchingColorTexture",V._colorsTexture,q));let On=H.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&I.update(V,H,Ye),(Fn||xt.receiveShadow!==V.receiveShadow)&&(xt.receiveShadow=V.receiveShadow,jt.setValue(L,"receiveShadow",V.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&D.environment!==null&&(pe.envMapIntensity.value=D.environmentIntensity),pe.dfgLUT!==void 0&&(pe.dfgLUT.value=bg()),Fn){if(jt.setValue(L,"toneMappingExposure",R.toneMappingExposure),xt.needsLights&&jh(pe,bi),ft&&z.fog===!0&&At.refreshFogUniforms(pe,ft),At.refreshMaterialUniforms(pe,z,Q,st,S.state.transmissionRenderTarget[v.id]),xt.needsLights&&xt.lightProbeGrid){let ee=xt.lightProbeGrid;pe.probesSH.value=ee.texture,pe.probesMin.value.copy(ee.boundingBox.min),pe.probesMax.value.copy(ee.boundingBox.max),pe.probesResolution.value.copy(ee.resolution)}Ji.upload(L,Vl(xt),pe,q)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ji.upload(L,Vl(xt),pe,q),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&jt.setValue(L,"center",V.center),jt.setValue(L,"modelViewMatrix",V.modelViewMatrix),jt.setValue(L,"normalMatrix",V.normalMatrix),jt.setValue(L,"modelMatrix",V.matrixWorld),z.uniformsGroups!==void 0){let ee=z.uniformsGroups;for(let Bn=0,Ti=ee.length;Bn<Ti;Bn++){let Gl=ee[Bn];j.update(Gl,Ye),j.bind(Gl,Ye)}}return Ye}function jh(v,D){v.ambientLightColor.needsUpdate=D,v.lightProbe.needsUpdate=D,v.directionalLights.needsUpdate=D,v.directionalLightShadows.needsUpdate=D,v.pointLights.needsUpdate=D,v.pointLightShadows.needsUpdate=D,v.spotLights.needsUpdate=D,v.spotLightShadows.needsUpdate=D,v.rectAreaLights.needsUpdate=D,v.hemisphereLights.needsUpdate=D}function tu(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(v,D,H){let z=G.get(v);z.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),G.get(v.texture).__webglTexture=D,G.get(v.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:H,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,D){let H=G.get(v);H.__webglFramebuffer=D,H.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(v,D=0,H=0){Y=v,O=D,k=H;let z=null,V=!1,ft=!1;if(v){let dt=G.get(v);if(dt.__useDefaultFramebuffer!==void 0){g.bindFramebuffer(L.FRAMEBUFFER,dt.__webglFramebuffer),it.copy(v.viewport),mt.copy(v.scissor),kt=v.scissorTest,g.viewport(it),g.scissor(mt),g.setScissorTest(kt),tt=-1;return}else if(dt.__webglFramebuffer===void 0)q.setupRenderTarget(v);else if(dt.__hasExternalTextures)q.rebindTextures(v,G.get(v.texture).__webglTexture,G.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Ft=v.depthTexture;if(dt.__boundDepthTexture!==Ft){if(Ft!==null&&G.has(Ft)&&(v.width!==Ft.image.width||v.height!==Ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");q.setupDepthRenderbuffer(v)}}let Mt=v.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(ft=!0);let Et=G.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Et[D])?z=Et[D][H]:z=Et[D],V=!0):v.samples>0&&q.useMultisampledRTT(v)===!1?z=G.get(v).__webglMultisampledFramebuffer:Array.isArray(Et)?z=Et[H]:z=Et,it.copy(v.viewport),mt.copy(v.scissor),kt=v.scissorTest}else it.copy(_t).multiplyScalar(Q).floor(),mt.copy(qt).multiplyScalar(Q).floor(),kt=Lt;if(H!==0&&(z=W),g.bindFramebuffer(L.FRAMEBUFFER,z)&&g.drawBuffers(v,z),g.viewport(it),g.scissor(mt),g.setScissorTest(kt),V){let dt=G.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+D,dt.__webglTexture,H)}else if(ft){let dt=D;for(let Mt=0;Mt<v.textures.length;Mt++){let Et=G.get(v.textures[Mt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Mt,Et.__webglTexture,H,dt)}}else if(v!==null&&H!==0){let dt=G.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,dt.__webglTexture,H)}tt=-1},this.readRenderTargetPixels=function(v,D,H,z,V,ft,vt,dt=0){if(!(v&&v.isWebGLRenderTarget)){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=G.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&vt!==void 0&&(Mt=Mt[vt]),Mt){g.bindFramebuffer(L.FRAMEBUFFER,Mt);try{let Et=v.textures[dt],Ft=Et.format,zt=Et.type;if(v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+dt),!b.textureFormatReadable(Ft)){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!b.textureTypeReadable(zt)){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=v.width-z&&H>=0&&H<=v.height-V&&L.readPixels(D,H,z,V,ct.convert(Ft),ct.convert(zt),ft)}finally{let Et=Y!==null?G.get(Y).__webglFramebuffer:null;g.bindFramebuffer(L.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(v,D,H,z,V,ft,vt,dt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=G.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&vt!==void 0&&(Mt=Mt[vt]),Mt)if(D>=0&&D<=v.width-z&&H>=0&&H<=v.height-V){g.bindFramebuffer(L.FRAMEBUFFER,Mt);let Et=v.textures[dt],Ft=Et.format,zt=Et.type;if(v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+dt),!b.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!b.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,wt),L.bufferData(L.PIXEL_PACK_BUFFER,ft.byteLength,L.STREAM_READ),L.readPixels(D,H,z,V,ct.convert(Ft),ct.convert(zt),0);let Kt=Y!==null?G.get(Y).__webglFramebuffer:null;g.bindFramebuffer(L.FRAMEBUFFER,Kt);let fe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Jc(L,fe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,wt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ft),L.deleteBuffer(wt),L.deleteSync(fe),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,D=null,H=0){let z=Math.pow(2,-H),V=Math.floor(v.image.width*z),ft=Math.floor(v.image.height*z),vt=D!==null?D.x:0,dt=D!==null?D.y:0;q.setTexture2D(v,0),L.copyTexSubImage2D(L.TEXTURE_2D,H,0,0,vt,dt,V,ft),g.unbindTexture()},this.copyTextureToTexture=function(v,D,H=null,z=null,V=0,ft=0){let vt,dt,Mt,Et,Ft,zt,wt,Kt,fe,ue=v.isCompressedTexture?v.mipmaps[ft]:v.image;if(H!==null)vt=H.max.x-H.min.x,dt=H.max.y-H.min.y,Mt=H.isBox3?H.max.z-H.min.z:1,Et=H.min.x,Ft=H.min.y,zt=H.isBox3?H.min.z:0;else{let pe=Math.pow(2,-V);vt=Math.floor(ue.width*pe),dt=Math.floor(ue.height*pe),v.isDataArrayTexture?Mt=ue.depth:v.isData3DTexture?Mt=Math.floor(ue.depth*pe):Mt=1,Et=0,Ft=0,zt=0}z!==null?(wt=z.x,Kt=z.y,fe=z.z):(wt=0,Kt=0,fe=0);let Qt=ct.convert(D.format),Ae=ct.convert(D.type),xt;D.isData3DTexture?(q.setTexture3D(D,0),xt=L.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(q.setTexture2DArray(D,0),xt=L.TEXTURE_2D_ARRAY):(q.setTexture2D(D,0),xt=L.TEXTURE_2D),g.activeTexture(L.TEXTURE0),g.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,D.flipY),g.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),g.pixelStorei(L.UNPACK_ALIGNMENT,D.unpackAlignment);let ze=g.getParameter(L.UNPACK_ROW_LENGTH),Yt=g.getParameter(L.UNPACK_IMAGE_HEIGHT),Ye=g.getParameter(L.UNPACK_SKIP_PIXELS),un=g.getParameter(L.UNPACK_SKIP_ROWS),Fn=g.getParameter(L.UNPACK_SKIP_IMAGES);g.pixelStorei(L.UNPACK_ROW_LENGTH,ue.width),g.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ue.height),g.pixelStorei(L.UNPACK_SKIP_PIXELS,Et),g.pixelStorei(L.UNPACK_SKIP_ROWS,Ft),g.pixelStorei(L.UNPACK_SKIP_IMAGES,zt);let bi=v.isDataArrayTexture||v.isData3DTexture,jt=D.isDataArrayTexture||D.isData3DTexture;if(v.isDepthTexture){let pe=G.get(v),On=G.get(D),ee=G.get(pe.__renderTarget),Bn=G.get(On.__renderTarget);g.bindFramebuffer(L.READ_FRAMEBUFFER,ee.__webglFramebuffer),g.bindFramebuffer(L.DRAW_FRAMEBUFFER,Bn.__webglFramebuffer);for(let Ti=0;Ti<Mt;Ti++)bi&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,G.get(v).__webglTexture,V,zt+Ti),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,G.get(D).__webglTexture,ft,fe+Ti)),L.blitFramebuffer(Et,Ft,vt,dt,wt,Kt,vt,dt,L.DEPTH_BUFFER_BIT,L.NEAREST);g.bindFramebuffer(L.READ_FRAMEBUFFER,null),g.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(V!==0||v.isRenderTargetTexture||G.has(v)){let pe=G.get(v),On=G.get(D);g.bindFramebuffer(L.READ_FRAMEBUFFER,X),g.bindFramebuffer(L.DRAW_FRAMEBUFFER,B);for(let ee=0;ee<Mt;ee++)bi?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pe.__webglTexture,V,zt+ee):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,pe.__webglTexture,V),jt?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,On.__webglTexture,ft,fe+ee):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,On.__webglTexture,ft),V!==0?L.blitFramebuffer(Et,Ft,vt,dt,wt,Kt,vt,dt,L.COLOR_BUFFER_BIT,L.NEAREST):jt?L.copyTexSubImage3D(xt,ft,wt,Kt,fe+ee,Et,Ft,vt,dt):L.copyTexSubImage2D(xt,ft,wt,Kt,Et,Ft,vt,dt);g.bindFramebuffer(L.READ_FRAMEBUFFER,null),g.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else jt?v.isDataTexture||v.isData3DTexture?L.texSubImage3D(xt,ft,wt,Kt,fe,vt,dt,Mt,Qt,Ae,ue.data):D.isCompressedArrayTexture?L.compressedTexSubImage3D(xt,ft,wt,Kt,fe,vt,dt,Mt,Qt,ue.data):L.texSubImage3D(xt,ft,wt,Kt,fe,vt,dt,Mt,Qt,Ae,ue):v.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ft,wt,Kt,vt,dt,Qt,Ae,ue.data):v.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ft,wt,Kt,ue.width,ue.height,Qt,ue.data):L.texSubImage2D(L.TEXTURE_2D,ft,wt,Kt,vt,dt,Qt,Ae,ue);g.pixelStorei(L.UNPACK_ROW_LENGTH,ze),g.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Yt),g.pixelStorei(L.UNPACK_SKIP_PIXELS,Ye),g.pixelStorei(L.UNPACK_SKIP_ROWS,un),g.pixelStorei(L.UNPACK_SKIP_IMAGES,Fn),ft===0&&D.generateMipmaps&&L.generateMipmap(xt),g.unbindTexture()},this.initRenderTarget=function(v){G.get(v).__webglFramebuffer===void 0&&q.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?q.setTextureCube(v,0):v.isData3DTexture?q.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?q.setTexture2DArray(v,0):q.setTexture2D(v,0),g.unbindTexture()},this.resetState=function(){O=0,k=0,Y=null,g.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ht._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ht._getUnpackColorSpace()}};var Ph="data:image/webp;base64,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";var Ih="data:image/webp;base64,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";var Xa=.862,Qe=Xa+.029,xi=1.8,vi=["#fff5df","#c51625","#ffbe17","#19744c","#874827","#177bc3","#f294a6","#191d20"],Mn=(i,t,e)=>new F(i,e,-t);function Lh(i,t){let e=document.createElement("div");Object.assign(e.style,{position:"absolute",left:"50%",top:"50%",transform:"translate(-50%,-50%)",backgroundSize:"100% 100%"}),i.append(e);let n=new us,s=new Ce(2*Math.atan(36/35.5/2/xi)*180/Math.PI,xi,.01,30);s.position.set(1.2,3.17,4.5),s.lookAt(0,.76,-.05),s.updateMatrixWorld();let r=new Qn(-2.29,2.29,2.29/xi,-2.29/xi,.01,20);r.position.set(0,5.5,0),r.up.set(0,0,-1),r.lookAt(0,0,0),r.updateMatrixWorld();let a=s,o=1,l=1,c,u,f;try{c=new Ga({alpha:!0,antialias:!0,powerPreference:"low-power"}),c.setClearColor(0,0),c.setPixelRatio(Math.min(devicePixelRatio,2)),f=c.domElement}catch{f=document.createElement("canvas"),u=f.getContext("2d")}e.append(f);let h=new Ms(.029,36,24),p=vi.map(O=>new De({uniforms:{tint:{value:new Ot(O)}},vertexShader:"varying vec3 norm; varying vec3 eye; void main(){vec4 p=modelViewMatrix*vec4(position,1.);norm=normalMatrix*normal;eye=-p.xyz;gl_Position=projectionMatrix*p;}",fragmentShader:`uniform vec3 tint; varying vec3 norm; varying vec3 eye;
    void main(){vec3 n=normalize(norm),v=normalize(eye), l=normalize(vec3(-.4,.8,.8));float d=dot(n,l)*.5+.5;
    vec3 r=reflect(-v,n);float s1=pow(max(0.,dot(r,normalize(vec3(-.36,.73,.72)))),90.);float s2=pow(max(0.,dot(r,normalize(vec3(.72,.61,.36)))),140.);
    float shine=smoothstep(.035,.0,abs(r.y-.69))*smoothstep(.55,.2,abs(r.x+.19))*.32;
    vec3 c=tint*(.29+.92*d*d)+vec3(1.,.97,.86)*(s1*.93+shine)+vec3(.82,.91,1.)*s2*.64;
    c+=pow(1.-max(dot(n,v),0.),4.)*.06;gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
    }`})),_=document.createElement("canvas");_.width=_.height=96;let y=_.getContext("2d"),m=y.createRadialGradient(48,48,3,48,48,47);m.addColorStop(0,"rgba(0,0,0,.68)"),m.addColorStop(.36,"rgba(0,0,0,.42)"),m.addColorStop(1,"transparent"),y.fillStyle=m,y.fillRect(0,0,96,96);let d=new Zn({map:new _s(_),transparent:!0,depthWrite:!1}),E=new pi(.029*3.7,.029*3.7),C=[],M=[];for(let O=0;O<22;O++){let k=new Te(h,p[0]),Y=new Te(E,d);Y.rotation.x=-Math.PI/2,n.add(k,Y),C.push(k),M.push(Y)}let A=new Cn;n.add(A);function S(O,k,Y,tt,et){let it=new Te(new vs(tt,Y,k-O,24),new Ss({color:et,roughness:.35}));it.rotation.z=-Math.PI/2,it.position.x=(O+k)/2,A.add(it)}S(-1.38,-1.365,.014,.015,"#292e27"),S(-1.365,-.84,.014,.011,"#452815"),S(-.84,-.835,.011,.011,"#d6b475"),S(-.835,-.032,.011,.005,"#dcb880"),S(-.032,-.009,.005,.0048,"#efdfc1"),S(-.009,0,.0048,.0047,"#6facaf");let w=new ws(16774879,2.3);w.position.set(-1,4,1),n.add(w,new Cs(16777215,1.2));let x=new ms(new Pe,new bs({color:16777189,transparent:!0,opacity:.62,dashSize:.033,gapSize:.031}));n.add(x);let T=new Te(new ys(.029*.88,.029,40),new Zn({color:16777215,transparent:!0,opacity:.6,side:Je}));T.rotation.x=-Math.PI/2,n.add(T);let R=null;function P(){let O=i.getBoundingClientRect();if(!O.width)return;if(o=document.fullscreenElement||i.parentElement.classList.contains("full-fallback")?Math.min(O.width,O.height*xi):Math.max(O.width,O.height*xi),l=o/xi,e.style.width=o+"px",e.style.height=l+"px",c)c.setSize(o,l,!1);else{let Y=Math.min(devicePixelRatio,2);f.width=o*Y,f.height=l*Y,u.setTransform(Y,0,0,Y,0,0)}R&&B(...R)}new ResizeObserver(P).observe(i);function N(O){a=O?r:s,e.style.backgroundImage='url("'+(O?Ih:Ph)+'")',R&&B(...R)}function W(O,k,Y){let tt=Mn(O,k,Y).project(a);return[(tt.x+1)*o/2,(1-tt.y)*l/2]}function X(O){let k=e.getBoundingClientRect(),Y=new Rs;Y.setFromCamera(new Vt((O.clientX-k.left)/k.width*2-1,1-(O.clientY-k.top)/k.height*2),a);let tt=new F;Y.ray.intersectPlane(new $e(new F(0,1,0),-Qe),tt)&&t(tt.x,-tt.z)}e.onpointerdown=O=>{O.button===0&&(e.setPointerCapture(O.pointerId),X(O))},e.onpointermove=O=>{O.buttons===1&&e.hasPointerCapture(O.pointerId)&&X(O)};function B(O,k,Y,tt=0){R=[O,k,Y,tt];let et=O[0],it=Math.cos(k),mt=Math.sin(k),kt=4,ne=!1;for(let[Q,St,gt]of[[et.x,it,1.785-.029],[et.y,mt,.881-.029]])Math.abs(St)>1e-5&&(kt=Math.min(kt,(Math.sign(St)*gt-Q)/St));for(let Q of O.slice(1)){if(!Q.inPlay)continue;let St=Q.x-et.x,gt=Q.y-et.y,_t=St*it+gt*mt,qt=St*mt-gt*it;if(_t>0&&Math.abs(qt)<2*.029){let Lt=_t-Math.sqrt(4*.029*.029-qt*qt);Lt<kt&&Lt>0&&(kt=Lt,ne=!0)}}let Wt=et.x+it*kt,$=et.y+mt*kt,st=.029+.025+tt;if(c)O.forEach((Q,St)=>{let gt=C[St],_t=M[St];gt.visible=_t.visible=Q.inPlay,Q.inPlay&&(gt.material=p[Q.v],gt.position.copy(Mn(Q.x,Q.y,Qe)),_t.position.copy(Mn(Q.x+.005,Q.y-.005,Xa+2e-4)))}),A.visible=x.visible=Y&&et.inPlay,T.visible=x.visible&&ne,A.visible&&(A.position.copy(Mn(et.x-it*st,et.y-mt*st,Qe)),A.rotation.order="YXZ",A.rotation.y=k,A.rotation.z=-.037,x.geometry.setFromPoints([Mn(et.x+it*.029,et.y+mt*.029,Qe),Mn(Wt,$,Qe)]),x.computeLineDistances(),T.position.copy(Mn(Wt,$,Xa+.002))),c.render(n,a);else{let Q=function(gt,_t,qt,Lt){u.beginPath(),u.moveTo(...gt),u.lineTo(..._t),u.strokeStyle=qt,u.lineWidth=Lt,u.stroke()};if(u.clearRect(0,0,o,l),Y&&et.inPlay){u.setLineDash([4,4]),Q(W(et.x,et.y,Qe),W(Wt,$,Qe),"#ffffdae0",1),u.setLineDash([]);for(let[gt,_t,qt,Lt]of[[-1.38,-.84,"#75482c",.02],[-.84,-.027,"#ddc397",.014],[-.027,0,"#8ca6a8",.009]]){let Zt=Gt=>W(et.x+it*(Gt-st),et.y+mt*(Gt-st),Qe-Gt*.037);Q(Zt(gt),Zt(_t),qt,Lt*o/4.6)}}let St=O.filter(gt=>gt.inPlay).sort((gt,_t)=>Mn(_t.x,_t.y,Qe).distanceToSquared(a.position)-Mn(gt.x,gt.y,Qe).distanceToSquared(a.position));for(let gt of St){let[_t,qt]=W(gt.x,gt.y,Qe),[Lt,Zt]=W(gt.x,gt.y,Xa),Gt=Mn(gt.x,gt.y,Qe).add(new F(.029,0,0).applyQuaternion(a.quaternion)).project(a),Nt=Math.abs((Gt.x+1)*o/2-_t);u.drawImage(_,Lt-1.55*Nt,Zt-.6*Nt,3.1*Nt,1.2*Nt);let le=new Ot(vi[gt.v]),ie=u.createRadialGradient(_t-.36*Nt,qt-.46*Nt,0,_t,qt,Nt);ie.addColorStop(0,"#ffffec"),ie.addColorStop(.14,vi[gt.v]),ie.addColorStop(.53,vi[gt.v]),ie.addColorStop(1,"#"+le.multiplyScalar(.27).getHexString()),u.fillStyle=ie,u.beginPath(),u.arc(_t,qt,Nt,0,2*Math.PI),u.fill()}}}return P(),N(!1),{view:N,draw:B}}var Tt=i=>document.getElementById(i),Rg={sound:'<path d="M11 4 6 8H3v8h3l5 4zM15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',mute:'<path d="M11 4 6 8H3v8h3l5 4zM16 9l6 6m0-6-6 6"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 0 1 6 0c0 2-3 2.5-3 5m0 2v.2"/>',reset:'<path d="M4 11a8 8 0 1 1 2 7M4 5v6h6"/>',person:'<circle cx="12" cy="8" r="3.4"/><path d="M5 20v-1a7 7 0 0 1 14 0v1"/>',trophy:'<path d="M7 3h10v6a5 5 0 0 1-10 0zM7 5H3v3a4 4 0 0 0 5 4m9-7h4v3a4 4 0 0 1-5 4m-4 2v5m-5 1h10"/>',expand:'<path d="M8 3H3v5m13-5h5v5m0 8v5h-5M3 16v5h5"/>',camera:'<rect x="2.5" y="6" width="12.5" height="12" rx="2"/><path d="m15 10 6-4v12l-6-4"/>',cube:'<path d="m12 2 9 5v10l-9 5-9-5V7zm0 10 9-5m-9 5L3 7m9 5v10"/>',overhead:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 5v14m0-11a4 4 0 0 1 0 8"/>',sliders:'<path d="M3 6h9m5 0h4M3 12h3m5 0h10M3 18h10m5 0h3"/><circle cx="14.5" cy="6" r="2.3"/><circle cx="8.5" cy="12" r="2.3"/><circle cx="15.5" cy="18" r="2.3"/>',wave:'<path d="M2 12h3l2-5 3 11 3-15 3 16 2-7h4"/>',left:'<path d="m14 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',cue:'<path d="m3 19 14-14 2 2L5 21zM15 7l2 2"/><circle cx="19" cy="16" r="3"/>',mouse:'<rect x="6" y="2" width="12" height="20" rx="6"/><path d="M12 3v6"/>',balls:'<circle cx="12" cy="6" r="3.6"/><circle cx="6.7" cy="15" r="3.6"/><circle cx="17.3" cy="15" r="3.6"/>',replay:'<path d="M4 10a8 8 0 1 1 1 8M4 4v6h6"/><path d="m10 9 5 3-5 3z"/>',x:'<path d="m5 5 14 14M19 5 5 19"/>'},Fh=i=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+Rg[i]+"</svg>";document.querySelectorAll("[data-icon]").forEach(i=>i.innerHTML=Fh(i.dataset.icon));var Qi=["\u73A9\u5BB6\u4E00","\u73A9\u5BB6\u4E8C"],Pg=[1,2,3,4,5,6,7];function Oh(i,t){i.style.setProperty("--hi",vi[t]),i.style.setProperty("--lo","color-mix(in srgb,"+vi[t]+" 62%,black)")}for(let i of Pg){let t=document.createElement("span");t.className="value",t.title=Xs[i]+" \xB7 "+i+" \u5206",t.setAttribute("aria-label",t.title),t.innerHTML='<i class="orb"></i><small>'+i+"</small>",Oh(t.firstChild,i),Tt("values").append(t)}var je=io(),qe={scores:[0,0],turn:0,on:1},oe="aim",ln=.025,Bh=1,zh=!1,Ja=null,Ka=[],yi=[],qa=0,Ya=0,Za=0,Dh=0,Vh=0,$a=0,kh=performance.now(),Un=null,Nh=0,Sn=!1;try{Sn=localStorage.getItem("baulk-muted")==="1"}catch{}var Qa=Lh(Tt("scene"),(i,t)=>{oe==="aim"&&Math.hypot(i-je[0].x,t-je[0].y)>.02&&(ln=Math.atan2(t-je[0].y,i-je[0].x),Si())});function Cl(i,t=1){if(Sn||!Un||Un.state!=="running"||t<.07)return;let e=Un.currentTime;if(e-Nh<.016&&i==="click")return;Nh=e;let n=Un.createOscillator(),s=Un.createGain();n.type=i==="pocket"?"sine":"triangle";let r=i==="pocket"?130:i==="rail"?260:i==="cue"?690:1250;n.frequency.setValueAtTime(r,e),n.frequency.exponentialRampToValueAtTime(r*.36,e+.055),s.gain.setValueAtTime(Math.min(.22,.035+t*.04),e),s.gain.exponentialRampToValueAtTime(1e-4,e+.085),n.connect(s),s.connect(Un.destination),n.start(),n.stop(e+.09)}function Gh(){if(!Sn)try{Un??=new(window.AudioContext||window.webkitAudioContext),Un.state==="suspended"&&Un.resume().catch(()=>{})}catch{}}function ja(i){let t=document.createElement("div");t.className="event";let e=document.createElement("time"),n=Math.floor((performance.now()-kh)/1e3);e.textContent=String(Math.floor(n/60)).padStart(2,"0")+":"+String(n%60).padStart(2,"0");let s=document.createElement("span");for(s.textContent=i,t.append(e,document.createElement("b"),s),Tt("feed").prepend(t);Tt("feed").children.length>30;)Tt("feed").lastChild.remove()}function Si(i=0){Tt("degrees").textContent=(ln*180/Math.PI).toFixed(1)+"\xB0",Qa.draw(je,ln,oe==="aim"||oe==="stroke",i)}function Mi(){for(let e=0;e<2;e++)Tt("score"+e).textContent=qe.scores[e],Tt("p"+e).classList.toggle("active",e===qe.turn);let i=qe.on==="colour";Tt("target-name").textContent=i?"\u4EFB\u610F\u5F69\u7403":Xs[qe.on],Oh(Tt("target-orb"),i?6:qe.on);let t=oe!=="aim";Tt("strike").disabled=t,Tt("aim-left").disabled=t,Tt("aim-right").disabled=t,Tt("power").disabled=t,Tt("strike").querySelector("strong").textContent=oe==="over"?"\u672C\u5C40\u7ED3\u675F":oe==="replay"?"\u6B63\u5728\u56DE\u653E":t?"\u51FB\u7403\u4E2D":"\u51FA\u6746\u51FB\u7403",Tt("turn-hint").innerHTML="<b></b>"+{aim:Qi[qe.turn]+"\u7784\u51C6\u4E2D",stroke:"\u6B63\u5728\u51FA\u6746",moving:"\u7403\u7EC4\u8FD0\u52A8\u4E2D",over:"\u672C\u5C40\u7ED3\u675F",replay:"\u4E0A\u4E00\u6746\u56DE\u653E"}[oe],Tt("replay").disabled=!yi.length||!["aim","over","replay"].includes(oe),Tt("replay").querySelector("span").textContent=oe==="replay"?"\u7ED3\u675F\u56DE\u653E":"\u4E0A\u4E00\u6746\u56DE\u653E",Tt("frame-number").textContent=String(Bh).padStart(2,"0")}function Rl(){return je.map(i=>[i.x,i.y,i.inPlay])}function Hh(){oe==="aim"&&(Gh(),oe="stroke",$a=0,Mi())}function Ig(){let i=.18+Number(Tt("power").value)/100*3.9,t=je[0];t.vx=Math.cos(ln)*i,t.vy=Math.sin(ln)*i,Ja={first:null,potted:[]},Ka=[Rl()],Ya=Za=Vh=0,oe="moving",Cl("cue",i),Mi()}function Lg(){Ka.push(Rl()),yi=Ka;let i=Xl(qe,je,Ja),t;if(i.foul?t=Qi[i.player]+"\u72AF\u89C4\uFF0C"+Qi[1-i.player]+"\u83B7 "+i.points+" \u5206\u3002":i.points?t=Qi[i.player]+"\u6253\u8FDB"+Ja.potted.map(e=>Xs[e.v]).join("\u3001")+"\uFF0C\u5F97 "+i.points+" \u5206\u3002":t="\u672A\u6709\u8FDB\u7403\uFF0C\u8F6E\u5230"+Qi[qe.turn]+"\u51FB\u7403\u3002",ja(t),oe=i.end?"over":"aim",i.end){let e=Qi[qe.scores[0]>qe.scores[1]?0:1];ja(e+"\u8D62\u5F97\u672C\u5C40\u3002"),Dl("<h2>"+e+"\u83B7\u80DC</h2><p>\u672C\u5C40\u6BD4\u5206 "+qe.scores[0]+" \u2013 "+qe.scores[1]+'\u3002</p><button class="confirm" id="again">\u5F00\u59CB\u4E0B\u4E00\u5C40</button>'),Tt("again").onclick=Yh}Mi(),Si()}var Uh="aim";function Pl(){if(oe==="replay"){oe=Uh,Mi(),Si();return}!["aim","over"].includes(oe)||!yi.length||(Uh=oe,qa=0,oe="replay",Mi())}function Wh(i){let t=Math.min((i-(Dh||i))/1e3,.075);if(Dh=i,oe==="stroke"&&($a+=t,$a>.32?Ig():Si(Math.sin($a/.32*Math.PI)*.16)),oe==="moving"){Za+=t;let e=!0;for(;Za>=1/240&&e;)e=Wl(je,1/240,Ja,Cl),Za-=1/240,Vh+=1/240,Ya+=1/240,Ya>=1/30-1e-5&&(Ya=0,Ka.push(Rl()));Qa.draw(je,ln,!1),e||Lg()}if(oe==="replay"){qa+=t*30;let e=Math.floor(qa);if(e>=yi.length-1)Pl();else{let n=yi[e],s=yi[e+1],r=qa-e;Qa.draw(je.map((a,o)=>({v:a.v,x:n[o][0]+(s[o][0]-n[o][0])*r,y:n[o][1]+(s[o][1]-n[o][1])*r,inPlay:n[o][2]})),ln,!1)}}requestAnimationFrame(Wh)}function Il(i){zh=i;for(let[t,e]of[["perspective",!i],["overhead",i]])Tt(t).classList.toggle("selected",e),Tt(t).setAttribute("aria-pressed",e);Tt("cam-label").textContent=i?"OVERHEAD CAMERA":"CLUB CAMERA",Qa.view(i)}function Ll(i){oe==="aim"&&(ln=Math.atan2(Math.sin(ln+i),Math.cos(ln+i)),Si())}function Xh(){let i=+Tt("power").value;Tt("power-val").textContent=i,Tt("power").style.setProperty("--pct",(i-5)/95*100+"%")}function qh(){Tt("sound").innerHTML=Fh(Sn?"mute":"sound"),Tt("sound").title=Sn?"\u5F00\u542F\u97F3\u6548":"\u5173\u95ED\u97F3\u6548",Tt("sound").setAttribute("aria-label",Tt("sound").title),Tt("sound").setAttribute("aria-pressed",String(!Sn))}function Dl(i){Tt("dialog-content").innerHTML=i,Tt("dialog").open||Tt("dialog").showModal()}function Yh(){Tt("dialog").close(),je=io(),qe={scores:[0,0],turn:0,on:1},oe="aim",ln=.025,Bh++,yi=[],kh=performance.now(),Tt("feed").replaceChildren(),ja("\u65B0\u4E00\u5C40\u5F00\u59CB\uFF0C\u73A9\u5BB6\u4E00\u5F00\u7403\u3002"),Mi(),Si()}Tt("new-game").onclick=()=>{Dl('<h2>\u91CD\u65B0\u5F00\u5C40\uFF1F</h2><p>\u7ED3\u675F\u5F53\u524D\u5BF9\u5C40\uFF0C\u6E05\u96F6\u6BD4\u5206\u5E76\u91CD\u65B0\u6446\u7403\u3002</p><button class="confirm" id="again">\u91CD\u65B0\u5F00\u5C40</button>'),Tt("again").onclick=Yh};Tt("help").onclick=()=>Dl("<h2>\u64CD\u4F5C\u6307\u5357</h2><p>\u4E24\u4F4D\u73A9\u5BB6\u5728\u540C\u4E00\u53F0\u8BBE\u5907\u4E0A\u8F6E\u6D41\u51FB\u7403\u3002</p><ul><li>\u70B9\u6309\u6216\u62D6\u52A8\u53F0\u9762\u7784\u51C6\uFF0C\u7528 \u2190 / \u2192 \u5FAE\u8C03\u65B9\u5411\u3002</li><li>\u62D6\u52A8\u529B\u5EA6\u6ED1\u5757\uFF0C\u518D\u6309\u7A7A\u683C\u6216\u300C\u51FA\u6746\u51FB\u7403\u300D\u3002</li><li>\u6309 V \u5207\u6362\u89C6\u89D2\uFF0C\u6309 R \u56DE\u770B\u4E0A\u4E00\u6746\u3002</li></ul><h2>\u8BA1\u5206\u89C4\u5219</h2><p>\u7EA2\u7403 1 \u5206\uFF0C\u5F69\u7403 2\u20137 \u5206\u3002\u7EA2\u7403\u548C\u5F69\u7403\u4EA4\u66FF\u51FB\u6253\uFF0C\u5F69\u7403\u9636\u6BB5\u4EE5\u9996\u5148\u78B0\u5230\u7684\u5F69\u7403\u4E3A\u76EE\u6807\u3002\u7EA2\u7403\u6253\u5B8C\u540E\u6309\u5206\u503C\u4ECE\u4F4E\u5230\u9AD8\u6E05\u53F0\u3002</p><p>\u672A\u51FB\u4E2D\u76EE\u6807\u7403\u3001\u6253\u8FDB\u9519\u8BEF\u7403\u6216\u767D\u7403\u843D\u888B\u5747\u5224\u72AF\u89C4\uFF0C\u5BF9\u624B\u5F97 4\u20137 \u5206\u3002\u767D\u7403\u843D\u888B\u540E\u81EA\u52A8\u653E\u56DE D \u533A\u3002\u6700\u540E\u4E00\u9897\u9ED1\u7403\u5E73\u5206\u65F6\u91CD\u7F6E\u9ED1\u7403\u51B3\u80DC\u3002</p>");Tt("close").onclick=()=>Tt("dialog").close();Tt("dialog").addEventListener("click",i=>{if(i.target===Tt("dialog")){let t=i.target.getBoundingClientRect();(i.clientX<t.left||i.clientX>t.right||i.clientY<t.top||i.clientY>t.bottom)&&Tt("dialog").close()}});Tt("strike").onclick=Hh;Tt("replay").onclick=Pl;Tt("aim-left").onclick=()=>Ll(Math.PI/720);Tt("aim-right").onclick=()=>Ll(-Math.PI/720);Tt("power").oninput=Xh;Tt("perspective").onclick=()=>Il(!1);Tt("overhead").onclick=()=>Il(!0);Tt("sound").onclick=()=>{Sn=!Sn,qh(),Sn||(Gh(),Cl("click",.5));try{localStorage.setItem("baulk-muted",Sn?"1":"0")}catch{}};Tt("full").onclick=async()=>{let i=Tt("viewport");if(document.fullscreenElement)await document.exitFullscreen();else if(i.classList.contains("full-fallback"))i.classList.remove("full-fallback");else try{await i.requestFullscreen()}catch{i.classList.add("full-fallback")}};window.addEventListener("keydown",i=>{if(Tt("dialog").open||i.ctrlKey||i.metaKey||i.altKey)return;let t=i.key.toLowerCase();t==="escape"&&Tt("viewport").classList.remove("full-fallback"),t==="v"&&!i.repeat&&Il(!zh),t==="r"&&!i.repeat&&Pl(),i.code==="Space"&&(i.target.tagName!=="BUTTON"||i.target===Tt("strike"))&&(i.preventDefault(),i.repeat||Hh()),i.target.tagName!=="INPUT"&&(t==="arrowleft"||t==="arrowright")&&(i.preventDefault(),Ll((t==="arrowleft"?1:-1)*Math.PI/720))});qh();Xh();Mi();Si();ja("\u7403\u7EC4\u5DF2\u5C31\u4F4D\u3002\u73A9\u5BB6\u4E00\u5F00\u7403\uFF0C\u8BF7\u7784\u51C6\u7EA2\u7403\u3002");requestAnimationFrame(Wh);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
