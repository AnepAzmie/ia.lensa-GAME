var op=0,gu=1,cp=2;var kd=1,lp=2,qn=3,cn=0,Ht=1,Rt=2,xi=0,As=1,Hi=2,bu=3,xu=4,hp=5,Bi=100,up=101,dp=102,fp=103,pp=104,mp=200,gp=201,bp=202,xp=203,Rc=204,Cc=205,vp=206,yp=207,Mp=208,_p=209,wp=210,Sp=211,Ep=212,Ap=213,Tp=214,Pc=0,Ic=1,Lc=2,Ps=3,Dc=4,Nc=5,Uc=6,kc=7,Fd=0,Rp=1,Cp=2,vi=0,Pp=1,Ip=2,Lp=3,Dp=4,zl=5,Np=6,Up=7,vu="attached",kp="detached",Od=300,Is=301,Ls=302,Fc=303,Oc=304,po=306,Ln=1e3,jn=1001,Ar=1002,Vt=1003,Hl=1004;var Ss=1005;var Ut=1006,_r=1007;var Kt=1008;var Jn=1009,Bd=1010,zd=1011,Tr=1012,Vl=1013,Vi=1014,An=1015,Or=1016,Gl=1017,Wl=1018,Ds=1020,Hd=35902,Vd=1021,Gd=1022,on=1023,Wd=1024,qd=1025,Ts=1026,Ns=1027,ql=1028,Xl=1029,Xd=1030,jl=1031;var Yl=1033,Ua=33776,ka=33777,Fa=33778,Oa=33779,Bc=35840,zc=35841,Hc=35842,Vc=35843,Gc=36196,Wc=37492,qc=37496,Xc=37808,jc=37809,Yc=37810,Kc=37811,Jc=37812,Zc=37813,Qc=37814,$c=37815,el=37816,tl=37817,nl=37818,il=37819,sl=37820,rl=37821,Ba=36492,al=36494,ol=36495,jd=36283,cl=36284,ll=36285,hl=36286;var Us=2300,ks=2301,Ko=2302,yu=2400,Mu=2401,_u=2402,Fp=2500;var Yd=0,mo=1,Br=2,Op=3200,Bp=3201;var Kd=0,zp=1,In="",yt="srgb",Gt="srgb-linear",go="linear",at="srgb";var rs=7680;var wu=519,Hp=512,Vp=513,Gp=514,Jd=515,Wp=516,qp=517,Xp=518,jp=519,ul=35044;var Su="300 es",Yn=2e3,za=2001,yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Eu=1234567,wr=Math.PI/180,Fs=180/Math.PI;function Tn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bt[i&255]+Bt[i>>8&255]+Bt[i>>16&255]+Bt[i>>24&255]+"-"+Bt[e&255]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[t&63|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[n&255]+Bt[n>>8&255]+Bt[n>>16&255]+Bt[n>>24&255]).toLowerCase()}function Nt(i,e,t){return Math.max(e,Math.min(t,i))}function Kl(i,e){return(i%e+e)%e}function Yp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Kp(i,e,t){return i!==e?(t-i)/(e-i):0}function Sr(i,e,t){return(1-t)*i+t*e}function Jp(i,e,t,n){return Sr(i,e,1-Math.exp(-t*n))}function Zp(i,e=1){return e-Math.abs(Kl(i,e*2)-e)}function Qp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function $p(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function em(i,e){return i+Math.floor(Math.random()*(e-i+1))}function tm(i,e){return i+Math.random()*(e-i)}function nm(i){return i*(.5-Math.random())}function im(i){i!==void 0&&(Eu=i);let e=Eu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function sm(i){return i*wr}function rm(i){return i*Fs}function am(i){return(i&i-1)===0&&i!==0}function om(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function cm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function lm(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*p,o*l);break;case"YXY":i.set(c*p,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function En(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function rt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var St={DEG2RAD:wr,RAD2DEG:Fs,generateUUID:Tn,clamp:Nt,euclideanModulo:Kl,mapLinear:Yp,inverseLerp:Kp,lerp:Sr,damp:Jp,pingpong:Zp,smoothstep:Qp,smootherstep:$p,randInt:em,randFloat:tm,randFloatSpread:nm,seededRandom:im,degToRad:sm,radToDeg:rm,isPowerOfTwo:am,ceilPowerOfTwo:om,floorPowerOfTwo:cm,setQuaternionFromProperEuler:lm,normalize:rt,denormalize:En},Pe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Oe=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],b=s[0],m=s[3],f=s[6],v=s[1],y=s[4],x=s[7],A=s[2],T=s[5],R=s[8];return r[0]=a*b+o*v+c*A,r[3]=a*m+o*y+c*T,r[6]=a*f+o*x+c*R,r[1]=l*b+h*v+u*A,r[4]=l*m+h*y+u*T,r[7]=l*f+h*x+u*R,r[2]=d*b+p*v+g*A,r[5]=d*m+p*y+g*T,r[8]=d*f+p*x+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,p=l*r-a*c,g=t*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=u*b,e[1]=(s*l-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=d*b,e[4]=(h*t-s*c)*b,e[5]=(s*r-o*t)*b,e[6]=p*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Jo.makeScale(e,t)),this}rotate(e){return this.premultiply(Jo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Jo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Jo=new Oe;function Zd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hm(){let i=Rr("canvas");return i.style.display="block",i}var Au={};function yr(i){i in Au||(Au[i]=!0,console.warn(i))}function um(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function dm(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function fm(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Ye={enabled:!0,workingColorSpace:Gt,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===at&&(i.r=Kn(i.r),i.g=Kn(i.g),i.b=Kn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===at&&(i.r=Rs(i.r),i.g=Rs(i.g),i.b=Rs(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===In?go:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Tu=[.64,.33,.3,.6,.15,.06],Ru=[.2126,.7152,.0722],Cu=[.3127,.329],Pu=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Iu=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ye.define({[Gt]:{primaries:Tu,whitePoint:Cu,transfer:go,toXYZ:Pu,fromXYZ:Iu,luminanceCoefficients:Ru,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:Tu,whitePoint:Cu,transfer:at,toXYZ:Pu,fromXYZ:Iu,luminanceCoefficients:Ru,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}});var as,dl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{as===void 0&&(as=Rr("canvas")),as.width=e.width,as.height=e.height;let n=as.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=as}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Rr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Kn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Kn(t[n]/255)*255):t[n]=Kn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pm=0,Ha=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Tn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Zo(s[a].image)):r.push(Zo(s[a]))}else r=Zo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Zo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?dl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var mm=0,wt=class i extends yi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=jn,s=jn,r=Ut,a=Kt,o=on,c=Jn,l=i.DEFAULT_ANISOTROPY,h=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=Tn(),this.name="",this.source=new Ha(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Od)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ln:e.x=e.x-Math.floor(e.x);break;case jn:e.x=e.x<0?0:1;break;case Ar:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ln:e.y=e.y-Math.floor(e.y);break;case jn:e.y=e.y<0?0:1;break;case Ar:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wt.DEFAULT_IMAGE=null;wt.DEFAULT_MAPPING=Od;wt.DEFAULT_ANISOTROPY=1;var We=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],b=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,x=(p+1)/2,A=(f+1)/2,T=(h+d)/4,R=(u+b)/4,I=(g+m)/4;return y>x&&y>A?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=T/n,r=R/n):x>A?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=T/s,r=I/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=R/r,s=I/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-b)/v,this.z=(d-h)/v,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fl=class extends yi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new We(0,0,e,t),this.scissorTest=!1,this.viewport=new We(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new wt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ha(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends fl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Va=class extends wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var pl=class extends wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],b=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=b;return}if(u!==b||c!==d||l!==p||h!==g){let m=1-o,f=c*d+l*p+h*g+u*b,v=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let A=Math.sqrt(y),T=Math.atan2(A,f*v);m=Math.sin(m*T)/A,o=Math.sin(o*T)/A}let x=o*v;if(c=c*m+d*x,l=l*m+p*x,h=h*m+g*x,u=u*m+b*x,m===1-o){let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*p-l*d,e[t+1]=c*g+h*d+l*u-o*p,e[t+2]=l*g+h*p+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qo.copy(this).projectOnVector(e),this.sub(Qo)}reflect(e){return this.sub(Qo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qo=new C,Lu=new nt,hn=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,_n):_n.fromBufferAttribute(r,a),_n.applyMatrix4(e.matrixWorld),this.expandByPoint(_n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ra.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ra.copy(n.boundingBox)),ra.applyMatrix4(e.matrixWorld),this.union(ra)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_n),_n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(lr),aa.subVectors(this.max,lr),os.subVectors(e.a,lr),cs.subVectors(e.b,lr),ls.subVectors(e.c,lr),hi.subVectors(cs,os),ui.subVectors(ls,cs),Li.subVectors(os,ls);let t=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-Li.z,Li.y,hi.z,0,-hi.x,ui.z,0,-ui.x,Li.z,0,-Li.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-Li.y,Li.x,0];return!$o(t,os,cs,ls,aa)||(t=[1,0,0,0,1,0,0,0,1],!$o(t,os,cs,ls,aa))?!1:(oa.crossVectors(hi,ui),t=[oa.x,oa.y,oa.z],$o(t,os,cs,ls,aa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Bn=[new C,new C,new C,new C,new C,new C,new C,new C],_n=new C,ra=new hn,os=new C,cs=new C,ls=new C,hi=new C,ui=new C,Li=new C,lr=new C,aa=new C,oa=new C,Di=new C;function $o(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Di.fromArray(i,r);let o=s.x*Math.abs(Di.x)+s.y*Math.abs(Di.y)+s.z*Math.abs(Di.z),c=e.dot(Di),l=t.dot(Di),h=n.dot(Di);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var gm=new hn,hr=new C,ec=new C,nn=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):gm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hr.subVectors(e,this.center);let t=hr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(hr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ec.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hr.copy(e.center).add(ec)),this.expandByPoint(hr.copy(e.center).sub(ec))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},zn=new C,tc=new C,ca=new C,di=new C,nc=new C,la=new C,ic=new C,Os=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zn.copy(this.origin).addScaledVector(this.direction,t),zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){tc.copy(e).add(t).multiplyScalar(.5),ca.copy(t).sub(e).normalize(),di.copy(this.origin).sub(tc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ca),o=di.dot(this.direction),c=-di.dot(ca),l=di.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let b=1/h;u*=b,d*=b,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(tc).addScaledVector(ca,d),p}intersectSphere(e,t){zn.subVectors(e.center,this.origin);let n=zn.dot(this.direction),s=zn.dot(zn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,zn)!==null}intersectTriangle(e,t,n,s,r){nc.subVectors(t,e),la.subVectors(n,e),ic.crossVectors(nc,la);let a=this.direction.dot(ic),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;di.subVectors(this.origin,e);let c=o*this.direction.dot(la.crossVectors(di,la));if(c<0)return null;let l=o*this.direction.dot(nc.cross(di));if(l<0||c+l>a)return null;let h=-o*di.dot(ic);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Se=class i{constructor(e,t,n,s,r,a,o,c,l,h,u,d,p,g,b,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,d,p,g,b,m)}set(e,t,n,s,r,a,o,c,l,h,u,d,p,g,b,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=b,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/hs.setFromMatrixColumn(e,0).length(),r=1/hs.setFromMatrixColumn(e,1).length(),a=1/hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,g=o*h,b=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+g*l,t[5]=d-b*l,t[9]=-o*c,t[2]=b-d*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,g=l*h,b=l*u;t[0]=d+b*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=b+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,g=l*h,b=l*u;t[0]=d-b*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=b-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,p=a*u,g=o*h,b=o*u;t[0]=c*h,t[4]=g*l-p,t[8]=d*l+b,t[1]=c*u,t[5]=b*l+d,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,g=o*c,b=o*l;t[0]=c*h,t[4]=b-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+g,t[10]=d-b*u}else if(e.order==="XZY"){let d=a*c,p=a*l,g=o*c,b=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+b,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bm,e,xm)}lookAt(e,t,n){let s=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),fi.crossVectors(n,en),fi.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),fi.crossVectors(n,en)),fi.normalize(),ha.crossVectors(en,fi),s[0]=fi.x,s[4]=ha.x,s[8]=en.x,s[1]=fi.y,s[5]=ha.y,s[9]=en.y,s[2]=fi.z,s[6]=ha.z,s[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],b=n[6],m=n[10],f=n[14],v=n[3],y=n[7],x=n[11],A=n[15],T=s[0],R=s[4],I=s[8],w=s[12],_=s[1],P=s[5],O=s[9],B=s[13],H=s[2],W=s[6],V=s[10],D=s[14],L=s[3],Z=s[7],te=s[11],oe=s[15];return r[0]=a*T+o*_+c*H+l*L,r[4]=a*R+o*P+c*W+l*Z,r[8]=a*I+o*O+c*V+l*te,r[12]=a*w+o*B+c*D+l*oe,r[1]=h*T+u*_+d*H+p*L,r[5]=h*R+u*P+d*W+p*Z,r[9]=h*I+u*O+d*V+p*te,r[13]=h*w+u*B+d*D+p*oe,r[2]=g*T+b*_+m*H+f*L,r[6]=g*R+b*P+m*W+f*Z,r[10]=g*I+b*O+m*V+f*te,r[14]=g*w+b*B+m*D+f*oe,r[3]=v*T+y*_+x*H+A*L,r[7]=v*R+y*P+x*W+A*Z,r[11]=v*I+y*O+x*V+A*te,r[15]=v*w+y*B+x*D+A*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],b=e[7],m=e[11],f=e[15];return g*(+r*c*u-s*l*u-r*o*d+n*l*d+s*o*p-n*c*p)+b*(+t*c*p-t*l*d+r*a*d-s*a*p+s*l*h-r*c*h)+m*(+t*l*u-t*o*p-r*a*u+n*a*p+r*o*h-n*l*h)+f*(-s*o*h-t*c*u+t*o*d+s*a*u-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],b=e[13],m=e[14],f=e[15],v=u*m*l-b*d*l+b*c*p-o*m*p-u*c*f+o*d*f,y=g*d*l-h*m*l-g*c*p+a*m*p+h*c*f-a*d*f,x=h*b*l-g*u*l+g*o*p-a*b*p-h*o*f+a*u*f,A=g*u*c-h*b*c-g*o*d+a*b*d+h*o*m-a*u*m,T=t*v+n*y+s*x+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return e[0]=v*R,e[1]=(b*d*r-u*m*r-b*s*p+n*m*p+u*s*f-n*d*f)*R,e[2]=(o*m*r-b*c*r+b*s*l-n*m*l-o*s*f+n*c*f)*R,e[3]=(u*c*r-o*d*r-u*s*l+n*d*l+o*s*p-n*c*p)*R,e[4]=y*R,e[5]=(h*m*r-g*d*r+g*s*p-t*m*p-h*s*f+t*d*f)*R,e[6]=(g*c*r-a*m*r-g*s*l+t*m*l+a*s*f-t*c*f)*R,e[7]=(a*d*r-h*c*r+h*s*l-t*d*l-a*s*p+t*c*p)*R,e[8]=x*R,e[9]=(g*u*r-h*b*r-g*n*p+t*b*p+h*n*f-t*u*f)*R,e[10]=(a*b*r-g*o*r+g*n*l-t*b*l-a*n*f+t*o*f)*R,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*p-t*o*p)*R,e[12]=A*R,e[13]=(h*b*s-g*u*s+g*n*d-t*b*d-h*n*m+t*u*m)*R,e[14]=(g*o*s-a*b*s-g*n*c+t*b*c+a*n*m-t*o*m)*R,e[15]=(a*u*s-h*o*s+h*n*c-t*u*c-a*n*d+t*o*d)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,p=r*h,g=r*u,b=a*h,m=a*u,f=o*u,v=c*l,y=c*h,x=c*u,A=n.x,T=n.y,R=n.z;return s[0]=(1-(b+f))*A,s[1]=(p+x)*A,s[2]=(g-y)*A,s[3]=0,s[4]=(p-x)*T,s[5]=(1-(d+f))*T,s[6]=(m+v)*T,s[7]=0,s[8]=(g+y)*R,s[9]=(m-v)*R,s[10]=(1-(d+b))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=hs.set(s[0],s[1],s[2]).length(),a=hs.set(s[4],s[5],s[6]).length(),o=hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],wn.copy(this);let l=1/r,h=1/a,u=1/o;return wn.elements[0]*=l,wn.elements[1]*=l,wn.elements[2]*=l,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=u,wn.elements[9]*=u,wn.elements[10]*=u,t.setFromRotationMatrix(wn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Yn){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,g;if(o===Yn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===za)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Yn){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(a-r),d=(t+e)*l,p=(n+s)*h,g,b;if(o===Yn)g=(a+r)*u,b=-2*u;else if(o===za)g=r*u,b=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=b,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},hs=new C,wn=new Se,bm=new C(0,0,0),xm=new C(1,1,1),fi=new C,ha=new C,en=new C,Du=new Se,Nu=new nt,un=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Du.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Du,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nu.setFromEuler(this),this.setFromQuaternion(Nu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var Ga=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vm=0,Uu=new C,us=new nt,Hn=new Se,ua=new C,ur=new C,ym=new C,Mm=new nt,ku=new C(1,0,0),Fu=new C(0,1,0),Ou=new C(0,0,1),Bu={type:"added"},_m={type:"removed"},ds={type:"childadded",child:null},sc={type:"childremoved",child:null},gt=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Tn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new C,t=new un,n=new nt,s=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new Oe}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.multiply(us),this}rotateOnWorldAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.premultiply(us),this}rotateX(e){return this.rotateOnAxis(ku,e)}rotateY(e){return this.rotateOnAxis(Fu,e)}rotateZ(e){return this.rotateOnAxis(Ou,e)}translateOnAxis(e,t){return Uu.copy(e).applyQuaternion(this.quaternion),this.position.add(Uu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ku,e)}translateY(e){return this.translateOnAxis(Fu,e)}translateZ(e){return this.translateOnAxis(Ou,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ua.copy(e):ua.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(ur,ua,this.up):Hn.lookAt(ua,ur,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),us.setFromRotationMatrix(Hn),this.quaternion.premultiply(us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bu),ds.child=e,this.dispatchEvent(ds),ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_m),sc.child=e,this.dispatchEvent(sc),sc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bu),ds.child=e,this.dispatchEvent(ds),ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,e,ym),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,Mm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};gt.DEFAULT_UP=new C(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Sn=new C,Vn=new C,rc=new C,Gn=new C,fs=new C,ps=new C,zu=new C,ac=new C,oc=new C,cc=new C,lc=new We,hc=new We,uc=new We,gi=class i{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Sn.subVectors(e,t),s.cross(Sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Sn.subVectors(s,t),Vn.subVectors(n,t),rc.subVectors(e,t);let a=Sn.dot(Sn),o=Sn.dot(Vn),c=Sn.dot(rc),l=Vn.dot(Vn),h=Vn.dot(rc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Gn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Gn.x),c.addScaledVector(a,Gn.y),c.addScaledVector(o,Gn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return lc.setScalar(0),hc.setScalar(0),uc.setScalar(0),lc.fromBufferAttribute(e,t),hc.fromBufferAttribute(e,n),uc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(lc,r.x),a.addScaledVector(hc,r.y),a.addScaledVector(uc,r.z),a}static isFrontFacing(e,t,n,s){return Sn.subVectors(n,t),Vn.subVectors(e,t),Sn.cross(Vn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),Sn.cross(Vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;fs.subVectors(s,n),ps.subVectors(r,n),ac.subVectors(e,n);let c=fs.dot(ac),l=ps.dot(ac);if(c<=0&&l<=0)return t.copy(n);oc.subVectors(e,s);let h=fs.dot(oc),u=ps.dot(oc);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(fs,a);cc.subVectors(e,r);let p=fs.dot(cc),g=ps.dot(cc);if(g>=0&&p<=g)return t.copy(r);let b=p*l-c*g;if(b<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(ps,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return zu.subVectors(r,s),o=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(zu,o);let f=1/(m+b+d);return a=b*f,o=d*f,t.copy(n).addScaledVector(fs,a).addScaledVector(ps,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},da={h:0,s:0,l:0};function dc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Me=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ye.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Ye.workingColorSpace){if(e=Kl(e,1),t=Nt(t,0,1),n=Nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=dc(a,r,e+1/3),this.g=dc(a,r,e),this.b=dc(a,r,e-1/3)}return Ye.toWorkingColorSpace(this,s),this}setStyle(e,t=yt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let n=Qd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Kn(e.r),this.g=Kn(e.g),this.b=Kn(e.b),this}copyLinearToSRGB(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return Ye.fromWorkingColorSpace(zt.copy(this),e),Math.round(Nt(zt.r*255,0,255))*65536+Math.round(Nt(zt.g*255,0,255))*256+Math.round(Nt(zt.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.fromWorkingColorSpace(zt.copy(this),t);let n=zt.r,s=zt.g,r=zt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ye.workingColorSpace){return Ye.fromWorkingColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=yt){Ye.fromWorkingColorSpace(zt.copy(this),e);let t=zt.r,n=zt.g,s=zt.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(da);let n=Sr(pi.h,da.h,t),s=Sr(pi.s,da.s,t),r=Sr(pi.l,da.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zt=new Me;Me.NAMES=Qd;var wm=0,Jt=class extends yi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Tn(),this.name="",this.blending=As,this.side=cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rc,this.blendDst=Cc,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rs,this.stencilZFail=rs,this.stencilZPass=rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==As&&(n.blending=this.blending),this.side!==cn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Rc&&(n.blendSrc=this.blendSrc),this.blendDst!==Cc&&(n.blendDst=this.blendDst),this.blendEquation!==Bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Zt=class extends Jt{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Fd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var _t=new C,fa=new Pe,qe=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ul,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fa.fromBufferAttribute(this,t),fa.applyMatrix3(e),this.setXY(t,fa.x,fa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=En(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=En(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=En(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=En(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=En(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array),r=rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ul&&(e.usage=this.usage),e}};var Wa=class extends qe{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var qa=class extends qe{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ot=class extends qe{constructor(e,t,n){super(new Float32Array(e),t,n)}},Sm=0,an=new Se,fc=new gt,ms=new C,tn=new hn,dr=new hn,Dt=new C,bt=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Tn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zd(e)?qa:Wa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Oe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,n){return an.makeTranslation(e,t,n),this.applyMatrix4(an),this}scale(e,t,n){return an.makeScale(e,t,n),this.applyMatrix4(an),this}lookAt(e){return fc.lookAt(e),fc.updateMatrix(),this.applyMatrix4(fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ot(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];dr.setFromBufferAttribute(o),this.morphTargetsRelative?(Dt.addVectors(tn.min,dr.min),tn.expandByPoint(Dt),Dt.addVectors(tn.max,dr.max),tn.expandByPoint(Dt)):(tn.expandByPoint(dr.min),tn.expandByPoint(dr.max))}tn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Dt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Dt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Dt.fromBufferAttribute(o,l),c&&(ms.fromBufferAttribute(e,l),Dt.add(ms)),s=Math.max(s,n.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let I=0;I<n.count;I++)o[I]=new C,c[I]=new C;let l=new C,h=new C,u=new C,d=new Pe,p=new Pe,g=new Pe,b=new C,m=new C;function f(I,w,_){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,_),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,w),g.fromBufferAttribute(r,_),h.sub(l),u.sub(l),p.sub(d),g.sub(d);let P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(b.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),o[I].add(b),o[w].add(b),o[_].add(b),c[I].add(m),c[w].add(m),c[_].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let I=0,w=v.length;I<w;++I){let _=v[I],P=_.start,O=_.count;for(let B=P,H=P+O;B<H;B+=3)f(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let y=new C,x=new C,A=new C,T=new C;function R(I){A.fromBufferAttribute(s,I),T.copy(A);let w=o[I];y.copy(w),y.sub(A.multiplyScalar(A.dot(w))).normalize(),x.crossVectors(T,w);let P=x.dot(c[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,P)}for(let I=0,w=v.length;I<w;++I){let _=v[I],P=_.start,O=_.count;for(let B=P,H=P+O;B<H;B+=3)R(e.getX(B+0)),R(e.getX(B+1)),R(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qe(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new C,r=new C,a=new C,o=new C,c=new C,l=new C,h=new C,u=new C;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),b=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,g=0;for(let b=0,m=c.length;b<m;b++){o.isInterleavedBufferAttribute?p=c[b]*o.data.stride+o.offset:p=c[b]*h;for(let f=0;f<h;f++)d[g++]=l[p++]}return new qe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=e(d,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hu=new Se,Ni=new Os,pa=new nn,Vu=new C,ma=new C,ga=new C,ba=new C,pc=new C,xa=new C,Gu=new C,va=new C,Qe=class extends gt{constructor(e=new bt,t=new Zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){xa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(pc.fromBufferAttribute(u,e),a?xa.addScaledVector(pc,h):xa.addScaledVector(pc.sub(t),h))}t.add(xa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(r),Ni.copy(e.ray).recast(e.near),!(pa.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(pa,Vu)===null||Ni.origin.distanceToSquared(Vu)>(e.far-e.near)**2))&&(Hu.copy(r).invert(),Ni.copy(e.ray).applyMatrix4(Hu),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ni)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){let m=d[g],f=a[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=v,A=y;x<A;x+=3){let T=o.getX(x),R=o.getX(x+1),I=o.getX(x+2);s=ya(this,f,e,n,l,h,u,T,R,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);for(let m=g,f=b;m<f;m+=3){let v=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);s=ya(this,a,e,n,l,h,u,v,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){let m=d[g],f=a[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=v,A=y;x<A;x+=3){let T=x,R=x+1,I=x+2;s=ya(this,f,e,n,l,h,u,T,R,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(c.count,p.start+p.count);for(let m=g,f=b;m<f;m+=3){let v=m,y=m+1,x=m+2;s=ya(this,a,e,n,l,h,u,v,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Em(i,e,t,n,s,r,a,o){let c;if(e.side===Ht?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===cn,o),c===null)return null;va.copy(o),va.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(va);return l<t.near||l>t.far?null:{distance:l,point:va.clone(),object:i}}function ya(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,ma),i.getVertexPosition(c,ga),i.getVertexPosition(l,ba);let h=Em(i,e,t,n,ma,ga,ba,Gu);if(h){let u=new C;gi.getBarycoord(Gu,ma,ga,ba,u),s&&(h.uv=gi.getInterpolatedAttribute(s,o,c,l,u,new Pe)),r&&(h.uv1=gi.getInterpolatedAttribute(r,o,c,l,u,new Pe)),a&&(h.normal=gi.getInterpolatedAttribute(a,o,c,l,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new C,materialIndex:0};gi.getNormal(ma,ga,ba,d.normal),h.face=d,h.barycoord=u}return h}var Gi=class i extends bt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(u,2));function g(b,m,f,v,y,x,A,T,R,I,w){let _=x/R,P=A/I,O=x/2,B=A/2,H=T/2,W=R+1,V=I+1,D=0,L=0,Z=new C;for(let te=0;te<V;te++){let oe=te*P-B;for(let Ce=0;Ce<W;Ce++){let Ie=Ce*_-O;Z[b]=Ie*v,Z[m]=oe*y,Z[f]=H,l.push(Z.x,Z.y,Z.z),Z[b]=0,Z[m]=0,Z[f]=T>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(Ce/R),u.push(1-te/I),D+=1}}for(let te=0;te<I;te++)for(let oe=0;oe<R;oe++){let Ce=d+oe+W*te,Ie=d+oe+W*(te+1),X=d+(oe+1)+W*(te+1),ee=d+(oe+1)+W*te;c.push(Ce,Ie,ee),c.push(Ie,X,ee),L+=6}o.addGroup(p,L,w),p+=L,d+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Bs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function jt(i){let e={};for(let t=0;t<i.length;t++){let n=Bs(i[t]);for(let s in n)e[s]=n[s]}return e}function Am(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function $d(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}var Tm={clone:Bs,merge:jt},Rm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ct=class extends Jt{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rm,this.fragmentShader=Cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bs(e.uniforms),this.uniformsGroups=Am(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Xa=class extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=Yn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},mi=new C,Wu=new Pe,qu=new Pe,Tt=class extends Xa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mi.x,mi.y).multiplyScalar(-e/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-e/mi.z)}getViewSize(e,t){return this.getViewBounds(e,Wu,qu),t.subVectors(qu,Wu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gs=-90,bs=1,ml=class extends gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tt(gs,bs,e,t);s.layers=this.layers,this.add(s);let r=new Tt(gs,bs,e,t);r.layers=this.layers,this.add(r);let a=new Tt(gs,bs,e,t);a.layers=this.layers,this.add(a);let o=new Tt(gs,bs,e,t);o.layers=this.layers,this.add(o);let c=new Tt(gs,bs,e,t);c.layers=this.layers,this.add(c);let l=new Tt(gs,bs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===za)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ja=class extends wt{constructor(e,t,n,s,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Is,super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gl=class extends ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ja(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ut}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gi(5,5,5),r=new Ct({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ht,blending:xi});r.uniforms.tEquirect.value=t;let a=new Qe(s,r),o=t.minFilter;return t.minFilter===Kt&&(t.minFilter=Ut),new ml(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},mc=new C,Pm=new C,Im=new Oe,Xn=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=mc.subVectors(n,t).cross(Pm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(mc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Im.getNormalMatrix(e),s=this.coplanarPoint(mc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ui=new nn,Ma=new C,Cr=class{constructor(e=new Xn,t=new Xn,n=new Xn,s=new Xn,r=new Xn,a=new Xn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yn){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],b=s[10],m=s[11],f=s[12],v=s[13],y=s[14],x=s[15];if(n[0].setComponents(c-r,d-l,m-p,x-f).normalize(),n[1].setComponents(c+r,d+l,m+p,x+f).normalize(),n[2].setComponents(c+a,d+h,m+g,x+v).normalize(),n[3].setComponents(c-a,d-h,m-g,x-v).normalize(),n[4].setComponents(c-o,d-u,m-b,x-y).normalize(),t===Yn)n[5].setComponents(c+o,d+u,m+b,x+y).normalize();else if(t===za)n[5].setComponents(o,u,b,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(e){return Ui.center.set(0,0,0),Ui.radius=.7071067811865476,Ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ma.x=s.normal.x>0?e.max.x:e.min.x,Ma.y=s.normal.y>0?e.max.y:e.min.y,Ma.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ef(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Lm(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],b=u[p];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++d,u[d]=b)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let b=u[p];i.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Dn=class i extends bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,p=[],g=[],b=[],m=[];for(let f=0;f<h;f++){let v=f*d-a;for(let y=0;y<l;y++){let x=y*u-r;g.push(x,-v,0),b.push(0,0,1),m.push(y/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let v=0;v<o;v++){let y=v+l*f,x=v+l*(f+1),A=v+1+l*(f+1),T=v+1+l*f;p.push(y,x,T),p.push(x,A,T)}this.setIndex(p),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(b,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nm=`#ifdef USE_ALPHAHASH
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
#endif`,Um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Om=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bm=`#ifdef USE_AOMAP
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
#endif`,zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hm=`#ifdef USE_BATCHING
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
#endif`,Vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xm=`#ifdef USE_IRIDESCENCE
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
#endif`,jm=`#ifdef USE_BUMPMAP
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
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$m=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,e0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,t0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,n0=`#define PI 3.141592653589793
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
} // validated`,i0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,s0=`vec3 transformedNormal = objectNormal;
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
#endif`,r0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,a0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,c0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,l0="gl_FragColor = linearToOutputTexel( gl_FragColor );",h0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,u0=`#ifdef USE_ENVMAP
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
#endif`,d0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,f0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,b0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y0=`#ifdef USE_GRADIENTMAP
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
}`,M0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,w0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,S0=`uniform bool receiveShadow;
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
#endif`,E0=`#ifdef USE_ENVMAP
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
#endif`,A0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P0=`PhysicalMaterial material;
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
#endif`,I0=`struct PhysicalMaterial {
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
}`,L0=`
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
#endif`,D0=`#if defined( RE_IndirectDiffuse )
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
#endif`,N0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,k0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,B0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,V0=`#if defined( USE_POINTS_UV )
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
#endif`,G0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,W0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,q0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,X0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,j0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y0=`#ifdef USE_MORPHTARGETS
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
#endif`,K0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Z0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tg=`#ifdef USE_NORMALMAP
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
#endif`,ng=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ig=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,og=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ug=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bg=`float getShadowMask() {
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
}`,xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vg=`#ifdef USE_SKINNING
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
#endif`,yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mg=`#ifdef USE_SKINNING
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
#endif`,_g=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Eg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ag=`#ifdef USE_TRANSMISSION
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
#endif`,Tg=`#ifdef USE_TRANSMISSION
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dg=`uniform sampler2D t2D;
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ug=`#ifdef ENVMAP_TYPE_CUBE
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
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`#include <common>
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
}`,Bg=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,zg=`#define DISTANCE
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
}`,Hg=`#define DISTANCE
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`uniform float scale;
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
}`,qg=`uniform vec3 diffuse;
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
}`,Xg=`#include <common>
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
}`,jg=`uniform vec3 diffuse;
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
}`,Yg=`#define LAMBERT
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
}`,Kg=`#define LAMBERT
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
}`,Jg=`#define MATCAP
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
}`,Zg=`#define MATCAP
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
}`,Qg=`#define NORMAL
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
}`,$g=`#define NORMAL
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
}`,eb=`#define PHONG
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
}`,tb=`#define PHONG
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
}`,nb=`#define STANDARD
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
}`,ib=`#define STANDARD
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
}`,sb=`#define TOON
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
}`,rb=`#define TOON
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
}`,ab=`uniform float size;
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
}`,ob=`uniform vec3 diffuse;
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
}`,cb=`#include <common>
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
}`,lb=`uniform vec3 color;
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
}`,hb=`uniform float rotation;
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
}`,ub=`uniform vec3 diffuse;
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
}`,Fe={alphahash_fragment:Dm,alphahash_pars_fragment:Nm,alphamap_fragment:Um,alphamap_pars_fragment:km,alphatest_fragment:Fm,alphatest_pars_fragment:Om,aomap_fragment:Bm,aomap_pars_fragment:zm,batching_pars_vertex:Hm,batching_vertex:Vm,begin_vertex:Gm,beginnormal_vertex:Wm,bsdfs:qm,iridescence_fragment:Xm,bumpmap_pars_fragment:jm,clipping_planes_fragment:Ym,clipping_planes_pars_fragment:Km,clipping_planes_pars_vertex:Jm,clipping_planes_vertex:Zm,color_fragment:Qm,color_pars_fragment:$m,color_pars_vertex:e0,color_vertex:t0,common:n0,cube_uv_reflection_fragment:i0,defaultnormal_vertex:s0,displacementmap_pars_vertex:r0,displacementmap_vertex:a0,emissivemap_fragment:o0,emissivemap_pars_fragment:c0,colorspace_fragment:l0,colorspace_pars_fragment:h0,envmap_fragment:u0,envmap_common_pars_fragment:d0,envmap_pars_fragment:f0,envmap_pars_vertex:p0,envmap_physical_pars_fragment:E0,envmap_vertex:m0,fog_vertex:g0,fog_pars_vertex:b0,fog_fragment:x0,fog_pars_fragment:v0,gradientmap_pars_fragment:y0,lightmap_pars_fragment:M0,lights_lambert_fragment:_0,lights_lambert_pars_fragment:w0,lights_pars_begin:S0,lights_toon_fragment:A0,lights_toon_pars_fragment:T0,lights_phong_fragment:R0,lights_phong_pars_fragment:C0,lights_physical_fragment:P0,lights_physical_pars_fragment:I0,lights_fragment_begin:L0,lights_fragment_maps:D0,lights_fragment_end:N0,logdepthbuf_fragment:U0,logdepthbuf_pars_fragment:k0,logdepthbuf_pars_vertex:F0,logdepthbuf_vertex:O0,map_fragment:B0,map_pars_fragment:z0,map_particle_fragment:H0,map_particle_pars_fragment:V0,metalnessmap_fragment:G0,metalnessmap_pars_fragment:W0,morphinstance_vertex:q0,morphcolor_vertex:X0,morphnormal_vertex:j0,morphtarget_pars_vertex:Y0,morphtarget_vertex:K0,normal_fragment_begin:J0,normal_fragment_maps:Z0,normal_pars_fragment:Q0,normal_pars_vertex:$0,normal_vertex:eg,normalmap_pars_fragment:tg,clearcoat_normal_fragment_begin:ng,clearcoat_normal_fragment_maps:ig,clearcoat_pars_fragment:sg,iridescence_pars_fragment:rg,opaque_fragment:ag,packing:og,premultiplied_alpha_fragment:cg,project_vertex:lg,dithering_fragment:hg,dithering_pars_fragment:ug,roughnessmap_fragment:dg,roughnessmap_pars_fragment:fg,shadowmap_pars_fragment:pg,shadowmap_pars_vertex:mg,shadowmap_vertex:gg,shadowmask_pars_fragment:bg,skinbase_vertex:xg,skinning_pars_vertex:vg,skinning_vertex:yg,skinnormal_vertex:Mg,specularmap_fragment:_g,specularmap_pars_fragment:wg,tonemapping_fragment:Sg,tonemapping_pars_fragment:Eg,transmission_fragment:Ag,transmission_pars_fragment:Tg,uv_pars_fragment:Rg,uv_pars_vertex:Cg,uv_vertex:Pg,worldpos_vertex:Ig,background_vert:Lg,background_frag:Dg,backgroundCube_vert:Ng,backgroundCube_frag:Ug,cube_vert:kg,cube_frag:Fg,depth_vert:Og,depth_frag:Bg,distanceRGBA_vert:zg,distanceRGBA_frag:Hg,equirect_vert:Vg,equirect_frag:Gg,linedashed_vert:Wg,linedashed_frag:qg,meshbasic_vert:Xg,meshbasic_frag:jg,meshlambert_vert:Yg,meshlambert_frag:Kg,meshmatcap_vert:Jg,meshmatcap_frag:Zg,meshnormal_vert:Qg,meshnormal_frag:$g,meshphong_vert:eb,meshphong_frag:tb,meshphysical_vert:nb,meshphysical_frag:ib,meshtoon_vert:sb,meshtoon_frag:rb,points_vert:ab,points_frag:ob,shadow_vert:cb,shadow_frag:lb,sprite_vert:hb,sprite_frag:ub},le={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},Pn={basic:{uniforms:jt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:jt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Me(0)}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:jt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:jt([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:jt([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new Me(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:jt([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:jt([le.points,le.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:jt([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:jt([le.common,le.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:jt([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:jt([le.sprite,le.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distanceRGBA:{uniforms:jt([le.common,le.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distanceRGBA_vert,fragmentShader:Fe.distanceRGBA_frag},shadow:{uniforms:jt([le.lights,le.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};Pn.physical={uniforms:jt([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};var _a={r:0,b:0,g:0},ki=new un,db=new Se;function fb(i,e,t,n,s,r,a){let o=new Me(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function b(v){let y=!1,x=g(v);x===null?f(o,c):x&&x.isColor&&(f(x,1),y=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,y){let x=g(y);x&&(x.isCubeTexture||x.mapping===po)?(h===void 0&&(h=new Qe(new Gi(1,1,1),new Ct({name:"BackgroundCubeMaterial",uniforms:Bs(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ki.copy(y.backgroundRotation),ki.x*=-1,ki.y*=-1,ki.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(db.makeRotationFromEuler(ki)),h.material.toneMapped=Ye.getTransfer(x.colorSpace)!==at,(u!==x||d!==x.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,p=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Qe(new Dn(2,2),new Ct({name:"BackgroundMaterial",uniforms:Bs(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Ye.getTransfer(x.colorSpace)!==at,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,p=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function f(v,y){v.getRGB(_a,$d(i)),n.buffers.color.setClear(_a.r,_a.g,_a.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),c=y,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,f(o,c)},render:b,addToRenderList:m}}function pb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(_,P,O,B,H){let W=!1,V=u(B,O,P);r!==V&&(r=V,l(r.object)),W=p(_,B,O,H),W&&g(_,B,O,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,x(_,P,O,B),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,P,O){let B=O.wireframe===!0,H=n[_.id];H===void 0&&(H={},n[_.id]=H);let W=H[P.id];W===void 0&&(W={},H[P.id]=W);let V=W[B];return V===void 0&&(V=d(c()),W[B]=V),V}function d(_){let P=[],O=[],B=[];for(let H=0;H<t;H++)P[H]=0,O[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:B,object:_,attributes:{},index:null}}function p(_,P,O,B){let H=r.attributes,W=P.attributes,V=0,D=O.getAttributes();for(let L in D)if(D[L].location>=0){let te=H[L],oe=W[L];if(oe===void 0&&(L==="instanceMatrix"&&_.instanceMatrix&&(oe=_.instanceMatrix),L==="instanceColor"&&_.instanceColor&&(oe=_.instanceColor)),te===void 0||te.attribute!==oe||oe&&te.data!==oe.data)return!0;V++}return r.attributesNum!==V||r.index!==B}function g(_,P,O,B){let H={},W=P.attributes,V=0,D=O.getAttributes();for(let L in D)if(D[L].location>=0){let te=W[L];te===void 0&&(L==="instanceMatrix"&&_.instanceMatrix&&(te=_.instanceMatrix),L==="instanceColor"&&_.instanceColor&&(te=_.instanceColor));let oe={};oe.attribute=te,te&&te.data&&(oe.data=te.data),H[L]=oe,V++}r.attributes=H,r.attributesNum=V,r.index=B}function b(){let _=r.newAttributes;for(let P=0,O=_.length;P<O;P++)_[P]=0}function m(_){f(_,0)}function f(_,P){let O=r.newAttributes,B=r.enabledAttributes,H=r.attributeDivisors;O[_]=1,B[_]===0&&(i.enableVertexAttribArray(_),B[_]=1),H[_]!==P&&(i.vertexAttribDivisor(_,P),H[_]=P)}function v(){let _=r.newAttributes,P=r.enabledAttributes;for(let O=0,B=P.length;O<B;O++)P[O]!==_[O]&&(i.disableVertexAttribArray(O),P[O]=0)}function y(_,P,O,B,H,W,V){V===!0?i.vertexAttribIPointer(_,P,O,H,W):i.vertexAttribPointer(_,P,O,B,H,W)}function x(_,P,O,B){b();let H=B.attributes,W=O.getAttributes(),V=P.defaultAttributeValues;for(let D in W){let L=W[D];if(L.location>=0){let Z=H[D];if(Z===void 0&&(D==="instanceMatrix"&&_.instanceMatrix&&(Z=_.instanceMatrix),D==="instanceColor"&&_.instanceColor&&(Z=_.instanceColor)),Z!==void 0){let te=Z.normalized,oe=Z.itemSize,Ce=e.get(Z);if(Ce===void 0)continue;let Ie=Ce.buffer,X=Ce.type,ee=Ce.bytesPerElement,ae=X===i.INT||X===i.UNSIGNED_INT||Z.gpuType===Vl;if(Z.isInterleavedBufferAttribute){let se=Z.data,we=se.stride,De=Z.offset;if(se.isInstancedInterleavedBuffer){for(let Ne=0;Ne<L.locationSize;Ne++)f(L.location+Ne,se.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Ne=0;Ne<L.locationSize;Ne++)m(L.location+Ne);i.bindBuffer(i.ARRAY_BUFFER,Ie);for(let Ne=0;Ne<L.locationSize;Ne++)y(L.location+Ne,oe/L.locationSize,X,te,we*ee,(De+oe/L.locationSize*Ne)*ee,ae)}else{if(Z.isInstancedBufferAttribute){for(let se=0;se<L.locationSize;se++)f(L.location+se,Z.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let se=0;se<L.locationSize;se++)m(L.location+se);i.bindBuffer(i.ARRAY_BUFFER,Ie);for(let se=0;se<L.locationSize;se++)y(L.location+se,oe/L.locationSize,X,te,oe*ee,oe/L.locationSize*se*ee,ae)}}else if(V!==void 0){let te=V[D];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(L.location,te);break;case 3:i.vertexAttrib3fv(L.location,te);break;case 4:i.vertexAttrib4fv(L.location,te);break;default:i.vertexAttrib1fv(L.location,te)}}}}v()}function A(){I();for(let _ in n){let P=n[_];for(let O in P){let B=P[O];for(let H in B)h(B[H].object),delete B[H];delete P[O]}delete n[_]}}function T(_){if(n[_.id]===void 0)return;let P=n[_.id];for(let O in P){let B=P[O];for(let H in B)h(B[H].object),delete B[H];delete P[O]}delete n[_.id]}function R(_){for(let P in n){let O=n[P];if(O[_.id]===void 0)continue;let B=O[_.id];for(let H in B)h(B[H].object),delete B[H];delete O[_.id]}}function I(){w(),a=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:b,enableAttribute:m,disableUnusedAttributes:v}}function mb(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function c(l,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let b=0;b<u;b++)g+=h[b]*d[b];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function gb(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==on&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let I=R===Or&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Jn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==An&&!I)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:A,maxSamples:T}}function bb(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Xn,o=new Oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,b=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,y=v*4,x=f.clippingState||null;c.value=x,x=h(g,d,y,p);for(let A=0;A!==y;++A)x[A]=t[A];f.clippingState=x,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){let b=u!==null?u.length:0,m=null;if(b!==0){if(m=c.value,g!==!0||m===null){let f=p+b*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let y=0,x=p;y!==b;++y,x+=4)a.copy(u[y]).applyMatrix4(v,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}function xb(i){let e=new WeakMap;function t(a,o){return o===Fc?a.mapping=Is:o===Oc&&(a.mapping=Ls),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Fc||o===Oc)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new gl(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Wi=class extends Xa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Es=4,Xu=[.125,.215,.35,.446,.526,.582],zi=20,gc=new Wi,ju=new Me,bc=null,xc=0,vc=0,yc=!1,Oi=(1+Math.sqrt(5))/2,xs=1/Oi,Yu=[new C(-Oi,xs,0),new C(Oi,xs,0),new C(-xs,0,Oi),new C(xs,0,Oi),new C(0,Oi,-xs),new C(0,Oi,xs),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],Ya=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){bc=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),vc=this._renderer.getActiveMipmapLevel(),yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ju(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bc,xc,vc),this._renderer.xr.enabled=yc,e.scissorTest=!1,wa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Is||e.mapping===Ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bc=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),vc=this._renderer.getActiveMipmapLevel(),yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ut,minFilter:Ut,generateMipmaps:!1,type:Or,format:on,colorSpace:Gt,depthBuffer:!1},s=Ku(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ku(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vb(r)),this._blurMaterial=yb(r,e,t)}return s}_compileMaterial(e){let t=new Qe(this._lodPlanes[0],e);this._renderer.compile(t,gc)}_sceneToCubeUV(e,t,n,s){let o=new Tt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(ju),h.toneMapping=vi,h.autoClear=!1;let p=new Zt({name:"PMREM.Background",side:Ht,depthWrite:!1,depthTest:!1}),g=new Qe(new Gi,p),b=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,b=!0):(p.color.copy(ju),b=!0);for(let f=0;f<6;f++){let v=f%3;v===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):v===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let y=this._cubeSize;wa(s,v*y,f>2?y:0,y,y),h.setRenderTarget(s),b&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Is||e.mapping===Ls;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ju());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Qe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;wa(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,gc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Yu[(s-r-1)%Yu.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Qe(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*zi-1),b=r/g,m=isFinite(r)?1+Math.floor(h*b):zi;m>zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${zi}`);let f=[],v=0;for(let R=0;R<zi;++R){let I=R/b,w=Math.exp(-I*I/2);f.push(w),R===0?v+=w:R<m&&(v+=2*w)}for(let R=0;R<f.length;R++)f[R]=f[R]/v;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;let x=this._sizeLods[s],A=3*x*(s>y-Es?s-y+Es:0),T=4*(this._cubeSize-x);wa(t,A,T,3*x,2*x),c.setRenderTarget(t),c.render(u,gc)}};function vb(i){let e=[],t=[],n=[],s=i,r=i-Es+1+Xu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Es?c=Xu[a-i+Es-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,b=3,m=2,f=1,v=new Float32Array(b*g*p),y=new Float32Array(m*g*p),x=new Float32Array(f*g*p);for(let T=0;T<p;T++){let R=T%3*2/3-1,I=T>2?0:-1,w=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];v.set(w,b*g*T),y.set(d,m*g*T);let _=[T,T,T,T,T,T];x.set(_,f*g*T)}let A=new bt;A.setAttribute("position",new qe(v,b)),A.setAttribute("uv",new qe(y,m)),A.setAttribute("faceIndex",new qe(x,f)),e.push(A),s>Es&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ku(i,e,t){let n=new ln(i,e,t);return n.texture.mapping=po,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function yb(i,e,t){let n=new Float32Array(zi),s=new C(0,1,0);return new Ct({name:"SphericalGaussianBlur",defines:{n:zi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Jl(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Ju(){return new Ct({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jl(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Zu(){return new Ct({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Jl(){return`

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
	`}function Mb(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Fc||c===Oc,h=c===Is||c===Ls;if(l||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Ya(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Ya(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function _b(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&yr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function wb(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let b=d.morphAttributes[g];for(let m=0,f=b.length;m<f;m++)e.remove(b[m])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)e.update(d[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let b=p[g];for(let m=0,f=b.length;m<f;m++)e.update(b[m],i.ARRAY_BUFFER)}}function l(u){let d=[],p=u.index,g=u.attributes.position,b=0;if(p!==null){let v=p.array;b=p.version;for(let y=0,x=v.length;y<x;y+=3){let A=v[y+0],T=v[y+1],R=v[y+2];d.push(A,T,T,R,R,A)}}else if(g!==void 0){let v=g.array;b=g.version;for(let y=0,x=v.length/3-1;y<x;y+=3){let A=y+0,T=y+1,R=y+2;d.push(A,T,T,R,R,A)}}else return;let m=new(Zd(d)?qa:Wa)(d,1);m.version=b;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Sb(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*a),t.update(p,n,1)}function l(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function u(d,p,g,b){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/a,p[f],b[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,b,0,g);let f=0;for(let v=0;v<g;v++)f+=p[v]*b[v];t.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Eb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ab(i,e,t){let n=new WeakMap,s=new We;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let w=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;p===!0&&(y=1),g===!0&&(y=2),b===!0&&(y=3);let x=o.attributes.position.count*y,A=1;x>e.maxTextureSize&&(A=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let T=new Float32Array(x*A*4*u),R=new Va(T,x,A,u);R.type=An,R.needsUpdate=!0;let I=y*4;for(let _=0;_<u;_++){let P=m[_],O=f[_],B=v[_],H=x*A*4*_;for(let W=0;W<P.count;W++){let V=W*I;p===!0&&(s.fromBufferAttribute(P,W),T[H+V+0]=s.x,T[H+V+1]=s.y,T[H+V+2]=s.z,T[H+V+3]=0),g===!0&&(s.fromBufferAttribute(O,W),T[H+V+4]=s.x,T[H+V+5]=s.y,T[H+V+6]=s.z,T[H+V+7]=0),b===!0&&(s.fromBufferAttribute(B,W),T[H+V+8]=s.x,T[H+V+9]=s.y,T[H+V+10]=s.z,T[H+V+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new Pe(x,A)},n.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let b=0;b<l.length;b++)p+=l[b];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Tb(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Ka=class extends wt{constructor(e,t,n,s,r,a,o,c,l,h=Ts){if(h!==Ts&&h!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ts&&(n=Vi),n===void 0&&h===Ns&&(n=Ds),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Vt,this.minFilter=c!==void 0?c:Vt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},tf=new wt,Qu=new Ka(1,1),nf=new Va,sf=new pl,rf=new ja,$u=[],ed=[],td=new Float32Array(16),nd=new Float32Array(9),id=new Float32Array(4);function Xs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=$u[s];if(r===void 0&&(r=new Float32Array(s),$u[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Pt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function It(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function bo(i,e){let t=ed[e];t===void 0&&(t=new Int32Array(e),ed[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Rb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Cb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2fv(this.addr,e),It(t,e)}}function Pb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;i.uniform3fv(this.addr,e),It(t,e)}}function Ib(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4fv(this.addr,e),It(t,e)}}function Lb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,n))return;id.set(n),i.uniformMatrix2fv(this.addr,!1,id),It(t,n)}}function Db(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,n))return;nd.set(n),i.uniformMatrix3fv(this.addr,!1,nd),It(t,n)}}function Nb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,n))return;td.set(n),i.uniformMatrix4fv(this.addr,!1,td),It(t,n)}}function Ub(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function kb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2iv(this.addr,e),It(t,e)}}function Fb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3iv(this.addr,e),It(t,e)}}function Ob(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4iv(this.addr,e),It(t,e)}}function Bb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function zb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2uiv(this.addr,e),It(t,e)}}function Hb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3uiv(this.addr,e),It(t,e)}}function Vb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4uiv(this.addr,e),It(t,e)}}function Gb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Qu.compareFunction=Jd,r=Qu):r=tf,t.setTexture2D(e||r,s)}function Wb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||sf,s)}function qb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||rf,s)}function Xb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||nf,s)}function jb(i){switch(i){case 5126:return Rb;case 35664:return Cb;case 35665:return Pb;case 35666:return Ib;case 35674:return Lb;case 35675:return Db;case 35676:return Nb;case 5124:case 35670:return Ub;case 35667:case 35671:return kb;case 35668:case 35672:return Fb;case 35669:case 35673:return Ob;case 5125:return Bb;case 36294:return zb;case 36295:return Hb;case 36296:return Vb;case 35678:case 36198:case 36298:case 36306:case 35682:return Gb;case 35679:case 36299:case 36307:return Wb;case 35680:case 36300:case 36308:case 36293:return qb;case 36289:case 36303:case 36311:case 36292:return Xb}}function Yb(i,e){i.uniform1fv(this.addr,e)}function Kb(i,e){let t=Xs(e,this.size,2);i.uniform2fv(this.addr,t)}function Jb(i,e){let t=Xs(e,this.size,3);i.uniform3fv(this.addr,t)}function Zb(i,e){let t=Xs(e,this.size,4);i.uniform4fv(this.addr,t)}function Qb(i,e){let t=Xs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function $b(i,e){let t=Xs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ex(i,e){let t=Xs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function tx(i,e){i.uniform1iv(this.addr,e)}function nx(i,e){i.uniform2iv(this.addr,e)}function ix(i,e){i.uniform3iv(this.addr,e)}function sx(i,e){i.uniform4iv(this.addr,e)}function rx(i,e){i.uniform1uiv(this.addr,e)}function ax(i,e){i.uniform2uiv(this.addr,e)}function ox(i,e){i.uniform3uiv(this.addr,e)}function cx(i,e){i.uniform4uiv(this.addr,e)}function lx(i,e,t){let n=this.cache,s=e.length,r=bo(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||tf,r[a])}function hx(i,e,t){let n=this.cache,s=e.length,r=bo(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||sf,r[a])}function ux(i,e,t){let n=this.cache,s=e.length,r=bo(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||rf,r[a])}function dx(i,e,t){let n=this.cache,s=e.length,r=bo(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||nf,r[a])}function fx(i){switch(i){case 5126:return Yb;case 35664:return Kb;case 35665:return Jb;case 35666:return Zb;case 35674:return Qb;case 35675:return $b;case 35676:return ex;case 5124:case 35670:return tx;case 35667:case 35671:return nx;case 35668:case 35672:return ix;case 35669:case 35673:return sx;case 5125:return rx;case 36294:return ax;case 36295:return ox;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return lx;case 35679:case 36299:case 36307:return hx;case 35680:case 36300:case 36308:case 36293:return ux;case 36289:case 36303:case 36311:case 36292:return dx}}var bl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jb(t.type)}},xl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fx(t.type)}},vl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Mc=/(\w+)(\])?(\[|\.)?/g;function sd(i,e){i.seq.push(e),i.map[e.id]=e}function px(i,e,t){let n=i.name,s=n.length;for(Mc.lastIndex=0;;){let r=Mc.exec(n),a=Mc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){sd(t,l===void 0?new bl(o,i,e):new xl(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new vl(o),sd(t,u)),t=u}}}var Cs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);px(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function rd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var mx=37297,gx=0;function bx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ad=new Oe;function xx(i){Ye._getMatrix(ad,Ye.workingColorSpace,i);let e=`mat3( ${ad.elements.map(t=>t.toFixed(4))} )`;switch(Ye.getTransfer(i)){case go:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function od(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+bx(i.getShaderSource(e),a)}else return s}function vx(i,e){let t=xx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function yx(i,e){let t;switch(e){case Pp:t="Linear";break;case Ip:t="Reinhard";break;case Lp:t="Cineon";break;case Dp:t="ACESFilmic";break;case Np:t="AgX";break;case Up:t="Neutral";break;case zl:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sa=new C;function Mx(){Ye.getLuminanceCoefficients(Sa);let i=Sa.x.toFixed(4),e=Sa.y.toFixed(4),t=Sa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _x(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mr).join(`
`)}function wx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Sx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Mr(i){return i!==""}function cd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ld(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function yl(i){return i.replace(Ex,Tx)}var Ax=new Map;function Tx(i,e){let t=Fe[e];if(t===void 0){let n=Ax.get(e);if(n!==void 0)t=Fe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return yl(t)}var Rx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hd(i){return i.replace(Rx,Cx)}function Cx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ud(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Px(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===kd?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===lp?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===qn&&(e="SHADOWMAP_TYPE_VSM"),e}function Ix(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Is:case Ls:e="ENVMAP_TYPE_CUBE";break;case po:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Lx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ls&&(e="ENVMAP_MODE_REFRACTION"),e}function Dx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fd:e="ENVMAP_BLENDING_MULTIPLY";break;case Rp:e="ENVMAP_BLENDING_MIX";break;case Cp:e="ENVMAP_BLENDING_ADD";break}return e}function Nx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ux(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Px(t),l=Ix(t),h=Lx(t),u=Dx(t),d=Nx(t),p=_x(t),g=wx(r),b=s.createProgram(),m,f,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Mr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Mr).join(`
`),f.length>0&&(f+=`
`)):(m=[ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mr).join(`
`),f=[ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?Fe.tonemapping_pars_fragment:"",t.toneMapping!==vi?yx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,vx("linearToOutputTexel",t.outputColorSpace),Mx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mr).join(`
`)),a=yl(a),a=cd(a,t),a=ld(a,t),o=yl(o),o=cd(o,t),o=ld(o,t),a=hd(a),o=hd(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Su?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=v+m+a,x=v+f+o,A=rd(s,s.VERTEX_SHADER,y),T=rd(s,s.FRAGMENT_SHADER,x);s.attachShader(b,A),s.attachShader(b,T),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function R(P){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(b).trim(),B=s.getShaderInfoLog(A).trim(),H=s.getShaderInfoLog(T).trim(),W=!0,V=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,A,T);else{let D=od(s,A,"vertex"),L=od(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+D+`
`+L)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(B===""||H==="")&&(V=!1);V&&(P.diagnostics={runnable:W,programLog:O,vertexShader:{log:B,prefix:m},fragmentShader:{log:H,prefix:f}})}s.deleteShader(A),s.deleteShader(T),I=new Cs(s,b),w=Sx(s,b)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(b,mx)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gx++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=A,this.fragmentShader=T,this}var kx=0,Ml=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _l(e),t.set(e,n)),n}},_l=class{constructor(e){this.id=kx++,this.code=e,this.usedTimes=0}};function Fx(i,e,t,n,s,r,a){let o=new Ga,c=new Ml,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,_,P,O,B){let H=O.fog,W=B.geometry,V=w.isMeshStandardMaterial?O.environment:null,D=(w.isMeshStandardMaterial?t:e).get(w.envMap||V),L=D&&D.mapping===po?D.image.height:null,Z=g[w.type];w.precision!==null&&(p=s.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let te=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,oe=te!==void 0?te.length:0,Ce=0;W.morphAttributes.position!==void 0&&(Ce=1),W.morphAttributes.normal!==void 0&&(Ce=2),W.morphAttributes.color!==void 0&&(Ce=3);let Ie,X,ee,ae;if(Z){let st=Pn[Z];Ie=st.vertexShader,X=st.fragmentShader}else Ie=w.vertexShader,X=w.fragmentShader,c.update(w),ee=c.getVertexShaderID(w),ae=c.getFragmentShaderID(w);let se=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),De=B.isInstancedMesh===!0,Ne=B.isBatchedMesh===!0,$e=!!w.map,Ve=!!w.matcap,lt=!!D,F=!!w.aoMap,qt=!!w.lightMap,Ge=!!w.bumpMap,fe=!!w.normalMap,ue=!!w.displacementMap,Ke=!!w.emissiveMap,ce=!!w.metalnessMap,E=!!w.roughnessMap,M=w.anisotropy>0,z=w.clearcoat>0,J=w.dispersion>0,$=w.iridescence>0,Y=w.sheen>0,_e=w.transmission>0,ne=M&&!!w.anisotropyMap,be=z&&!!w.clearcoatMap,je=z&&!!w.clearcoatNormalMap,ie=z&&!!w.clearcoatRoughnessMap,ve=$&&!!w.iridescenceMap,Le=$&&!!w.iridescenceThicknessMap,Ue=Y&&!!w.sheenColorMap,ye=Y&&!!w.sheenRoughnessMap,Je=!!w.specularMap,He=!!w.specularColorMap,ht=!!w.specularIntensityMap,N=_e&&!!w.transmissionMap,de=_e&&!!w.thicknessMap,j=!!w.gradientMap,Q=!!w.alphaMap,ge=w.alphaTest>0,pe=!!w.alphaHash,Be=!!w.extensions,Mt=vi;w.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Mt=i.toneMapping);let Ot={shaderID:Z,shaderType:w.type,shaderName:w.name,vertexShader:Ie,fragmentShader:X,defines:w.defines,customVertexShaderID:ee,customFragmentShaderID:ae,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Ne,batchingColor:Ne&&B._colorsTexture!==null,instancing:De,instancingColor:De&&B.instanceColor!==null,instancingMorph:De&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Gt,alphaToCoverage:!!w.alphaToCoverage,map:$e,matcap:Ve,envMap:lt,envMapMode:lt&&D.mapping,envMapCubeUVHeight:L,aoMap:F,lightMap:qt,bumpMap:Ge,normalMap:fe,displacementMap:d&&ue,emissiveMap:Ke,normalMapObjectSpace:fe&&w.normalMapType===zp,normalMapTangentSpace:fe&&w.normalMapType===Kd,metalnessMap:ce,roughnessMap:E,anisotropy:M,anisotropyMap:ne,clearcoat:z,clearcoatMap:be,clearcoatNormalMap:je,clearcoatRoughnessMap:ie,dispersion:J,iridescence:$,iridescenceMap:ve,iridescenceThicknessMap:Le,sheen:Y,sheenColorMap:Ue,sheenRoughnessMap:ye,specularMap:Je,specularColorMap:He,specularIntensityMap:ht,transmission:_e,transmissionMap:N,thicknessMap:de,gradientMap:j,opaque:w.transparent===!1&&w.blending===As&&w.alphaToCoverage===!1,alphaMap:Q,alphaTest:ge,alphaHash:pe,combine:w.combine,mapUv:$e&&b(w.map.channel),aoMapUv:F&&b(w.aoMap.channel),lightMapUv:qt&&b(w.lightMap.channel),bumpMapUv:Ge&&b(w.bumpMap.channel),normalMapUv:fe&&b(w.normalMap.channel),displacementMapUv:ue&&b(w.displacementMap.channel),emissiveMapUv:Ke&&b(w.emissiveMap.channel),metalnessMapUv:ce&&b(w.metalnessMap.channel),roughnessMapUv:E&&b(w.roughnessMap.channel),anisotropyMapUv:ne&&b(w.anisotropyMap.channel),clearcoatMapUv:be&&b(w.clearcoatMap.channel),clearcoatNormalMapUv:je&&b(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&b(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&b(w.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&b(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&b(w.sheenColorMap.channel),sheenRoughnessMapUv:ye&&b(w.sheenRoughnessMap.channel),specularMapUv:Je&&b(w.specularMap.channel),specularColorMapUv:He&&b(w.specularColorMap.channel),specularIntensityMapUv:ht&&b(w.specularIntensityMap.channel),transmissionMapUv:N&&b(w.transmissionMap.channel),thicknessMapUv:de&&b(w.thicknessMap.channel),alphaMapUv:Q&&b(w.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(fe||M),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!W.attributes.uv&&($e||Q),fog:!!H,useFog:w.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:we,skinning:B.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:Ce,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:$e&&w.map.isVideoTexture===!0&&Ye.getTransfer(w.map.colorSpace)===at,decodeVideoTextureEmissive:Ke&&w.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(w.emissiveMap.colorSpace)===at,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Rt,flipSided:w.side===Ht,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Be&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&w.extensions.multiDraw===!0||Ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function f(w){let _=[];if(w.shaderID?_.push(w.shaderID):(_.push(w.customVertexShaderID),_.push(w.customFragmentShaderID)),w.defines!==void 0)for(let P in w.defines)_.push(P),_.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(v(_,w),y(_,w),_.push(i.outputColorSpace)),_.push(w.customProgramCacheKey),_.join()}function v(w,_){w.push(_.precision),w.push(_.outputColorSpace),w.push(_.envMapMode),w.push(_.envMapCubeUVHeight),w.push(_.mapUv),w.push(_.alphaMapUv),w.push(_.lightMapUv),w.push(_.aoMapUv),w.push(_.bumpMapUv),w.push(_.normalMapUv),w.push(_.displacementMapUv),w.push(_.emissiveMapUv),w.push(_.metalnessMapUv),w.push(_.roughnessMapUv),w.push(_.anisotropyMapUv),w.push(_.clearcoatMapUv),w.push(_.clearcoatNormalMapUv),w.push(_.clearcoatRoughnessMapUv),w.push(_.iridescenceMapUv),w.push(_.iridescenceThicknessMapUv),w.push(_.sheenColorMapUv),w.push(_.sheenRoughnessMapUv),w.push(_.specularMapUv),w.push(_.specularColorMapUv),w.push(_.specularIntensityMapUv),w.push(_.transmissionMapUv),w.push(_.thicknessMapUv),w.push(_.combine),w.push(_.fogExp2),w.push(_.sizeAttenuation),w.push(_.morphTargetsCount),w.push(_.morphAttributeCount),w.push(_.numDirLights),w.push(_.numPointLights),w.push(_.numSpotLights),w.push(_.numSpotLightMaps),w.push(_.numHemiLights),w.push(_.numRectAreaLights),w.push(_.numDirLightShadows),w.push(_.numPointLightShadows),w.push(_.numSpotLightShadows),w.push(_.numSpotLightShadowsWithMaps),w.push(_.numLightProbes),w.push(_.shadowMapType),w.push(_.toneMapping),w.push(_.numClippingPlanes),w.push(_.numClipIntersection),w.push(_.depthPacking)}function y(w,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),w.push(o.mask)}function x(w){let _=g[w.type],P;if(_){let O=Pn[_];P=Tm.clone(O.uniforms)}else P=w.uniforms;return P}function A(w,_){let P;for(let O=0,B=h.length;O<B;O++){let H=h[O];if(H.cacheKey===_){P=H,++P.usedTimes;break}}return P===void 0&&(P=new Ux(i,_,w,r),h.push(P)),P}function T(w){if(--w.usedTimes===0){let _=h.indexOf(w);h[_]=h[h.length-1],h.pop(),w.destroy()}}function R(w){c.remove(w)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:A,releaseProgram:T,releaseShaderCache:R,programs:h,dispose:I}}function Ox(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Bx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function dd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function fd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,p,g,b,m){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:b,group:m},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=b,f.group=m),e++,f}function o(u,d,p,g,b,m){let f=a(u,d,p,g,b,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function c(u,d,p,g,b,m){let f=a(u,d,p,g,b,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function l(u,d){t.length>1&&t.sort(u||Bx),n.length>1&&n.sort(d||dd),s.length>1&&s.sort(d||dd)}function h(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function zx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new fd,i.set(n,[a])):s>=r.length?(a=new fd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Hx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Me};break;case"SpotLight":t={position:new C,direction:new C,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":t={color:new Me,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function Vx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Gx=0;function Wx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function qx(i){let e=new Hx,t=Vx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);let s=new C,r=new Se,a=new Se;function o(l){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,g=0,b=0,m=0,f=0,v=0,y=0,x=0,A=0,T=0,R=0;l.sort(Wx);for(let w=0,_=l.length;w<_;w++){let P=l[w],O=P.color,B=P.intensity,H=P.distance,W=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=O.r*B,u+=O.g*B,d+=O.b*B;else if(P.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(P.sh.coefficients[V],B);R++}else if(P.isDirectionalLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let D=P.shadow,L=t.get(P);L.shadowIntensity=D.intensity,L.shadowBias=D.bias,L.shadowNormalBias=D.normalBias,L.shadowRadius=D.radius,L.shadowMapSize=D.mapSize,n.directionalShadow[p]=L,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=P.shadow.matrix,v++}n.directional[p]=V,p++}else if(P.isSpotLight){let V=e.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(O).multiplyScalar(B),V.distance=H,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[b]=V;let D=P.shadow;if(P.map&&(n.spotLightMap[A]=P.map,A++,D.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[b]=D.matrix,P.castShadow){let L=t.get(P);L.shadowIntensity=D.intensity,L.shadowBias=D.bias,L.shadowNormalBias=D.normalBias,L.shadowRadius=D.radius,L.shadowMapSize=D.mapSize,n.spotShadow[b]=L,n.spotShadowMap[b]=W,x++}b++}else if(P.isRectAreaLight){let V=e.get(P);V.color.copy(O).multiplyScalar(B),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=V,m++}else if(P.isPointLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){let D=P.shadow,L=t.get(P);L.shadowIntensity=D.intensity,L.shadowBias=D.bias,L.shadowNormalBias=D.normalBias,L.shadowRadius=D.radius,L.shadowMapSize=D.mapSize,L.shadowCameraNear=D.camera.near,L.shadowCameraFar=D.camera.far,n.pointShadow[g]=L,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=P.shadow.matrix,y++}n.point[g]=V,g++}else if(P.isHemisphereLight){let V=e.get(P);V.skyColor.copy(P.color).multiplyScalar(B),V.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[f]=V,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=le.LTC_FLOAT_1,n.rectAreaLTC2=le.LTC_FLOAT_2):(n.rectAreaLTC1=le.LTC_HALF_1,n.rectAreaLTC2=le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==b||I.rectAreaLength!==m||I.hemiLength!==f||I.numDirectionalShadows!==v||I.numPointShadows!==y||I.numSpotShadows!==x||I.numSpotMaps!==A||I.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=b,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,I.directionalLength=p,I.pointLength=g,I.spotLength=b,I.rectAreaLength=m,I.hemiLength=f,I.numDirectionalShadows=v,I.numPointShadows=y,I.numSpotShadows=x,I.numSpotMaps=A,I.numLightProbes=R,n.version=Gx++)}function c(l,h){let u=0,d=0,p=0,g=0,b=0,m=h.matrixWorldInverse;for(let f=0,v=l.length;f<v;f++){let y=l[f];if(y.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(y.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let x=n.hemi[b];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),b++}}}return{setup:o,setupView:c,state:n}}function pd(i){let e=new qx(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Xx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new pd(i),e.set(s,[o])):r>=a.length?(o=new pd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var wl=class extends Jt{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Op,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sl=class extends Jt{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},jx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yx=`uniform sampler2D shadow_pass;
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
}`;function Kx(i,e,t){let n=new Cr,s=new Pe,r=new Pe,a=new We,o=new wl({depthPacking:Bp}),c=new Sl,l={},h=t.maxTextureSize,u={[cn]:Ht,[Ht]:cn,[Rt]:Rt},d=new Ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:jx,fragmentShader:Yx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new bt;g.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Qe(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kd;let f=this.type;this.render=function(T,R,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let w=i.getRenderTarget(),_=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),O=i.state;O.setBlending(xi),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let B=f!==qn&&this.type===qn,H=f===qn&&this.type!==qn;for(let W=0,V=T.length;W<V;W++){let D=T[W],L=D.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",D,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let Z=L.getFrameExtents();if(s.multiply(Z),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,L.mapSize.y=r.y)),L.map===null||B===!0||H===!0){let oe=this.type!==qn?{minFilter:Vt,magFilter:Vt}:{};L.map!==null&&L.map.dispose(),L.map=new ln(s.x,s.y,oe),L.map.texture.name=D.name+".shadowMap",L.camera.updateProjectionMatrix()}i.setRenderTarget(L.map),i.clear();let te=L.getViewportCount();for(let oe=0;oe<te;oe++){let Ce=L.getViewport(oe);a.set(r.x*Ce.x,r.y*Ce.y,r.x*Ce.z,r.y*Ce.w),O.viewport(a),L.updateMatrices(D,oe),n=L.getFrustum(),x(R,I,L.camera,D,this.type)}L.isPointLightShadow!==!0&&this.type===qn&&v(L,I),L.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(w,_,P)};function v(T,R){let I=e.update(b);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ln(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,I,d,b,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,I,p,b,null)}function y(T,R,I,w){let _=null,P=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)_=P;else if(_=I.isPointLight===!0?c:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let O=_.uuid,B=R.uuid,H=l[O];H===void 0&&(H={},l[O]=H);let W=H[B];W===void 0&&(W=_.clone(),H[B]=W,R.addEventListener("dispose",A)),_=W}if(_.visible=R.visible,_.wireframe=R.wireframe,w===qn?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:u[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,I.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let O=i.properties.get(_);O.light=I}return _}function x(T,R,I,w,_){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===qn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);let B=e.update(T),H=T.material;if(Array.isArray(H)){let W=B.groups;for(let V=0,D=W.length;V<D;V++){let L=W[V],Z=H[L.materialIndex];if(Z&&Z.visible){let te=y(T,Z,w,_);T.onBeforeShadow(i,T,R,I,B,te,L),i.renderBufferDirect(I,null,B,te,T,L),T.onAfterShadow(i,T,R,I,B,te,L)}}}else if(H.visible){let W=y(T,H,w,_);T.onBeforeShadow(i,T,R,I,B,W,null),i.renderBufferDirect(I,null,B,W,T,null),T.onAfterShadow(i,T,R,I,B,W,null)}}let O=T.children;for(let B=0,H=O.length;B<H;B++)x(O[B],R,I,w,_)}function A(T){T.target.removeEventListener("dispose",A);for(let I in l){let w=l[I],_=T.target.uuid;_ in w&&(w[_].dispose(),delete w[_])}}}var Jx={[Pc]:Ic,[Lc]:Uc,[Dc]:kc,[Ps]:Nc,[Ic]:Pc,[Uc]:Lc,[kc]:Dc,[Nc]:Ps};function Zx(i,e){function t(){let N=!1,de=new We,j=null,Q=new We(0,0,0,0);return{setMask:function(ge){j!==ge&&!N&&(i.colorMask(ge,ge,ge,ge),j=ge)},setLocked:function(ge){N=ge},setClear:function(ge,pe,Be,Mt,Ot){Ot===!0&&(ge*=Mt,pe*=Mt,Be*=Mt),de.set(ge,pe,Be,Mt),Q.equals(de)===!1&&(i.clearColor(ge,pe,Be,Mt),Q.copy(de))},reset:function(){N=!1,j=null,Q.set(-1,0,0,0)}}}function n(){let N=!1,de=!1,j=null,Q=null,ge=null;return{setReversed:function(pe){if(de!==pe){let Be=e.get("EXT_clip_control");de?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT);let Mt=ge;ge=null,this.setClear(Mt)}de=pe},getReversed:function(){return de},setTest:function(pe){pe?se(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(pe){j!==pe&&!N&&(i.depthMask(pe),j=pe)},setFunc:function(pe){if(de&&(pe=Jx[pe]),Q!==pe){switch(pe){case Pc:i.depthFunc(i.NEVER);break;case Ic:i.depthFunc(i.ALWAYS);break;case Lc:i.depthFunc(i.LESS);break;case Ps:i.depthFunc(i.LEQUAL);break;case Dc:i.depthFunc(i.EQUAL);break;case Nc:i.depthFunc(i.GEQUAL);break;case Uc:i.depthFunc(i.GREATER);break;case kc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=pe}},setLocked:function(pe){N=pe},setClear:function(pe){ge!==pe&&(de&&(pe=1-pe),i.clearDepth(pe),ge=pe)},reset:function(){N=!1,j=null,Q=null,ge=null,de=!1}}}function s(){let N=!1,de=null,j=null,Q=null,ge=null,pe=null,Be=null,Mt=null,Ot=null;return{setTest:function(st){N||(st?se(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(st){de!==st&&!N&&(i.stencilMask(st),de=st)},setFunc:function(st,yn,Fn){(j!==st||Q!==yn||ge!==Fn)&&(i.stencilFunc(st,yn,Fn),j=st,Q=yn,ge=Fn)},setOp:function(st,yn,Fn){(pe!==st||Be!==yn||Mt!==Fn)&&(i.stencilOp(st,yn,Fn),pe=st,Be=yn,Mt=Fn)},setLocked:function(st){N=st},setClear:function(st){Ot!==st&&(i.clearStencil(st),Ot=st)},reset:function(){N=!1,de=null,j=null,Q=null,ge=null,pe=null,Be=null,Mt=null,Ot=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,b=!1,m=null,f=null,v=null,y=null,x=null,A=null,T=null,R=new Me(0,0,0),I=0,w=!1,_=null,P=null,O=null,B=null,H=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,D=0,L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(L)[1]),V=D>=1):L.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),V=D>=2);let Z=null,te={},oe=i.getParameter(i.SCISSOR_BOX),Ce=i.getParameter(i.VIEWPORT),Ie=new We().fromArray(oe),X=new We().fromArray(Ce);function ee(N,de,j,Q){let ge=new Uint8Array(4),pe=i.createTexture();i.bindTexture(N,pe),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<j;Be++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(de+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return pe}let ae={};ae[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),ae[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ae[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(i.DEPTH_TEST),a.setFunc(Ps),Ge(!1),fe(gu),se(i.CULL_FACE),F(xi);function se(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function we(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function De(N,de){return u[N]!==de?(i.bindFramebuffer(N,de),u[N]=de,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=de),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=de),!0):!1}function Ne(N,de){let j=p,Q=!1;if(N){j=d.get(de),j===void 0&&(j=[],d.set(de,j));let ge=N.textures;if(j.length!==ge.length||j[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,Be=ge.length;pe<Be;pe++)j[pe]=i.COLOR_ATTACHMENT0+pe;j.length=ge.length,Q=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,Q=!0);Q&&i.drawBuffers(j)}function $e(N){return g!==N?(i.useProgram(N),g=N,!0):!1}let Ve={[Bi]:i.FUNC_ADD,[up]:i.FUNC_SUBTRACT,[dp]:i.FUNC_REVERSE_SUBTRACT};Ve[fp]=i.MIN,Ve[pp]=i.MAX;let lt={[mp]:i.ZERO,[gp]:i.ONE,[bp]:i.SRC_COLOR,[Rc]:i.SRC_ALPHA,[wp]:i.SRC_ALPHA_SATURATE,[Mp]:i.DST_COLOR,[vp]:i.DST_ALPHA,[xp]:i.ONE_MINUS_SRC_COLOR,[Cc]:i.ONE_MINUS_SRC_ALPHA,[_p]:i.ONE_MINUS_DST_COLOR,[yp]:i.ONE_MINUS_DST_ALPHA,[Sp]:i.CONSTANT_COLOR,[Ep]:i.ONE_MINUS_CONSTANT_COLOR,[Ap]:i.CONSTANT_ALPHA,[Tp]:i.ONE_MINUS_CONSTANT_ALPHA};function F(N,de,j,Q,ge,pe,Be,Mt,Ot,st){if(N===xi){b===!0&&(we(i.BLEND),b=!1);return}if(b===!1&&(se(i.BLEND),b=!0),N!==hp){if(N!==m||st!==w){if((f!==Bi||x!==Bi)&&(i.blendEquation(i.FUNC_ADD),f=Bi,x=Bi),st)switch(N){case As:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hi:i.blendFunc(i.ONE,i.ONE);break;case bu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case As:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case bu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}v=null,y=null,A=null,T=null,R.set(0,0,0),I=0,m=N,w=st}return}ge=ge||de,pe=pe||j,Be=Be||Q,(de!==f||ge!==x)&&(i.blendEquationSeparate(Ve[de],Ve[ge]),f=de,x=ge),(j!==v||Q!==y||pe!==A||Be!==T)&&(i.blendFuncSeparate(lt[j],lt[Q],lt[pe],lt[Be]),v=j,y=Q,A=pe,T=Be),(Mt.equals(R)===!1||Ot!==I)&&(i.blendColor(Mt.r,Mt.g,Mt.b,Ot),R.copy(Mt),I=Ot),m=N,w=!1}function qt(N,de){N.side===Rt?we(i.CULL_FACE):se(i.CULL_FACE);let j=N.side===Ht;de&&(j=!j),Ge(j),N.blending===As&&N.transparent===!1?F(xi):F(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let Q=N.stencilWrite;o.setTest(Q),Q&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ke(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(N){_!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),_=N)}function fe(N){N!==op?(se(i.CULL_FACE),N!==P&&(N===gu?i.cullFace(i.BACK):N===cp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),P=N}function ue(N){N!==O&&(V&&i.lineWidth(N),O=N)}function Ke(N,de,j){N?(se(i.POLYGON_OFFSET_FILL),(B!==de||H!==j)&&(i.polygonOffset(de,j),B=de,H=j)):we(i.POLYGON_OFFSET_FILL)}function ce(N){N?se(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function E(N){N===void 0&&(N=i.TEXTURE0+W-1),Z!==N&&(i.activeTexture(N),Z=N)}function M(N,de,j){j===void 0&&(Z===null?j=i.TEXTURE0+W-1:j=Z);let Q=te[j];Q===void 0&&(Q={type:void 0,texture:void 0},te[j]=Q),(Q.type!==N||Q.texture!==de)&&(Z!==j&&(i.activeTexture(j),Z=j),i.bindTexture(N,de||ae[N]),Q.type=N,Q.texture=de)}function z(){let N=te[Z];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Y(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _e(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ne(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function be(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function je(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ie(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ve(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Le(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ue(N){Ie.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Ie.copy(N))}function ye(N){X.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),X.copy(N))}function Je(N,de){let j=l.get(de);j===void 0&&(j=new WeakMap,l.set(de,j));let Q=j.get(N);Q===void 0&&(Q=i.getUniformBlockIndex(de,N.name),j.set(N,Q))}function He(N,de){let Q=l.get(de).get(N);c.get(de)!==Q&&(i.uniformBlockBinding(de,Q,N.__bindingPointIndex),c.set(de,Q))}function ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Z=null,te={},u={},d=new WeakMap,p=[],g=null,b=!1,m=null,f=null,v=null,y=null,x=null,A=null,T=null,R=new Me(0,0,0),I=0,w=!1,_=null,P=null,O=null,B=null,H=null,Ie.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:we,bindFramebuffer:De,drawBuffers:Ne,useProgram:$e,setBlending:F,setMaterial:qt,setFlipSided:Ge,setCullFace:fe,setLineWidth:ue,setPolygonOffset:Ke,setScissorTest:ce,activeTexture:E,bindTexture:M,unbindTexture:z,compressedTexImage2D:J,compressedTexImage3D:$,texImage2D:ve,texImage3D:Le,updateUBOMapping:Je,uniformBlockBinding:He,texStorage2D:je,texStorage3D:ie,texSubImage2D:Y,texSubImage3D:_e,compressedTexSubImage2D:ne,compressedTexSubImage3D:be,scissor:Ue,viewport:ye,reset:ht}}function md(i,e,t,n){let s=Qx(n);switch(t){case Vd:return i*e;case Wd:return i*e;case qd:return i*e*2;case ql:return i*e/s.components*s.byteLength;case Xl:return i*e/s.components*s.byteLength;case Xd:return i*e*2/s.components*s.byteLength;case jl:return i*e*2/s.components*s.byteLength;case Gd:return i*e*3/s.components*s.byteLength;case on:return i*e*4/s.components*s.byteLength;case Yl:return i*e*4/s.components*s.byteLength;case Ua:case ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fa:case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zc:case Vc:return Math.max(i,16)*Math.max(e,8)/4;case Bc:case Hc:return Math.max(i,8)*Math.max(e,8)/2;case Gc:case Wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $c:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case sl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ba:case al:case ol:return Math.ceil(i/4)*Math.ceil(e/4)*16;case jd:case cl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ll:case hl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qx(i){switch(i){case Jn:case Bd:return{byteLength:1,components:1};case Tr:case zd:case Or:return{byteLength:2,components:1};case Gl:case Wl:return{byteLength:2,components:4};case Vi:case Vl:case An:return{byteLength:4,components:1};case Hd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function $x(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Pe,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,M){return p?new OffscreenCanvas(E,M):Rr("canvas")}function b(E,M,z){let J=1,$=ce(E);if(($.width>z||$.height>z)&&(J=z/Math.max($.width,$.height)),J<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Y=Math.floor(J*$.width),_e=Math.floor(J*$.height);u===void 0&&(u=g(Y,_e));let ne=M?g(Y,_e):u;return ne.width=Y,ne.height=_e,ne.getContext("2d").drawImage(E,0,0,Y,_e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+Y+"x"+_e+")."),ne}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),E;return E}function m(E){return E.generateMipmaps}function f(E){i.generateMipmap(E)}function v(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(E,M,z,J,$=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Y=M;if(M===i.RED&&(z===i.FLOAT&&(Y=i.R32F),z===i.HALF_FLOAT&&(Y=i.R16F),z===i.UNSIGNED_BYTE&&(Y=i.R8)),M===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.R8UI),z===i.UNSIGNED_SHORT&&(Y=i.R16UI),z===i.UNSIGNED_INT&&(Y=i.R32UI),z===i.BYTE&&(Y=i.R8I),z===i.SHORT&&(Y=i.R16I),z===i.INT&&(Y=i.R32I)),M===i.RG&&(z===i.FLOAT&&(Y=i.RG32F),z===i.HALF_FLOAT&&(Y=i.RG16F),z===i.UNSIGNED_BYTE&&(Y=i.RG8)),M===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RG8UI),z===i.UNSIGNED_SHORT&&(Y=i.RG16UI),z===i.UNSIGNED_INT&&(Y=i.RG32UI),z===i.BYTE&&(Y=i.RG8I),z===i.SHORT&&(Y=i.RG16I),z===i.INT&&(Y=i.RG32I)),M===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),z===i.UNSIGNED_INT&&(Y=i.RGB32UI),z===i.BYTE&&(Y=i.RGB8I),z===i.SHORT&&(Y=i.RGB16I),z===i.INT&&(Y=i.RGB32I)),M===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),z===i.UNSIGNED_INT&&(Y=i.RGBA32UI),z===i.BYTE&&(Y=i.RGBA8I),z===i.SHORT&&(Y=i.RGBA16I),z===i.INT&&(Y=i.RGBA32I)),M===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),M===i.RGBA){let _e=$?go:Ye.getTransfer(J);z===i.FLOAT&&(Y=i.RGBA32F),z===i.HALF_FLOAT&&(Y=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Y=_e===at?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function x(E,M){let z;return E?M===null||M===Vi||M===Ds?z=i.DEPTH24_STENCIL8:M===An?z=i.DEPTH32F_STENCIL8:M===Tr&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Vi||M===Ds?z=i.DEPTH_COMPONENT24:M===An?z=i.DEPTH_COMPONENT32F:M===Tr&&(z=i.DEPTH_COMPONENT16),z}function A(E,M){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Vt&&E.minFilter!==Ut?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function T(E){let M=E.target;M.removeEventListener("dispose",T),I(M),M.isVideoTexture&&h.delete(M)}function R(E){let M=E.target;M.removeEventListener("dispose",R),_(M)}function I(E){let M=n.get(E);if(M.__webglInit===void 0)return;let z=E.source,J=d.get(z);if(J){let $=J[M.__cacheKey];$.usedTimes--,$.usedTimes===0&&w(E),Object.keys(J).length===0&&d.delete(z)}n.remove(E)}function w(E){let M=n.get(E);i.deleteTexture(M.__webglTexture);let z=E.source,J=d.get(z);delete J[M.__cacheKey],a.memory.textures--}function _(E){let M=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let $=0;$<M.__webglFramebuffer[J].length;$++)i.deleteFramebuffer(M.__webglFramebuffer[J][$]);else i.deleteFramebuffer(M.__webglFramebuffer[J]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)i.deleteFramebuffer(M.__webglFramebuffer[J]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let J=0;J<M.__webglColorRenderbuffer.length;J++)M.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let z=E.textures;for(let J=0,$=z.length;J<$;J++){let Y=n.get(z[J]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(z[J])}n.remove(E)}let P=0;function O(){P=0}function B(){let E=P;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),P+=1,E}function H(E){let M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function W(E,M){let z=n.get(E);if(E.isVideoTexture&&ue(E),E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){let J=E.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(z,E,M);return}}t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+M)}function V(E,M){let z=n.get(E);if(E.version>0&&z.__version!==E.version){X(z,E,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+M)}function D(E,M){let z=n.get(E);if(E.version>0&&z.__version!==E.version){X(z,E,M);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+M)}function L(E,M){let z=n.get(E);if(E.version>0&&z.__version!==E.version){ee(z,E,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+M)}let Z={[Ln]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[Ar]:i.MIRRORED_REPEAT},te={[Vt]:i.NEAREST,[Hl]:i.NEAREST_MIPMAP_NEAREST,[Ss]:i.NEAREST_MIPMAP_LINEAR,[Ut]:i.LINEAR,[_r]:i.LINEAR_MIPMAP_NEAREST,[Kt]:i.LINEAR_MIPMAP_LINEAR},oe={[Hp]:i.NEVER,[jp]:i.ALWAYS,[Vp]:i.LESS,[Jd]:i.LEQUAL,[Gp]:i.EQUAL,[Xp]:i.GEQUAL,[Wp]:i.GREATER,[qp]:i.NOTEQUAL};function Ce(E,M){if(M.type===An&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Ut||M.magFilter===_r||M.magFilter===Ss||M.magFilter===Kt||M.minFilter===Ut||M.minFilter===_r||M.minFilter===Ss||M.minFilter===Kt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,Z[M.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Z[M.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Z[M.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,te[M.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,te[M.minFilter]),M.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,oe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Vt||M.minFilter!==Ss&&M.minFilter!==Kt||M.type===An&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ie(E,M){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",T));let J=M.source,$=d.get(J);$===void 0&&($={},d.set(J,$));let Y=H(M);if(Y!==E.__cacheKey){$[Y]===void 0&&($[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),$[Y].usedTimes++;let _e=$[E.__cacheKey];_e!==void 0&&($[E.__cacheKey].usedTimes--,_e.usedTimes===0&&w(M)),E.__cacheKey=Y,E.__webglTexture=$[Y].texture}return z}function X(E,M,z){let J=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(J=i.TEXTURE_3D);let $=Ie(E,M),Y=M.source;t.bindTexture(J,E.__webglTexture,i.TEXTURE0+z);let _e=n.get(Y);if(Y.version!==_e.__version||$===!0){t.activeTexture(i.TEXTURE0+z);let ne=Ye.getPrimaries(Ye.workingColorSpace),be=M.colorSpace===In?null:Ye.getPrimaries(M.colorSpace),je=M.colorSpace===In||ne===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let ie=b(M.image,!1,s.maxTextureSize);ie=Ke(M,ie);let ve=r.convert(M.format,M.colorSpace),Le=r.convert(M.type),Ue=y(M.internalFormat,ve,Le,M.colorSpace,M.isVideoTexture);Ce(J,M);let ye,Je=M.mipmaps,He=M.isVideoTexture!==!0,ht=_e.__version===void 0||$===!0,N=Y.dataReady,de=A(M,ie);if(M.isDepthTexture)Ue=x(M.format===Ns,M.type),ht&&(He?t.texStorage2D(i.TEXTURE_2D,1,Ue,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,Ue,ie.width,ie.height,0,ve,Le,null));else if(M.isDataTexture)if(Je.length>0){He&&ht&&t.texStorage2D(i.TEXTURE_2D,de,Ue,Je[0].width,Je[0].height);for(let j=0,Q=Je.length;j<Q;j++)ye=Je[j],He?N&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,ye.width,ye.height,ve,Le,ye.data):t.texImage2D(i.TEXTURE_2D,j,Ue,ye.width,ye.height,0,ve,Le,ye.data);M.generateMipmaps=!1}else He?(ht&&t.texStorage2D(i.TEXTURE_2D,de,Ue,ie.width,ie.height),N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ie.width,ie.height,ve,Le,ie.data)):t.texImage2D(i.TEXTURE_2D,0,Ue,ie.width,ie.height,0,ve,Le,ie.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){He&&ht&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,Ue,Je[0].width,Je[0].height,ie.depth);for(let j=0,Q=Je.length;j<Q;j++)if(ye=Je[j],M.format!==on)if(ve!==null)if(He){if(N)if(M.layerUpdates.size>0){let ge=md(ye.width,ye.height,M.format,M.type);for(let pe of M.layerUpdates){let Be=ye.data.subarray(pe*ge/ye.data.BYTES_PER_ELEMENT,(pe+1)*ge/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,pe,ye.width,ye.height,1,ve,Be)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,ye.width,ye.height,ie.depth,ve,ye.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Ue,ye.width,ye.height,ie.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else He?N&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,ye.width,ye.height,ie.depth,ve,Le,ye.data):t.texImage3D(i.TEXTURE_2D_ARRAY,j,Ue,ye.width,ye.height,ie.depth,0,ve,Le,ye.data)}else{He&&ht&&t.texStorage2D(i.TEXTURE_2D,de,Ue,Je[0].width,Je[0].height);for(let j=0,Q=Je.length;j<Q;j++)ye=Je[j],M.format!==on?ve!==null?He?N&&t.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,ye.width,ye.height,ve,ye.data):t.compressedTexImage2D(i.TEXTURE_2D,j,Ue,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?N&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,ye.width,ye.height,ve,Le,ye.data):t.texImage2D(i.TEXTURE_2D,j,Ue,ye.width,ye.height,0,ve,Le,ye.data)}else if(M.isDataArrayTexture)if(He){if(ht&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,Ue,ie.width,ie.height,ie.depth),N)if(M.layerUpdates.size>0){let j=md(ie.width,ie.height,M.format,M.type);for(let Q of M.layerUpdates){let ge=ie.data.subarray(Q*j/ie.data.BYTES_PER_ELEMENT,(Q+1)*j/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,ie.width,ie.height,1,ve,Le,ge)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ve,Le,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ue,ie.width,ie.height,ie.depth,0,ve,Le,ie.data);else if(M.isData3DTexture)He?(ht&&t.texStorage3D(i.TEXTURE_3D,de,Ue,ie.width,ie.height,ie.depth),N&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ve,Le,ie.data)):t.texImage3D(i.TEXTURE_3D,0,Ue,ie.width,ie.height,ie.depth,0,ve,Le,ie.data);else if(M.isFramebufferTexture){if(ht)if(He)t.texStorage2D(i.TEXTURE_2D,de,Ue,ie.width,ie.height);else{let j=ie.width,Q=ie.height;for(let ge=0;ge<de;ge++)t.texImage2D(i.TEXTURE_2D,ge,Ue,j,Q,0,ve,Le,null),j>>=1,Q>>=1}}else if(Je.length>0){if(He&&ht){let j=ce(Je[0]);t.texStorage2D(i.TEXTURE_2D,de,Ue,j.width,j.height)}for(let j=0,Q=Je.length;j<Q;j++)ye=Je[j],He?N&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,ve,Le,ye):t.texImage2D(i.TEXTURE_2D,j,Ue,ve,Le,ye);M.generateMipmaps=!1}else if(He){if(ht){let j=ce(ie);t.texStorage2D(i.TEXTURE_2D,de,Ue,j.width,j.height)}N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,Le,ie)}else t.texImage2D(i.TEXTURE_2D,0,Ue,ve,Le,ie);m(M)&&f(J),_e.__version=Y.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function ee(E,M,z){if(M.image.length!==6)return;let J=Ie(E,M),$=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+z);let Y=n.get($);if($.version!==Y.__version||J===!0){t.activeTexture(i.TEXTURE0+z);let _e=Ye.getPrimaries(Ye.workingColorSpace),ne=M.colorSpace===In?null:Ye.getPrimaries(M.colorSpace),be=M.colorSpace===In||_e===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let je=M.isCompressedTexture||M.image[0].isCompressedTexture,ie=M.image[0]&&M.image[0].isDataTexture,ve=[];for(let Q=0;Q<6;Q++)!je&&!ie?ve[Q]=b(M.image[Q],!0,s.maxCubemapSize):ve[Q]=ie?M.image[Q].image:M.image[Q],ve[Q]=Ke(M,ve[Q]);let Le=ve[0],Ue=r.convert(M.format,M.colorSpace),ye=r.convert(M.type),Je=y(M.internalFormat,Ue,ye,M.colorSpace),He=M.isVideoTexture!==!0,ht=Y.__version===void 0||J===!0,N=$.dataReady,de=A(M,Le);Ce(i.TEXTURE_CUBE_MAP,M);let j;if(je){He&&ht&&t.texStorage2D(i.TEXTURE_CUBE_MAP,de,Je,Le.width,Le.height);for(let Q=0;Q<6;Q++){j=ve[Q].mipmaps;for(let ge=0;ge<j.length;ge++){let pe=j[ge];M.format!==on?Ue!==null?He?N&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge,0,0,pe.width,pe.height,Ue,pe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge,Je,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge,0,0,pe.width,pe.height,Ue,ye,pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge,Je,pe.width,pe.height,0,Ue,ye,pe.data)}}}else{if(j=M.mipmaps,He&&ht){j.length>0&&de++;let Q=ce(ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,de,Je,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ie){He?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ve[Q].width,ve[Q].height,Ue,ye,ve[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Je,ve[Q].width,ve[Q].height,0,Ue,ye,ve[Q].data);for(let ge=0;ge<j.length;ge++){let Be=j[ge].image[Q].image;He?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge+1,0,0,Be.width,Be.height,Ue,ye,Be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge+1,Je,Be.width,Be.height,0,Ue,ye,Be.data)}}else{He?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ue,ye,ve[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Je,Ue,ye,ve[Q]);for(let ge=0;ge<j.length;ge++){let pe=j[ge];He?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge+1,0,0,Ue,ye,pe.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge+1,Je,Ue,ye,pe.image[Q])}}}m(M)&&f(i.TEXTURE_CUBE_MAP),Y.__version=$.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function ae(E,M,z,J,$,Y){let _e=r.convert(z.format,z.colorSpace),ne=r.convert(z.type),be=y(z.internalFormat,_e,ne,z.colorSpace),je=n.get(M),ie=n.get(z);if(ie.__renderTarget=M,!je.__hasExternalTextures){let ve=Math.max(1,M.width>>Y),Le=Math.max(1,M.height>>Y);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,Y,be,ve,Le,M.depth,0,_e,ne,null):t.texImage2D($,Y,be,ve,Le,0,_e,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),fe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,$,ie.__webglTexture,0,Ge(M)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,$,ie.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(E,M,z){if(i.bindRenderbuffer(i.RENDERBUFFER,E),M.depthBuffer){let J=M.depthTexture,$=J&&J.isDepthTexture?J.type:null,Y=x(M.stencilBuffer,$),_e=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=Ge(M);fe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne,Y,M.width,M.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,Y,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Y,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,E)}else{let J=M.textures;for(let $=0;$<J.length;$++){let Y=J[$],_e=r.convert(Y.format,Y.colorSpace),ne=r.convert(Y.type),be=y(Y.internalFormat,_e,ne,Y.colorSpace),je=Ge(M);z&&fe(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,je,be,M.width,M.height):fe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,je,be,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,be,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(E,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(M.depthTexture);J.__renderTarget=M,(!J.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),W(M.depthTexture,0);let $=J.__webglTexture,Y=Ge(M);if(M.depthTexture.format===Ts)fe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0);else if(M.depthTexture.format===Ns)fe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function De(E){let M=n.get(E),z=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){let J=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),J){let $=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,J.removeEventListener("dispose",$)};J.addEventListener("dispose",$),M.__depthDisposeCallback=$}M.__boundDepthTexture=J}if(E.depthTexture&&!M.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");we(M.__webglFramebuffer,E)}else if(z){M.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[J]),M.__webglDepthbuffer[J]===void 0)M.__webglDepthbuffer[J]=i.createRenderbuffer(),se(M.__webglDepthbuffer[J],E,!1);else{let $=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),se(M.__webglDepthbuffer,E,!1);else{let J=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,$)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(E,M,z){let J=n.get(E);M!==void 0&&ae(J.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&De(E)}function $e(E){let M=E.texture,z=n.get(E),J=n.get(M);E.addEventListener("dispose",R);let $=E.textures,Y=E.isWebGLCubeRenderTarget===!0,_e=$.length>1;if(_e||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=M.version,a.memory.textures++),Y){z.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer[ne]=[];for(let be=0;be<M.mipmaps.length;be++)z.__webglFramebuffer[ne][be]=i.createFramebuffer()}else z.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer=[];for(let ne=0;ne<M.mipmaps.length;ne++)z.__webglFramebuffer[ne]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(_e)for(let ne=0,be=$.length;ne<be;ne++){let je=n.get($[ne]);je.__webglTexture===void 0&&(je.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&fe(E)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ne=0;ne<$.length;ne++){let be=$[ne];z.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[ne]);let je=r.convert(be.format,be.colorSpace),ie=r.convert(be.type),ve=y(be.internalFormat,je,ie,be.colorSpace,E.isXRRenderTarget===!0),Le=Ge(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,ve,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,z.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),se(z.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Ce(i.TEXTURE_CUBE_MAP,M);for(let ne=0;ne<6;ne++)if(M.mipmaps&&M.mipmaps.length>0)for(let be=0;be<M.mipmaps.length;be++)ae(z.__webglFramebuffer[ne][be],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be);else ae(z.__webglFramebuffer[ne],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);m(M)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let ne=0,be=$.length;ne<be;ne++){let je=$[ne],ie=n.get(je);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture),Ce(i.TEXTURE_2D,je),ae(z.__webglFramebuffer,E,je,i.COLOR_ATTACHMENT0+ne,i.TEXTURE_2D,0),m(je)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ne=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,J.__webglTexture),Ce(ne,M),M.mipmaps&&M.mipmaps.length>0)for(let be=0;be<M.mipmaps.length;be++)ae(z.__webglFramebuffer[be],E,M,i.COLOR_ATTACHMENT0,ne,be);else ae(z.__webglFramebuffer,E,M,i.COLOR_ATTACHMENT0,ne,0);m(M)&&f(ne),t.unbindTexture()}E.depthBuffer&&De(E)}function Ve(E){let M=E.textures;for(let z=0,J=M.length;z<J;z++){let $=M[z];if(m($)){let Y=v(E),_e=n.get($).__webglTexture;t.bindTexture(Y,_e),f(Y),t.unbindTexture()}}}let lt=[],F=[];function qt(E){if(E.samples>0){if(fe(E)===!1){let M=E.textures,z=E.width,J=E.height,$=i.COLOR_BUFFER_BIT,Y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(E),ne=M.length>1;if(ne)for(let be=0;be<M.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let be=0;be<M.length;be++){if(E.resolveDepthBuffer&&(E.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[be]);let je=n.get(M[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,je,0)}i.blitFramebuffer(0,0,z,J,0,0,z,J,$,i.NEAREST),c===!0&&(lt.length=0,F.length=0,lt.push(i.COLOR_ATTACHMENT0+be),E.depthBuffer&&E.resolveDepthBuffer===!1&&(lt.push(Y),F.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,lt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let be=0;be<M.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,_e.__webglColorRenderbuffer[be]);let je=n.get(M[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let M=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ge(E){return Math.min(s.maxSamples,E.samples)}function fe(E){let M=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ue(E){let M=a.render.frame;h.get(E)!==M&&(h.set(E,M),E.update())}function Ke(E,M){let z=E.colorSpace,J=E.format,$=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==Gt&&z!==In&&(Ye.getTransfer(z)===at?(J!==on||$!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),M}function ce(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=O,this.setTexture2D=W,this.setTexture2DArray=V,this.setTexture3D=D,this.setTextureCube=L,this.rebindTextures=Ne,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=Ve,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=fe}function ev(i,e){function t(n,s=In){let r,a=Ye.getTransfer(s);if(n===Jn)return i.UNSIGNED_BYTE;if(n===Gl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bd)return i.BYTE;if(n===zd)return i.SHORT;if(n===Tr)return i.UNSIGNED_SHORT;if(n===Vl)return i.INT;if(n===Vi)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===Or)return i.HALF_FLOAT;if(n===Vd)return i.ALPHA;if(n===Gd)return i.RGB;if(n===on)return i.RGBA;if(n===Wd)return i.LUMINANCE;if(n===qd)return i.LUMINANCE_ALPHA;if(n===Ts)return i.DEPTH_COMPONENT;if(n===Ns)return i.DEPTH_STENCIL;if(n===ql)return i.RED;if(n===Xl)return i.RED_INTEGER;if(n===Xd)return i.RG;if(n===jl)return i.RG_INTEGER;if(n===Yl)return i.RGBA_INTEGER;if(n===Ua||n===ka||n===Fa||n===Oa)if(a===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bc||n===zc||n===Hc||n===Vc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gc||n===Wc||n===qc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Gc||n===Wc)return a===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xc||n===jc||n===Yc||n===Kc||n===Jc||n===Zc||n===Qc||n===$c||n===el||n===tl||n===nl||n===il||n===sl||n===rl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$c)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tl)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nl)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===il)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sl)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rl)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ba||n===al||n===ol)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ba)return a===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jd||n===cl||n===ll||n===hl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ba)return r.COMPRESSED_RED_RGTC1_EXT;if(n===cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ll)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var El=class extends Tt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ft=class extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},tv={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),f=this._getHandJoint(l,b);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tv)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},nv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iv=`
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

}`,Al=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new wt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ct({vertexShader:nv,fragmentShader:iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qe(new Dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tl=class extends yi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null,b=new Al,m=t.getContextAttributes(),f=null,v=null,y=[],x=[],A=new Pe,T=null,R=new Tt;R.viewport=new We;let I=new Tt;I.viewport=new We;let w=[R,I],_=new El,P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ee=y[X];return ee===void 0&&(ee=new Er,y[X]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(X){let ee=y[X];return ee===void 0&&(ee=new Er,y[X]=ee),ee.getGripSpace()},this.getHand=function(X){let ee=y[X];return ee===void 0&&(ee=new Er,y[X]=ee),ee.getHandSpace()};function B(X){let ee=x.indexOf(X.inputSource);if(ee===-1)return;let ae=y[ee];ae!==void 0&&(ae.update(X.inputSource,X.frame,l||a),ae.dispatchEvent({type:X.type,data:X.inputSource}))}function H(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",W);for(let X=0;X<y.length;X++){let ee=x[X];ee!==null&&(x[X]=null,y[X].disconnect(ee))}P=null,O=null,b.reset(),e.setRenderTarget(f),p=null,d=null,u=null,s=null,v=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",H),s.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(A),s.renderState.layers===void 0){let ee={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new ln(p.framebufferWidth,p.framebufferHeight,{format:on,type:Jn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ee=null,ae=null,se=null;m.depth&&(se=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=m.stencil?Ns:Ts,ae=m.stencil?Ds:Vi);let we={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(we),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new ln(d.textureWidth,d.textureHeight,{format:on,type:Jn,depthTexture:new Ka(d.textureWidth,d.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ie.setContext(s),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function W(X){for(let ee=0;ee<X.removed.length;ee++){let ae=X.removed[ee],se=x.indexOf(ae);se>=0&&(x[se]=null,y[se].disconnect(ae))}for(let ee=0;ee<X.added.length;ee++){let ae=X.added[ee],se=x.indexOf(ae);if(se===-1){for(let De=0;De<y.length;De++)if(De>=x.length){x.push(ae),se=De;break}else if(x[De]===null){x[De]=ae,se=De;break}if(se===-1)break}let we=y[se];we&&we.connect(ae)}}let V=new C,D=new C;function L(X,ee,ae){V.setFromMatrixPosition(ee.matrixWorld),D.setFromMatrixPosition(ae.matrixWorld);let se=V.distanceTo(D),we=ee.projectionMatrix.elements,De=ae.projectionMatrix.elements,Ne=we[14]/(we[10]-1),$e=we[14]/(we[10]+1),Ve=(we[9]+1)/we[5],lt=(we[9]-1)/we[5],F=(we[8]-1)/we[0],qt=(De[8]+1)/De[0],Ge=Ne*F,fe=Ne*qt,ue=se/(-F+qt),Ke=ue*-F;if(ee.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ke),X.translateZ(ue),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),we[10]===-1)X.projectionMatrix.copy(ee.projectionMatrix),X.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let ce=Ne+ue,E=$e+ue,M=Ge-Ke,z=fe+(se-Ke),J=Ve*$e/E*ce,$=lt*$e/E*ce;X.projectionMatrix.makePerspective(M,z,J,$,ce,E),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Z(X,ee){ee===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ee.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ee=X.near,ae=X.far;b.texture!==null&&(b.depthNear>0&&(ee=b.depthNear),b.depthFar>0&&(ae=b.depthFar)),_.near=I.near=R.near=ee,_.far=I.far=R.far=ae,(P!==_.near||O!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),P=_.near,O=_.far),R.layers.mask=X.layers.mask|2,I.layers.mask=X.layers.mask|4,_.layers.mask=R.layers.mask|I.layers.mask;let se=X.parent,we=_.cameras;Z(_,se);for(let De=0;De<we.length;De++)Z(we[De],se);we.length===2?L(_,R,I):_.projectionMatrix.copy(R.projectionMatrix),te(X,_,se)};function te(X,ee,ae){ae===null?X.matrix.copy(ee.matrixWorld):(X.matrix.copy(ae.matrixWorld),X.matrix.invert(),X.matrix.multiply(ee.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ee.projectionMatrix),X.projectionMatrixInverse.copy(ee.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Fs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(_)};let oe=null;function Ce(X,ee){if(h=ee.getViewerPose(l||a),g=ee,h!==null){let ae=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let se=!1;ae.length!==_.cameras.length&&(_.cameras.length=0,se=!0);for(let De=0;De<ae.length;De++){let Ne=ae[De],$e=null;if(p!==null)$e=p.getViewport(Ne);else{let lt=u.getViewSubImage(d,Ne);$e=lt.viewport,De===0&&(e.setRenderTargetTextures(v,lt.colorTexture,d.ignoreDepthValues?void 0:lt.depthStencilTexture),e.setRenderTarget(v))}let Ve=w[De];Ve===void 0&&(Ve=new Tt,Ve.layers.enable(De),Ve.viewport=new We,w[De]=Ve),Ve.matrix.fromArray(Ne.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(Ne.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set($e.x,$e.y,$e.width,$e.height),De===0&&(_.matrix.copy(Ve.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),se===!0&&_.cameras.push(Ve)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")){let De=u.getDepthInformation(ae[0]);De&&De.isValid&&De.texture&&b.init(e,De,s.renderState)}}for(let ae=0;ae<y.length;ae++){let se=x[ae],we=y[ae];se!==null&&we!==void 0&&we.update(se,ee,l||a)}oe&&oe(X,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}let Ie=new ef;Ie.setAnimationLoop(Ce),this.setAnimationLoop=function(X){oe=X},this.dispose=function(){}}},Fi=new un,sv=new Se;function rv(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,$d(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,v,y,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),b(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,v,y):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ht&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ht&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let v=e.get(f),y=v.envMap,x=v.envMapRotation;y&&(m.envMap.value=y,Fi.copy(x),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),m.envMapRotation.value.setFromMatrix4(sv.makeRotationFromEuler(Fi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,v,y){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=y*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,v){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ht&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function b(m,f){let v=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function av(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){let x=y.program;n.uniformBlockBinding(v,x)}function l(v,y){let x=s[v.id];x===void 0&&(g(v),x=h(v),s[v.id]=x,v.addEventListener("dispose",m));let A=y.program;n.updateUBOMapping(v,A);let T=e.render.frame;r[v.id]!==T&&(d(v),r[v.id]=T)}function h(v){let y=u();v.__bindingPointIndex=y;let x=i.createBuffer(),A=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let y=s[v.id],x=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,R=x.length;T<R;T++){let I=Array.isArray(x[T])?x[T]:[x[T]];for(let w=0,_=I.length;w<_;w++){let P=I[w];if(p(P,T,w,A)===!0){let O=P.__offset,B=Array.isArray(P.value)?P.value:[P.value],H=0;for(let W=0;W<B.length;W++){let V=B[W],D=b(V);typeof V=="number"||typeof V=="boolean"?(P.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,O+H,P.__data)):V.isMatrix3?(P.__data[0]=V.elements[0],P.__data[1]=V.elements[1],P.__data[2]=V.elements[2],P.__data[3]=0,P.__data[4]=V.elements[3],P.__data[5]=V.elements[4],P.__data[6]=V.elements[5],P.__data[7]=0,P.__data[8]=V.elements[6],P.__data[9]=V.elements[7],P.__data[10]=V.elements[8],P.__data[11]=0):(V.toArray(P.__data,H),H+=D.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(v,y,x,A){let T=v.value,R=y+"_"+x;if(A[R]===void 0)return typeof T=="number"||typeof T=="boolean"?A[R]=T:A[R]=T.clone(),!0;{let I=A[R];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return A[R]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(v){let y=v.uniforms,x=0,A=16;for(let R=0,I=y.length;R<I;R++){let w=Array.isArray(y[R])?y[R]:[y[R]];for(let _=0,P=w.length;_<P;_++){let O=w[_],B=Array.isArray(O.value)?O.value:[O.value];for(let H=0,W=B.length;H<W;H++){let V=B[H],D=b(V),L=x%A,Z=L%D.boundary,te=L+Z;x+=Z,te!==0&&A-te<D.storage&&(x+=A-te),O.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=D.storage}}}let T=x%A;return T>0&&(x+=A-T),v.__size=x,v.__cache={},this}function b(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:c,update:l,dispose:f}}var Ja=class{constructor(e={}){let{canvas:t=hm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),b=new Int32Array(4),m=null,f=null,v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=yt,this.toneMapping=vi,this.toneMappingExposure=1;let x=this,A=!1,T=0,R=0,I=null,w=-1,_=null,P=new We,O=new We,B=null,H=new Me(0),W=0,V=t.width,D=t.height,L=1,Z=null,te=null,oe=new We(0,0,V,D),Ce=new We(0,0,V,D),Ie=!1,X=new Cr,ee=!1,ae=!1,se=new Se,we=new Se,De=new C,Ne=new We,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function lt(){return I===null?L:1}let F=n;function qt(S,U){return t.getContext(S,U)}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",pe,!1),F===null){let U="webgl2";if(F=qt(U,S),F===null)throw qt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Ge,fe,ue,Ke,ce,E,M,z,J,$,Y,_e,ne,be,je,ie,ve,Le,Ue,ye,Je,He,ht,N;function de(){Ge=new _b(F),Ge.init(),He=new ev(F,Ge),fe=new gb(F,Ge,e,He),ue=new Zx(F,Ge),fe.reverseDepthBuffer&&d&&ue.buffers.depth.setReversed(!0),Ke=new Eb(F),ce=new Ox,E=new $x(F,Ge,ue,ce,fe,He,Ke),M=new xb(x),z=new Mb(x),J=new Lm(F),ht=new pb(F,J),$=new wb(F,J,Ke,ht),Y=new Tb(F,$,J,Ke),Ue=new Ab(F,fe,E),ie=new bb(ce),_e=new Fx(x,M,z,Ge,fe,ht,ie),ne=new rv(x,ce),be=new zx,je=new Xx(Ge),Le=new fb(x,M,z,ue,Y,p,c),ve=new Kx(x,Y,fe),N=new av(F,Ke,fe,ue),ye=new mb(F,Ge,Ke),Je=new Sb(F,Ge,Ke),Ke.programs=_e.programs,x.capabilities=fe,x.extensions=Ge,x.properties=ce,x.renderLists=be,x.shadowMap=ve,x.state=ue,x.info=Ke}de();let j=new Tl(x,F);this.xr=j,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let S=Ge.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ge.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(S){S!==void 0&&(L=S,this.setSize(V,D,!1))},this.getSize=function(S){return S.set(V,D)},this.setSize=function(S,U,G=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=S,D=U,t.width=Math.floor(S*L),t.height=Math.floor(U*L),G===!0&&(t.style.width=S+"px",t.style.height=U+"px"),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(V*L,D*L).floor()},this.setDrawingBufferSize=function(S,U,G){V=S,D=U,L=G,t.width=Math.floor(S*G),t.height=Math.floor(U*G),this.setViewport(0,0,S,U)},this.getCurrentViewport=function(S){return S.copy(P)},this.getViewport=function(S){return S.copy(oe)},this.setViewport=function(S,U,G,q){S.isVector4?oe.set(S.x,S.y,S.z,S.w):oe.set(S,U,G,q),ue.viewport(P.copy(oe).multiplyScalar(L).round())},this.getScissor=function(S){return S.copy(Ce)},this.setScissor=function(S,U,G,q){S.isVector4?Ce.set(S.x,S.y,S.z,S.w):Ce.set(S,U,G,q),ue.scissor(O.copy(Ce).multiplyScalar(L).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(S){ue.setScissorTest(Ie=S)},this.setOpaqueSort=function(S){Z=S},this.setTransparentSort=function(S){te=S},this.getClearColor=function(S){return S.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor.apply(Le,arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha.apply(Le,arguments)},this.clear=function(S=!0,U=!0,G=!0){let q=0;if(S){let k=!1;if(I!==null){let re=I.texture.format;k=re===Yl||re===jl||re===Xl}if(k){let re=I.texture.type,me=re===Jn||re===Vi||re===Tr||re===Ds||re===Gl||re===Wl,Ee=Le.getClearColor(),Ae=Le.getClearAlpha(),ke=Ee.r,ze=Ee.g,Te=Ee.b;me?(g[0]=ke,g[1]=ze,g[2]=Te,g[3]=Ae,F.clearBufferuiv(F.COLOR,0,g)):(b[0]=ke,b[1]=ze,b[2]=Te,b[3]=Ae,F.clearBufferiv(F.COLOR,0,b))}else q|=F.COLOR_BUFFER_BIT}U&&(q|=F.DEPTH_BUFFER_BIT),G&&(q|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),be.dispose(),je.dispose(),ce.dispose(),M.dispose(),z.dispose(),Y.dispose(),ht.dispose(),N.dispose(),_e.dispose(),j.dispose(),j.removeEventListener("sessionstart",cu),j.removeEventListener("sessionend",lu),Ii.stop()};function Q(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let S=Ke.autoReset,U=ve.enabled,G=ve.autoUpdate,q=ve.needsUpdate,k=ve.type;de(),Ke.autoReset=S,ve.enabled=U,ve.autoUpdate=G,ve.needsUpdate=q,ve.type=k}function pe(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Be(S){let U=S.target;U.removeEventListener("dispose",Be),Mt(U)}function Mt(S){Ot(S),ce.remove(S)}function Ot(S){let U=ce.get(S).programs;U!==void 0&&(U.forEach(function(G){_e.releaseProgram(G)}),S.isShaderMaterial&&_e.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,G,q,k,re){U===null&&(U=$e);let me=k.isMesh&&k.matrixWorld.determinant()<0,Ee=sp(S,U,G,q,k);ue.setMaterial(q,me);let Ae=G.index,ke=1;if(q.wireframe===!0){if(Ae=$.getWireframeAttribute(G),Ae===void 0)return;ke=2}let ze=G.drawRange,Te=G.attributes.position,Ze=ze.start*ke,ut=(ze.start+ze.count)*ke;re!==null&&(Ze=Math.max(Ze,re.start*ke),ut=Math.min(ut,(re.start+re.count)*ke)),Ae!==null?(Ze=Math.max(Ze,0),ut=Math.min(ut,Ae.count)):Te!=null&&(Ze=Math.max(Ze,0),ut=Math.min(ut,Te.count));let pt=ut-Ze;if(pt<0||pt===1/0)return;ht.setup(k,q,Ee,G,Ae);let Yt,et=ye;if(Ae!==null&&(Yt=J.get(Ae),et=Je,et.setIndex(Yt)),k.isMesh)q.wireframe===!0?(ue.setLineWidth(q.wireframeLinewidth*lt()),et.setMode(F.LINES)):et.setMode(F.TRIANGLES);else if(k.isLine){let Re=q.linewidth;Re===void 0&&(Re=1),ue.setLineWidth(Re*lt()),k.isLineSegments?et.setMode(F.LINES):k.isLineLoop?et.setMode(F.LINE_LOOP):et.setMode(F.LINE_STRIP)}else k.isPoints?et.setMode(F.POINTS):k.isSprite&&et.setMode(F.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)et.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))et.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Re=k._multiDrawStarts,On=k._multiDrawCounts,tt=k._multiDrawCount,Mn=Ae?J.get(Ae).bytesPerElement:1,ss=ce.get(q).currentProgram.getUniforms();for(let $t=0;$t<tt;$t++)ss.setValue(F,"_gl_DrawID",$t),et.render(Re[$t]/Mn,On[$t])}else if(k.isInstancedMesh)et.renderInstances(Ze,pt,k.count);else if(G.isInstancedBufferGeometry){let Re=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,On=Math.min(G.instanceCount,Re);et.renderInstances(Ze,pt,On)}else et.render(Ze,pt)};function st(S,U,G){S.transparent===!0&&S.side===Rt&&S.forceSinglePass===!1?(S.side=Ht,S.needsUpdate=!0,sa(S,U,G),S.side=cn,S.needsUpdate=!0,sa(S,U,G),S.side=Rt):sa(S,U,G)}this.compile=function(S,U,G=null){G===null&&(G=S),f=je.get(G),f.init(U),y.push(f),G.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(f.pushLight(k),k.castShadow&&f.pushShadow(k))}),S!==G&&S.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(f.pushLight(k),k.castShadow&&f.pushShadow(k))}),f.setupLights();let q=new Set;return S.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let re=k.material;if(re)if(Array.isArray(re))for(let me=0;me<re.length;me++){let Ee=re[me];st(Ee,G,k),q.add(Ee)}else st(re,G,k),q.add(re)}),y.pop(),f=null,q},this.compileAsync=function(S,U,G=null){let q=this.compile(S,U,G);return new Promise(k=>{function re(){if(q.forEach(function(me){ce.get(me).currentProgram.isReady()&&q.delete(me)}),q.size===0){k(S);return}setTimeout(re,10)}Ge.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let yn=null;function Fn(S){yn&&yn(S)}function cu(){Ii.stop()}function lu(){Ii.start()}let Ii=new ef;Ii.setAnimationLoop(Fn),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(S){yn=S,j.setAnimationLoop(S),S===null?Ii.stop():Ii.start()},j.addEventListener("sessionstart",cu),j.addEventListener("sessionend",lu),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(U),U=j.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,U,I),f=je.get(S,y.length),f.init(U),y.push(f),we.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),X.setFromProjectionMatrix(we),ae=this.localClippingEnabled,ee=ie.init(this.clippingPlanes,ae),m=be.get(S,v.length),m.init(),v.push(m),j.enabled===!0&&j.isPresenting===!0){let re=x.xr.getDepthSensingMesh();re!==null&&Yo(re,U,-1/0,x.sortObjects)}Yo(S,U,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(Z,te),Ve=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Ve&&Le.addToRenderList(m,S),this.info.render.frame++,ee===!0&&ie.beginShadows();let G=f.state.shadowsArray;ve.render(G,S,U),ee===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,k=m.transmissive;if(f.setupLights(),U.isArrayCamera){let re=U.cameras;if(k.length>0)for(let me=0,Ee=re.length;me<Ee;me++){let Ae=re[me];uu(q,k,S,Ae)}Ve&&Le.render(S);for(let me=0,Ee=re.length;me<Ee;me++){let Ae=re[me];hu(m,S,Ae,Ae.viewport)}}else k.length>0&&uu(q,k,S,U),Ve&&Le.render(S),hu(m,S,U);I!==null&&(E.updateMultisampleRenderTarget(I),E.updateRenderTargetMipmap(I)),S.isScene===!0&&S.onAfterRender(x,S,U),ht.resetDefaultState(),w=-1,_=null,y.pop(),y.length>0?(f=y[y.length-1],ee===!0&&ie.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Yo(S,U,G,q){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||X.intersectsSprite(S)){q&&Ne.setFromMatrixPosition(S.matrixWorld).applyMatrix4(we);let me=Y.update(S),Ee=S.material;Ee.visible&&m.push(S,me,Ee,G,Ne.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||X.intersectsObject(S))){let me=Y.update(S),Ee=S.material;if(q&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ne.copy(S.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Ne.copy(me.boundingSphere.center)),Ne.applyMatrix4(S.matrixWorld).applyMatrix4(we)),Array.isArray(Ee)){let Ae=me.groups;for(let ke=0,ze=Ae.length;ke<ze;ke++){let Te=Ae[ke],Ze=Ee[Te.materialIndex];Ze&&Ze.visible&&m.push(S,me,Ze,G,Ne.z,Te)}}else Ee.visible&&m.push(S,me,Ee,G,Ne.z,null)}}let re=S.children;for(let me=0,Ee=re.length;me<Ee;me++)Yo(re[me],U,G,q)}function hu(S,U,G,q){let k=S.opaque,re=S.transmissive,me=S.transparent;f.setupLightsView(G),ee===!0&&ie.setGlobalState(x.clippingPlanes,G),q&&ue.viewport(P.copy(q)),k.length>0&&ia(k,U,G),re.length>0&&ia(re,U,G),me.length>0&&ia(me,U,G),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function uu(S,U,G,q){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[q.id]===void 0&&(f.state.transmissionRenderTarget[q.id]=new ln(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?Or:Jn,minFilter:Kt,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));let re=f.state.transmissionRenderTarget[q.id],me=q.viewport||P;re.setSize(me.z,me.w);let Ee=x.getRenderTarget();x.setRenderTarget(re),x.getClearColor(H),W=x.getClearAlpha(),W<1&&x.setClearColor(16777215,.5),x.clear(),Ve&&Le.render(G);let Ae=x.toneMapping;x.toneMapping=vi;let ke=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),f.setupLightsView(q),ee===!0&&ie.setGlobalState(x.clippingPlanes,q),ia(S,G,q),E.updateMultisampleRenderTarget(re),E.updateRenderTargetMipmap(re),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let Te=0,Ze=U.length;Te<Ze;Te++){let ut=U[Te],pt=ut.object,Yt=ut.geometry,et=ut.material,Re=ut.group;if(et.side===Rt&&pt.layers.test(q.layers)){let On=et.side;et.side=Ht,et.needsUpdate=!0,du(pt,G,q,Yt,et,Re),et.side=On,et.needsUpdate=!0,ze=!0}}ze===!0&&(E.updateMultisampleRenderTarget(re),E.updateRenderTargetMipmap(re))}x.setRenderTarget(Ee),x.setClearColor(H,W),ke!==void 0&&(q.viewport=ke),x.toneMapping=Ae}function ia(S,U,G){let q=U.isScene===!0?U.overrideMaterial:null;for(let k=0,re=S.length;k<re;k++){let me=S[k],Ee=me.object,Ae=me.geometry,ke=q===null?me.material:q,ze=me.group;Ee.layers.test(G.layers)&&du(Ee,U,G,Ae,ke,ze)}}function du(S,U,G,q,k,re){S.onBeforeRender(x,U,G,q,k,re),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),k.onBeforeRender(x,U,G,q,S,re),k.transparent===!0&&k.side===Rt&&k.forceSinglePass===!1?(k.side=Ht,k.needsUpdate=!0,x.renderBufferDirect(G,U,q,k,S,re),k.side=cn,k.needsUpdate=!0,x.renderBufferDirect(G,U,q,k,S,re),k.side=Rt):x.renderBufferDirect(G,U,q,k,S,re),S.onAfterRender(x,U,G,q,k,re)}function sa(S,U,G){U.isScene!==!0&&(U=$e);let q=ce.get(S),k=f.state.lights,re=f.state.shadowsArray,me=k.state.version,Ee=_e.getParameters(S,k.state,re,U,G),Ae=_e.getProgramCacheKey(Ee),ke=q.programs;q.environment=S.isMeshStandardMaterial?U.environment:null,q.fog=U.fog,q.envMap=(S.isMeshStandardMaterial?z:M).get(S.envMap||q.environment),q.envMapRotation=q.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,ke===void 0&&(S.addEventListener("dispose",Be),ke=new Map,q.programs=ke);let ze=ke.get(Ae);if(ze!==void 0){if(q.currentProgram===ze&&q.lightsStateVersion===me)return pu(S,Ee),ze}else Ee.uniforms=_e.getUniforms(S),S.onBeforeCompile(Ee,x),ze=_e.acquireProgram(Ee,Ae),ke.set(Ae,ze),q.uniforms=Ee.uniforms;let Te=q.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Te.clippingPlanes=ie.uniform),pu(S,Ee),q.needsLights=ap(S),q.lightsStateVersion=me,q.needsLights&&(Te.ambientLightColor.value=k.state.ambient,Te.lightProbe.value=k.state.probe,Te.directionalLights.value=k.state.directional,Te.directionalLightShadows.value=k.state.directionalShadow,Te.spotLights.value=k.state.spot,Te.spotLightShadows.value=k.state.spotShadow,Te.rectAreaLights.value=k.state.rectArea,Te.ltc_1.value=k.state.rectAreaLTC1,Te.ltc_2.value=k.state.rectAreaLTC2,Te.pointLights.value=k.state.point,Te.pointLightShadows.value=k.state.pointShadow,Te.hemisphereLights.value=k.state.hemi,Te.directionalShadowMap.value=k.state.directionalShadowMap,Te.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Te.spotShadowMap.value=k.state.spotShadowMap,Te.spotLightMatrix.value=k.state.spotLightMatrix,Te.spotLightMap.value=k.state.spotLightMap,Te.pointShadowMap.value=k.state.pointShadowMap,Te.pointShadowMatrix.value=k.state.pointShadowMatrix),q.currentProgram=ze,q.uniformsList=null,ze}function fu(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=Cs.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function pu(S,U){let G=ce.get(S);G.outputColorSpace=U.outputColorSpace,G.batching=U.batching,G.batchingColor=U.batchingColor,G.instancing=U.instancing,G.instancingColor=U.instancingColor,G.instancingMorph=U.instancingMorph,G.skinning=U.skinning,G.morphTargets=U.morphTargets,G.morphNormals=U.morphNormals,G.morphColors=U.morphColors,G.morphTargetsCount=U.morphTargetsCount,G.numClippingPlanes=U.numClippingPlanes,G.numIntersection=U.numClipIntersection,G.vertexAlphas=U.vertexAlphas,G.vertexTangents=U.vertexTangents,G.toneMapping=U.toneMapping}function sp(S,U,G,q,k){U.isScene!==!0&&(U=$e),E.resetTextureUnits();let re=U.fog,me=q.isMeshStandardMaterial?U.environment:null,Ee=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Gt,Ae=(q.isMeshStandardMaterial?z:M).get(q.envMap||me),ke=q.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,ze=!!G.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Te=!!G.morphAttributes.position,Ze=!!G.morphAttributes.normal,ut=!!G.morphAttributes.color,pt=vi;q.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(pt=x.toneMapping);let Yt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,et=Yt!==void 0?Yt.length:0,Re=ce.get(q),On=f.state.lights;if(ee===!0&&(ae===!0||S!==_)){let rn=S===_&&q.id===w;ie.setState(q,S,rn)}let tt=!1;q.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==On.state.version||Re.outputColorSpace!==Ee||k.isBatchedMesh&&Re.batching===!1||!k.isBatchedMesh&&Re.batching===!0||k.isBatchedMesh&&Re.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Re.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Re.instancing===!1||!k.isInstancedMesh&&Re.instancing===!0||k.isSkinnedMesh&&Re.skinning===!1||!k.isSkinnedMesh&&Re.skinning===!0||k.isInstancedMesh&&Re.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Re.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Re.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Re.instancingMorph===!1&&k.morphTexture!==null||Re.envMap!==Ae||q.fog===!0&&Re.fog!==re||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==ie.numPlanes||Re.numIntersection!==ie.numIntersection)||Re.vertexAlphas!==ke||Re.vertexTangents!==ze||Re.morphTargets!==Te||Re.morphNormals!==Ze||Re.morphColors!==ut||Re.toneMapping!==pt||Re.morphTargetsCount!==et)&&(tt=!0):(tt=!0,Re.__version=q.version);let Mn=Re.currentProgram;tt===!0&&(Mn=sa(q,U,k));let ss=!1,$t=!1,or=!1,mt=Mn.getUniforms(),Cn=Re.uniforms;if(ue.useProgram(Mn.program)&&(ss=!0,$t=!0,or=!0),q.id!==w&&(w=q.id,$t=!0),ss||_!==S){ue.buffers.depth.getReversed()?(se.copy(S.projectionMatrix),dm(se),fm(se),mt.setValue(F,"projectionMatrix",se)):mt.setValue(F,"projectionMatrix",S.projectionMatrix),mt.setValue(F,"viewMatrix",S.matrixWorldInverse);let ci=mt.map.cameraPosition;ci!==void 0&&ci.setValue(F,De.setFromMatrixPosition(S.matrixWorld)),fe.logarithmicDepthBuffer&&mt.setValue(F,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&mt.setValue(F,"isOrthographic",S.isOrthographicCamera===!0),_!==S&&(_=S,$t=!0,or=!0)}if(k.isSkinnedMesh){mt.setOptional(F,k,"bindMatrix"),mt.setOptional(F,k,"bindMatrixInverse");let rn=k.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),mt.setValue(F,"boneTexture",rn.boneTexture,E))}k.isBatchedMesh&&(mt.setOptional(F,k,"batchingTexture"),mt.setValue(F,"batchingTexture",k._matricesTexture,E),mt.setOptional(F,k,"batchingIdTexture"),mt.setValue(F,"batchingIdTexture",k._indirectTexture,E),mt.setOptional(F,k,"batchingColorTexture"),k._colorsTexture!==null&&mt.setValue(F,"batchingColorTexture",k._colorsTexture,E));let cr=G.morphAttributes;if((cr.position!==void 0||cr.normal!==void 0||cr.color!==void 0)&&Ue.update(k,G,Mn),($t||Re.receiveShadow!==k.receiveShadow)&&(Re.receiveShadow=k.receiveShadow,mt.setValue(F,"receiveShadow",k.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Cn.envMap.value=Ae,Cn.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&U.environment!==null&&(Cn.envMapIntensity.value=U.environmentIntensity),$t&&(mt.setValue(F,"toneMappingExposure",x.toneMappingExposure),Re.needsLights&&rp(Cn,or),re&&q.fog===!0&&ne.refreshFogUniforms(Cn,re),ne.refreshMaterialUniforms(Cn,q,L,D,f.state.transmissionRenderTarget[S.id]),Cs.upload(F,fu(Re),Cn,E)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Cs.upload(F,fu(Re),Cn,E),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&mt.setValue(F,"center",k.center),mt.setValue(F,"modelViewMatrix",k.modelViewMatrix),mt.setValue(F,"normalMatrix",k.normalMatrix),mt.setValue(F,"modelMatrix",k.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let rn=q.uniformsGroups;for(let ci=0,li=rn.length;ci<li;ci++){let mu=rn[ci];N.update(mu,Mn),N.bind(mu,Mn)}}return Mn}function rp(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function ap(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(S,U,G){ce.get(S.texture).__webglTexture=U,ce.get(S.depthTexture).__webglTexture=G;let q=ce.get(S);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=G===void 0,q.__autoAllocateDepthBuffer||Ge.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,U){let G=ce.get(S);G.__webglFramebuffer=U,G.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,G=0){I=S,T=U,R=G;let q=!0,k=null,re=!1,me=!1;if(S){let Ae=ce.get(S);if(Ae.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(F.FRAMEBUFFER,null),q=!1;else if(Ae.__webglFramebuffer===void 0)E.setupRenderTarget(S);else if(Ae.__hasExternalTextures)E.rebindTextures(S,ce.get(S.texture).__webglTexture,ce.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Te=S.depthTexture;if(Ae.__boundDepthTexture!==Te){if(Te!==null&&ce.has(Te)&&(S.width!==Te.image.width||S.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(S)}}let ke=S.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(me=!0);let ze=ce.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ze[U])?k=ze[U][G]:k=ze[U],re=!0):S.samples>0&&E.useMultisampledRTT(S)===!1?k=ce.get(S).__webglMultisampledFramebuffer:Array.isArray(ze)?k=ze[G]:k=ze,P.copy(S.viewport),O.copy(S.scissor),B=S.scissorTest}else P.copy(oe).multiplyScalar(L).floor(),O.copy(Ce).multiplyScalar(L).floor(),B=Ie;if(ue.bindFramebuffer(F.FRAMEBUFFER,k)&&q&&ue.drawBuffers(S,k),ue.viewport(P),ue.scissor(O),ue.setScissorTest(B),re){let Ae=ce.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ae.__webglTexture,G)}else if(me){let Ae=ce.get(S.texture),ke=U||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ae.__webglTexture,G||0,ke)}w=-1},this.readRenderTargetPixels=function(S,U,G,q,k,re,me){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=ce.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&me!==void 0&&(Ee=Ee[me]),Ee){ue.bindFramebuffer(F.FRAMEBUFFER,Ee);try{let Ae=S.texture,ke=Ae.format,ze=Ae.type;if(!fe.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!fe.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-q&&G>=0&&G<=S.height-k&&F.readPixels(U,G,q,k,He.convert(ke),He.convert(ze),re)}finally{let Ae=I!==null?ce.get(I).__webglFramebuffer:null;ue.bindFramebuffer(F.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(S,U,G,q,k,re,me){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=ce.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&me!==void 0&&(Ee=Ee[me]),Ee){let Ae=S.texture,ke=Ae.format,ze=Ae.type;if(!fe.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!fe.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=S.width-q&&G>=0&&G<=S.height-k){ue.bindFramebuffer(F.FRAMEBUFFER,Ee);let Te=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Te),F.bufferData(F.PIXEL_PACK_BUFFER,re.byteLength,F.STREAM_READ),F.readPixels(U,G,q,k,He.convert(ke),He.convert(ze),0);let Ze=I!==null?ce.get(I).__webglFramebuffer:null;ue.bindFramebuffer(F.FRAMEBUFFER,Ze);let ut=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await um(F,ut,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Te),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,re),F.deleteBuffer(Te),F.deleteSync(ut),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,U=null,G=0){S.isTexture!==!0&&(yr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,S=arguments[1]);let q=Math.pow(2,-G),k=Math.floor(S.image.width*q),re=Math.floor(S.image.height*q),me=U!==null?U.x:0,Ee=U!==null?U.y:0;E.setTexture2D(S,0),F.copyTexSubImage2D(F.TEXTURE_2D,G,0,0,me,Ee,k,re),ue.unbindTexture()},this.copyTextureToTexture=function(S,U,G=null,q=null,k=0){S.isTexture!==!0&&(yr("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,S=arguments[1],U=arguments[2],k=arguments[3]||0,G=null);let re,me,Ee,Ae,ke,ze,Te,Ze,ut,pt=S.isCompressedTexture?S.mipmaps[k]:S.image;G!==null?(re=G.max.x-G.min.x,me=G.max.y-G.min.y,Ee=G.isBox3?G.max.z-G.min.z:1,Ae=G.min.x,ke=G.min.y,ze=G.isBox3?G.min.z:0):(re=pt.width,me=pt.height,Ee=pt.depth||1,Ae=0,ke=0,ze=0),q!==null?(Te=q.x,Ze=q.y,ut=q.z):(Te=0,Ze=0,ut=0);let Yt=He.convert(U.format),et=He.convert(U.type),Re;U.isData3DTexture?(E.setTexture3D(U,0),Re=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(E.setTexture2DArray(U,0),Re=F.TEXTURE_2D_ARRAY):(E.setTexture2D(U,0),Re=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let On=F.getParameter(F.UNPACK_ROW_LENGTH),tt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Mn=F.getParameter(F.UNPACK_SKIP_PIXELS),ss=F.getParameter(F.UNPACK_SKIP_ROWS),$t=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,pt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,pt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ae),F.pixelStorei(F.UNPACK_SKIP_ROWS,ke),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ze);let or=S.isDataArrayTexture||S.isData3DTexture,mt=U.isDataArrayTexture||U.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let Cn=ce.get(S),cr=ce.get(U),rn=ce.get(Cn.__renderTarget),ci=ce.get(cr.__renderTarget);ue.bindFramebuffer(F.READ_FRAMEBUFFER,rn.__webglFramebuffer),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,ci.__webglFramebuffer);for(let li=0;li<Ee;li++)or&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ce.get(S).__webglTexture,k,ze+li),S.isDepthTexture?(mt&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ce.get(U).__webglTexture,k,ut+li),F.blitFramebuffer(Ae,ke,re,me,Te,Ze,re,me,F.DEPTH_BUFFER_BIT,F.NEAREST)):mt?F.copyTexSubImage3D(Re,k,Te,Ze,ut+li,Ae,ke,re,me):F.copyTexSubImage2D(Re,k,Te,Ze,ut+li,Ae,ke,re,me);ue.bindFramebuffer(F.READ_FRAMEBUFFER,null),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else mt?S.isDataTexture||S.isData3DTexture?F.texSubImage3D(Re,k,Te,Ze,ut,re,me,Ee,Yt,et,pt.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Re,k,Te,Ze,ut,re,me,Ee,Yt,pt.data):F.texSubImage3D(Re,k,Te,Ze,ut,re,me,Ee,Yt,et,pt):S.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,k,Te,Ze,re,me,Yt,et,pt.data):S.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,k,Te,Ze,pt.width,pt.height,Yt,pt.data):F.texSubImage2D(F.TEXTURE_2D,k,Te,Ze,re,me,Yt,et,pt);F.pixelStorei(F.UNPACK_ROW_LENGTH,On),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,tt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Mn),F.pixelStorei(F.UNPACK_SKIP_ROWS,ss),F.pixelStorei(F.UNPACK_SKIP_IMAGES,$t),k===0&&U.generateMipmaps&&F.generateMipmap(Re),ue.unbindTexture()},this.copyTextureToTexture3D=function(S,U,G=null,q=null,k=0){return S.isTexture!==!0&&(yr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,q=arguments[1]||null,S=arguments[2],U=arguments[3],k=arguments[4]||0),yr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,U,G,q,k)},this.initRenderTarget=function(S){ce.get(S).__webglFramebuffer===void 0&&E.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?E.setTextureCube(S,0):S.isData3DTexture?E.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?E.setTexture2DArray(S,0):E.setTexture2D(S,0),ue.unbindTexture()},this.resetState=function(){T=0,R=0,I=null,ue.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}};var Pr=class extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Mi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ul,this.updateRanges=[],this.version=0,this.uuid=Tn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Xt=new C,Zn=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=En(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=En(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=En(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=En(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=En(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array),r=rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new qe(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},qi=class extends Jt{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vs,fr=new C,ys=new C,Ms=new C,_s=new Pe,pr=new Pe,af=new Se,Ea=new C,mr=new C,Aa=new C,gd=new Pe,_c=new Pe,bd=new Pe,zs=class extends gt{constructor(e=new qi){if(super(),this.isSprite=!0,this.type="Sprite",vs===void 0){vs=new bt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Mi(t,5);vs.setIndex([0,1,2,0,2,3]),vs.setAttribute("position",new Zn(n,3,0,!1)),vs.setAttribute("uv",new Zn(n,2,3,!1))}this.geometry=vs,this.material=e,this.center=new Pe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ys.setFromMatrixScale(this.matrixWorld),af.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ms.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ys.multiplyScalar(-Ms.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ta(Ea.set(-.5,-.5,0),Ms,a,ys,s,r),Ta(mr.set(.5,-.5,0),Ms,a,ys,s,r),Ta(Aa.set(.5,.5,0),Ms,a,ys,s,r),gd.set(0,0),_c.set(1,0),bd.set(1,1);let o=e.ray.intersectTriangle(Ea,mr,Aa,!1,fr);if(o===null&&(Ta(mr.set(-.5,.5,0),Ms,a,ys,s,r),_c.set(0,1),o=e.ray.intersectTriangle(Ea,Aa,mr,!1,fr),o===null))return;let c=e.ray.origin.distanceTo(fr);c<e.near||c>e.far||t.push({distance:c,point:fr.clone(),uv:gi.getInterpolation(fr,Ea,mr,Aa,gd,_c,bd,new Pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ta(i,e,t,n,s,r){_s.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(pr.x=r*_s.x-s*_s.y,pr.y=s*_s.x+r*_s.y):pr.copy(_s),i.copy(e),i.x+=pr.x,i.y+=pr.y,i.applyMatrix4(af)}var xd=new C,vd=new We,yd=new We,ov=new C,Md=new Se,Ra=new C,wc=new nn,_d=new Se,Sc=new Os,_i=class extends Qe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vu,this.bindMatrix=new Se,this.bindMatrixInverse=new Se,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new hn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ra),this.boundingBox.expandByPoint(Ra)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new nn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ra),this.boundingSphere.expandByPoint(Ra)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wc.copy(this.boundingSphere),wc.applyMatrix4(s),e.ray.intersectsSphere(wc)!==!1&&(_d.copy(s).invert(),Sc.copy(e.ray).applyMatrix4(_d),!(this.boundingBox!==null&&Sc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Sc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new We,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===vu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===kp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;vd.fromBufferAttribute(s.attributes.skinIndex,e),yd.fromBufferAttribute(s.attributes.skinWeight,e),xd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=yd.getComponent(r);if(a!==0){let o=vd.getComponent(r);Md.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(ov.copy(xd).applyMatrix4(Md),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ir=class extends gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Hs=class extends wt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Vt,h=Vt,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wd=new Se,cv=new Se,wi=class i{constructor(e=[],t=[]){this.uuid=Tn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Se)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Se;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:cv;wd.multiplyMatrices(o,t[r]),wd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Hs(t,e,e,on,An);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Ir),this.bones.push(a),this.boneInverses.push(new Se().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Qn=class extends qe{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ws=new Se,Sd=new Se,Ca=[],Ed=new hn,lv=new Se,gr=new Qe,br=new nn,Za=class extends Qe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,lv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),Ed.copy(e.boundingBox).applyMatrix4(ws),this.boundingBox.union(Ed)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),br.copy(e.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(br)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(gr.geometry=this.geometry,gr.material=this.material,gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),br.copy(this.boundingSphere),br.applyMatrix4(n),e.ray.intersectsSphere(br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ws),Sd.multiplyMatrices(n,ws),gr.matrixWorld=Sd,gr.raycast(e,Ca);for(let a=0,o=Ca.length;a<o;a++){let c=Ca[a];c.instanceId=r,c.object=this,t.push(c)}Ca.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Qn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hs(new Float32Array(s*this.count),s,this.count,ql,An));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Lr=class extends Jt{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Qa=new C,$a=new C,Ad=new Se,xr=new Os,Pa=new nn,Ec=new C,Td=new C,Vs=class extends gt{constructor(e=new bt,t=new Lr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Qa.fromBufferAttribute(t,s-1),$a.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Qa.distanceTo($a);e.setAttribute("lineDistance",new ot(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(s),Pa.radius+=r,e.ray.intersectsSphere(Pa)===!1)return;Ad.copy(s).invert(),xr.copy(e.ray).applyMatrix4(Ad);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let b=p,m=g-1;b<m;b+=l){let f=h.getX(b),v=h.getX(b+1),y=Ia(this,e,xr,c,f,v);y&&t.push(y)}if(this.isLineLoop){let b=h.getX(g-1),m=h.getX(p),f=Ia(this,e,xr,c,b,m);f&&t.push(f)}}else{let p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let b=p,m=g-1;b<m;b+=l){let f=Ia(this,e,xr,c,b,b+1);f&&t.push(f)}if(this.isLineLoop){let b=Ia(this,e,xr,c,g-1,p);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ia(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(Qa.fromBufferAttribute(a,s),$a.fromBufferAttribute(a,r),t.distanceSqToSegment(Qa,$a,Ec,Td)>n)return;Ec.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ec);if(!(c<e.near||c>e.far))return{distance:c,point:Td.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Rd=new C,Cd=new C,eo=class extends Vs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Rd.fromBufferAttribute(t,s),Cd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Rd.distanceTo(Cd);e.setAttribute("lineDistance",new ot(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},to=class extends Vs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Dr=class extends Jt{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pd=new Se,Rl=new Os,La=new nn,Da=new C,Gs=class extends gt{constructor(e=new bt,t=new Dr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(s),La.radius+=r,e.ray.intersectsSphere(La)===!1)return;Pd.copy(s).invert(),Rl.copy(e.ray).applyMatrix4(Pd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=d,b=p;g<b;g++){let m=l.getX(g);Da.fromBufferAttribute(u,m),Id(Da,m,c,s,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,b=p;g<b;g++)Da.fromBufferAttribute(u,g),Id(Da,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Id(i,e,t,n,s,r,a){let o=Rl.distanceSqToPoint(i);if(o<t){let c=new C;Rl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ws=class extends wt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var no=class i extends bt{constructor(e=[new Pe(0,-.5),new Pe(.5,0),new Pe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Nt(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,u=new C,d=new Pe,p=new C,g=new C,b=new C,m=0,f=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,f=e[v+1].y-e[v].y,p.x=f*1,p.y=-m,p.z=f*0,b.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(b.x,b.y,b.z);break;default:m=e[v+1].x-e[v].x,f=e[v+1].y-e[v].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=b.x,p.y+=b.y,p.z+=b.z,p.normalize(),c.push(p.x,p.y,p.z),b.copy(g)}for(let v=0;v<=t;v++){let y=n+v*h*s,x=Math.sin(y),A=Math.cos(y);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*x,u.y=e[T].y,u.z=e[T].x*A,a.push(u.x,u.y,u.z),d.x=v/t,d.y=T/(e.length-1),o.push(d.x,d.y);let R=c[3*T+0]*x,I=c[3*T+1],w=c[3*T+0]*A;l.push(R,I,w)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let x=y+v*e.length,A=x,T=x+e.length,R=x+e.length+1,I=x+1;r.push(A,T,I),r.push(R,I,T)}this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("uv",new ot(o,2)),this.setAttribute("normal",new ot(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Nr=class i extends bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new C,h=new Pe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(o,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},io=class i extends bt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,b=[],m=n/2,f=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(d,3)),this.setAttribute("uv",new ot(p,2));function v(){let x=new C,A=new C,T=0,R=(t-e)/n;for(let I=0;I<=r;I++){let w=[],_=I/r,P=_*(t-e)+e;for(let O=0;O<=s;O++){let B=O/s,H=B*c+o,W=Math.sin(H),V=Math.cos(H);A.x=P*W,A.y=-_*n+m,A.z=P*V,u.push(A.x,A.y,A.z),x.set(W,R,V).normalize(),d.push(x.x,x.y,x.z),p.push(B,1-_),w.push(g++)}b.push(w)}for(let I=0;I<s;I++)for(let w=0;w<r;w++){let _=b[w][I],P=b[w+1][I],O=b[w+1][I+1],B=b[w][I+1];(e>0||w!==0)&&(h.push(_,P,B),T+=3),(t>0||w!==r-1)&&(h.push(P,O,B),T+=3)}l.addGroup(f,T,0),f+=T}function y(x){let A=g,T=new Pe,R=new C,I=0,w=x===!0?e:t,_=x===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,m*_,0),d.push(0,_,0),p.push(.5,.5),g++;let P=g;for(let O=0;O<=s;O++){let H=O/s*c+o,W=Math.cos(H),V=Math.sin(H);R.x=w*V,R.y=m*_,R.z=w*W,u.push(R.x,R.y,R.z),d.push(0,_,0),T.x=W*.5+.5,T.y=V*.5*_+.5,p.push(T.x,T.y),g++}for(let O=0;O<s;O++){let B=A+O,H=P+O;x===!0?h.push(H,H+1,B):h.push(H+1,H,B),I+=3}l.addGroup(f,I,x===!0?1:2),f+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var so=class i extends bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new C,d=new C,p=[],g=[],b=[],m=[];for(let f=0;f<=n;f++){let v=[],y=f/n,x=0;f===0&&a===0?x=.5/t:f===n&&c===Math.PI&&(x=-.5/t);for(let A=0;A<=t;A++){let T=A/t;u.x=-e*Math.cos(s+T*r)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(s+T*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),b.push(d.x,d.y,d.z),m.push(T+x,1-y),v.push(l++)}h.push(v)}for(let f=0;f<n;f++)for(let v=0;v<t;v++){let y=h[f][v+1],x=h[f][v],A=h[f+1][v],T=h[f+1][v+1];(f!==0||a>0)&&p.push(y,x,T),(f!==n-1||c<Math.PI)&&p.push(x,A,T)}this.setIndex(p),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(b,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var qs=class extends Jt{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kd,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sn=class extends qs{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Na(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function hv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function uv(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Ld(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function of(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Si=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Cl=class extends Si{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yu,endingEnd:yu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Mu:r=e,o=2*t-n;break;case _u:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Mu:a=e,c=2*n-t;break;case _u:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),b=g*g,m=b*g,f=-d*m+2*d*b-d*g,v=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*g+1,y=(-1-p)*m+(1.5+p)*b+.5*g,x=p*m-p*b;for(let A=0;A!==o;++A)r[A]=f*a[h+A]+v*a[l+A]+y*a[c+A]+x*a[u+A];return r}},Pl=class extends Si{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Il=class extends Si{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},dn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Na(t,this.TimeBufferType),this.values=Na(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Na(e.times,Array),values:Na(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Us:t=this.InterpolantFactoryMethodDiscrete;break;case ks:t=this.InterpolantFactoryMethodLinear;break;case Ko:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Us;case this.InterpolantFactoryMethodLinear:return ks;case this.InterpolantFactoryMethodSmooth:return Ko}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&hv(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ko,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let b=t[u+g];if(b!==t[d+g]||b!==t[p+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=ks;var Ei=class extends dn{constructor(e,t,n){super(e,t,n)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=Us;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var ro=class extends dn{};ro.prototype.ValueTypeName="color";var $n=class extends dn{};$n.prototype.ValueTypeName="number";var Ll=class extends Si{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)nt.slerpFlat(r,0,a,l-o,a,l,c);return r}},ei=class extends dn{InterpolantFactoryMethodLinear(e){return new Ll(this.times,this.values,this.getValueSize(),e)}};ei.prototype.ValueTypeName="quaternion";ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends dn{constructor(e,t,n){super(e,t,n)}};Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=Us;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var ti=class extends dn{};ti.prototype.ValueTypeName="vector";var ao=class{constructor(e="",t=-1,n=[],s=Fp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Tn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(fv(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(dn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=uv(c);c=Ld(c,1,h),l=Ld(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new $n(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,p,g,b){if(p.length!==0){let m=[],f=[];of(p,m,f,g),m.length!==0&&b.push(new u(d,m,f))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let p={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let b=0;b<d[g].morphTargets.length;b++)p[d[g].morphTargets[b]]=-1;for(let b in p){let m=[],f=[];for(let v=0;v!==d[g].morphTargets.length;++v){let y=d[g];m.push(y.time),f.push(y.morphTarget===b?1:0)}s.push(new $n(".morphTargetInfluence["+b+"]",m,f))}c=p.length*a}else{let p=".bones["+t[u].name+"]";n(ti,p+".position",d,"pos",s),n(ei,p+".quaternion",d,"rot",s),n(ti,p+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function dv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return $n;case"vector":case"vector2":case"vector3":case"vector4":return ti;case"color":return ro;case"quaternion":return ei;case"bool":case"boolean":return Ei;case"string":return Ai}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function fv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=dv(i.type);if(i.times===void 0){let t=[],n=[];of(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var bi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Dl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},pv=new Dl,ni=class{constructor(e){this.manager=e!==void 0?e:pv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ni.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wn={},Nl=class extends Error{constructor(e,t){super(e),this.response=t}},Ur=class extends ni{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=bi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Wn[e]!==void 0){Wn[e].push({onLoad:t,onProgress:n,onError:s});return}Wn[e]=[],Wn[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Wn[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0,b=0,m=new ReadableStream({start(f){v();function v(){u.read().then(({done:y,value:x})=>{if(y)f.close();else{b+=x.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:p});for(let T=0,R=h.length;T<R;T++){let I=h[T];I.onProgress&&I.onProgress(A)}f.enqueue(x),v()}},y=>{f.error(y)})}}});return new Response(m)}else throw new Nl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(d);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{bi.add(e,l);let h=Wn[e];delete Wn[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(l)}}).catch(l=>{let h=Wn[e];if(h===void 0)throw this.manager.itemError(e),l;delete Wn[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Ul=class extends ni{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=bi.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Rr("img");function c(){h(),bi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var oo=class extends ni{constructor(e){super(e)}load(e,t,n,s){let r=new wt,a=new Ul(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},kr=class extends gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Ac=new Se,Dd=new C,Nd=new C,Fr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cr,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Dd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dd),Nd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nd),t.updateMatrixWorld(),Ac.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ac),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ac)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},kl=class extends Fr{constructor(){super(new Tt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Fs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},co=class extends kr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new kl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ud=new Se,vr=new C,Tc=new C,Fl=class extends Fr{constructor(){super(new Tt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Pe(4,2),this._viewportCount=6,this._viewports=[new We(2,1,1,1),new We(0,1,1,1),new We(3,1,1,1),new We(1,1,1,1),new We(3,0,1,1),new We(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),vr.setFromMatrixPosition(e.matrixWorld),n.position.copy(vr),Tc.copy(n.position),Tc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Tc),n.updateMatrixWorld(),s.makeTranslation(-vr.x,-vr.y,-vr.z),Ud.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ud)}},lo=class extends kr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Fl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ol=class extends Fr{constructor(){super(new Wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ho=class extends kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new Ol}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ti=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},uo=class extends bt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var fo=class extends ni{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=bi.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return bi.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),bi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});bi.add(e,c),r.manager.itemStart(e)}};var Zl="\\[\\]\\.:\\/",mv=new RegExp("["+Zl+"]","g"),Ql="[^"+Zl+"]",gv="[^"+Zl.replace("\\.","")+"]",bv=/((?:WC+[\/:])*)/.source.replace("WC",Ql),xv=/(WCOD+)?/.source.replace("WCOD",gv),vv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ql),yv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ql),Mv=new RegExp("^"+bv+xv+vv+yv+"$"),_v=["material","materials","bones","map"],Bl=class{constructor(e,t,n){let s=n||dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(mv,"")}static parseTrackName(e){let t=Mv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_v.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dt.Composite=Bl;dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray];dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ky=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var js=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(f){r=f.instance,r.exports.__wasm_call_ctors()});function o(f){for(var v=new Uint8Array(f.length),y=0;y<f.length;++y){var x=f.charCodeAt(y);v[y]=x>96?x-97:x>64?x-39:x+4}for(var A=0,y=0;y<f.length;++y)v[A++]=v[y]<60?n[v[y]]:(v[y]-60)*64+v[++y];return v.buffer.slice(0,A)}function c(f,v,y,x,A,T,R){var I=f.exports.sbrk,w=x+3&-4,_=I(w*A),P=I(T.length),O=new Uint8Array(f.exports.memory.buffer);O.set(T,P);var B=v(_,x,A,P,T.length);if(B==0&&R&&R(_,w,A),y.set(O.subarray(_,_+x*A)),I(_-I(0)),B!=0)throw new Error("Malformed buffer data: "+B)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function p(f){var v={object:new Worker(f),pending:0,requests:{}};return v.object.onmessage=function(y){var x=y.data;v.pending-=x.count,v.requests[x.id][x.action](x.value),delete v.requests[x.id]},v}function g(f){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),y=new Blob([v],{type:"text/javascript"}),x=URL.createObjectURL(y),A=u.length;A<f;++A)u[A]=p(x);for(var A=f;A<u.length;++A)u[A].object.postMessage({});u.length=f,URL.revokeObjectURL(x)}function b(f,v,y,x,A){for(var T=u[0],R=1;R<u.length;++R)u[R].pending<T.pending&&(T=u[R]);return new Promise(function(I,w){var _=new Uint8Array(y),P=++d;T.pending+=f,T.requests[P]={resolve:I,reject:w},T.object.postMessage({id:P,count:f,size:v,source:_,mode:x,filter:A},[_.buffer])})}function m(f){var v=f.data;self.ready.then(function(y){if(!v.id)return self.close();try{var x=new Uint8Array(v.count*v.size);c(y,y.exports[v.mode],x,v.count,v.size,v.source,y.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:x},[x.buffer])}catch(A){self.postMessage({id:v.id,count:v.count,action:"reject",value:A})}})}return{ready:a,supported:!0,useWorkers:function(f){g(f)},decodeVertexBuffer:function(f,v,y,x,A){c(r,r.exports.meshopt_decodeVertexBuffer,f,v,y,x,r.exports[l[A]])},decodeIndexBuffer:function(f,v,y,x){c(r,r.exports.meshopt_decodeIndexBuffer,f,v,y,x)},decodeIndexSequence:function(f,v,y,x){c(r,r.exports.meshopt_decodeIndexSequence,f,v,y,x)},decodeGltfBuffer:function(f,v,y,x,A,T){c(r,r.exports[h[A]],f,v,y,x,r.exports[l[T]])},decodeGltfBufferAsync:function(f,v,y,x,A){return u.length>0?b(f,v,y,h[x],l[A]):a.then(function(){var T=new Uint8Array(f*v);return c(r,r.exports[h[x]],T,f,v,y,r.exports[l[A]]),T})}}})();var wv="./aset/",$l=0,zr=0,xo={cb:null};async function Sv(i,e){$l+=e;let t=await fetch(wv+i+"?v="+(window.VERSI??1));if(!t.ok)throw new Error(i+" "+t.status);if(!t.body?.getReader){let l=new Uint8Array(await t.arrayBuffer());return zr+=e,xo.cb?.(zr/$l),l}let n=t.body.getReader(),s=[],r=0,a=0;for(;;){let{done:l,value:h}=await n.read();if(l)break;s.push(h),r+=h.length;let u=Math.min(e,r);zr+=u-a,a=u,xo.cb?.(zr/$l)}zr+=e-a;let o=new Uint8Array(r),c=0;for(let l of s)o.set(l,c),c+=l.length;return o}var eh={};async function vo(i){return Sv(i,eh[i]??1e5)}async function Ys(i,e={}){let t=await vo(i),n=URL.createObjectURL(new Blob([t],{type:"image/webp"})),s=new Image;s.src=n,await s.decode();let r=new wt(s);return Object.assign(r,{flipY:!0,generateMipmaps:!0,minFilter:Kt,anisotropy:4,colorSpace:In},e),r.needsUpdate=!0,URL.revokeObjectURL(n),r}async function Hr(i){let e=await vo(i);await js.ready;let t=new DataView(e.buffer).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(e.subarray(4,4+t))),s=4+t,r={};for(let a of n.l){let o=new Uint8Array(a.v*a.s),c=new Uint8Array(a.i*4);js.decodeVertexBuffer(o,a.v,a.s,e.subarray(s+a.a,s+a.a+a.al)),js.decodeIndexBuffer(c,a.i,4,e.subarray(s+a.a+a.al,s+a.a+a.al+a.bl));let l=new Uint32Array(c.buffer);a.v<65535&&(l=new Uint16Array(l)),r[a.n]={V:o,I:l,n:a.v,s:a.s,j:a.j}}return{m:n.m,l:r}}function Ks(i,e){let t=new bt,n={};for(let[s,r,a,o,c]of e){let l=i.s/r.BYTES_PER_ELEMENT,h=n[r.name]??=new Mi(new r(i.V.buffer),l);t.setAttribute(s,new Zn(h,a,o/r.BYTES_PER_ELEMENT,c))}return t.setIndex(new qe(i.I,1)),t}Fe.tonemapping_pars_fragment=Fe.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`
vec3 CustomToneMapping( vec3 color ) { color = AgXToneMapping( color ); vec3 s = sqrt( max( color, 0.0 ) ); s = clamp( mix( s, s * s * ( 3.0 - 2.0 * s ), 0.72 ), 0.0, 1.0 ); float l = dot( s, vec3( 0.3, 0.59, 0.11 ) ); s = max( mix( vec3( l ), s, 1.34 ), 0.0 ); return s * s; }`);var Nn={uTime:{value:0},uFog:{value:new Me(1.02,.6,.42)},uFogD:{value:.0028},uSun:{value:new C(0,1,0)},uSky:{value:null},uLat0:{value:-10},uLm:{value:null},uNoise:{value:null},uGlow:{value:1}},Ev=`precision highp float;
#include <common>
uniform float uTime, uFogD, uLat0, uGlow; uniform vec3 uFog, uSun; uniform sampler2D uSky, uLm, uNoise;
`,Av=`vec3 sky(vec3 d, float b) { float lon = atan(d.x, -d.z) / 6.2831853 + 0.5, lat = asin(clamp(d.y, -1.0, 1.0)) * 57.29578; vec3 c = textureLod(uSky, vec2(lon, clamp((lat - uLat0) / (90.0 - uLat0), 0.004, 0.996)), max(b, 0.0)).rgb; return c * c * 2.0; }
`,Js=`col = mix(col, uFog, 1.0 - exp(-max(vD - 9.0, 0.0) * uFogD));
`,Zs=`gl_FragColor = vec4(col, 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,Xi=i=>new Ct({uniforms:{...Nn,...i.uniforms},vertexShader:i.v,fragmentShader:Ev+Av+i.f,...i.p}),Vr=`varying float vD; varying vec3 vW; varying vec4 vC; attribute vec4 warna;
`,Gr="vec4 mv = viewMatrix * vec4(vW, 1.0); vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }",cf=`float det(vec3 w, float a) { vec3 n = abs(normalize(cross(dFdx(w), dFdy(w)))); vec2 p = n.y > 0.6 ? w.xz : n.x > n.z ? w.zy : w.xy; float k = texture2D(uNoise, p * 0.9).r * 0.6 + texture2D(uNoise, p * 0.23).g * 0.4; return 1.0 + (k - 0.5) * a * 0.62 * smoothstep(26.0, 5.0, vD); }
`,Un={besar:()=>Xi({v:Vr+"attribute vec2 petak; varying vec2 vU; void main() { vW = (modelMatrix * vec4(position, 1.0)).xyz; vC = warna; vU = petak;"+Gr,f:`varying float vD; varying vec3 vW; varying vec4 vC; varying vec2 vU;
`+cf+"void main() { vec3 L = texture2D(uLm, vU).rgb; vec3 col = vC.rgb * vC.rgb * L * L * 4.0 * det(vW, vC.a);"+Js+Zs+"}"}),bucu:(i={})=>Xi({v:Vr+"void main() { vW = (modelMatrix * vec4(position, 1.0)).xyz; vC = warna;"+Gr,f:`varying float vD; varying vec3 vW; varying vec4 vC;
`+cf+"void main() { vec3 col = vC.rgb * vC.rgb * 4.0 * det(vW, vC.a);"+Js+Zs+"}",p:i}),daun:()=>Xi({v:Vr+"uniform float uTime; void main() { vec3 p = (modelMatrix * vec4(position, 1.0)).xyz; float s = sin(uTime * 1.3 + p.x * 1.7 + p.z * 1.1) + sin(uTime * 2.1 + p.x * 3.1 + p.y * 2.0) * 0.5; p.xz += s * 0.012 * smoothstep(0.2, 3.0, p.y); vW = p; vC = warna;"+Gr,f:`varying float vD; varying vec3 vW; varying vec4 vC;
void main() { vec3 col = vC.rgb * vC.rgb * 4.0;`+Js+Zs+"}",p:{side:Rt}}),terang:()=>Xi({v:Vr+"void main() { vW = (modelMatrix * vec4(position, 1.0)).xyz; vC = warna;"+Gr,f:`varying float vD; varying vec3 vW; varying vec4 vC;
void main() { vec3 col = vC.rgb * vC.rgb * 16.0; col = min(col, vec3(5.0));`+Js+Zs+"}",p:{side:Rt}}),kaca:()=>Xi({v:Vr+"void main() { vW = (modelMatrix * vec4(position, 1.0)).xyz; vC = warna;"+Gr,f:`varying float vD; varying vec3 vW; varying vec4 vC;
    void main() { vec3 V = normalize(vW - cameraPosition), n = normalize(cross(dFdx(vW), dFdy(vW))); float t = vC.a * 2.55; vec3 col; float a = 1.0;
      if (t > 1.5) { vec2 p = vW.xz; vec2 g = vec2(texture2D(uNoise, p * 0.11 + uTime * 0.012).r - texture2D(uNoise, p * 0.17 - uTime * 0.016).g, texture2D(uNoise, p.yx * 0.13 + uTime * 0.014).r - texture2D(uNoise, p * 0.09 - uTime * 0.01).g); n = normalize(vec3(g.x * 0.42, 1.0, g.y * 0.42)); vec3 r = reflect(V, n); r.y = abs(r.y); float f = 0.05 + 0.95 * pow(1.0 - max(dot(-V, n), 0.0), 4.0); col = mix(vec3(0.035, 0.12, 0.14), sky(r, 1.0), clamp(f * 1.1, 0.0, 1.0)) + vec3(1.0, 0.62, 0.35) * pow(max(dot(r, uSun), 0.0), 220.0) * 6.0; }
      else { if (dot(n, V) > 0.0) n = -n; vec3 r = reflect(V, n); float f = 0.04 + 0.96 * pow(1.0 - max(dot(-V, n), 0.0), 5.0); col = sky(r, 2.0); a = t > 0.5 ? 1.0 : clamp(f * 0.85 + 0.03, 0.0, 0.75); }
      `+Js+`gl_FragColor = vec4(col, a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,p:{transparent:!0,depthWrite:!0,side:Rt}}),langit:()=>Xi({v:"varying vec3 vR; void main() { vR = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww; }",f:"varying vec3 vR; void main() { vec3 col = sky(normalize(vR), -0.5);"+Zs+"}",p:{side:Ht,depthWrite:!1}})};function Wr({map:i=null,skin:e=!0,name:t=""}={}){let n={};i&&(n.MAP=1);let s={uAmb:{value:new Me(.6,.5,.5)},uSv:{value:1},uMap:{value:i},uHit:{value:0}},r=Xi({uniforms:s,v:`#include <common>
#include <skinning_pars_vertex>
attribute vec4 warna; attribute vec2 rm; attribute vec2 petak; varying vec4 vC; varying vec2 vR, vU; varying vec3 vN, vW; varying float vD;
void main() { vC = warna; vR = rm; vU = petak;
#include <skinbase_vertex>
vec3 objectNormal = normal;
#include <skinnormal_vertex>
vN = mat3(modelMatrix) * objectNormal; vec3 transformed = position;
#include <skinning_vertex>
vW = (modelMatrix * vec4(transformed, 1.0)).xyz; vec4 mv = viewMatrix * vec4(vW, 1.0); vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }`,f:`uniform vec3 uAmb; uniform float uSv, uHit; uniform sampler2D uMap; varying vec4 vC; varying vec2 vR, vU; varying vec3 vN, vW; varying float vD;
    void main() { vec3 N = normalize(vN), V = normalize(cameraPosition - vW); vec3 al = vC.rgb; float ao = vC.a, ro = vR.x, me = vR.y, glow = 0.0;
      #ifdef MAP
        vec3 t = texture2D(uMap, vU).rgb; al = pow(t, vec3(2.2)); ao = 1.0; ro = 0.62; me = 0.0;
      #endif
      if (vC.a > 1.5) { glow = 1.0; ao = 1.0; }
      float nl = dot(N, uSun), wrap = clamp(nl * 0.8 + 0.2, 0.0, 1.0), up = N.y * 0.5 + 0.5; vec3 sun = vec3(1.0, 0.56, 0.30) * 2.25 * uSv * wrap;
      vec3 amb = uAmb * mix(vec3(0.42, 0.33, 0.31), vec3(0.96, 0.95, 1.02), up) + vec3(0.03, 0.028, 0.04); float fr = pow(1.0 - max(dot(N, V), 0.0), 4.0);
      vec3 R = reflect(-V, N); vec3 env = sky(R, 1.0 + ro * 6.0) * dot(uAmb, vec3(0.75)); vec3 H = normalize(uSun + V); float sp = pow(max(dot(N, H), 0.0), mix(160.0, 12.0, ro)) * mix(1.6, 0.12, ro) * uSv * step(0.0, nl);
      vec3 col = al * (1.0 - me) * (sun * mix(1.0, ao, 0.55) + amb * ao); vec3 F = mix(vec3(0.04), al, me); col += (F + (1.0 - F) * fr * mix(0.5, 0.12, ro)) * (env * ao + vec3(1.0, 0.62, 0.36) * sp * 3.0);
      col += mix(vec3(0.42, 0.52, 0.85), vec3(1.0, 0.6, 0.35), step(0.0, nl)) * fr * 0.16 * ao; if (glow > 0.5) col = al * 1.2; col = mix(col, vec3(1.4), uHit);
      `+Js+Zs+"}"});return Object.assign(r.defines,n),r.name=t,r}function hf(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new bt,l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=lf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let b=0;b<a[h].length;++b)p.push(a[h][b][d]);let g=lf(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function lf(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new qe(a,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,p=h.count;d<p;d++)for(let g=0;g<t;g++){let b=h.getComponent(d,g);o.setComponent(d+u,g,b)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function th(i,e){if(e===Yd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Br||e===mo){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Br)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var yo=class extends ni{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ch(t)}),this.register(function(t){return new lh(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new oh(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new rh(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new _h(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Ti.extractUrlBase(e);a=Ti.resolveURL(l,this.path)}else a=Ti.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ur(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===mf){try{a[Xe.KHR_BINARY_GLTF]=new wh(e)}catch(u){s&&s(u);return}r=JSON.parse(a[Xe.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Ph(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Xe.KHR_MATERIALS_UNLIT:a[u]=new ah;break;case Xe.KHR_DRACO_MESH_COMPRESSION:a[u]=new Sh(r,this.dracoLoader);break;case Xe.KHR_TEXTURE_TRANSFORM:a[u]=new Eh;break;case Xe.KHR_MESH_QUANTIZATION:a[u]=new Ah;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Tv(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Xe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},rh=class{constructor(e){this.parser=e,this.name=Xe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Me(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Gt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ho(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new lo(h),l.distance=u;break;case"spot":l=new co(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,ii(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},ah=class{constructor(){this.name=Xe.KHR_MATERIALS_UNLIT}getMaterialType(){return Zt}extendParams(e,t,n){let s=[];e.color=new Me(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Gt),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,yt))}return Promise.all(s)}},oh=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},ch=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Pe(o,o)}return Promise.all(r)}},lh=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},hh=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},uh=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Me(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Gt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,yt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},dh=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},fh=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Me().setRGB(o[0],o[1],o[2],Gt),Promise.all(r)}},ph=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},mh=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Me().setRGB(o[0],o[1],o[2],Gt),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,yt)),Promise.all(r)}},gh=class{constructor(e){this.parser=e,this.name=Xe.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},bh=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},xh=class{constructor(e){this.parser=e,this.name=Xe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},vh=class{constructor(e){this.parser=e,this.name=Xe.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},yh=class{constructor(e){this.parser=e,this.name=Xe.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Mh=class{constructor(e){this.name=Xe.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(p),h,u,d,s.mode,s.filter),p})})}else return null}},_h=class{constructor(e){this.name=Xe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==pn.TRIANGLES&&l.mode!==pn.TRIANGLE_STRIP&&l.mode!==pn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,p=[];for(let g of u){let b=new Se,m=new C,f=new nt,v=new C(1,1,1),y=new Za(g.geometry,g.material,d);for(let x=0;x<d;x++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&f.fromBufferAttribute(c.ROTATION,x),c.SCALE&&v.fromBufferAttribute(c.SCALE,x),y.setMatrixAt(x,b.compose(m,f,v));for(let x in c)if(x==="_COLOR_0"){let A=c[x];y.instanceColor=new Qn(A.array,A.itemSize,A.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);gt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),p.push(y)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},mf="glTF",qr=12,uf={JSON:1313821514,BIN:5130562},wh=class{constructor(e){this.name=Xe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,qr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==mf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-qr,r=new DataView(e,qr),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===uf.JSON){let l=new Uint8Array(e,qr+a,o);this.content=n.decode(l)}else if(c===uf.BIN){let l=qr+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Sh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Xe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=Rh[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Rh[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],p=Qs[d.componentType];l[u]=p.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(p){for(let g in p.attributes){let b=p.attributes[g],m=c[g];m!==void 0&&(b.normalized=m)}u(p)},o,l,Gt,d)})})}},Eh=class{constructor(){this.name=Xe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Ah=class{constructor(){this.name=Xe.KHR_MESH_QUANTIZATION}},Mo=class extends Si{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(n-t)/h,d=u*u,p=d*u,g=e*l,b=g-l,m=-2*p+3*d,f=p-d,v=1-m,y=f-d+u;for(let x=0;x!==o;x++){let A=a[b+x+o],T=a[b+x+c]*h,R=a[g+x+o],I=a[g+x]*h;r[x]=v*A+y*T+m*R+f*I}return r}},Rv=new nt,Th=class extends Mo{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Rv.fromArray(r).normalize().toArray(r),r}},pn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Qs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},df={9728:Vt,9729:Ut,9984:Hl,9985:_r,9986:Ss,9987:Kt},ff={33071:jn,33648:Ar,10497:Ln},nh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Rh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ri={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Cv={CUBICSPLINE:void 0,LINEAR:ks,STEP:Us},ih={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Pv(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new qs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:cn})),i.DefaultMaterial}function ji(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ii(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Iv(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function Lv(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Dv(i){let e,t=i.extensions&&i.extensions[Xe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+sh(t.attributes):e=i.indices+":"+sh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+sh(i.targets[n]);return e}function sh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ch(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Nv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Uv=new Se,Ph=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Tv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new oo(this.options.manager):this.textureLoader=new fo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ur(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return ji(r,o,s),ii(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Xe.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Ti.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=nh[s.type],o=Qs[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new qe(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=nh[s.type],l=Qs[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,b,m;if(p&&p!==u){let f=Math.floor(d/p),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+f+":"+s.count,y=t.cache.get(v);y||(b=new l(o,f*p,s.count*p/h),y=new Mi(b,p/h),t.cache.add(v,y)),m=new Zn(y,c,d%p/h,g)}else o===null?b=new l(s.count*c):b=new l(o,d,s.count*c),m=new qe(b,c,g);if(s.sparse!==void 0){let f=nh.SCALAR,v=Qs[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,A=new v(a[1],y,s.sparse.count*f),T=new l(a[2],x,s.sparse.count*c);o!==null&&(m=new qe(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let R=0,I=A.length;R<I;R++){let w=A[R];if(m.setX(w,T[R*c]),c>=2&&m.setY(w,T[R*c+1]),c>=3&&m.setZ(w,T[R*c+2]),c>=4&&m.setW(w,T[R*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=df[d.magFilter]||Ut,h.minFilter=df[d.minFilter]||Kt,h.wrapS=ff[d.wrapS]||Ln,h.wrapT=ff[d.wrapT]||Ln,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Vt&&h.minFilter!==Ut,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,p){let g=d;t.isImageBitmapLoader===!0&&(g=function(b){let m=new wt(b);m.needsUpdate=!0,d(m)}),t.load(Ti.resolveURL(u,r.path),g,void 0,p)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),ii(u,a),u.userData.mimeType=a.mimeType||Nv(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Xe.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Xe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[Xe.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Dr,Jt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Lr,Jt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return qs}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[Xe.KHR_MATERIALS_UNLIT]){let u=s[Xe.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Me(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Gt),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,yt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Rt);let h=r.alphaMode||ih.OPAQUE;if(h===ih.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===ih.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Zt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Pe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Zt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Zt){let u=r.emissiveFactor;o.emissive=new Me().setRGB(u[0],u[1],u[2],Gt)}return r.emissiveTexture!==void 0&&a!==Zt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,yt)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),ii(u,r),t.associations.set(u,{materials:e}),r.extensions&&ji(s,u,r),u})}createUniqueName(e){let t=dt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Xe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return pf(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=Dv(l),u=s[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[Xe.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=pf(new bt,l,t),s[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?Pv(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let p=0,g=h.length;p<g;p++){let b=h[p],m=a[p],f,v=l[p];if(m.mode===pn.TRIANGLES||m.mode===pn.TRIANGLE_STRIP||m.mode===pn.TRIANGLE_FAN||m.mode===void 0)f=r.isSkinnedMesh===!0?new _i(b,v):new Qe(b,v),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),m.mode===pn.TRIANGLE_STRIP?f.geometry=th(f.geometry,mo):m.mode===pn.TRIANGLE_FAN&&(f.geometry=th(f.geometry,Br));else if(m.mode===pn.LINES)f=new eo(b,v);else if(m.mode===pn.LINE_STRIP)f=new Vs(b,v);else if(m.mode===pn.LINE_LOOP)f=new to(b,v);else if(m.mode===pn.POINTS)f=new Gs(b,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&Lv(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),ii(f,r),m.extensions&&ji(s,f,m),t.assignFinalMaterial(f),u.push(f)}for(let p=0,g=u.length;p<g;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&ji(s,u[0],r),u[0];let d=new ft;r.extensions&&ji(s,d,r),t.associations.set(d,{meshes:e});for(let p=0,g=u.length;p<g;p++)d.add(u[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Tt(St.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Wi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ii(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new Se;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new wi(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let p=s.channels[u],g=s.samplers[p.sampler],b=p.target,m=b.node,f=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",f)),c.push(this.getDependency("accessor",v)),l.push(g),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],g=u[2],b=u[3],m=u[4],f=[];for(let v=0,y=d.length;v<y;v++){let x=d[v],A=p[v],T=g[v],R=b[v],I=m[v];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let w=n._createAnimationTracks(x,A,T,R,I);if(w)for(let _=0;_<w.length;_++)f.push(w[_])}return new ao(r,void 0,f)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,Uv)});for(let p=0,g=u.length;p<g;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Ir:l.length>1?h=new ft:l.length===1?h=l[0]:h=new gt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),ii(h,r),r.extensions&&ji(n,h,r),r.matrix!==void 0){let u=new Se;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new ft;n.name&&(r.name=s.createUniqueName(n.name)),ii(r,n),n.extensions&&ji(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,p]of s.associations)(d instanceof Jt||d instanceof wt)&&u.set(d,p);return h.traverse(d=>{let p=s.associations.get(d);p!=null&&u.set(d,p)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];Ri[r.path]===Ri.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(Ri[r.path]){case Ri.weights:l=$n;break;case Ri.rotation:l=ei;break;case Ri.position:case Ri.scale:l=ti;break;default:n.itemSize===1?l=$n:l=ti;break}let h=s.interpolation!==void 0?Cv[s.interpolation]:ks,u=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){let g=new l(c[d]+"."+Ri[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ch(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ei?Th:Mo;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function kv(i,e,t){let n=e.attributes,s=new hn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new C(c[0],c[1],c[2]),new C(l[0],l[1],l[2])),o.normalized){let h=Ch(Qs[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new C,c=new C;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){let b=Ch(Qs[d.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new nn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function pf(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Rh[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return Ye.workingColorSpace!==Gt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ye.workingColorSpace}" not supported.`),ii(i,e),kv(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Iv(i,e.targets,t):i})}var Fv={putih:[.42,0],merah:[.4,0],biru:[.4,0],kuning:[.42,0],gelap:[.62,.25],sendi:[.34,1],logam:[.27,1],laras:[.3,.85],nila:[.25,.7],kaca:[.1,0],visor:[.6,0]},gf=()=>Object.fromEntries(Object.entries(Fv).map(([i,[e,t]])=>[i,()=>{let n=new Zt({color:i==="visor"?"#0c0e13":"#fff"});return n.name=i,n.roughness=e,n.metalness=t,n}])),bf=()=>{};var{clamp:ct,lerp:er,damp:xf}=St,Xr=(i,e)=>i+Math.random()*(e-i),Yi={x:5.5,y:.9},vf={x:0,y:-1.75},$s={x:9.2,y:-2.3},Ov=`
  varying vec2 vUv; varying float vEdge; varying vec3 vN, vV;
  uniform vec4 uEL, uEL2, uER, uER2, uM, uM2, uCL, uCR, uTouch; uniform vec4 uFx1, uFx2; uniform vec3 uBend, uDig; uniform vec2 uLid; uniform float uSkew; uniform vec2 uCa, uShp; uniform float uPic; uniform float uGain, uBoot, uTime, uZ;
  const vec2 RES = vec2(300.0, 150.0);
  const vec3 CORE = vec3(0.40, 1.0, 0.92), EDGE = vec3(0.09, 0.80, 0.78), GLOW = vec3(0.014, 0.60, 0.66), PINK = vec3(1.0, 0.27, 0.38), TEAR = vec3(0.16, 0.62, 1.0), BEZEL = vec3(0.0055, 0.0065, 0.0085);
  float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  float smax(float a, float b, float k) { float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0); return mix(b, a, h) + k * h * (1.0 - h); }
  float ell(vec2 p, vec2 r) { float a = length(p / r), b = length(p / (r * r)); return a < 1e-3 ? -min(r.x, r.y) : a * (a - 1.0) / b; }
  float seg(vec2 p, vec2 a, vec2 b) { vec2 q = p - a, d = b - a; return length(q - d * clamp(dot(q, d) / dot(d, d), 0.0, 1.0)); }
  float dot2(vec2 v) { return dot(v, v); }
  float heart(vec2 p, float s) { p = p / s + vec2(0.0, 0.58); p.x = abs(p.x);
    if (p.y + p.x > 1.0) return (sqrt(dot2(p - vec2(0.25, 0.75))) - 0.35355) * s;
    return sqrt(min(dot2(p - vec2(0.0, 1.0)), dot2(p - 0.5 * max(p.x + p.y, 0.0)))) * sign(p.x - p.y) * s; }
  float star5(vec2 p, float r) { const vec2 k1 = vec2(0.809016994, -0.587785252), k2 = vec2(-0.809016994, -0.587785252); p.x = abs(p.x); p -= 2.0 * max(dot(k1, p), 0.0) * k1; p -= 2.0 * max(dot(k2, p), 0.0) * k2; p.x = abs(p.x); p.y -= r;
    vec2 ba = 0.52 * vec2(-k1.y, k1.x) - vec2(0.0, 1.0); float h = clamp(dot(p, ba) / dot(ba, ba), 0.0, r); return length(p - ba * h) * sign(p.y * ba.x - p.x * ba.y); }
  float rbox(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
  float drop(vec2 p, float s) { p /= s; p.x = abs(p.x); float r = 0.72, h = 1.5; p.y += 0.45; float b = r / h, a = sqrt(1.0 - b * b), k = dot(p, vec2(-b, a)); return (k < 0.0 ? length(p) - r : k > a * h ? length(p - vec2(0.0, h)) : dot(p, vec2(a, b)) - r) * s - 0.05; } // round bottom, tapering to a point
  // eye symbols: 1 heart, 2 star, 3 squeezed, 4 cross, 5 spiral, 6 shades. s = size, d = +1 on screen right
  float symbol(float id, vec2 p, float s, float d) {
    if (id < 1.5) return heart(p, 1.87 * s);
    if (id < 2.5) { float a = sin(uTime * 2.6) * 0.16 * d, c = cos(a), q = sin(a); return star5(mat2(c, q, -q, c) * p, s) - 0.30; }
    if (id < 3.5) { vec2 q = vec2(p.x * d, abs(p.y)); return seg(q, vec2(0.80 * s, 0.74 * s), vec2(-0.72 * s, 0.0)) - 0.40; }
    if (id < 4.5) { vec2 q = abs(p); return seg(q, vec2(0.0), vec2(0.74 * s)) - 0.42; }
    if (id < 5.5) { float r = length(p), v = fract(r / 1.18 - atan(p.y, p.x) / 6.28318 * d - uTime * 0.9); return max((abs(v - 0.5) - 0.23) * 1.18, r - s); }
    vec2 q = p - vec2(0.0, 0.15); float b = rbox(q, vec2(3.75, 1.9), q.y < 0.0 ? 1.5 : 0.35), g = q.x - q.y * 0.75; g = min(abs(g + 1.55) - 0.30, abs(g + 0.65) - 0.12); return max(b, -max(g, rbox(q, vec2(3.1, 1.3), 0.9))); }
  // a = centre, radii; b = lower lid, upper lid, lid slope, heart
  float eye(vec2 p, vec4 a, vec4 b, float bend, float id, float side, float lid) {
    p -= a.xy; vec2 r = a.zw; vec2 h = p; p.y -= bend * (min(p.x * p.x / (r.x * r.x), 1.3) - 0.4);
    float d = mix(ell(p, r), length(vec2(max(abs(p.x) - r.x + 0.24, 0.0), p.y)) - 0.24, smoothstep(0.95, 0.4, r.y)); // shut = a soft line
    d = smax(d, -ell(p + vec2(0.0, r.y * mix(2.8, 0.44, b.x)), r * vec2(1.10, 1.0)), 0.3);
    d = smax(d, (p.y - r.y * (1.16 - 2.16 * b.y) - b.z * p.x) / sqrt(1.0 + b.z * b.z), 0.62);
    if (b.w < 0.5) return d;
    float q = max(1.0 - lid, 0.10); d = length(vec2(max(abs(h.x) - r.x + 0.24, 0.0), h.y)) - 0.24; // a symbol opens and shuts like an eye: flat line first, then its full height
    return mix(symbol(id, vec2(h.x, h.y / q), r.x, side), d, smoothstep(0.72, 0.96, lid)); }
  // a = centre, half width, curve; b = jaw drop, wave, round "o", lip thickness. uSkew lifts one corner
  float lip(float t, vec4 a, vec4 b) { return a.w * (t * t - 0.5) + uSkew * t + b.y * sin(t * 4.712); }
  float mouth(vec2 p, vec4 a, vec4 b) {
    p -= a.xy; float w = a.z, d = 9.0; if (abs(p.x) > w + 4.5 || abs(p.y) > 6.0) return 9.0; // too far away to matter: stays true black
    if (b.z < 0.5) { vec2 q = vec2(-w, lip(-1.0, a, b)); for (int i = 1; i <= 12; i++) { float t = float(i) / 6.0 - 1.0; vec2 n = vec2(t * w, lip(t, a, b)); d = min(d, seg(p, q, n)); q = n; } d -= b.w; // one stroke, the same thickness all along
      if (b.x > 0.02) d = min(d, smax(ell(p - vec2(0.0, 0.5 * a.w), vec2(w + b.w * 0.6, b.x + max(a.w, 0.0) + b.w)), p.y - lip(clamp(p.x / w, -1.0, 1.0), a, b) - b.w * 0.9, 0.1)); // jaw drops as half an ellipse
      return d; }
    return abs(ell(p + vec2(0.0, b.x * 0.2), vec2(w, max(b.x * 0.62, 0.16)))) - b.w * 1.05; }
  float zed(vec2 p, float s) { p /= s; return (min(min(seg(p, vec2(-1, 1), vec2(1, 1)), seg(p, vec2(1, 1), vec2(-1, -1))), seg(p, vec2(-1, -1), vec2(1, -1))) - 0.26) * s; }
  float sevenSeg(vec2 p, float n) { float d = 9.0; const float w = 1.45, h = 2.75; // every digit is centred on the panel
    if (n < 1.5) return min(min(seg(p, vec2(0.0, h), vec2(0.0, -h)), seg(p, vec2(-1.1, -h), vec2(1.1, -h))), seg(p, vec2(0.0, h), vec2(-1.1, h - 1.05))) - 0.46;
    bool two = n > 1.5 && n < 2.5, three = n > 2.5;
    d = min(d, seg(p, vec2(w, h), vec2(w, 0.0))); if (!two) d = min(d, seg(p, vec2(w, 0.0), vec2(w, -h))); if (two || three) d = min(d, min(min(seg(p, vec2(-w, h), vec2(w, h)), seg(p, vec2(-w, 0.0), vec2(w, 0.0))), seg(p, vec2(-w, -h), vec2(w, -h)))); if (two) d = min(d, seg(p, vec2(-w, 0.0), vec2(-w, -h)));
    return d - 0.46; }
  vec3 scene(vec2 p, float aa) {
    vec3 c = vec3(0.0); float hot1 = max(uEL2.w * step(uShp.x, 1.5), uER2.w * step(uShp.y, 1.5));
    c += PINK * uCa.x * (1.0 - smoothstep(0.66, 1.10, length((p - uCL.xy) / uCL.zw))) + PINK * uCa.y * (1.0 - smoothstep(0.66, 1.10, length((p - uCR.xy) / uCR.zw)));
    float dl = eye(p, uEL, uEL2, uBend.x, uShp.x, 1.0, uLid.x), dr = eye(p, uER, uER2, uBend.y, uShp.y, -1.0, uLid.y), de = min(dl, dr), dm = mouth(p, uM, uM2);
    if (uShp.x > 5.5 && uEL2.w > 0.5 && uLid.x < 0.6) de = min(de, seg(p, uER.xy + vec2(3.0, 1.2), uEL.xy + vec2(-3.0, 1.2)) - 0.34); // bridge of the shades
    float ce = 1.0 - smoothstep(-aa, aa, de), cm = 1.0 - smoothstep(-aa, aa, dm);
    float arc = max(uEL2.x, uER2.x), thin = smoothstep(0.3, 1.4, min(uEL.w, uER.w));
    c += mix(GLOW, vec3(0.75, 0.10, 0.20), hot1) * (0.17 * (1.0 - 0.55 * arc) * mix(0.45, 1.0, thin) * exp(-(max(de, 0.0) + arc * 1.3 * max(0.0, max(uEL.y, uER.y) + 0.2 - p.y)) * mix(1.5, 2.2, max(arc, 1.0 - thin))) + 0.07 * exp(-max(dm, 0.0) * 2.4));
    vec3 hot = mix(CORE, PINK * vec3(1.0, 0.75, 0.85), hot1);
    c = mix(c, mix(mix(EDGE, hot, hot1), hot, smoothstep(0.0, 1.0, -de)) * (1.2 + 0.03 * p.y), ce);
    c = mix(c, CORE * 1.08, cm);
    if (uZ > 0.01) for (int i = 0; i < 3; i++) { float a = fract(uTime * 0.22 + float(i) / 3.0); vec2 q = p - vec2(8.6 + a * 2.6 + sin(a * 9.0) * 0.35, 1.0 + a * 3.4); c += EDGE * uZ * sin(a * 3.1416) * 0.8 * (1.0 - smoothstep(-aa, aa, zed(q, 0.32 + a * 0.38))); }
    if (uFx2.w > 0.01) { vec2 q = p - vec2(uM.x + 0.42, uM.y - 0.70 - 0.14 * sin(uTime * 5.0)); float d = max(ell(q, vec2(0.86, 1.28) * uFx2.w), q.y - 0.55); c = mix(c, PINK * (1.05 - 0.35 * (1.0 - smoothstep(0.03, 0.12, abs(q.x) + max(q.y + 0.1, 0.0)))), 1.0 - smoothstep(-aa, aa, d)); } // tongue
    if (uFx1.x > 0.01) for (int i = 0; i < 4; i++) { float s = i < 2 ? 1.0 : -1.0, a = fract(uTime * 0.62 + float(i) * 0.5 + (s > 0.0 ? 0.0 : 0.25)); vec2 e = s > 0.0 ? uEL.xy : uER.xy; e += vec2(s * 0.75, -(s > 0.0 ? uEL.w : uER.w) * 0.72 - a * a * 5.4); float d = drop(p - e, 0.62 * smoothstep(0.0, 0.18, a) * uFx1.x + 0.01); c = mix(c, TEAR * 1.05, (1.0 - smoothstep(-aa, aa, d)) * (1.0 - smoothstep(0.85, 1.0, a))); }
    if (uFx1.y > 0.01) { float a = fract(uTime * 0.38); float d = drop(p - vec2(-9.1, 3.1 - a * a * 2.6), 0.85 * smoothstep(0.0, 0.2, a) * uFx1.y + 0.01); c = mix(c, TEAR, (1.0 - smoothstep(-aa, aa, d)) * (1.0 - smoothstep(0.8, 1.0, a))); }
    if (uFx1.z > 0.01) for (int i = 0; i < 4; i++) { float s = i < 2 ? 1.0 : -1.0, a = fract(uTime * 0.36 + float(i) * 0.29); vec2 q = p - vec2(s * (8.5 + a * 1.5) + sin(a * 8.0 + float(i)) * 0.35, -0.4 + a * 4.4); q /= 0.95; float d = min(min(ell(q - vec2(-0.18, -0.62), vec2(0.40, 0.31)), seg(q, vec2(0.16, -0.58), vec2(0.16, 0.72)) - 0.10), seg(q, vec2(0.16, 0.72), vec2(0.66, 0.34)) - 0.13); c = mix(c, mix(CORE, PINK, step(1.5, mod(float(i), 3.0))), (1.0 - smoothstep(-aa, aa, d)) * sin(a * 3.1416) * uFx1.z); }
    if (uFx1.w > 0.01) for (int i = 0; i < 3; i++) { float k = sin(uTime * 5.2 - float(i) * 0.95); float d = length(p - vec2(7.5 + float(i) * 1.35, 3.0 + 0.25 * max(k, 0.0))) - 0.40; c = mix(c, CORE * (0.40 + 0.65 * max(k, 0.0)), (1.0 - smoothstep(-aa, aa, d)) * uFx1.w); }
    if (uFx2.x > 0.01) for (int i = 0; i < 3; i++) { float a = fract(uTime * 0.36 + float(i) / 3.0); vec2 q = p - vec2(uM.x + 0.5 + sin(a * 6.0 + float(i) * 2.1) * 1.1, uM.y + 0.5 + a * 5.4); float d = heart(q, 1.75 * smoothstep(0.0, 0.25, a) * uFx2.x + 0.01); c = mix(c, PINK * 1.1, (1.0 - smoothstep(-aa, aa, d)) * (1.0 - smoothstep(0.75, 1.0, a))); }
    if (uFx2.y > 0.01) for (int i = 0; i < 5; i++) { float k = float(i); vec2 q = abs(p - (i == 0 ? vec2(-9.4, 3.0) : i == 1 ? vec2(0.0, 3.4) : i == 2 ? vec2(9.5, 2.8) : i == 3 ? vec2(-2.6, -3.2) : vec2(2.9, -3.5))); float s = 1.35 * max(0.0, sin(uTime * 3.4 + k * 2.2)) * uFx2.y; c += CORE * (1.0 - smoothstep(0.80, 1.0, (sqrt(q.x) + sqrt(q.y)) / sqrt(s + 0.001))) * step(0.05, s); }
    if (uDig.y > 0.01) { c *= 1.0 - uDig.y; float d = sevenSeg(p - vec2(0.0, -0.2), uDig.x) , e = max(d, 0.0); vec2 q = abs(p - vec2(0.0, -0.2)); float b = min(seg(q, vec2(8.6, 3.1), vec2(6.9, 3.1)), seg(q, vec2(8.6, 3.1), vec2(8.6, 1.6))) - 0.17; // viewfinder countdown
      c += uDig.y * (GLOW * 0.16 * exp(-e * 1.4) + CORE * uDig.z * (1.0 - smoothstep(-aa, aa, d)) + CORE * 0.8 * (1.0 - smoothstep(-aa, aa, b)) + PINK * vec3(1.0, 0.45, 0.4) * step(0.5, fract(uTime * 1.5)) * (1.0 - smoothstep(-aa, aa, length(p - vec2(-7.4, 2.1)) - 0.36))); }
    return c * uGain; }
  void main() {
    vec2 g = vUv * RES, cell = floor(g), f = g - cell; float fp = max(fwidth(g.x), fwidth(g.y));
    vec2 p = vec2((vUv.x - 0.5) * 30.0, (1.0 - vUv.y) * 15.0 - 7.5), pc = vec2(((cell.x + 0.5) / RES.x - 0.5) * 30.0, (1.0 - (cell.y + 0.5) / RES.y) * 15.0 - 7.5);
    if (uFx2.z > 0.01) { float tk = floor(uTime * 13.0), row = floor(p.y * 1.5), n = hash(vec2(row, tk)); float o = n > 0.70 ? (hash(vec2(row + 9.0, tk)) - 0.5) * 6.5 * uFx2.z : 0.0; p.x += o; pc.x += floor(o * 10.0) / 10.0; } // torn rows
    float far = smoothstep(0.34, 0.72, fp); // 0 = close enough to see single pixels
    vec3 col = far > 0.0 ? scene(p, max(fp * 0.075, 0.02)) : vec3(0.0);
    if (far < 1.0) {
      vec3 px = scene(pc, 0.075); vec2 e = smoothstep(vec2(0.0), vec2(0.20), f) * smoothstep(vec2(0.0), vec2(0.20), 1.0 - f);
      vec3 sub = vec3(exp(-pow((f.x - 0.20) / 0.20, 2.0)), exp(-pow((f.x - 0.5) / 0.20, 2.0)), exp(-pow((f.x - 0.80) / 0.20, 2.0)));
      px *= mix(vec3(1.0), 0.62 + 0.80 * sub, 0.55) * mix(0.52, 1.14, e.x * e.y); px += vec3(0.0010, 0.0016, 0.0019) * e.x * e.y; // diodes, and the faint matrix
      col = mix(px, col, far); }
    float r = length(p - uTouch.xy), age = uTouch.z;
    col += vec3(0.02, 0.24, 0.26) * (exp(-pow((r - age * 10.0) / 0.45, 2.0)) * exp(-age * 4.0) + 0.8 * uTouch.w * exp(-r * r * 0.9)); // finger on the glass
    if (uFx2.z > 0.01) { float tk = floor(uTime * 24.0); col += EDGE * uFx2.z * 0.7 * step(0.985, hash(cell + tk * 3.7)); col *= 1.0 - 0.45 * uFx2.z * step(0.82, hash(vec2(tk, 4.0))); }
    col *= step(hash(cell), uBoot * 1.05); float scan = mix(8.0, -8.0, uBoot); col += CORE * 0.9 * exp(-pow((p.y - scan) * 2.6, 2.0)) * step(uBoot, 0.995) * step(0.004, uBoot);
    float nv = abs(dot(normalize(vN), normalize(vV))); col *= mix(vec3(0.74, 0.95, 1.05), vec3(1.0), smoothstep(0.12, 0.75, nv)); // OLED tint shift off-axis
    col = mix(BEZEL, col * smoothstep(0.0034, 0.0052, vEdge), smoothstep(0.0026, 0.0031, vEdge));
    if (uPic > 0.5) { gl_FragColor = vec4(pow(min(col / (1.0 + 0.12 * col), vec3(1.0)), vec3(0.4545)) + (hash(gl_FragCoord.xy) - 0.5) / 255.0, 1.0); return; }
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,Bv=`attribute float edge; varying vec2 vUv; varying float vEdge; varying vec3 vN, vV;
  void main() { vUv = uv; vEdge = edge; vec4 v = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vV = -v.xyz; gl_Position = projectionMatrix * v; }`,zv={rx:1.8,ry:2.7,low:0,top:0,sl:0,sh:0,shut:0,mx:0,mw:1.25,mc:.5,mo:0,ms:0,mk:0,mr:0,mt:.2,ca:.8,cs:1,cy:0,gain:1,gx:0,gy:0,z:0,tears:0,sweat:0,notes:0,dots:0,hearts:0,spark:0,glitch:0,tongue:0,shake:0,bob:0},Hv=["tears","sweat","notes","dots","hearts","spark","glitch","tongue","shake","bob"],Lh={calm:{},happy:{rx:2.15,ry:2.3,low:1,mw:1.55,mc:.34,mo:1.2,ca:1,cs:1.12,cy:.35},wow:{rx:2,ry:3,mw:.78,mc:0,mo:1.55,mr:1,ca:.6,cs:.92,cy:-.15},puzzled:{R:{ry:2.3,top:.16},L:{ry:2.9,rx:1.88},mw:1.35,mc:0,ms:.2,ca:.6},wink:{L:{rx:2.1,ry:2.2,low:1},mw:1.4,mc:.58,mk:.08,ca:1.05,cs:1.1,cy:.2},love:{sh:1,rx:2.35,ry:2.35,mw:1.45,mc:.36,mo:1.05,ca:1.35,cs:1.25,cy:.25},shy:{rx:1.7,ry:2.2,low:.22,mw:.95,mc:.12,ms:.13,ca:1.6,cs:1.38,cy:.1,gx:.5,gy:-.6},sad:{ry:2.5,top:.2,sl:-.34,mw:1.15,mc:-.5,ca:.45,cs:.9,cy:-.2,gy:-.5},angry:{ry:2.45,rx:1.95,top:.27,sl:.48,mw:1.1,mc:-.34,ca:1.35,cs:1.3,cy:.05},sleepy:{ry:2.35,top:.52,mw:.85,mc:.14,ca:.6,gy:-.3,gain:.8},sleep:{shut:1,rx:2,mw:.42,mc:0,mo:.6,mr:1,mt:.17,ca:.55,gy:-.45,gain:.42,z:1},silly:{rx:1.9,ry:2.6,mw:1.45,mc:0,ms:.22,ca:.8},laugh:{sh:3,rx:2.3,ry:1.9,mw:1.75,mc:.3,mo:1.6,ca:1.15,cs:1.2,cy:.35,bob:1},cry:{rx:1.75,ry:2.4,top:.18,sl:-.4,mw:1.25,mc:-.5,ms:.05,ca:.8,cy:-.1,gy:.05,tears:1,shake:.35},star:{sh:2,rx:2.75,ry:2.7,mw:1.5,mc:.3,mo:1.3,ca:1.1,cs:1.1,cy:.1,spark:1},sing:{rx:2.1,ry:2.3,low:1,mw:.74,mc:0,mo:1.2,mr:1,ca:1,cy:.25,notes:1},think:{R:{ry:2.4,top:.13},L:{ry:2.65},gx:-.55,gy:.6,mx:-.2,mw:.85,mc:-.14,ca:.6,dots:1},cool:{sh:6,rx:2.4,ry:2.2,mx:.15,mw:1.3,mc:.3,mk:.17,ca:.45,cy:-.5},scared:{rx:1.45,ry:2.05,mw:1.65,mc:-.12,ms:.22,ca:.25,cs:.85,gain:.92,shake:1},nervous:{rx:1.65,ry:2.35,gx:.55,gy:.05,mw:1.4,mc:.14,ms:.15,ca:1,sweat:1,shake:.15},bored:{ry:2.4,top:.52,gx:.5,gy:-.05,mw:1,mc:0,ca:.4},smug:{ry:2.35,top:.4,low:.1,sl:.1,mx:.2,mw:1.3,mc:.32,mk:.2,ca:.85,cs:1.05,gx:.15},cheeky:{L:{rx:2.1,ry:2.2,low:1},mw:1.45,mc:.42,ca:1.15,cs:1.12,cy:.2,tongue:1},dizzy:{sh:5,rx:2.6,ry:2.6,mw:1.4,mc:0,ms:.22,ca:.6,cy:-.2},kiss:{L:{rx:2.1,ry:2.2,low:1},mw:.42,mc:0,mo:.7,mr:1,mt:.22,ca:1.3,cs:1.2,cy:.1,hearts:1},determined:{rx:2,ry:2.6,top:.2,sl:.3,mw:1.3,mc:.34,ca:.8,gain:1.1},relieved:{shut:1,rx:2.1,mw:1.25,mc:.5,ca:1.05,cs:1.08},glitch:{sh:4,rx:2.3,ry:2.2,mw:1.35,mc:0,ms:.2,ca:.45,glitch:1}},_o=(i,e)=>({...zv,...Lh[i],...Lh[i]?.[e]??{}}),jr={r:15,turn:.108,up:.75,down:.9},Ih=(i,e)=>{let t=Math.asin(i/jr.r);return[jr.r*Math.sin(t+e),Math.cos(t+e)/Math.cos(t)]},wo=[[0,-4.8],[2,-5.4],[5.2,-6.4],[9.2,-6.2],[10,-4.5],[10.8,-3.8],[11.6,-3.1],[12.4,-2.6],[13.2,-1.5],[14,-.4]],Vv=i=>{i=Math.abs(i);for(let e=1;e<wo.length;e++)if(i<wo[e][0]){let[t,n]=[wo[e-1],wo[e]];return er(t[1],n[1],(i-t[0])/(n[0]-t[0]))}return 0},Gv=i=>(i=ct(i,0,1),i*i*(3-2*i)),Wv=.075,qv=.16,Dh=class{constructor(e=0){this.x=e,this.v=0}to(e,t,n,s){let r=t*6.283;return this.v+=(r*r*(e-this.x)-2*n*r*this.v)*s,this.x+=this.v*s,this.x}},So=class{constructor(e,t,n=!1){let s=e.geometry,r=s.attributes.position,a=s.index,o=r.count;s.computeVertexNormals();let c=new Map;for(let p=0;p<a.count;p+=3)for(let g=0;g<3;g++){let b=a.getX(p+g),m=a.getX(p+(g+1)%3),f=b<m?b*o+m:m*o+b;c.set(f,(c.get(f)??0)+1)}let l=new Set;for(let[p,g]of c)g===1&&(l.add(Math.floor(p/o)),l.add(p%o));let h=n?[]:[...l],u=new Float32Array(o).fill(1);for(let p=0;p<o&&!n;p++){let g=9,b=r.getX(p),m=r.getY(p),f=r.getZ(p);for(let v of h)g=Math.min(g,(r.getX(v)-b)**2+(r.getY(v)-m)**2+(r.getZ(v)-f)**2);u[p]=Math.sqrt(g)*t}s.setAttribute("edge",new qe(u,1));let d=()=>({value:new We});this.u={uEL:d(),uEL2:d(),uER:d(),uER2:d(),uM:d(),uM2:d(),uCL:d(),uCR:d(),uTouch:{value:new We(0,0,9,0)},uFx1:d(),uFx2:d(),uShp:{value:new Pe},uLid:{value:new Pe},uSkew:{value:0},uDig:{value:new C},uBend:{value:new C},uCa:{value:new Pe},uGain:{value:1},uPic:{value:n?1:0},uBoot:{value:0},uTime:{value:0},uZ:{value:0}},e.material=new Ct({uniforms:this.u,vertexShader:Bv,fragmentShader:Ov,side:cn}),this.mesh=e,this.spill={uSpillP:{value:[0,1,2,3].map(()=>new C)},uSpillC:{value:[0,1,2,3].map(()=>new C)}},this.s={},this.pose="calm",this.lid=0,this.dir=0,this.wait=0,this.again=0,this.swap=!1,this.cl={L:0,R:0},this.nextBlink=2.4,this.smile=0,this.nextSmile=6,this.syl={t:0,end:0,a:0,n:0},this.voice=0,this.digit=0,this.t=0,this.talkEnd=-1,this.blush=0,this.cross=0,this.point=null,this.touch=null,this.react=null,this.pokes=[],this.boot=0,this.pos={eyeL:[Yi.x,Yi.y],eyeR:[-Yi.x,Yi.y],cheekL:[$s.x,$s.y],cheekR:[-$s.x,$s.y],mouth:[0,vf.y]}}spr(e,t,n,s,r){return(this.s[e]??=new Dh(t)).to(t,n,s,r)}uv(e){return{x:(e.x-.5)*30,y:(1-e.y)*15-7.5}}blink(e=0){this.again=Math.max(this.again,e),this.dir<1&&(this.dir=1,this.wait=0)}talk(e){this.talkEnd=Math.max(this.talkEnd,this.t+e)}feel(e,t){this.react={mood:e,end:this.t+t}}settle(e){this.s={},this.pose=e,this.lid=this.dir=this.again=this.voice=0,this.cl={L:0,R:0},this.swap=!1}lids(e,t){e!==this.pose&&(this.swap=!0,this.dir<1&&(this.dir=1,this.wait=0)),this.dir===1?(this.lid=Math.min(1,this.lid+t/Wv),this.lid===1&&(!this.swap||Math.min(this.cl.L,this.cl.R)>.97)&&(this.dir=2,this.wait=.028,this.enter(e))):this.dir===2?(this.wait-=t,this.wait<=0&&(!this.swap||Math.min(this.cl.L,this.cl.R)>.97)&&(this.enter(e),this.dir=-1)):this.dir===-1?(this.lid-=t/qv,this.lid<=0&&(this.lid=0,this.swap=!1,this.dir=0,this.again>0&&(this.again--,this.dir=-2,this.wait=.09))):this.dir===-2&&(this.wait-=t,this.wait<=0&&(this.dir=1))}enter(e){if(e===this.pose)return;this.pose=e;for(let n of["L","R"]){let s=_o(e,n),r=this.s;for(let[a,o]of[["ry",s.shut?.27:s.ry],["l",s.low],["t",s.top],["s",s.sl*(n==="L"?1:-1)]])r["e"+n+a]&&Object.assign(r["e"+n+a],{x:o,v:a==="ry"&&!s.shut?5:0})}let t=_o(e,"L");this.s.mmo&&Object.assign(this.s.mmo,{x:t.mo,v:0})}zone(e){let t="glass",n=1;for(let[s,r]of[["eyeL",3],["eyeR",3],["cheekL",2.6],["cheekR",2.6],["mouth",2.1]]){let a=this.pos[s],o=Math.hypot((e.x-a[0])/r,(e.y-a[1])/(s==="mouth"?1.5:s[0]==="e"?3.1:2));o<n&&(n=o,t=s)}return t}press(e){let t=this.zone(e);return this.touch={zone:t,x:e.x,y:e.y,x0:e.x,y0:e.y,path:0,t:this.t},this.u.uTouch.value.set(e.x,e.y,0,1),this.react?.mood==="angry"?"sulking":(this.pokes=this.pokes.filter(n=>this.t-n<4),this.pokes.push(this.t),this.pokes.length>=7?(this.pokes=[],this.feel("angry",3),this.blush=1,"enough"):(t.startsWith("cheek")&&(this.blush=Math.min(1.2,this.blush+.5)),t))}drag(e){let t=this.touch;if(t&&(t.path+=Math.hypot(e.x-t.x,e.y-t.y),t.x=e.x,t.y=e.y,this.u.uTouch.value.x=e.x,this.u.uTouch.value.y=e.y,t.path>22&&t.zone!=="mouth"))return t.path=8,this.feel("love",1.8),this.blush=Math.min(1.2,this.blush+.3),"petting"}release(){let e=this.touch;e&&(this.touch=null,e.zone.startsWith("eye")&&this.blink(2),e.zone.startsWith("cheek")&&this.react?.mood!=="angry"&&this.feel("happy",1.3))}update(e,t,{mood:n="calm",look:s={x:0,y:0},live:r=1,spin:a=0}){this.t=e,this.boot=Math.min(1,this.boot+t/1.1);let o=this.u,c=this.touch,l=fe=>c?.zone===fe?1:0;this.react&&e>this.react.end&&(this.react=null),this.lids(Lh[n]?n:"calm",t);let h=this.pose,u=_o(h,"L"),d=_o(h,"R"),p=fe=>fe.low<.6&&!fe.sh&&!fe.shut,g=this.point??(c&&!c.zone.startsWith("eye")?c:null),b=g?{x:g.x/9.5,y:(g.y+.6)/4.6}:s,m={x:ct(b.x+u.gx,-1,1),y:ct(b.y+u.gy,-1,1)};this.goal??={...m};let f=Math.hypot(m.x-this.goal.x,m.y-this.goal.y);f>.03&&(f>.55&&r&&Math.random()<.4&&p(u)&&p(d)&&this.blink(),this.goal=m),r&&e>this.nextBlink&&((p(u)||p(d))&&this.blink(Math.random()<.14?1:0),this.nextBlink=e+Xr(2.2,5.4)),r&&e>this.nextSmile&&(this.nextSmile=e+Xr(6,12),this.smileEnd=e+Xr(1.2,2)),this.blush=Math.max(0,this.blush-t*.28);let v=Math.max(1,Math.ceil(t/.006)),y=t/v,x={},A=e<this.talkEnd,T=h==="calm"&&(e<(this.smileEnd??0)||this.blush>.35)&&!A?1:0;if(A&&e>=this.syl.end){let fe=this.syl.n>=3&&Math.random()<.5;this.syl={t:e,end:e+(fe?.12:Xr(.14,.21)),a:fe?0:Xr(.5,1),n:fe?0:this.syl.n+1}}this.voice=xf(this.voice,A?1:0,16,t);let R=this.voice*this.syl.a*Math.sin(Math.PI*ct((e-this.syl.t)/Math.max(.01,this.syl.end-this.syl.t),0,1))**2,I={mx:u.mx,mw:u.mw,mc:u.mc,mo:u.mo,ms:u.ms,mk:u.mk,mt:u.mt},w=u.mr;if(l("mouth")){let fe=c.y-c.y0;w=0,I.mx+=ct((c.x-c.x0)*.5,-1.4,1.4),I.mo=ct(-fe*1.1,.25,2.2),I.mc=.35+ct(fe*.5,0,.9),I.mw=1.3+ct(fe*.3,0,.6),I.ms=I.mk=0,I.mt=.2}(l("eyeL")||l("eyeR"))&&(w=0,I.mw=1.3,I.mc=0,I.ms=.2,I.mo=I.mk=0),(l("cheekL")||l("cheekR"))&&(w=0,I.mk=l("cheekL")?.14:-.14,I.mc=.55,I.mw=1.4,I.ms=0);let _,P,O,B=()=>this.s.smile.x;for(let fe=0;fe<v;fe++){_=this.spr("gx",this.goal.x,4.6,1,y),P=this.spr("gy",this.goal.y,4.6,1,y),O=this.spr("in",ct(-a*.16,-.6,.6),4,1,y),this.spr("smile",T,2.6,1,y);for(let ue of["L","R"]){let Ke=ue==="L"?1:-1,ce=ue==="L"?u:d,E="e"+ue,M=l("eye"+ue),z=l("cheek"+ue),J=l("eye"+(ue==="L"?"R":"L")),$=this.pos["cheek"+ue];this.spr(E+"x",-Ke*2*this.cross+(M?ct((c.x-Ke*Yi.x)*.2,-.7,.7):0),6,1,y),this.spr(E+"y",M?-.3:0,6,1,y),this.spr(E+"rx",ce.rx*(M?1.12:J?1.06:1),9,1,y),this.spr(E+"ry",ce.shut||M?.27:ce.ry*(J?1.08:1),6.5,.78,y),this.spr(E+"l",M?0:Math.max(ce.low,z),6,1,y),this.spr(E+"t",ce.top,6,1,y),this.spr(E+"s",ce.sl*Ke,6,1,y);let Y=this.s[E+"t"].x,_e=this.s[E+"l"].x;this.spr(E+"m",ce.sh?0:this.s[E+"ry"].x*(.55*ct((_e-.2)/.8,0,1)-Math.max(0,1.08*Y-.08)),9,1,y),this.spr(E+"cx",z?ct((c.x-$[0])*.55,-1.5,1.5):0,4.6,z?.8:.42,y),this.spr(E+"cy",z?ct((c.y-$[1])*.5,-1.1,1.1):0,4.6,z?.8:.42,y),this.spr(E+"cq",z?1.26:1,4.6,.45,y),this.spr(E+"cr",ce.cy,5,1,y),this.spr(E+"cs",ce.cs*(1+this.blush*.2)*(z?.88:1),4.6,.85,y),this.spr(E+"ca",ce.ca+this.blush*.75,3,1,y)}for(let ue in I)this.spr("m"+ue,I[ue],8.5,1,y);this.spr("gain",u.gain*(r?1+Math.sin(e*1.9)*.02:1),2.5,1,y),this.spr("z",u.z,1.5,1,y);for(let ue of Hv)this.spr("f"+ue,u[ue],ue==="glitch"?4:2.6,1,y);this.spr("dg",this.digit?1:0,9,1,y)}let H=fe=>{let ue=this.s["f"+fe].x;return ue<.02?0:ue},W=fe=>this.s[fe].x,V=Math.sin(e*9)**2,D=H("bob")*V*.4,L=ct((this.boot-.55)/.45,0,1),Z=O+H("shake")*(Math.sin(e*61)+Math.sin(e*47))*.1,te=_*jr.turn,oe=P*(P>0?jr.up:jr.down)+D+(r?Math.sin(e*1.9)*.035:0),Ce=Gv(this.lid),Ie=B();for(let fe of["L","R"]){let ue=fe==="L"?1:-1,Ke=fe==="L"?u:d,ce="e"+fe,E=this.swap||p(Ke)?Ce:0;this.cl[fe]+=ct(E-this.cl[fe],-t*22,t*22);let M=Math.max(this.cl[fe],1-L),[z,J]=Ih(ue*Yi.x,te*1.06),[$,Y]=Ih(ue*$s.x,te*.95),_e=er(Math.max(.2,W(ce+"ry")),.24,M);x[fe]={x:z+W(ce+"x")+Z,y:Yi.y+oe*1.06+W(ce+"y")+W(ce+"m")*M,rx:Math.max(.2,W(ce+"rx"))*J*(1+M*.1),ry:_e,low:ct(W(ce+"l")+Ie*.1,0,1.05)*(1-M),top:Math.max(0,W(ce+"t"))*(1-M),sl:W(ce+"s")*(1-M),h:Ke.sh?1:0,b:M,cx:$+W(ce+"cx")+Z*.95,cy:$s.y+oe*.95+W(ce+"cr")+W(ce+"cy")+Ie*.22,cs:W(ce+"cs"),cq:W(ce+"cq"),nc:Y,ca:W(ce+"ca")};let ne=x[fe],be=1.72*ne.cs*ne.cq*Y,je=1.12*ne.cs/ne.cq,ie=Vv(ne.cx+ue*be*.72)+.12-(ne.cy-je*.55);ne.cy+=.25*Math.log(1+Math.exp(ie/.25));let[ve,Le,Ue]=fe==="L"?[o.uEL,o.uEL2,o.uCL]:[o.uER,o.uER2,o.uCR];ve.value.set(ne.x,ne.y,ne.rx,ne.ry),Le.value.set(ne.low,ne.top,ne.sl,ne.h),Ue.value.set(ne.cx,ne.cy,be,je),this.pos["eye"+fe]=[ne.x,ne.y],this.pos["cheek"+fe]=[ne.cx,ne.cy]}o.uBend.value.set(.42*ct((1-x.L.ry)/.75,0,1),.42*ct((1-x.R.ry)/.75,0,1),0),o.uShp.value.set(u.sh,d.sh),o.uLid.value.set(x.L.b,x.R.b),o.uCa.value.set(x.L.ca*L,x.R.ca*L);let X=this.swap?Ce:0,ee=this.voice,ae=Math.max(0,W("mmo")),se=W("mmw"),we=W("mmc"),De=W("mmx");u.notes&&(ae=.75+.8*Math.sin(e*2.3)**2,se=.66+.1*Math.sin(e*2.3+1),De+=Math.sin(e*1.9)*.22),h==="sleep"&&(ae*=.8+.2*Math.sin(e*1.3)),ae+=D*.9,se+=Ie*.24,we+=Ie*.16,w?ae*=er(1,.55+.75*R,ee):(ae=er(ae,(ae>.4?.3:0)+1.1*R,ee),se=er(se,ct(se,1.05,1.5),ee)*(1-.13*R),we=er(we,ct(we,-.4,.4),ee));let[Ne]=Ih(De,te),$e=vf.y+oe+(we<0&&!w?-.1:0);o.uM.value.set(Ne+Z,$e,Math.max(.2,se)*(1-.45*X)*(.3+.7*L),we*(1-.75*X)),o.uM2.value.set(ae*(1-X)*L,W("mms")*(1-X)*(1-.8*ee),w,W("mmt")),o.uSkew.value=W("mmk")*(1-X),this.pos.mouth=[Ne+Z,$e-ae*.3],o.uFx1.value.set(H("tears"),H("sweat"),H("notes"),H("dots")),o.uFx2.value.set(H("hearts"),H("spark"),H("glitch"),H("tongue")*(1-X)),this.digit&&(this.digit!==o.uDig.value.x&&(this.digitAt=e),o.uDig.value.x=this.digit),o.uDig.value.y=ct(W("dg"),0,1),o.uDig.value.z=1.15-.55*ct((e-(this.digitAt??0))/.6,0,1);let Ve=W("gain");o.uGain.value=Ve,o.uBoot.value=this.boot,o.uTime.value=e,o.uZ.value=ct(W("z"),0,1)*2,o.uTouch.value.z+=t,o.uTouch.value.w=xf(o.uTouch.value.w,c?1:0,14,t);let lt=(fe,ue,Ke,ce,E)=>{let M=ue/100;this.spill.uSpillP.value[fe].set(M,.125+Ke/100,.206-1.9*M*M),this.spill.uSpillC.value[fe].set(ce[0]*E,ce[1]*E,ce[2]*E)},F=[.1,.85,.86],qt=[1,.22,.34],Ge=()=>u.sh===1?[1,.3,.42]:F;lt(0,x.L.x,x.L.y,Ge(x.L),.85*Ve*ct(x.L.ry/2.7,.08,1.2)*(1-.45*ct(x.L.low,0,1))),lt(1,x.R.x,x.R.y,Ge(x.R),.85*Ve*ct(x.R.ry/2.7,.08,1.2)*(1-.45*ct(x.R.low,0,1))),lt(2,x.L.cx,x.L.cy,qt,.34*Ve*x.L.ca*L),lt(3,x.R.cx,x.R.cy,qt,.34*Ve*x.R.ca*L)}};var Yr=new C;function mn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Yr.copy(e),Yr[n]=0,Yr.normalize();let l=.5*a/(a+o),h=1-Yr.angleTo(i)/c;return Math.sign(Yr[t])===1?h*l:o/(a+o)+l+l*(1-h)}var Eo=class extends Gi{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new C,c=new C,l=new C(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,g=new C,b=.5/s;for(let m=0,f=0;m<h.length;m+=3,f+=2)switch(o.fromArray(h,m),c.copy(o),c.x-=Math.sign(c.x)*b,c.y-=Math.sign(c.y)*b,c.z-=Math.sign(c.z)*b,c.normalize(),h[m+0]=l.x*Math.sign(o.x)+c.x*r,h[m+1]=l.y*Math.sign(o.y)+c.y*r,h[m+2]=l.z*Math.sign(o.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/p)){case 0:g.set(1,0,0),d[f+0]=mn(g,c,"z","y",r,n),d[f+1]=1-mn(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),d[f+0]=1-mn(g,c,"z","y",r,n),d[f+1]=1-mn(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),d[f+0]=1-mn(g,c,"x","z",r,e),d[f+1]=mn(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),d[f+0]=1-mn(g,c,"x","z",r,e),d[f+1]=1-mn(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),d[f+0]=1-mn(g,c,"x","y",r,e),d[f+1]=1-mn(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),d[f+0]=mn(g,c,"x","y",r,e),d[f+1]=1-mn(g,c,"y","x",r,t);break}}};var Nh=Math.PI/180,Uh=.0192,yf=.0224,kh=[{x:.0288,s:5,l:[.028,.0225,.0195]},{x:.0096,s:1.5,l:[.03,.024,.02]},{x:-.0096,s:-2.5,l:[.028,.0225,.019]},{x:-.0286,s:-7,l:[.0235,.019,.017]}],Xv=[.027,.0225,.0185],si=[84,97,58],Mf={fist:{f:[si,si,si,si],spread:0,thumb:[[.1,-.55,-.83],[-.55,-.78,-.3],[-.92,-.38,.02]]},open:{f:[[4,9,7],[1,7,6],[4,9,7],[9,12,9]],spread:1,thumb:[[.8,-.58,-.14],[.62,-.77,-.16],[.46,-.88,-.12]]},point:{f:[[-2,2,1],[86,97,58],[88,98,58],[90,98,58]],spread:0,big:1,thumb:[[.06,-.5,-.86],[-.52,-.8,-.3],[-.93,-.36,.03]]},thumbs:{f:[si,si,si,si],spread:0,thumb:[[.86,-.28,-.42],[.98,-.16,-.1],[.99,.1,.02]]},peace:{f:[[1,4,3],[1,4,3],[84,97,58],[86,97,58]],splay:[11,-8,0,0],thumb:[[.1,-.52,-.85],[-.62,-.74,-.26],[-.94,-.33,.02]]},ok:{f:[[45,60,29],[10,14,10],[5,10,8],[2,9,7]],splay:[5,-3,-10,-18],thumb:[[.25,.21,-.94],[-.37,-.45,-.81],[.1,-.98,-.18]]},cam:{f:[[0,84,14],[7,14,72],[7,14,72],[7,14,72]],splay:[42,0,0,0],thumb:[[.35,.75,-.55],[.1,0,-1],[-.15,-.1,-.98]]},bar:{f:[[6,84,46],[6,84,46],[6,84,46],[6,84,46]],splay:[2,0,0,-2],thumb:[[.25,-.05,-.96],[.05,-.1,-.99],[0,-.35,-.93]]},edge:{f:[[7,14,72],[7,14,72],[7,14,72],[7,14,72]],splay:[3,0,0,-3],thumb:[[.15,-.75,-.62],[0,-.75,-.65],[0,-.2,-.98]]},side:{f:[[7,14,72],[7,14,72],[7,14,72],[7,14,72]],spread:0,thumb:[[.1,-.35,-.93],[0,-.2,-.98],[0,0,-1]]}},_f=new C,jv=new C(0,-1,0),Fh=new nt,Oh=new nt,Ao=class{constructor(e,t,n){let s=(u,d,p,g,b,m,f)=>new Eo(u,d,p,3,g).translate(b,m,f),r=(u,d)=>new io(u,u,d,20).rotateZ(Math.PI/2).toNonIndexed(),a=u=>new no([...u].reverse().flatMap(([d,p])=>[new Pe(p,d),new Pe(p,d)]),44).toNonIndexed(),o=(u,d,p,g=e,b="#4b4f56")=>{let m=hf(u),f=m.attributes.position.count,v=new Float32Array(f*4),y=new Me(b);for(let A=0;A<f;A++)v.set([y.r,y.g,y.b,d],A*4);m.setAttribute("color",new qe(v,4));let x=new Qe(m,g);return x.castShadow=x.receiveShadow=!0,x.frustumCulled=!1,p.add(x),x},c=(u,d,p,g)=>p.map((b,m)=>{let f=new ft;g.add(f),m&&(f.position.y=-p[m-1]);let v=1-m*.055,y=m===p.length-1;return o([s(u*v,b+(y?.004:.001),d*v,.0052,0,-b/2-(y?.002:0),0),r(d*v*.5,u*v*.9),...y?[]:[s(u*v*.68,b*.62,.006,.0022,0,-b*.52,d*v*.5)]],.9-m*.02,f),g=f,f});this.g=new ft,this.m=n==="R"?1:-1;let l=1.08;this.g.scale.set(this.m*l,l,l),this.turn=new ft,this.g.add(this.turn),o([a([[-.0285,.0205],[-.0025,.0205],[.0025,.0216],[.0025,.0236],[-.0035,.0262],[-.0105,.0262],[-.0118,.024],[-.015,.024],[-.0163,.0262],[-.0205,.0272],[-.0245,.0272],[-.029,.0235],[-.029,0]])],.9,this.turn,e,"#7d848d"),o([a([[-.0112,.0236],[-.0112,.0254],[-.0156,.0254],[-.0156,.0236]])],.9,this.turn,t,"#8b9097"),o([s(.08,.05,.041,.0125,0,-.044,0),s(.056,.03,.013,.0045,0,-.0425,.019),...kh.map(u=>s(Uh*.96,.017,.017,.0055,u.x,-.0615,.0085))],.9,this.turn),this.f=kh.map(u=>{let d=new ft;return d.position.set(u.x,-.0675,.002),this.turn.add(d),{b:d,j:c(Uh,yf,u.l,d),a:[...si],v:[0,0,0]}});let h=new ft;h.position.set(.031,-.037,-.008),this.turn.add(h),this.t={j:c(Uh*1.06,yf,Xv,h),d:Mf.fist.thumb.map(u=>new C(...u))},this.k=0,this.big=0}update(e,t,n=0,s=0){let r=Mf[t??"fist"],a=Math.max(1,Math.ceil(e/.006)),o=e/a;this.f.forEach((c,l)=>{for(let h=0;h<3;h++){let u=r.f[l][h]+(t?n*Math.sin(s*10-l*.7-h*.5)*6:0),d=30-l*2.5-h*2;for(let p=0;p<a;p++)c.v[h]+=(d*d*(u-c.a[h])-1.5*d*c.v[h])*o,c.a[h]+=c.v[h]*o;c.j[h].rotation.x=Math.max(-6,c.a[h])*Nh}}),this.f.forEach((c,l)=>{c.s=St.damp(c.s??0,r.splay?.[l]??kh[l].s*(r.spread??0),14,e),c.b.rotation.z=c.s*Nh}),this.big=St.damp(this.big,r.big??0,14,e),this.f[0].b.scale.set(1+this.big*.16,1+this.big*.14,1+this.big*.16),Oh.identity(),this.t.d.forEach((c,l)=>{c.lerp(_f.set(...r.thumb[l]),1-Math.exp(-15*e)),Fh.setFromUnitVectors(jv,_f.copy(c).normalize()),this.t.j[l].quaternion.copy(Oh.invert().multiply(Fh)),Oh.copy(Fh)}),this.k=St.damp(this.k,t?1:0,11,e),this.turn.rotation.y=-(1-this.k)*80*Nh}};var kt=Math.PI/180,Kr=Math.PI*2,{clamp:Lt,lerp:Ki,damp:gn}=St,ai=(i,e,t)=>(t=Lt((t-i)/(e-i),0,1),t*t*(3-2*t)),xt=(i,e,t,n,s)=>ai(e,t,i)*(1-ai(n,s,i)),Bh=i=>Math.atan2(Math.sin(i),Math.cos(i)),Yv=(i,e,t,n,s)=>{let r=e==="L"?1:-1,a=o=>[o[0],o[1]*r,o[2]*r];t&&(i["uarm"+e]=a(t)),n&&(i["farm"+e]=a(n)),s&&(i["hand"+e]=a(s))},Wt=(i,e,t,n)=>{let s=i[e];i[e]=[Ki(s[0],t[0],n),Ki(s[1],t[1],n),Ki(s[2],t[2],n)]},Rf=(i,e,t,n,s,r=[0,0,0])=>{let a={};Yv(a,e,n,s,r);for(let o in a)Wt(i,o,a[o],t)},Kv={wave:{u:[-63,15,1],f:-47,h:[-28,48,-15]},jump:{u:[8,-20,90],f:0,h:[0,-1,1]},photo:{u:[-70,-8,0],f:-8,h:[0,68,-3]},startle:{u:[-68,13,5],f:-29,h:[-25,48,-12]},point:{u:[-64,17,39],f:-23,h:[-4,107,8]},puzzled:{u:[-60,-26,15],f:-40,h:[-25,-3,-4]},carry:{u:[-38,-4,6],f:-54,h:[9,107,6]},shootR:{u:[-50,-40,15],f:-49,h:[-15,104,15]},shootL:{u:[-32,-55,31],f:-67,h:[-26,116,18]},thumbs:{u:[-38,-19,30],f:-48,h:[28,120,3]},ok:{u:[-65,14,1],f:-52,h:[-11,83,-29]},flex:{u:[-59,2,59],f:-49,h:[-6,16,-1]},watch:{u:[-45,-26,6],f:-45,h:[23,40,-23]},belly:{u:[-14,-59,27],f:-40,h:[28,97,-18]},cover:{u:[-11,-60,21],f:-35,h:[29,88,-11]}};var Qt=(i,e,t,n,s=0,r=0)=>{let a=Kv[n];Rf(i,e,t,[a.u[0],a.u[1],a.u[2]+s],[a.f,0,0],[a.h[0],a.h[1],a.h[2]+r])},zh=(i,e,t,n,s,r=0,a=0)=>{let o=t.hold?"L":"R",c=t.hold?-1:1,l=xt(i,0,.45,2.1,2.6);Qt(e,o,l,n,0,a),e["uarm"+o][0]+=r*l,i>.14&&i<2.2&&(e.grip[o]=s),Wt(e,"head",[0,-4*c,-4*c],l),Wt(e,"torso",[0,-3*c,1.5*c],l),e.pelvisX+=.008*c*l,e.look={x:0,y:0}},Jv={camera:["carry","cam"],pocket:["carry","bar"],tube:["carry","bar"],sign:["shootR","edge","shootR","edge"]},To={x:6,z0:-5.5,z1:3.5},Hh=i=>({x:Lt(i.x,-To.x,To.x),z:Lt(i.z,To.z0,To.z1)});var Wh={wave:{dur:3.2,mood:"happy",fn(i,e,t,n){let s=n.hold?"L":"R",r=n.hold?-1:1,a=xt(i,0,.5,2.6,3.15),o=Math.sin((i-.5)*10)*xt(i,.45,.65,2.4,2.7);Qt(e,s,a,"wave",o*4,o*17),i>.16&&i<2.72&&(e.grip[s]="open",e.wiggle=xt(i,.45,.65,2.4,2.7)),Wt(e,"head",[0,-5*r,(o*1.2-4)*r],a),Wt(e,"torso",[0,-2*r,1.5*r],a),e.pelvisX+=.008*a}},point:{dur:3,mood:"happy",fn(i,e,t,n){t.dir<0&&(e.stow=i<2.5);let s=t.dir<0?"R":"L",r=s==="L"?1:-1,a=xt(i,.16,.5,2.35,2.85),o=xt(i,0,.16,.18,.4),c=Math.max(0,Math.sin((i-.75)*7))*xt(i,.75,.8,1.6,1.68);Qt(e,s,a,"point",c*5),Wt(e,"torso",[0,16*r,0],a),Wt(e,"torso",[0,-8*r,0],o),e.torso[1]+=c*4*r,i>.12&&i<2.45&&(e.grip[s]="point"),Wt(e,"head",[0,18*r,0],a*(1-.75*xt(i,1.75,1.95,2.2,2.45))),e.look={x:i>1.7&&i<2.3?0:r,y:0},e.pelvisX+=.014*r*a}},photo:{dur:4.7,mood:"wow",fn(i,e,t,n){let r=xt(i,0,.45,4,4.6),a=xt(i,2.7-.02,2.7+.04,2.7+.1,2.7+.6);for(let o of["L","R"])n.item==="camera"?Qt(e,o,r,"shoot"+o):n.item!=="sign"&&!(n.hold&&o==="R")&&Qt(e,o,r,"photo");n.item==="camera"&&i>.3&&i<4.05&&(e.grip.L="side"),n.press=n.item==="camera"?xt(i,2.7-.12,2.7-.02,2.7+.06,2.7+.2):0,Wt(e,"torso",[-4-a*7,0,0],r),Wt(e,"head",[5-a*8,0,0],r),e.pelvisY-=.02*r+a*.012,n.charge=ai(.8,2.7-.02,i)*(i<2.7?1:0),n.face.digit=i>.6&&i<2.7-.1?3-Math.floor((i-.6)/.67):0,e.mood=i<2.7?"calm":i<2.7+.35?"wow":"happy",e.look={x:0,y:0},i>2.7&&!t.fired&&(t.fired=!0,n.onflash?.())}},nod:{dur:1.7,mood:"happy",fn(i,e){let t=xt(i,0,.15,1.3,1.65);e.head=[Ki(e.head[0],2+Math.sin(i*11)*9,t),e.head[1],e.head[2]],e.torso[0]+=Math.sin(i*11-.6)*2*t}},dance:{dur:8.2,mood:"sing",fn(i,e,t,n){let s=i/.5,r=xt(i,0,.3,7.7,8.15),a=Math.abs(Math.sin(s*Math.PI)),o=Math.sin(s*Math.PI/2),c=Math.min(3,Math.floor(s/4)),l=n.item==="sign"?[]:n.hold?["L"]:["L","R"];e.pelvisY-=.017*a*r,e.pelvisX+=.026*o*r,Wt(e,"torso",[2+a*3,o*10,o*5],r),Wt(e,"head",[-4+a*7,o*-6,o*(c===1?-3:-6)],r),e.look={x:0,y:0};for(let h of l){let u=h==="L"?1:-1,d=Lt(.5+.9*o*u,0,1);c===0?Qt(e,h,r*(.35+.65*d),"startle"):c===1?Qt(e,h,r*d*.86,"jump"):c===2?(Qt(e,h,r*(.74+.18*a),"thumbs",0,o*6),e.grip[h]="thumbs"):(Qt(e,h,r*(.7+.22*a),"wave",a*3,o*12),e.grip[h]="peace")}}},thumbs:{dur:2.7,mood:"happy",fn(i,e,t,n){zh(i,e,n,"thumbs","thumbs",Math.sin(Lt((i-.45)/.35,0,1)*Math.PI)*-3)}},peace:{dur:2.7,mood:"wink",fn(i,e,t,n){zh(i,e,n,"wave","peace",0,Math.sin((i-.5)*7)*xt(i,.45,.6,1.3,1.6)*7)}},ok:{dur:2.7,mood:"wink",fn(i,e,t,n){zh(i,e,n,"ok","ok",0,Math.sin((i-.5)*7)*xt(i,.45,.6,1,1.3)*4)}},no:{dur:1.8,mood:"puzzled",fn(i,e){let t=xt(i,0,.2,1.4,1.75);e.head=[2,Math.sin(i*11)*22*t,0],e.look={x:0,y:0}}},puzzled:{dur:2.4,mood:"puzzled",fn(i,e,t,n){let s=xt(i,0,.4,1.9,2.35),r=n.hold?-1:1;Wt(e,"head",[2,-6*r,-8*r],s),Qt(e,n.hold?"L":"R",s,"puzzled"),Wt(e,"torso",[0,-4,2],s)}},look:{dur:4.2,mood:"calm",fn(i,e){let t=xt(i,.1,.5,1.5,1.9),n=xt(i,1.7,2.2,3.4,3.9),s=t*42-n*42;e.head=[t*2-n*6,s,t*-3+n*3],e.torso[1]=s*.3,e.look={x:t-n,y:n*.5},e.pelvisX+=(t-n)*.012}},jump:{dur:2.5,mood:"happy",fn(i,e,t,n){for(let s of[.38,1.3]){let r=xt(i,s-.34,s-.06,s,s+.09),a=.5,o=(i-s)/a,c=xt(i,s+a,s+a+.07,s+a+.1,s+a+.34);e.pelvisY-=.045*r+.041*c,e.torso[0]+=12*r+8*c,e.head[0]-=5*r,o>0&&o<1&&(n.rootY=.62*o*(1-o),e.tuck=Math.sin(o*Math.PI)*.035);let l=xt(i,s-.04,s+.12,s+.42,s+.7);for(let h of n.item==="sign"?[]:n.hold?["L"]:["L","R"])Rf(e,h,r,[20,0,8],[-12,0,0]),Qt(e,h,l*.93,"jump")}}},face:{dur:3,mood:null,fn(i,e,t,n){e.mood=t.mood,i<.05&&t.talk&&n.face.talk(t.talk),i<.02&&t.blink&&n.face.blink(2),t.cross&&(e.cross=xt(i,0,.35,2.5,2.95))}},startle:{dur:1.5,mood:"wow",fn(i,e,t,n){let s=xt(i,0,.08,.7,1.4);for(let r of n.item==="sign"?[]:n.hold?["L"]:["L","R"])Qt(e,r,s,"startle");Wt(e,"torso",[-6,0,0],s),Wt(e,"head",[-5,0,0],s),e.pelvisY+=.006*s}}},it=Math.sin,Zv={sad:()=>[6,0,4,6,0],angry:i=>[6,it(i*26)*.5,0,6,0],shy:()=>[8,16,7,2,5],sleepy:i=>[9+4*Math.max(0,it(i*.9)),0,6,4,0],sleep:i=>[9+it(i*1.3),0,8,6,0],love:i=>[2,it(i*2.4)*6,it(i*2.4)*7,0,0],wow:()=>[-5,0,0,-4,0],happy:i=>[-2,0,it(i*2.4)*5,0,0],wink:()=>[0,-5,-8,0,0],puzzled:()=>[2,-5,9,0,0],laugh:i=>[-9+Math.abs(it(i*9))*6,0,it(i*4.5)*3,-4+Math.abs(it(i*9))*5,0],cry:i=>[3+it(i*13)*1.4,0,it(i*2)*5,5+it(i*13)*1.4,0],star:i=>[-7,0,it(i*3)*3,-3,0],sing:i=>[-3,it(i*2.3)*9,it(i*2.3)*9,0,it(i*2.3)*6],think:i=>[-5,-9,7+it(i*1.2)*1.5,0,0],cool:i=>[-6+Math.max(0,it(i*3.1))*5,3,-4,-3,3],scared:i=>[1,it(i*43)*1.1,it(i*37)*.8,6,it(i*41)*.6],nervous:i=>[3,8+it(i*5)*3,3,3,0],bored:i=>[5,10+it(i*.7)*3,10,5,0],smug:()=>[-5,7,-6,-2,4],cheeky:i=>[0,0,10+it(i*5)*2.5,0,0],dizzy:i=>[it(i*2.6)*7,0,Math.cos(i*2.6)*9,it(i*2.6)*3,Math.cos(i*2.6)*5],kiss:()=>[4,0,-8,5,0],determined:()=>[6,0,0,4,0],relieved:i=>[-3+it(i*1.4)*2,0,5,0,0],glitch:i=>it(i*7)*it(i*3.1)>.55?[6,-14,12,0,6]:[0,3,0,0,0],silly:i=>[0,0,it(i*4)*8,0,0]},Vh={torso:[5,.75],head:[4.6,.62],uarmL:[4.4,.62],uarmR:[4.4,.62],farmL:[4.8,.55],farmR:[4.8,.55],handL:[5.5,.45],handR:[5.5,.45]},wf=1.55,Qv=new Me(1,1,1),$v={putih:new Me().setScalar(.88),merah:new Me(.86,.62,.62),biru:new Me(.7,.8,.86),kuning:new Me(.96,1,.6)},Ro=class{constructor(e,t,{height:n=2.6,floorY:s=.035,still:r=!1,lite:a=!1}={}){this.root=new ft,this.still=r,this.k=n/1.0856,this.floorY=s;let o=e.scene;o.scale.setScalar(this.k),this.root.add(o),this.body=o,this.j={};let c=gf(a);o.traverse(u=>{if(u.isMesh){let d=u.name==="muka"||u.parent?.name==="muka";if(u.castShadow=!d,u.receiveShadow=!d,u.frustumCulled=!1,d){this.face=new So(u,(u.name==="muka"?u:u.parent).scale.x);return}let p=u.material.name;u.material=c[p](),u.material.color.multiply($v[p]??Qv);let g=u.name.endsWith("_kulit")?u:u.parent;p==="putih"&&g.name==="head_kulit"&&(u.material.userData.head=!0),p==="gelap"&&/^hand._kulit$/.test(g.name)&&u.material.color.setScalar(wf),u.material.userData.part={value:new We(g.position.x,g.position.y,g.position.z,g.scale.x)}}}),o.traverse(u=>{u.isMesh&&u.material.userData.head&&bf(u.material,this.face.spill)});for(let u of["pelvis","torso","head",...["pad","uarm","siku","farm","hand","skirt","thigh","shin","foot","guard"].flatMap(d=>[d+"L",d+"R"])])this.j[u]=o.getObjectByName(u);this.rest=this.j.pelvis.position.clone(),this.leg={};for(let u of["L","R"]){let d=this.j["shin"+u].position.clone(),p=this.j["foot"+u].position.clone(),g=this.j["thigh"+u].position.clone();this.leg[u]={A:d,B:p,hip:g,stand:this.rest.clone().add(g).add(d).add(p)}}this.shoulders=t,this.sp={};for(let u in Vh)this.sp[u]={x:[0,0,0],v:[0,0,0]};this.pos=new C(0,s,.25),this.yaw=0,this.phase=0,this.step=0,this.speed=0,this.queue=[],this.act=null,this.goal=null,this.t=0,this.rootY=0,this.charge=0,this.gaze={x:0,y:0},this.mood=null,this.homeYaw=0,this.aim=null,this.turning=0,this.back=0,this.drift=0,this.spinLeft=0,this.busyUntil=0,this.hands={};let l=c.gelap(),h=c.sendi();l.color.setScalar(wf);for(let u of["L","R"])this.hands[u]=new Ao(l,h,u),this.j["hand"+u].add(this.hands[u].g),this.j["guard"+u].scale.setScalar(1.02);this.item=null,this.gear={},this.hat=null,this.hats={},this.hk=0,this.press=0,this.motion=[0,0,0],this.foot={},this.air=!1,this.skins=c,this.lens=new Qe(new Nr(.058,40),new Zt({color:"#eaffff",transparent:!0,opacity:0,depthWrite:!1,blending:Hi,toneMapped:!1})),this.lens.position.set(-6e-4,.5263-.465,.171+.012),this.j.torso.add(this.lens)}get hold(){return!!this.item}give(e,t){t.g.matrixAutoUpdate=!1,t.g.visible=!1,this.j.handR.add(t.g),this.gear[e]={...t,s:0,v:0}}wear(e,t){t.g.visible=!1,t.g.traverse(n=>{n.frustumCulled=!1}),this.j.head.add(t.g),this.hats[e]={...t,s:0,v:0}}dress(e){let t=e.scene;return t.traverse(n=>{if(!n.isMesh)return;let s=n.material.name;n.material=this.skins[s==="logam"?"sendi":s](),s==="gelap"&&(n.material.roughness=.46,n.material.color.setScalar(1.75)),n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1;let r=/^(kamera|poket)$/.test(n.parent.name)?n.parent:n;n.material.userData.part={value:new We(r.position.x,r.position.y,r.position.z,r.scale.x)}}),t}camera(e){let t=new ft;t.add(this.dress(e));let n=new Se().makeBasis(new C(0,0,-1),new C(1,0,0),new C(0,-1,0)).setPosition(-.0045,-.0552,-.1423),s=new Qe(new Nr(.044,32),this.lens.material.clone());return s.position.set(.0202,-.0067,.0985),t.add(s),{g:t,M:n,glow:s}}flashPoint(e){return this.item==="camera"&&this.gear.camera?e.set(.02,0,.2).applyMatrix4(this.gear.camera.g.matrixWorld):e.set(this.pos.x+Math.sin(this.yaw)*.9,1.3,this.pos.z+Math.cos(this.yaw)*.9)}get busy(){return!!(this.act||this.goal||this.spinLeft||this.turning||this.queue.length)}push(...e){this.queue.push(...e)}clear(){this.onclear?.(),this.queue.length=0,this.goal=null,this.spinLeft=0,this.aim=null,this.turning=this.back=this.drift=0,this.act&&(this.act=null),this.charge=0,this.face.digit=0}next(){if(this.act||this.goal||this.spinLeft||this.turning)return;if(!this.queue.length){this.aim=null;return}let e=this.queue.shift();this.onjob?.(e),e.type==="walk"?this.goal=Hh(e):e.type==="spin"?this.spinLeft=Kr:e.type==="turn"?(this.aim=e.yaw,this.turning=1.8):this.act={...e,t:0,def:Wh[e.name]}}locomotion(e){let t=0,n=0,s=0,r=0;if(this.goal){let c=this.goal.x-this.pos.x,l=this.goal.z-this.pos.z,h=Math.hypot(c,l);if(h<.05)this.goal=null;else{r=ai(1.2,3,h);let u=Bh(Math.atan2(c,l)-this.yaw);n=Lt(u*6,-3.4,3.4),t=Math.abs(u)<.7?Lt(h*3,.25,1)*Math.cos(u):0,s=1}}else if(this.spinLeft)n=Math.min(4.2,this.spinLeft/e),this.spinLeft=Math.max(0,this.spinLeft-n*e),s=1;else if(this.back>0){let c={x:this.pos.x-Math.sin(this.yaw)*.2,z:this.pos.z-Math.cos(this.yaw)*.2},l=Hh(c);l.x!==c.x||l.z!==c.z?this.back=0:(t=-.66*ai(-.12,.12,this.back),s=1)}else{let c=Bh((this.aim??this.homeYaw)-this.yaw);this.turning&&(this.turning=Math.abs(c)<.12?0:Math.max(0,this.turning-e)),Math.abs(c)>.12||this.settling&&Math.abs(c)>.02?(this.settling=!0,n=Lt(c*5,-3.2,3.2),s=Lt(Math.abs(c)*5,.35,1)):this.settling=!1}this.speed=gn(this.speed,t,7,e),Math.abs(this.speed)<.01&&(this.speed=0),this.step=gn(this.step,s,s?12:7,e),this.turn=gn(this.turn??0,n,10,e),this.yaw+=n*e,this.brisk=gn(this.brisk??0,r,2.5,e);let a=.78/(1+.32*this.brisk);this.step>.02?this.phase=(this.phase+e/a)%1:this.phase=0;let o=2*Ef*this.speed/(sy*a)*this.k;if(this.pos.x+=Math.sin(this.yaw)*o*e,this.pos.z+=Math.cos(this.yaw)*o*e,this.back>0&&(this.back=Math.max(0,this.back+Math.min(0,o)*e)),this.drift&&this.air){let c=Math.sign(this.drift)*Math.min(Math.abs(this.drift),.42*e);this.drift-=c,this.pos.x+=Math.cos(this.yaw)*c,this.pos.z-=Math.sin(this.yaw)*c,Object.assign(this.pos,Hh(this.pos))}}update(e){e=Math.min(e,.05),this.t+=e;let t=this.t,n=this.still?0:1;this.next(),this.locomotion(e),this.rootY=0;let s=Math.sin(t*1.9)*n,r=Math.sin(t*.55)*n,a=this.step,o=this.speed,c=this.phase*Kr,l={torso:[s*.9,r*1.5,r*-.8],head:[-s*.8,0,r*1.2],uarmL:[2+s,0,4+s*1.4],uarmR:[2+s,0,-4-s*1.4],farmL:[-9,0,0],farmR:[-9,0,0],handL:[0,0,0],handR:[0,0,0],pelvisX:r*.008,pelvisY:-.007+s*.0022,tuck:0,look:null,mood:null,grip:{},wiggle:0},h=Math.cos(c-.2)*a*(.3+.7*o);l.uarmL[0]+=h*20,l.uarmR[0]-=h*20,l.uarmL[2]+=a*3,l.uarmR[2]-=a*3,l.farmL[0]-=a*16-h*8,l.farmR[0]-=a*16+h*8,l.torso[1]+=h*7,l.torso[0]+=o*5,l.torso[2]-=(this.turn??0)*1.2,l.head[1]-=h*5,l.head[0]-=o*2+Math.cos(c*2)*a*1.4,l.pelvisX=Ki(l.pelvisX,Math.sin(c+.35)*.014,a),l.pelvisY+=a*(-.009+Math.cos(c*2-.9)*.007);let u=Bh(this.homeYaw-this.yaw),d=Lt(this.gaze.x*34+u/kt*.6,-48,48),p=this.goal?.25:1;l.head[1]+=d*p*.8,l.head[0]+=Lt(-this.gaze.y*13,-10,9)*p,l.torso[1]+=d*.12*p;let g=this.face.touch,b=this.face.react?.mood==="love"?1:0;if(this.lean=gn(this.lean??0,g?1:0,9,e),this.coo=gn(this.coo??0,b,4,e),g&&(this.tx=g.x),l.head[2]+=(this.tx??0)*.55*this.lean+Math.sin(t*3)*4*this.coo,l.head[0]-=(g?.zone.startsWith("eye")?6:2)*this.lean,l.head[1]-=(this.tx??0)*.5*this.lean,this.press=0,this.item&&(this.last=this.item),this.hk>.01){let[D,L,Z,te]=Jv[this.last],oe=ai(0,1,this.hk);Qt(l,"R",oe,D,s*.5-Math.abs(h)*1.5,s*.6),Z&&Qt(l,"L",oe,Z,s*.5,s*.6),this.hk>.25&&(l.grip.R=L,te&&(l.grip.L=te))}let m=!1;if(this.act){let D=this.act;m=!!D.def.own,D.t+=e,l.mood=D.def.mood,D.def.fn(D.t,l,D,this),D.t>=D.def.dur&&(this.act=null,this.charge=0,this.face.digit=0)}this.mood&&this.act&&!m&&!/face|photo|startle/.test(this.act.name)&&(l.mood=this.mood);let f=this.hold&&!l.stow?1:0;this.hk=Lt(this.hk+(f?1:-1)*e/.45,0,1),this.face.cross=gn(this.face.cross,l.cross??0,10,e),this.face.update(t,e,{mood:this.face.react?.mood??l.mood??this.mood??"calm",look:l.look??this.gaze,live:n,spin:this.sp.head.v[1]*kt+(this.turn??0)*.4});let v=this.face.react?.mood??l.mood??this.mood,y=Zv[v]?.(t)??[0,0,0,0,0],x=this.act&&this.act.name!=="face"||this.goal?.25:n?1:.6,A=this.bd??=[0,0,0,0,0];for(let D=0;D<5;D++)A[D]=gn(A[D],y[D]*x,9,e);l.head[0]+=A[0],l.head[1]+=A[1],l.head[2]+=A[2],l.torso[0]+=A[3],l.torso[1]+=A[4];let T=this.item==="sign",R=T?8:24,I=T?2.5:8,w=l.head[1]-Lt(l.head[1],-R,R),_=l.head[2]-Lt(l.head[2],-I,I);l.head[1]-=w,l.torso[1]+=w*.7,l.head[2]-=_,l.torso[2]+=_*.4;let P=Math.ceil(e/.008),O=e/P;for(let D in Vh){let[L,Z]=Vh[D],te=L*Kr*.62,oe=this.sp[D],Ce=l[D];for(let ee=0;ee<P;ee++)for(let ae=0;ae<3;ae++)oe.v[ae]+=(te*te*(Ce[ae]-oe.x[ae])-2*Z*te*oe.v[ae])*O,oe.x[ae]+=oe.v[ae]*O;let Ie=D.slice(-1),X=oe.x;if(D.startsWith("farm")){let ee=Lt(X[0],-101,3)*kt/2;this.j["siku"+Ie].quaternion.setFromAxisAngle(ey[Ie],ee),this.j[D].quaternion.copy(this.j["siku"+Ie].quaternion)}else this.j[D].rotation.set(X[0]*kt,X[1]*kt,X[2]*kt,"YXZ");D.startsWith("hand")&&this.j[D].quaternion.premultiply(ty[Ie])}for(let D of["L","R"])this.shoulders.update(this.j,D,e);for(let D of["L","R"])this.hands[D].update(e,l.grip[D]??null,l.wiggle,t);this.press&&(this.hands.R.f[0].j[2].rotation.x+=this.press*14*kt);let B=(D,L)=>{for(let te=0;te<4;te++)D.v+=(320*(L-D.s)-24*D.v)*e/4,D.s+=D.v*e/4;let Z=Lt(D.s,0,1.15);return D.g.visible=Z>.02,Math.max(.001,Z)};for(let D in this.gear){let L=this.gear[D];L.g.matrix.copy(L.M).scale(Ci.setScalar(B(L,this.item===D&&this.hk>.6?1:0))),L.g.matrixWorldNeedsUpdate=!0,L.g.visible&&L.tick?.(t),L.glow&&(L.glow.material.opacity=this.item===D?this.charge*.95:0)}for(let D in this.hats){let L=this.hats[D];L.g.scale.setScalar(B(L,this.hat===D?1:0)),L.g.visible&&L.swing?.(Math.min(e,.03),(this.sp.head.v[1]+this.sp.torso.v[1])*kt,(this.sp.head.v[0]+this.sp.torso.v[0])*kt)}let H=D=>Math.hypot(...this.sp[D].v),W=(D,L)=>{this.motion[D]=gn(this.motion[D],Lt(L,0,1),18,e)};W(0,(H("uarmL")+H("uarmR")+H("farmL")+H("farmR"))/380-.04),W(1,(H("head")+H("torso"))/150-.05),this.px=gn(this.px??0,l.pelvisX,12,e),this.py=gn(this.py??0,l.pelvisY,22,e),this.tk=l.tuck,this.lg=l.leg;let V=this.j.pelvis;V.position.set(this.rest.x+this.px,this.rest.y+this.py,this.rest.z),V.rotation.set(o*2*kt,-h*5*kt,-Math.sin(c+.35)*a*2.4*kt),V.updateMatrix();for(let D of["L","R"])this.solveLeg(D,a,o);this.root.position.set(this.pos.x,this.floorY+this.rootY,this.pos.z),this.root.rotation.y=this.yaw,this.lens.material.opacity=this.item==="camera"?0:this.charge*.95,this.motion[2]=gn(this.motion[2],Lt(a*(.35+.5*o)+Math.abs(this.py-(this.lastPy??this.py))/Math.max(e,.001)*2.2,0,1),16,e),this.lastPy=this.py,this.rootY>.01?(this.air||this.onjump?.(),this.air=!0):this.air&&(this.air=!1,this.onland?.()),this.lens.scale.setScalar(.35+this.charge*.75)}bump(e,t){let n=this.sp.head.v,s=this.sp.torso.v;e==="head"?(n[2]-=t*210,n[0]+=120):(s[1]-=t*120,s[0]-=45,s[2]-=t*60,n[0]+=60),this.face.blink()}solveLeg(e,t,n){let s=this.leg[e],r=(this.phase+(e==="L"?0:.5))%1,a=(this.stride??Ef)*n,o=this.stance??.6,c,l=0,h=0;if(t>.3&&(this.foot[e]??0)>r&&this.onstep?.(e==="L"?0:1),this.foot[e]=r,r<o)c=a-2*a*r/o,h=ai(.42,o,r)*15-(1-ai(0,.09,r))*9;else{let x=(r-o)/(1-o);c=-a+2*a*(x-Math.sin(x*Kr)/Kr),l=Math.sin(x*Math.PI)*(this.lift??.034),h=Ki(15,-9,ai(0,.75,x))}h*=n*t,l=l*t+(h>0?.17*Math.sin(h*kt):.075*Math.sin(-h*kt))+this.tk;let u=this.tk*500;ri.copy(s.stand),ri.y+=l,ri.z+=c*t;let d=this.lg?.[e];d&&(ri.y+=d[0],ri.z+=d[1],h+=d[2]);let p=this.j.pelvis;Af.copy(p.matrix).invert(),ri.applyMatrix4(Af).sub(s.hip);let g=ri.length(),b=0,m=2.1;for(let x=0;x<18;x++){let A=(b+m)/2;Ci.copy(s.B).applyAxisAngle(Gh[e],A).add(s.A),Ci.length()>g?b=A:m=A}Ci.copy(s.B).applyAxisAngle(Gh[e],b).add(s.A).normalize(),ri.normalize();let f=this.j["thigh"+e],v=this.j["shin"+e],y=this.j["foot"+e];f.quaternion.setFromUnitVectors(Ci,ri),v.quaternion.setFromAxisAngle(Gh[e],b),Tf.copy(p.quaternion).multiply(f.quaternion).multiply(v.quaternion).invert(),y.quaternion.copy(Tf.multiply(ay.setFromAxisAngle(ry,(h+u)*kt))),this.j["guard"+e].quaternion.identity().slerp(y.quaternion,.7),Ci.set(0,-1,0).applyQuaternion(f.quaternion),this.j["skirt"+e].rotation.x=-iy(ny,Math.atan2(Ci.z,-Ci.y)/kt/10)*kt}},Cf=(i,e,t)=>({L:new C(i,e,t).normalize(),R:new C(i,-e,-t).normalize()}),Sf=new C(0,-1,0),ey=Cf(.9524,.3049,0),Gh=Cf(.9227,.1205,-.3663),ty={L:new nt().setFromUnitVectors(Sf,new C(.3441,-.9367,.0644).normalize()),R:new nt().setFromUnitVectors(Sf,new C(-.3441,-.9367,.0644).normalize())},ny=[0,7,16,25,32,38,51,62],iy=(i,e)=>{e=Lt(e,0,i.length-1.001);let t=Math.floor(e);return Ki(i[t],i[t+1],e-t)},Ef=.074,sy=.6,ry=new C(1,0,0),ri=new C,Ci=new C,Af=new Se,Tf=new nt,ay=new nt;var bn={n:600,lo:[.15952,.56917,-.10081],J:{torso:[0,.465,-.01],head:[0,.69,-.02],pad:[.172,.645,-.022],uarm:[.19,.625,-.028],siku:[.2337,.52892,-.038],farm:[.2395,.5098,-.0388]},u:2e-4,maps:{torso:{lo:[.09,.52,-.15],h:.0065,n:[38,43,39]},head:{lo:[.07,.655,-.15],h:.0066,n:[43,30,47]},uarm:{lo:[.14,.505,-.09],h:.0055,n:[29,30,24]},farm:{lo:[.165,.385,-.115],h:.0065,n:[29,32,27]}}},Pf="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";async function If(i){let e=Uint8Array.from(atob(i),t=>t.charCodeAt(0));return globalThis.DecompressionStream?new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()):(()=>{throw new Error("Browser too old")})()}var qh=.0045,Jr=.0254,Nf=new C(...bn.J.siku).sub(new C(...bn.J.uarm)).normalize(),oy=new nt().setFromEuler(new un(2*Math.PI/180,0,4*Math.PI/180,"YXZ")),cy=Nf.clone().applyQuaternion(oy),ly=new C(1,0,0),Xh=[.78,.4,.5],tr=[15e-5,15e-5,15e-5,.05,.12,.06],Lf=[6e-4,.25],nr=[4e-4,.12],Df=[[-.002,.014],[-.008,.012],[-.012,.012]],jh=40,hy=["torso","head","uarm","farm"],Co=class i{static async load(){let e=await If(Pf),t=bn.n,n=new Uint16Array(e.buffer.slice(e.byteOffset,e.byteOffset+t*6)),s=new Float32Array(t*3),r=t*6;for(let o=0;o<t*3;o++)s[o]=n[o]*5e-5+bn.lo[o%3]-bn.J.pad[o%3];let a=hy.map(o=>{let c=bn.maps[o],l=c.n[0]*c.n[1]*c.n[2],h=new Int8Array(e.buffer,e.byteOffset+r,l),u=new Float32Array(l);r+=l;for(let d=0,p=0;d<l;d++)p=p+h[d]<<24>>24,u[d]=p*bn.u;return{d:u,n:c.n,lo:c.lo,h:c.h,J:bn.J[o],R:new Float64Array(9),t:new Float64Array(3)}});return new i(s,a)}constructor(e,t){this.P=e,this.maps=t,this.side={L:this.fresh(),R:this.fresh()},this.A=new Float64Array(36),this.b=new Float64Array(6),this.c=new Float64Array(6),this.goal=new nt,this.keep={A:new Float64Array(36),b:new Float64Array(6),q:new nt,p:[0,0,0]},this.q0=new nt,this.q1=new nt,this.g=new Float64Array(3),this.q=[0,1,2,3].map(()=>new nt),this.v=new C,this.m=new Se}fresh(){return{q:new nt,p:[.002,0,0],key:null}}put(e,t,n,s,r){let a=this.m.makeRotationFromQuaternion(t).elements,o=e.R;o[0]=a[0],o[1]=a[4],o[2]=a[8],o[3]=a[1],o[4]=a[5],o[5]=a[9],o[6]=a[2],o[7]=a[6],o[8]=a[10],e.t[0]=n,e.t[1]=s,e.t[2]=r}look(e,t,n,s){let r=e.R,a=t-e.t[0],o=n-e.t[1],c=s-e.t[2],l=e.n,h=e.h,u=e.d,d=(r[0]*a+r[3]*o+r[6]*c+e.J[0]-e.lo[0])/h;if(d<0||d>=l[0]-1)return Jr;let p=(r[1]*a+r[4]*o+r[7]*c+e.J[1]-e.lo[1])/h;if(p<0||p>=l[1]-1)return Jr;let g=(r[2]*a+r[5]*o+r[8]*c+e.J[2]-e.lo[2])/h;if(g<0||g>=l[2]-1)return Jr;let b=d|0,m=p|0,f=g|0,v=d-b,y=p-m,x=g-f,A=l[2],T=l[1]*A,R=b*T+m*A+f,I=u[R],w=u[R+1],_=u[R+A],P=u[R+A+1],O=u[R+T],B=u[R+T+1],H=u[R+T+A],W=u[R+T+A+1],V=I+(w-I)*x,D=_+(P-_)*x,L=O+(B-O)*x,Z=H+(W-H)*x,te=V+(D-V)*y,oe=L+(Z-L)*y,Ce=te+(oe-te)*v;if(Ce>=qh)return Ce;let Ie=oe-te,X=(D-V)*(1-v)+(Z-L)*v,ee=((w-I)*(1-y)+(P-_)*y)*(1-v)+((B-O)*(1-y)+(W-H)*y)*v,ae=Math.hypot(Ie,X,ee)||1,se=this.g;return se[0]=(r[0]*Ie+r[1]*X+r[2]*ee)/ae,se[1]=(r[3]*Ie+r[4]*X+r[5]*ee)/ae,se[2]=(r[6]*Ie+r[7]*X+r[8]*ee)/ae,Ce}update(e,t,n){let s=t==="L"?1:-1,r=this.side[t],[a,o,c,l]=this.q,h=this.v,u=bn.J,d=(P,O)=>P.set(O.x,O.y*s,O.z*s,O.w),p=u.torso,g=this.maps;d(a,e["uarm"+t].quaternion),d(c,e.head.quaternion);let b=e["siku"+t].quaternion,m=e["farm"+t].quaternion,f=[a.x,a.y,a.z,c.x,c.y,c.z,b.x,b.y,b.z];if(r.key&&r.still>12&&f.every((P,O)=>Math.abs(P-r.key[O])<2e-5))return this.apply(e,t,s,r,n);r.still=r.key&&f.every((P,O)=>Math.abs(P-r.key[O])<2e-5)?(r.still??0)+1:0,r.key=f,this.put(g[0],l.identity(),...p),this.put(g[1],c,...u.head),this.put(g[2],a,...u.uarm),o.copy(a),h.set(u.siku[0]-u.uarm[0],u.siku[1]-u.uarm[1],u.siku[2]-u.uarm[2]).applyQuaternion(o);let v=u.uarm[0]+h.x,y=u.uarm[1]+h.y,x=u.uarm[2]+h.z;o.multiply(d(l,b)),h.set(u.farm[0]-u.siku[0],u.farm[1]-u.siku[1],u.farm[2]-u.siku[2]).applyQuaternion(o),v+=h.x,y+=h.y,x+=h.z,o.multiply(d(l,m)),this.put(g[3],o,v,y,x),l.setFromUnitVectors(cy,h.copy(Nf).applyQuaternion(a)),l.w<0&&l.set(-l.x,-l.y,-l.z,-l.w);let A=Math.hypot(l.x,l.y,l.z),T=A<1e-6?2:2*Math.atan2(A,l.w)/A,R=[l.x*T*Xh[0],l.y*T*Xh[1],l.z*T*Xh[2]],I=Math.hypot(...R)||1e-9,w=this.goal.set(R[0]/I*Math.sin(I/2),R[1]/I*Math.sin(I/2),R[2]/I*Math.sin(I/2),Math.cos(I/2)),_=this.solve(r,w,14,1);if(r.wait=Math.max(0,(r.wait??0)-1),_<-2e-4&&!r.wait){let P=r.q.clone(),O=[...r.p],B=_+.0012,H=null,W=null,V=w.clone(),D=L=>new nt().setFromAxisAngle(ly,L*Math.PI/180);for(let L of[r.good??V,V,D(-24).multiply(V),D(16).multiply(V),new nt]){r.q.copy(L),r.p=[.006,0,0];let Z=this.solve(r,w,40,0);if(Z>B&&(B=Z,H=r.q.clone(),W=[...r.p]),Z>.001)break}H?(r.q.copy(H),r.p=W,r.from={q:P.premultiply(H.clone().invert()),p:O.map((L,Z)=>L-W[Z]),t:1},r.wait=B>0?40:10):(r.q.copy(P),r.p=O,r.wait=4)}_>.0028&&(r.good??=new nt).copy(r.q),this.apply(e,t,s,r,n)}solve(e,t,n,s){let r=this.P,a=r.length,o=this.A,c=this.b,l=this.maps,h=bn.J.pad,u=this.g,d=this.c,[,,p,g]=this.q,b=this.q0.copy(e.q),m=[...e.p],f=this.q1,v=this.keep,y=1/0,x=Jr,A=1;for(let T=0;T<=n;T++){o.fill(0),c.fill(0);let R=Jr,I=0,w=this.m.makeRotationFromQuaternion(e.q).elements,_=p.copy(t).multiply(g.copy(e.q).invert());_.w<0&&_.set(-_.x,-_.y,-_.z,-_.w),f.copy(b).multiply(g.copy(e.q).invert()),f.w<0&&f.set(-f.x,-f.y,-f.z,-f.w);for(let D=0;D<3;D++){let L=2*(D===0?_.x:D===1?_.y:_.z),Z=2*(D===0?f.x:D===1?f.y:f.z),te=(D?0:.002)-e.p[D],oe=m[D]-e.p[D],Ce=e.p[D]-Math.min(Df[D][1],Math.max(Df[D][0],e.p[D])),Ie=D+3;o[D*7]=tr[D]+nr[0]*s,c[D]=tr[D]*L+nr[0]*s*Z,o[Ie*7]=tr[Ie]+nr[1]*s+(Ce?jh:0),c[Ie]=tr[Ie]*te+nr[1]*s*oe-jh*Ce,I+=tr[D]*L*L+nr[0]*s*Z*Z+tr[Ie]*te*te+nr[1]*s*oe*oe+jh*Ce*Ce}for(let D=0;D<a;D+=3){let L=r[D],Z=r[D+1],te=r[D+2],oe=w[0]*L+w[4]*Z+w[8]*te,Ce=w[1]*L+w[5]*Z+w[9]*te,Ie=w[2]*L+w[6]*Z+w[10]*te,X=oe+h[0]+e.p[0],ee=Ce+h[1]+e.p[1],ae=Ie+h[2]+e.p[2];for(let se=0;se<4;se++){let we=this.look(l[se],X,ee,ae);if(we>=qh)continue;we<R&&(R=we);let De=qh-we;I+=De*De,d[0]=Ce*u[2]-Ie*u[1],d[1]=Ie*u[0]-oe*u[2],d[2]=oe*u[1]-Ce*u[0],d[3]=u[0],d[4]=u[1],d[5]=u[2];for(let Ne=0;Ne<6;Ne++){c[Ne]+=d[Ne]*De;for(let $e=0;$e<=Ne;$e++)o[Ne*6+$e]+=d[Ne]*d[$e]}}}if(I<y){let D=y-I;if(y=I,x=R,v.A.set(o),v.b.set(c),v.q.copy(e.q),v.p=[...e.p],A=Math.max(.5,A*.4),D<I*1e-4)break}else if(o.set(v.A),c.set(v.b),e.q.copy(v.q),e.p=[...v.p],A*=5,A>4e3)break;if(T===n)break;for(let D=0;D<3;D++)o[D*7]+=Lf[0]*A,o[(D+3)*7]+=Lf[1]*A;let P=uy(o,c),O=Math.hypot(P[0],P[1],P[2]),B=Math.hypot(P[3],P[4],P[5]),H=Math.min(1,.12/(O+1e-9),.006/(B+1e-9)),W=O*H/2,V=O?Math.sin(W)/O:0;e.q.premultiply(g.set(P[0]*V,P[1]*V,P[2]*V,Math.cos(W))).normalize();for(let D=0;D<3;D++)e.p[D]+=P[D+3]*H}return e.q.copy(v.q),e.p=[...v.p],x}apply(e,t,n,s,r=1/60){let a=e["pad"+t],o=bn.J,c=this.q[3].copy(s.q),l=this.v.set(...s.p),h=s.from;if(h){h.t=Math.max(0,h.t-r/.16);let u=h.t*h.t*(3-2*h.t);c.multiply(this.q1.identity().slerp(h.q,u)),l.x+=h.p[0]*u,l.y+=h.p[1]*u,l.z+=h.p[2]*u,h.t||(s.from=null)}a.quaternion.set(c.x,c.y*n,c.z*n,c.w),a.position.set((o.pad[0]-o.torso[0]+l.x)*n,o.pad[1]-o.torso[1]+l.y,o.pad[2]-o.torso[2]+l.z)}};function uy(i,e){let t=new Float64Array(6);for(let n=0;n<6;n++)for(let s=0;s<=n;s++){let r=i[n*6+s];for(let a=0;a<s;a++)r-=i[n*6+a]*i[s*6+a];i[n*6+s]=n===s?Math.sqrt(Math.max(r,1e-12)):r/i[s*7]}for(let n=0;n<6;n++){let s=e[n];for(let r=0;r<n;r++)s-=i[n*6+r]*t[r];t[n]=s/i[n*7]}for(let n=5;n>=0;n--){let s=t[n];for(let r=n+1;r<6;r++)s-=i[r*6+n]*t[r];t[n]=s/i[n*7]}return t}var{clamp:Zr,lerp:Ji,damp:Po}=St,dy=i=>Math.atan2(Math.sin(i),Math.cos(i)),Yh=(i,e,t)=>(t=Zr((t-i)/(e-i),0,1),t*t*(3-2*t)),Uf=async i=>{let e=await vo(i);return new yo().setMeshoptDecoder(js).parseAsync(e.buffer,"")};function kf(i,e=()=>!1,t=null){let n=[],s=new Map,r=[],a=[],o=[],c=[],l=[],h=[],u=new C,d=new Oe,p=[];i.updateMatrixWorld(!0),i.traverse(A=>{if(!A.isMesh||e(A))return;let T=A.parent;s.has(T)||(s.set(T,n.length),n.push(T));let R=s.get(T),I=A.geometry,w=I.attributes.position,_=I.attributes.normal,P=I.attributes.color,O=r.length/3;A.updateMatrix(),d.getNormalMatrix(A.matrix);let B=A.matrix.determinant()*T.matrixWorld.determinant()<0,H=A.material,W=H.color;for(let L=0;L<w.count;L++){u.fromBufferAttribute(w,L).applyMatrix4(A.matrix),r.push(u.x,u.y,u.z),u.fromBufferAttribute(_,L).applyMatrix3(d).normalize(),a.push(u.x,u.y,u.z);let Z=P&&P.itemSize>3?P.getW(L):1;o.push((P?P.getX(L):1)*W.r,(P?P.getY(L):1)*W.g,(P?P.getZ(L):1)*W.b,.3+.7*Yh(0,.95,Z)),c.push(H.roughness??.5,H.metalness??0),l.push(R)}let V=I.index,D=V?V.count:w.count;for(let L=0;L<D;L+=3){let Z=O+(V?V.getX(L):L),te=O+(V?V.getX(L+1):L+1),oe=O+(V?V.getX(L+2):L+2);B?h.push(Z,oe,te):h.push(Z,te,oe)}p.push(A)}),p.forEach(A=>A.removeFromParent());let g=new bt,b=l.length,m=(A,T)=>new ot(A,T);g.setAttribute("position",m(r,3)),g.setAttribute("normal",m(a,3)),g.setAttribute("warna",m(o,4)),g.setAttribute("rm",m(c,2));let f=new Uint8Array(b*4),v=new Uint8Array(b*4);for(let A=0;A<b;A++)f[A*4]=l[A],v[A*4]=255;g.setAttribute("skinIndex",new qe(f,4)),g.setAttribute("skinWeight",new qe(v,4,!0)),g.setIndex(h);let y=new _i(g,Wr({name:"lense"})),x=new wi(n,n.map(()=>new Se));return y.bindMode="detached",y.bind(x,new Se),y.frustumCulled=!1,y}var Ff=(i,e,t,n,s)=>{let r=e==="L"?1:-1;i["uarm"+e]=[t[0],t[1]*r,t[2]*r],i["farm"+e]=[n,0,0],i["hand"+e]=[s[0],s[1]*r,s[2]*r]},fy=(i,e)=>({dur:9999,own:!0,mood:e,fn:i});Object.assign(Wh,{belai:fy((i,e,t,n)=>{let s=Yh(0,.45,i),r=n.usap??0,a=Math.sin(n.usapT??0);e.pelvisY=Ji(e.pelvisY,t.rendah?-.135:-.115,s),e.torso=[20*s,-10*s,0],e.head=[6*s,-14*s,-7*s+a*3*r],Ff(e,"R",[Ji(2,(t.rendah?-50:-58)+a*5*r,s),6*s,Ji(4,6+a*6*r,s)],Ji(-9,-16-a*6*r,s),[-8*s,0,a*8*r]),Ff(e,"L",[-30*s,-20*s,14*s],-46*s-9*(1-s),[0,40*s,0]),i>.15&&(e.grip.R="open"),e.leg={L:[0,.05*s,0],R:[0,-.05*s,14*s]},e.look={x:-.35*s,y:-.6*s},e.mood=n.sayang?"love":"happy"},"happy")});var Io=class i extends Ro{static async buka(){let[e,t]=await Promise.all([Uf("lense.glb"),Co.load()]);return new i(e,t)}constructor(e,t){super(e,t,{height:1.3,floorY:0,lite:!0}),this.lens.visible=!1,this.kulit=kf(this.root,n=>n===this.face.mesh||n===this.lens),this.mau={x:0,z:0,lari:!1},this.kel=0,this.pos.set(0,0,0),this.mood=null,this.tanah=()=>0,this.halang=(n,s)=>s,this.gy=0,this.stride=.07,this.stance=.6,this.lift=.034,this.boot=1,this.face.boot=1}async kamera(){let e=this.camera(await Uf("kamera.glb"));this.give("camera",e);let t=kf(e.g,n=>n===e.glow);return e.glow.visible=!1,this.kam=t,t}mulaAksi(e,t={}){this.clear(),this.push({type:"act",name:e,...t})}locomotion(e){let t=this.mau,n=Math.min(1,Math.hypot(t.x,t.z)),s=this.act&&this.act.def.own&&this.act.name==="belai",r=s?0:n*(t.lari?3.3:1.55);this.kel=Po(this.kel,r,r>this.kel?7:11,e),this.kel<.02&&!r&&(this.kel=0);let a=0,o=this.hadap??(n>.05&&!s?Math.atan2(t.x,t.z):null);if(o!==null){let v=dy(o-this.yaw);a=Zr(v*9,-9,9),this.hadap!==void 0&&this.hadap!==null&&Math.abs(v)<.03&&(this.yaw=o,a=0)}this.yaw+=a*e,this.turn=Po(this.turn??0,Zr(a,-3,3),10,e);let c=this.kel,l=Yh(1.7,3.1,c),h=this.k;this.stance=Ji(.58,.4,l);let u=Ji(.66,.36,Zr(c/3.3,0,1));this.speed=Zr(c/1.1,0,1),this.stride=this.speed>.01?c*this.stance*u/(2*h*this.speed):.07,this.lift=Ji(.034,.075,l),this.ran=l;let d=!c&&Math.abs(a)>.6?.8:0;this.step=Po(this.step,c>.05?1:d,12,e),this.step>.02?this.phase=(this.phase+e/u)%1:this.phase=0;let p=c*e,g={x:this.pos.x,z:this.pos.z},b={x:g.x+Math.sin(this.yaw)*p,z:g.z+Math.cos(this.yaw)*p},m=this.halang(g,b,.3),f=Math.hypot(m.x-g.x,m.z-g.z);p>0&&f<p*.35&&(this.kel*=.8),this.pos.x=m.x,this.pos.z=m.z,this.gy=Po(this.gy,this.tanah(m.x,m.z),16,e),this.floorY=this.gy+l*Math.abs(Math.sin(this.phase*Math.PI*2))*.03}kemas(e){this.update(e),this.root.updateMatrixWorld(!0)}};var{clamp:ir,lerp:b1,damp:Qr}=St,$r=i=>Math.atan2(Math.sin(i),Math.cos(i)),Zi=(i,e)=>i+Math.random()*(e-i),x1=Math.PI*2,py=[["position",Uint16Array,3,0,!0],["normal",Int8Array,3,8,!0],["petak",Uint16Array,2,12,!0],["skinIndex",Uint8Array,4,16,!1],["skinWeight",Uint8Array,4,20,!0]],my=[["position",Uint16Array,3,0,!0],["normal",Int8Array,3,8,!0],["ww",Uint8Array,4,12,!0]],Kh=-.5,Jh=1.2,Zh=class{constructor(e,t,n){let s=e.l["k_"+t],r=s.j;this.g=new ft;let a=this.inner=new ft;a.rotation.x=-Math.PI/2,this.g.add(a),this.rest=r.map(h=>new C(...h)),this.b=r.map((h,u)=>{let d=new gt;return d.position.copy(this.rest[u]),u&&d.position.sub(this.rest[u===3?2:0]),d}),this.b.forEach((h,u)=>(u?this.b[u===3?2:0]:a).add(h));let o=h=>{let u=h.attributes.position,d=new Float32Array(u.count*3);for(let p=0;p<u.count;p++)d.set([u.getX(p)*Jh+Kh,u.getY(p)*Jh+Kh,u.getZ(p)*Jh+Kh],p*3);return h.setAttribute("position",new qe(d,3)),h},c=o(Ks(s,py));c.setAttribute("warna",new qe(new Float32Array(s.n*4).fill(1),4)),c.setAttribute("rm",new qe(new Float32Array(s.n*2).fill(.6),2));let l=this.rest.map(h=>new Se().makeTranslation(-h.x,-h.y,-h.z));this.m=new _i(c,Wr({map:n,name:"kucing"})),this.m.bindMode="detached",this.m.bind(new wi(this.b,l),new Se),this.m.frustumCulled=!1,this.m.matrixAutoUpdate=!1,this.mata={};for(let h of["buka","pejam"]){let u=e.l["k_"+t+"_"+h],d=o(Ks(u,my)),p=d.attributes.ww,g=new Float32Array(u.n*4),b=new Float32Array(u.n*2);for(let f=0;f<u.n;f++){let v=x=>x*x*4,y=p.getW(f)>.5;g.set([v(p.getX(f)),v(p.getY(f)),v(p.getZ(f)),y?2:1],f*4),b.set([.2,0],f*2)}d.setAttribute("warna",new qe(g,4)),d.setAttribute("rm",new qe(b,2)),d.deleteAttribute("ww");let m=new Qe(d,Wr({skin:!1,name:"mata"}));m.position.copy(this.rest[1]).negate(),this.b[1].add(m),m.frustumCulled=!1,this.mata[h]=m}this.mata.pejam.visible=!1}warna(e,t){for(let n of[this.m,this.mata.buka,this.mata.pejam])n.material.uniforms.uAmb.value.copy(e),n.material.uniforms.uSv.value=t}},Lo=class{constructor(e,t,n,s,r){Object.assign(this,{id:t,def:n,nama:n.nama,scene:r}),this.g=new ft,r.add(this.g),this.rupa={};for(let a of n.pose){let o=this.rupa[a]=new Zh(e,`${t}-${a}`,s[`${t}-${a}`]);this.g.add(o.g),r.add(o.m)}this.diam=n.pose.find(a=>a!=="walk"),this.pos=new C(n.x,0,n.z),this.home=this.pos.clone(),this.yaw=n.yaw??0,this.s=n.s??1,this.now=null,this.pop=1,this.set(this.diam),this.t=Zi(0,9),this.state="duduk",this.wait=Zi(3,7),this.v=0,this.ph=0,this.look=0,this.lookY=0,this.tilt=0,this.kelip=Zi(1,4),this.sayang=0,this.usap=0,this.takut=0,this.y=0,this.hop=0,this.bayang=n.bayang,this.head=new C}set(e){if(this.now!==e){for(let t in this.rupa){let n=t===e;this.rupa[t].g.visible=n,this.rupa[t].m.visible=n}this.now=e,this.pop=0}}pergi(e,t,n){this.tuju={x:e,z:t},this.state=n?"lari":"jalan",this.set("walk")}terkejut(e){if(this.state==="lari"||this.def.selamba)return!1;this.takut=1,this.hop=1;let t=this.def.titik.map(n=>[Math.hypot(n[0]-e.x,n[1]-e.z)-.35*Math.hypot(n[0]-this.pos.x,n[1]-this.pos.z)+Zi(0,1.5),n]).sort((n,s)=>s[0]-n[0])[0][1];return this.pergi(t[0],t[1],!0),!0}update(e,t){this.t+=e;let n=Math.hypot(t.p.pos.x-this.pos.x,t.p.pos.z-this.pos.z),s=this.t;this.jarak=n;let r=null,a=0;if(this.state==="jalan"||this.state==="lari"){let y=this.tuju,x=y.x-this.pos.x,A=y.z-this.pos.z,T=Math.hypot(x,A),R=this.state==="lari"?3.4:.62;if(T<.12||(this.lama=(this.lama??0)+e)>14)this.state="duduk",this.lama=0,this.v=0,this.set(this.diam),this.wait=Zi(5,11),y.yaw!==void 0?this.aim=y.yaw:this.aim=this.yaw;else{this.yaw+=ir($r(Math.atan2(x,A)-this.yaw)*8,-7,7)*e,this.v=Qr(this.v,R*Math.max(.2,Math.cos($r(Math.atan2(x,A)-this.yaw))),8,e);let I=t.halang(this.pos,{x:this.pos.x+Math.sin(this.yaw)*this.v*e,z:this.pos.z+Math.cos(this.yaw)*this.v*e},.12,!0);this.pos.x=I.x,this.pos.z=I.z}}else if(this.state==="duduk"){if(this.v=0,this.wait-=e,n<3.2&&(r=t.p.pos),this.panggil>0&&(this.panggil-=e,r=t.kamera,a=.12),this.def.manja&&n<4.2&&n>1.25&&t.p.kel<.1&&this.wait<2&&!t.sibuk){let y=Math.atan2(this.pos.x-t.p.pos.x,this.pos.z-t.p.pos.z);this.pergi(t.p.pos.x+Math.sin(y)*1,t.p.pos.z+Math.cos(y)*1),this.tuju.yaw=y+Math.PI}else if(this.wait<0&&!this.def.selamba&&n>2.4){let y=this.def.titik[Math.random()*this.def.titik.length|0];this.pergi(y[0],y[1])}else this.wait<0&&(this.wait=Zi(3,6));if(this.def.selamba&&n>2&&(r=null),this.def.manja&&n<2&&this.aim===void 0&&(this.aim=Math.atan2(t.p.pos.x-this.pos.x,t.p.pos.z-this.pos.z)),this.aim!==void 0){let y=$r(this.aim-this.yaw);this.yaw+=ir(y*5,-4,4)*e,Math.abs(y)<.04&&(this.aim=void 0)}}else this.state==="belai"&&(this.v=0,this.aim!==void 0&&(this.yaw+=ir($r(this.aim-this.yaw)*7,-5,5)*e));this.takut=Math.max(0,this.takut-e*.6),this.hop=Math.max(0,this.hop-e*3),this.pop=Math.min(1,this.pop+e*5.5),this.y=Qr(this.y,t.tanah(this.pos.x,this.pos.z)+(this.def.tinggi??0),14,e);let o=this.rupa[this.now],c=1+.16*Math.sin(this.pop*Math.PI)*(1-this.pop)-0,l=1-.18*(1-this.pop)**2;this.g.position.set(this.pos.x,this.y+Math.sin(this.hop*Math.PI)*.22,this.pos.z),this.g.rotation.y=this.yaw;let h=Math.sin(s*(this.def.tidur?1.3:2.1))*.012;this.g.scale.set(this.s*c*(1+h*.5),this.s*l*(1+h),this.s*c);let u=0,d=0;if(r){let y=$r(Math.atan2(r.x-this.pos.x,r.z-this.pos.z)-this.yaw);u=ir(y,-1,1)*(Math.abs(y)<2.3?1:0),d=a+ir((r.y+(r===t.p.pos?.9:0)-this.y-.35)*.35/Math.max(.8,n),-.1,.42)}else this.state==="duduk"&&(u=Math.sin(s*.37)*.35*(Math.sin(s*.13)>0?1:.2));let p=this.state==="belai"?1:0;this.look=Qr(this.look,u*(1-p),6,e),this.lookY=Qr(this.lookY,d+p*.16,6,e),this.tilt=Qr(this.tilt,p*(Math.sin(s*2.4)*.13*(.35+this.usap))+(this.panggil>0?.22:0),7,e),o.b[1].rotation.set(-this.lookY,this.tilt,this.look,"ZXY");let b=this.state==="lari"?1:0,m=this.state==="jalan"?1.2:p?1.6:.7;if(o.b[2].rotation.set(b*.5,0,Math.sin(s*m*1.4)*(this.now==="walk"?.22:.1)),o.b[3].rotation.set(0,0,Math.sin(s*m*1.4-.9)*(this.now==="walk"?.4:.2)),this.now==="walk"){this.ph+=e*this.v*(b?5.2:11);let y=b?.85:.5;[0,Math.PI,b?.6+Math.PI:Math.PI,b?.6+Math.PI:0].forEach((x,A)=>{o.b[4+A].rotation.x=Math.sin(this.ph+(b&&A<2?A*.5:x))*y*ir(this.v/.5,0,1)}),o.b[0].rotation.x=b*Math.sin(this.ph)*.13,o.b[0].position.z=Math.abs(Math.sin(this.ph))*(b?.05:.012)}this.kelip-=e,this.kelip<0&&(this.kelip=Zi(2.2,5.5));let f=this.kelip<.11||p&&this.usap>.12||this.def.tidur&&this.state==="duduk"&&!(this.panggil>0)&&this.sayang<1&&Math.sin(s*.21)>-.75;this.pejam=f,o.mata.buka.visible=!f,o.mata.pejam.visible=f,this.g.updateMatrixWorld(!0),o.b[1].getWorldPosition(this.head),this.head.y+=.07*this.s;let v=t.prob(this.pos.x,this.pos.z);o.warna(v.amb,v.sun)}};var{clamp:ea,damp:Of,lerp:Qi}=St,Bf=(i,e,t)=>(t=ea((t-i)/(e-i),0,1),t*t*(3-2*t)),gy=[[-4.12,4.12,-36.9,25.35],[-12.4,12.4,-15.85,-11.15],[-12.8,12.8,-36.9,-31.3]],zf=[[-4.4,-3.5,-4.8,-3.7],[3.5,4.4,1.5,3.6],[-4.4,-3.5,-24.6,-23.6],[3.1,4.4,-9.95,-7.2],[3.62,4.4,-2.65,.05],[3.7,4.4,10.1,13.9],[-4.4,-3.68,-29.9,-25.3],[-4.4,-3.65,-23,-21.4],[3.55,4.4,-22,-19.8],[3.72,4.4,3.6,5.7]],by=[[-3.25,-10.45,.16],[3.25,-10.45,.16],...[-29,-17.4,-10,1.6,8.7,18.2].map(i=>[-3.25,i,.19]),[3.5,-10.9,.27],[-3.5,-10.2,.08],[3.5,-16.9,.08],[-3.6,-18.7,.28],[-4.1,-18,.26],[-3.55,-5.7,.28],[-4.15,-9.8,.24],[-4.15,-5,.24],[-3.55,3.5,.28],[-4.15,2.9,.24],[-4.15,8.1,.24],[-3.5,19.5,.36],[3.5,24.6,.36]],Do=[["position",Uint16Array,3,0,!0],["warna",Uint8Array,4,8,!0]],xy=[["position",Uint16Array,3,0,!0],["petak",Uint16Array,2,8,!0],["warna",Uint8Array,4,12,!0]],No=class i{static async buka(e){let[t,n,s,r,a]=await Promise.all([Hr("bandar.bin"),Ys("lm.webp",{flipY:!1,generateMipmaps:!1,minFilter:Ut,anisotropy:1}),Ys("langit.webp",{wrapS:Ln}),Ys("prob.webp"),Hr("tren.bin")]);return new i(e,t,n,s,r,a)}constructor(e,t,n,s,r,a){this.scene=e;let o=t.m;Nn.uLm.value=n,Nn.uSky.value=s,Nn.uLat0.value=o.langit.lat0,Nn.uSun.value.fromArray(o.matahari),Nn.uNoise.value=yy();let c=new Se().set(1,0,0,0,0,0,1,0,0,-1,0,0,0,0,0,1),l=c.clone().multiply(new Se().makeTranslation(...o.lo)).multiply(new Se().makeScale(o.sc,o.sc,o.sc));this.basis=c,this.mx=l;let h=(g,b,m=Do,f=0)=>{let v=Ks(t.l[g],m),y=new Qe(v,b);return y.matrixAutoUpdate=!1,y.matrix.copy(l),y.matrixWorld.copy(l),y.frustumCulled=!1,y.renderOrder=f,e.add(y),y};this.bahan={besar:h("besar",Un.besar(),xy),kecil:h("kecil",Un.bucu({side:Rt})),licin:h("licin",Un.bucu()),daun:h("daun",Un.daun(),Do,1),terang:h("terang",Un.terang()),kaca:h("kaca",Un.kaca(),Do,5)};let u=new Qe(new so(100,32,24),Un.langit());u.frustumCulled=!1,u.renderOrder=3,e.add(u),this.dome=u;let d=new Dn(700,300).rotateX(-Math.PI/2);d.setAttribute("warna",new qe(new Float32Array(16).map((g,b)=>b%4===3?.8:.5),4));let p=new Qe(d,Un.kaca());p.position.set(0,-1.42,204),p.renderOrder=4,e.add(p),this.bacaProb(r,o.prob),this.lampu(),this.kelopak(),this.tren(a),this.t=0}bacaProb(e,t){let n=e.image,s=document.createElement("canvas");s.width=n.width,s.height=n.height;let r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(n,0,0),this.pd=r.getImageData(0,0,s.width,s.height).data,this.P=t,this.amb=new Me,this.last={amb:new Me,sun:0},e.dispose()}prob(e,t){let n=this.P,s=n.nx,r=n.ny,a=ea((e-n.x0)/(n.x1-n.x0),0,1)*(s-1),o=ea((n.y1+t)/(n.y1-n.y0),0,1)*(r-1),c=Math.min(s-2,a|0),l=Math.min(r-2,o|0),h=a-c,u=o-l,d=(v,y,x)=>{let A=(y*s+v)*4;return this.pd[A+x]/255},p=(v,y)=>Qi(Qi(d(c,l+v,y),d(c+1,l+v,y),h),Qi(d(c,l+1+v,y),d(c+1,l+1+v,y),h),u),g=[0,1,2].map(v=>{let y=p(0,v);return y*y*4}),b=p(r,0),m={amb:new Me,sun:b},f=Nn.uSun.value.y*2.23*b;return m.amb.setRGB(Math.max(.14,g[0]-f),Math.max(.12,g[1]-f*.485),Math.max(.13,g[2]-f*.189)),m}tanah(e,t){let n=-t,s=.04;return Math.abs(e)>3&&Math.abs(e)<4.6&&(n>-30.7&&n<-16.4||n>-10.6&&n<19.2)&&(s=.145),Math.abs(e)<3.4&&(s=Math.max(s,.04+.3*Bf(19.2,20,n)*(1-Bf(24.1,24.9,n)))),s}dalam(e,t,n,s){let r=s?-.1:0;for(let[a,o,c,l]of gy)if(e>a+r&&e<o-r&&t>c+r&&t<l-r)return!0;return!1}halang(e,t,n,s){let r=t.x,a=-t.z,o=e.x,c=-e.z;this.dalam(r,a,n,s)||(this.dalam(r,c,n,s)?a=c:this.dalam(o,a,n,s)?r=o:(r=o,a=c));for(let[l,h,u,d]of zf){let p=ea(r,l,h),g=ea(a,u,d),b=r-p,m=a-g,f=Math.hypot(b,m);if(f<n)if(f>1e-5)r=p+b/f*n,a=g+m/f*n;else{let v=[r-l,h-r,a-u,d-a],y=Math.min(...v);y===v[0]?r=l-n:y===v[1]?r=h+n:y===v[2]?a=u-n:a=d+n}}for(let[l,h,u]of by){let d=r-l,p=a-h,g=Math.hypot(d,p),b=u+n;g<b&&g>1e-5&&(r=l+d/g*b,a=h+p/g*b)}return this.tutup>.5&&(c<19.7&&a>19.1-n&&(a=Math.min(a,Math.max(c,19.1-n))),c>24.3&&a<24.9+n&&(a=Math.max(a,Math.min(c,24.9+n)))),!this.dalam(r,a,n,s)&&this.dalam(o,c,n,s)&&(r=o,a=c),{x:r,z:-a}}padat(e,t,n){let s=-n;if(!this.dalam(e,s,0,!0)&&t<5)return!0;for(let[r,a,o,c]of zf)if(t<.95&&e>r&&e<a&&s>o&&s<c)return!0;return!1}kameraMuat(e,t){return this.dalam(e,-t,0,!0)}lampu(){let e=[],t=(o,c,l,h,u)=>e.push([o,l,-c,h,u]);for(let o of[-6.2,-.2,3.2,9.3,15.2])for(let c=1;c<8;c++){let l=c/8;t(-4.5+9*l,o,5-4*l*(1-l)*.55-.22,1.05,c%2===0?[1,.32,.16]:[1,.8,.5])}for(let[o,c]of[[-4.2,-3.3],[-4.2,1.3],[4.2,-22.8],[4.2,-22.1],[4.2,-19.1],[4.2,-18.4]])t(o,c,2,1.3,[1,.3,.14]);for(let o of[-29,-17.4,-10,1.6,8.7,18.2])t(-2.17,o,4.8,1.8,[1,.72,.4]);for(let o of[-1,1])t(o*2.945,26.9,1.15,1.3,[1,.62,.28]),t(o*2.1,50.3,9.8,2.6,[1,.8,.55]);let n=e.length,s=new bt,r=(o,c)=>new ot(o,c);s.setAttribute("position",r(e.flatMap(o=>o.slice(0,3)),3)),s.setAttribute("sz",r(e.map(o=>o[3]),1)),s.setAttribute("wc",r(e.flatMap(o=>o[4]),3));let a=new Ct({uniforms:{uH:{value:800}},transparent:!0,depthWrite:!1,blending:Hi,vertexShader:"attribute float sz; attribute vec3 wc; varying vec3 vC; uniform float uH; void main() { vC = wc; vec4 p = modelViewMatrix * vec4(position, 1.0); p.xyz += normalize(p.xyz) * -0.3; gl_Position = projectionMatrix * p; gl_PointSize = clamp(sz * uH / -p.z, 2.0, 420.0); }",fragmentShader:"varying vec3 vC; void main() { float d = length(gl_PointCoord - 0.5) * 2.0; float a = pow(max(1.0 - d, 0.0), 2.6) * 0.34; gl_FragColor = vec4(vC * a, 1.0); }"});this.halo=new Gs(s,a),this.halo.frustumCulled=!1,this.halo.renderOrder=8,this.scene.add(this.halo),this.haloU=a.uniforms}kelopak(){let t=new uo,n=new Dn(.05,.034);t.index=n.index,t.setAttribute("position",n.attributes.position);let s=new Float32Array(280);for(let o=0;o<280;o++)s[o]=Math.random();t.setAttribute("sd",new Qn(s,4)),t.instanceCount=70;let r=new Ct({side:Rt,uniforms:{uTime:Nn.uTime,uC:{value:new C}},vertexShader:"attribute vec4 sd; uniform float uTime; uniform vec3 uC; varying float vS; mat2 r(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); } void main() { vec3 B = vec3(14.0, 6.0, 14.0); vec3 p = sd.xyz * B; p.y -= uTime * (0.28 + sd.w * 0.22); p.x += uTime * 0.22 + sin(uTime * 0.9 + sd.w * 40.0) * 0.35; p.z += cos(uTime * 0.7 + sd.x * 40.0) * 0.3; vec3 o = uC - B * 0.5; p = mod(p - o, B) + o; vec3 q = position; q.xy = r(uTime * 2.0 + sd.w * 30.0) * q.xy; q.yz = r(uTime * 1.6 + sd.y * 30.0) * q.yz; vS = 0.8 + 0.4 * sd.z; gl_Position = projectionMatrix * viewMatrix * vec4(p + q, 1.0); }",fragmentShader:"varying float vS; void main() { gl_FragColor = vec4(vec3(1.0, 0.72, 0.8) * vS, 1.0); }"}),a=new Qe(t,r);a.frustumCulled=!1,a.renderOrder=6,this.scene.add(a),this.kC=r.uniforms.uC}tren(e){let t=s=>{let r=new ft,a=new Qe(Ks(e.l[s],Do),Un.bucu({side:Rt}));return a.matrixAutoUpdate=!1,a.matrix.copy(this.basis).multiply(new Se().makeTranslation(...e.m.lo)).multiply(new Se().makeScale(e.m.sc,e.m.sc,e.m.sc)),a.frustumCulled=!1,r.add(a),this.scene.add(r),r};this.kereta=t("tren"),this.kereta.position.set(-80,.32,-22),this.lengan=[t("lengan"),t("lengan")],this.lengan[0].position.set(-3.2,1.1,-19.3),this.lengan[1].position.set(3.2,1.1,-24.8),this.lengan[1].rotation.y=Math.PI,this.tutup=0,this.jad=14,this.laju=0,this.kelip=new ft;let n=(s,r,a)=>{let o=new zs(new qi({map:vy(),color:"#ff3a20",blending:Hi,depthWrite:!1,transparent:!0}));return o.scale.setScalar(.75),o.position.set(s,a,-r),this.kelip.add(o),o};this.lm=[[n(-3.77,19.3,2.48),n(-3.23,19.3,2.48)],[n(3.77,24.8,2.48),n(3.23,24.8,2.48)]],this.scene.add(this.kelip),this.kelip.visible=!1}update(e,t,n,s){this.t+=e,Nn.uTime.value=this.t,this.dome.position.copy(n.position),this.kC.value.copy(t);let r=-t.z,a=r>18.9&&r<25;if(this.jad-=e,this.jad<0&&!this.lalu&&(a?this.jad=2:(this.lalu=1,this.tl=0,this.arah=Math.random()<.5?1:-1)),this.lalu){this.tl+=e;let o=3.6,c=8.5,l=(this.tl-o)/c;this.tutup=Of(this.tutup,l<.86?1:0,3.2,e),this.kelip.visible=l<.9;let h=Math.floor(this.tl*2.4)%2;this.lm.forEach(u=>{u[0].visible=!!h,u[1].visible=!h}),l<.9&&h!==this.on&&(this.on=h,s?.loceng(h,Math.hypot(t.x,r-20))),l>0&&l<1?(this.kereta.position.x=this.arah*Qi(-62,62,l),s?.gerabak(1-Math.min(1,Math.hypot(this.kereta.position.x-t.x,22-r)/34))):s?.gerabak(0),l>1.12&&(this.lalu=0,this.jad=38+Math.random()*25,this.kereta.position.x=-80)}else this.tutup=Of(this.tutup,0,3,e);this.lengan[0].rotation.z=this.lengan[1].rotation.z=(1-this.tutup)*1.28}},Qh;function vy(){if(Qh)return Qh;let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.5)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),Qh=new Ws(i)}function yy(){let e=new Uint8Array(262144),t=r=>{let a=Float32Array.from({length:r*r},Math.random),o=new Float32Array(256*256);for(let c=0;c<256;c++)for(let l=0;l<256;l++){let h=l/256*r,u=c/256*r,d=h|0,p=u|0,g=h-d,b=u-p,m=v=>v*v*(3-2*v),f=(v,y)=>a[y%r*r+v%r];o[c*256+l]=Qi(Qi(f(d,p),f(d+1,p),m(g)),Qi(f(d,p+1),f(d+1,p+1),m(g)),m(b))}return o},n=[t(128),t(32),t(12),t(64)];for(let r=0;r<256*256;r++)e[r*4]=255*(n[0][r]*.6+n[1][r]*.4),e[r*4+1]=255*(n[2][r]*.6+n[1][r]*.4),e[r*4+2]=255*n[3][r],e[r*4+3]=255;let s=new Hs(e,256,256);return s.wrapS=s.wrapT=Ln,s.magFilter=Ut,s.minFilter=Kt,s.generateMipmaps=!0,s.needsUpdate=!0,s}var sr={smooth:{label:"Smooth",note:"Quiet servos, rubber soles",motors:[["sine",330,1400,.3,.017],["sine",430,1600,.22,.011],["sine",176,620,.55,.016]],step:(i,e,t)=>{i.tone(e,96-t*8,58,.1,.24,"sine",.007),i.hit(e,520,.6,.055,.3,"lowpass"),i.hit(e+.004,2600,2,.01,.035)},jump:(i,e)=>i.hit(e,380,1.1,.26,.42,"bandpass",1500),land:(i,e)=>{i.tone(e,88,46,.17,.42,"sine",.007),i.hit(e,460,.6,.09,.42,"lowpass"),i.tone(e+.03,520,260,.13,.012)}},mecha:{label:"Mecha",note:"Heavy, hydraulic, full size",motors:[["sawtooth",92,560,.55,.05],["sawtooth",124,700,.35,.026],["sawtooth",55,330,.85,.06]],step:(i,e,t)=>{i.tone(e,74-t*5,33,.28,.6,"sine",.006),i.clank(e+.006,1-t*.07,.03),i.hit(e+.07,3600,.7,.2,.055)},jump:(i,e)=>{i.hit(e,2400,.6,.34,.2,"bandpass",5200),i.tone(e,48,96,.24,.3)},land:(i,e)=>{i.tone(e,70,28,.5,.85,"sine",.006),i.clank(e+.006,.8,.06),i.hit(e+.06,3200,.6,.45,.11)}},toy:{label:"Toy",note:"Tiny motors, clip-clop feet",motors:[["triangle",590,2600,.1,.013,19],["triangle",740,2800,.08,.009,23],["triangle",410,1900,.1,.008,15]],step:(i,e,t)=>{let n=t?640:810;i.tone(e,n,n*.93,.05,.17,"sine",.002),i.tone(e,n*2.4,n*2.3,.018,.035,"sine",.001)},jump:(i,e)=>i.tone(e,360,1020,.17,.1,"triangle"),land:(i,e)=>{i.tone(e,620,250,.13,.12,"triangle"),i.tone(e+.1,300,420,.08,.06,"triangle"),i.tone(e,640,590,.05,.16,"sine",.002)}},soft:{label:"Soft",note:"Footpads only, no motors",motors:[],step:(i,e,t)=>{i.hit(e,300+t*40,.5,.075,.26,"lowpass"),i.tone(e,72,54,.07,.12,"sine",.008)},jump:(i,e)=>i.hit(e,300,.7,.24,.28,"bandpass",800),land:(i,e)=>{i.hit(e,280,.5,.13,.42,"lowpass"),i.tone(e,66,44,.13,.22,"sine",.008)}},arcade:{label:"Arcade",note:"8-bit blips",motors:[["square",165,1500,0,.0065],["square",220,1700,0,.0045],[]],step:(i,e,t)=>i.tone(e,t?196:262,t?185:247,.045,.1,"square",.002),jump:(i,e)=>i.tone(e,220,880,.18,.1,"square",.002),land:(i,e)=>{i.tone(e,392,98,.13,.12,"square",.002),i.hit(e,900,.7,.06,.1)}}},Uo=class{constructor(){this.muted=!1,this.ctx=null,this.lastStep=-1,this.pack="smooth",this.motors=[],this.busyUntil=0}start(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.build(new e)}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}build(e){this.ctx=e,this.master=e.createGain(),this.master.gain.value=this.muted?0:.85;let t=e.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=12,t.attack.value=.001,this.master.connect(t),t.connect(e.destination),this.out=t,this.bus=this.master;let n=e.sampleRate*2,s=e.createBuffer(1,n,e.sampleRate),r=s.getChannelData(0);for(let a=0;a<n;a++)r[a]=Math.random()*2-1;this.noise=s,this.choose(this.pack)}choose(e){if(this.pack=sr[e]?e:"smooth",!this.ctx)return;this.endDemo();let t=this.ctx,n=t.currentTime;for(let s of this.motors)s.g.gain.cancelScheduledValues(n),s.g.gain.setTargetAtTime(0,n,.02),s.src.forEach(r=>r.stop(n+.2));this.motors=sr[this.pack].motors.map((s,r)=>{if(!s.length)return null;let[a,o,c,l,h,u=0]=s,d=t.createOscillator(),p=t.createOscillator(),g=t.createBufferSource(),b=t.createGain(),m=t.createGain(),f=t.createBiquadFilter(),v=t.createGain(),y=[d,p,g];if(d.type=p.type=a,d.frequency.value=o,p.frequency.value=o*2.005,m.gain.value=.28,g.buffer=this.noise,g.loop=!0,b.gain.value=l,f.type="lowpass",f.frequency.value=c,f.Q.value=.7,v.gain.value=0,d.connect(f),p.connect(m).connect(f),g.connect(b).connect(f),f.connect(v).connect(this.master),u){let x=t.createOscillator(),A=t.createGain();x.frequency.value=u,A.gain.value=o*.02,x.connect(A),A.connect(d.frequency),y.push(x)}return y.forEach(x=>x.start()),{i:r,o:d,o2:p,lp:f,g:v,f:o,cut:c,vol:h,src:y}}).filter(Boolean)}mute(e){this.muted=e,this.ctx&&this.master.gain.setTargetAtTime(e?0:.85,this.ctx.currentTime,.02)}stream(){return this.start(),this.ctx?.createMediaStreamDestination?(this.tap||(this.tap=this.ctx.createMediaStreamDestination(),this.out.connect(this.tap)),this.tap.stream):null}drive(e,t,n){t=Number.isFinite(t)?Math.min(1,Math.max(0,t)):0,e.g.gain.setTargetAtTime(t<.03?0:e.vol*Math.sqrt(t),n,.045),e.o.frequency.setTargetAtTime(e.f*(.8+.6*t),n,.07),e.o2.frequency.setTargetAtTime(e.f*(.8+.6*t)*2.005,n,.07),e.lp.frequency.setTargetAtTime(e.cut*(.7+.6*t),n,.07)}servo(...e){if(!(!this.ctx||this.ctx.currentTime<this.busyUntil))for(let t of this.motors)this.drive(t,e[t.i],this.ctx.currentTime)}tone(e,t,n,s,r,a="sine",o=.012){let c=this.ctx,l=c.createOscillator(),h=c.createGain();l.type=a,l.frequency.setValueAtTime(t,e),l.frequency.exponentialRampToValueAtTime(n,e+s),h.gain.setValueAtTime(1e-4,e),h.gain.exponentialRampToValueAtTime(r,e+Math.min(o,s/4)),h.gain.exponentialRampToValueAtTime(1e-4,e+s),l.connect(h).connect(this.bus),l.start(e),l.stop(e+s+.02)}hit(e,t,n,s,r,a="bandpass",o=0){let c=this.ctx,l=c.createBufferSource(),h=c.createBiquadFilter(),u=c.createGain();l.buffer=this.noise,h.type=a,h.frequency.setValueAtTime(t,e),o&&h.frequency.exponentialRampToValueAtTime(o,e+s),h.Q.value=n,u.gain.setValueAtTime(1e-4,e),u.gain.exponentialRampToValueAtTime(r,e+.002),u.gain.exponentialRampToValueAtTime(1e-4,e+s),l.connect(h).connect(u).connect(this.bus),l.start(e,Math.random()*1.2,s+.02)}clank(e,t,n){[311,498,742,1130,1870].forEach((s,r)=>this.tone(e,s*t,s*t*.995,.22-r*.032,n*(1-r*.14),"triangle",.002))}get trying(){return this.ctx.currentTime<this.busyUntil}step(e=0){if(!this.ctx||this.trying)return;let t=this.ctx.currentTime;t-this.lastStep<.09||(this.lastStep=t,sr[this.pack].step(this,t,e))}jump(){this.ctx&&!this.trying&&sr[this.pack].jump(this,this.ctx.currentTime)}land(){this.ctx&&!this.trying&&(this.lastStep=this.ctx.currentTime,sr[this.pack].land(this,this.ctx.currentTime))}demo(){if(!this.ctx)return;this.endDemo(),this.hush();let e=this.ctx,t=sr[this.pack],n=e.currentTime+.05,s=this.trial=e.createGain();s.connect(this.master),this.bus=s;for(let r of this.motors){let[a,o,c]=[[0,.55,.9],[.35,.9,.6],[.95,2.1,.7]][r.i];this.drive(r,c,n+a),this.drive(r,0,n+o)}for(let r=0;r<4;r++)t.step(this,n+1+r*.34,r%2);t.jump(this,n+2.35),t.land(this,n+2.72),this.bus=this.master,this.busyUntil=n+3.1}endDemo(){if(!this.ctx)return;let e=this.ctx.currentTime;this.busyUntil=0;for(let n of this.motors)n.g.gain.cancelScheduledValues(e),n.g.gain.setTargetAtTime(0,e,.015);if(!this.trial)return;let t=this.trial;this.trial=null,t.gain.setTargetAtTime(0,e,.012),setTimeout(()=>t.disconnect(),200)}shutter(){if(!this.ctx)return;let e=this.ctx.currentTime;this.hit(e,3200,.8,.022,.9,"highpass"),this.hit(e+.004,1300,1.2,.035,.95),this.hit(e+.062,2400,1,.026,.75),this.hit(e+.085,900,1.3,.04,.7)}beep(e){this.ctx&&this.tone(this.ctx.currentTime,e===1?1760:1320,e===1?1755:1316,.09,.12)}pick(e){if(!this.ctx)return;let t=this.ctx.currentTime;this.tone(t,e?300:560,e?640:240,.14,.05,"triangle"),this.hit(t+.12,1800,1.2,.022,.14)}chirp(e,t=4){if(!this.ctx)return;let n={sad:[0,-1],cry:[-2,-1],sleepy:[-4,-1],sleep:[-5,-1],bored:[-5,-1],angry:[-9,1],scared:[9,1],nervous:[7,0],wow:[5,1],startle:[7,1],love:[4,1],star:[7,1],happy:[3,1],laugh:[5,1],puzzled:[1,1],think:[-2,0]}[e]??[2,0],s=[0,2,4,7,9,12],r=this.ctx.currentTime+.02;for(let a=0;a<t;a++){let o=s[Math.max(0,Math.min(5,Math.round(2+n[1]*(a-t/2)*.9+Math.random()*2-1)))],c=520*2**((n[0]+o)/12),l=.055+Math.random()*.045;this.tone(r,c,c*(n[1]<0?.88:1.1),l,.085,e==="angry"?"square":"triangle"),r+=l+.022}}dance(){if(!this.ctx)return;this.endDemo(),this.hush();let e=this.ctx,t=this.tune=e.createGain(),n=e.currentTime+.03,s=.5,r=[110,110,130.8,98],a=[440,523.3,659.3,784,659.3,523.3,587.3,493.9];t.gain.value=.9,t.connect(this.master),this.bus=t;for(let o=0;o<16;o++){let c=n+o*s,l=r[o/4|0];this.tone(c,128,44,.17,.6,"sine",.003),this.hit(c+s/2,8200,.8,.045,.1,"highpass"),o%2&&this.hit(c,1700,.8,.12,.3);for(let h of[0,.75,1.5])h*s<s&&this.tone(c+h*s,l,l,.15,.13,"triangle",.004);if(this.tone(c+s/2,l*2,l*2,.11,.09,"triangle",.004),o>=4)for(let h of[0,1])this.tone(c+h*s/2,a[(o*2+h)%8],a[(o*2+h)%8],.13,.045,"square",.004)}this.tone(n+8,440,440,.4,.09,"triangle"),this.tone(n+8,659.3,659.3,.4,.07,"triangle"),this.bus=this.master}fx(e){if(!this.ctx||!e)return;let t=this.ctx.currentTime+.01,n=(r,a,o,c,l,h="triangle")=>this.tone(t+r,a,o,c,l,h),s=(r,a,o,c,l)=>this.hit(t+r,a,o,c,l);({no:()=>{for(let r of[0,.26,.52])n(r,392-r*60,330-r*60,.17,.12)},zap:()=>{for(let r=0;r<9;r++)n(r*.13+Math.random()*.05,500+Math.random()*1100,380+Math.random()*700,.05,.05,"sine");s(0,1500,.6,.12,.08)},ding:()=>{n(0,784,784,.14,.08,"sine"),n(.1,1174.7,1174.7,.3,.08,"sine")},giggle:()=>{for(let r=0;r<12;r++)n(r*.115+(r>5?.18:0),640+r%6*34+r%2*120,560+r%6*30,.075,.09)},growl:()=>{for(let r=0;r<11;r++)n(r*.075,150+45*Math.sin(r*.9)+Math.random()*26,118+30*Math.sin(r*.9),.1,.2)},sad:()=>{n(0,494,466,.2,.09),n(.24,440,415,.2,.09),n(.48,392,294,.5,.09)},boing:()=>{n(0,170,520,.12,.17,"sine");for(let r=0;r<6;r++)n(.11+r*.062,r%2?330:460-r*14,r%2?420-r*14:330,.07,.13*(1-r*.15),"sine")},ahh:()=>{n(0,494,523,.22,.07,"sine"),n(.2,523,330,.85,.09,"sine")},flex:()=>{[392,523.3,659.3,784].forEach((r,a)=>n(a*.1,r,r,a===3?.36:.11,.085))},tick:()=>{for(let r=0;r<4;r++)s(r*.3,r%2?1900:2500,5,.03,.35)},up:()=>{n(0,523,660,.1,.09),n(.12,660,880,.16,.09)},slap:()=>{s(0,1300,.6,.06,.75),s(.004,2600,.8,.035,.3),n(0,190,95,.09,.2,"sine"),[659.3,784,987.8,1318.5].forEach((r,a)=>n(.16+a*.075,r,r,.12,.08))},ow:()=>{for(let r=0;r<3;r++)n(r*.44,940-r*50,560-r*30,.24,.1)},wow:()=>{n(0,420,990,.16,.11),n(.17,990,860,.12,.08)},sigh:()=>{n(0,587,392,.42,.08,"sine")},hmph:()=>{n(0,320,215,.17,.14)}})[e]?.()}hush(){if(this.tune){this.tune.gain.setTargetAtTime(0,this.ctx.currentTime,.03);let e=this.tune;this.tune=null,setTimeout(()=>e.disconnect(),300)}}};var ko=class extends Uo{build(e){super.build(e);let t=e;this.mus=t.createGain(),this.mus.gain.value=0;let n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=2300;let s=t.createDelay(1),r=t.createGain(),a=t.createGain();s.delayTime.value=.42,r.gain.value=.34,a.gain.value=.32,this.mus.connect(n),n.connect(this.master),n.connect(s),s.connect(r).connect(s),s.connect(a).connect(this.master);let o=t.createBufferSource();o.buffer=this.noise,o.loop=!0;let c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=420,c.Q.value=.4;let l=this.angin=t.createGain();l.gain.value=.018,o.connect(c).connect(l).connect(this.master),o.start();let h=t.createBufferSource();h.buffer=this.noise,h.loop=!0;let u=t.createBiquadFilter();u.type="lowpass",u.frequency.value=520;let d=this.gg=t.createGain();d.gain.value=0,h.connect(u).connect(d).connect(this.master),h.start();let p=t.createBufferSource();p.buffer=this.noise,p.loop=!0;let g=t.createBiquadFilter();g.type="lowpass",g.frequency.value=170;let b=t.createGain(),m=t.createOscillator(),f=t.createGain();b.gain.value=.5,m.type="sawtooth",m.frequency.value=24,f.gain.value=.5,m.connect(f).connect(b.gain),m.start();let v=this.pg=t.createGain();v.gain.value=0,p.connect(g).connect(b).connect(v).connect(this.master),p.start(),this.bar=0,this.next=t.currentTime+.4,this.lagu=!0,this.mus.gain.setTargetAtTime(.5,t.currentTime,2.5)}muzik(e){this.lagu=e,this.ctx&&this.mus.gain.setTargetAtTime(e?.5:0,this.ctx.currentTime,.4)}detik(){let e=this.ctx;if(!(!e||e.state!=="running"))for(;this.next<e.currentTime+.6;){let t=.8108108108108109,n=this.next,s=[[53,57,60,64],[55,58,62,65],[57,60,64,67],[50,53,57,60],[58,62,65,69],[57,60,64,67],[55,58,62,65],[48,55,58,64]][this.bar%8],r=c=>440*2**((c-69)/12);s.forEach((c,l)=>this.nota(n+l*.035,r(c),t*3.6,.055)),this.nota(n,r(s[0]-12),t*3.4,.11,"sine"),this.nota(n+t*2.5,r(s[0]-12),t*1.2,.07,"sine");let a=[65,67,69,72,74,77,79,81],o=this.mel??3;for(let c of[0,1,1.5,2,3,3.5])Math.random()<.52&&(o=Math.max(0,Math.min(7,o+(Math.random()*5|0)-2)),this.nota(n+c*t+.02,r(a[o]),t*1.5,.05));this.mel=o,this.next+=t*4,this.bar++}}nota(e,t,n,s,r="triangle"){let a=this.ctx,o=a.createOscillator(),c=a.createOscillator(),l=a.createGain(),h=a.createGain();o.type=r,o.frequency.value=t,c.frequency.value=t*2.002,h.gain.value=.22,l.gain.setValueAtTime(1e-4,e),l.gain.exponentialRampToValueAtTime(s,e+.012),l.gain.exponentialRampToValueAtTime(s*.35,e+n*.4),l.gain.exponentialRampToValueAtTime(1e-4,e+n),o.connect(l),c.connect(h).connect(l),l.connect(this.mus),o.start(e),c.start(e),o.stop(e+n+.05),c.stop(e+n+.05)}meow(e=1,t=1){if(!this.ctx)return;let n=this.ctx,s=n.currentTime+.01,r=n.createOscillator(),a=n.createGain(),o=n.createBiquadFilter(),c=n.createBiquadFilter(),l=.42+Math.random()*.2,h=520*e;r.type="sawtooth",r.frequency.setValueAtTime(h*.86,s),r.frequency.linearRampToValueAtTime(h*1.32,s+l*.32),r.frequency.linearRampToValueAtTime(h*.8,s+l),o.type="bandpass",o.Q.value=3.2,o.frequency.setValueAtTime(900*e,s),o.frequency.linearRampToValueAtTime(2300*e,s+l*.35),o.frequency.linearRampToValueAtTime(950*e,s+l),c.type="lowpass",c.frequency.value=3600,a.gain.setValueAtTime(1e-4,s),a.gain.exponentialRampToValueAtTime(.17*t,s+.07),a.gain.setValueAtTime(.15*t,s+l*.55),a.gain.exponentialRampToValueAtTime(1e-4,s+l),r.connect(o).connect(c).connect(a).connect(this.master),r.start(s),r.stop(s+l+.05)}dengkur(e){this.ctx&&this.pg.gain.setTargetAtTime(e*.55,this.ctx.currentTime,.15)}gerabak(e){this.ctx&&this.gg.gain.setTargetAtTime(Math.max(0,e)**1.6*.3,this.ctx.currentTime,.12)}loceng(e,t){if(!this.ctx)return;let n=.075/(1+(t/9)**2);if(n<.002)return;let s=this.ctx.currentTime;for(let r of[e?698:587,e?1396:1174])this.tone(s,r,r*.998,.4,n*(r>1e3?.4:1),"triangle",.003)}hati(){if(!this.ctx)return;let e=this.ctx.currentTime;[659,784,988,1319].forEach((t,n)=>this.tone(e+n*.075,t,t,.32,.09,"triangle",.004))}tik(){this.ctx&&this.tone(this.ctx.currentTime,880,860,.05,.05,"sine",.002)}};var{clamp:Fo,damp:Hf}=St,Oo=i=>document.getElementById(i),Bo=Math.PI/180,My=()=>new Promise((i,e)=>{let t=indexedDB.open("nekozaka",1);t.onupgradeneeded=()=>t.result.createObjectStore("foto",{keyPath:"id"}),t.onsuccess=()=>i(t.result),t.onerror=()=>e(t.error)}),$h=async(i,e)=>{let t=await My();return new Promise((n,s)=>{let r=t.transaction("foto",i),a=e(r.objectStore("foto"));r.oncomplete=()=>n(a.result),r.onerror=()=>s(r.error)})},zo=[],Vo={semua:()=>$h("readonly",i=>i.getAll()).then(i=>i.sort((e,t)=>t.id-e.id)).catch(()=>zo),simpan:async i=>{try{await $h("readwrite",e=>e.put(i))}catch{zo.unshift(i)}},buang:async i=>{zo=zo.filter(e=>e.id!==i);try{await $h("readwrite",e=>e.delete(i))}catch{}}},Ho=class{constructor(e){this.G=e,this.on=!1,this.zoom=1,this.z=1,this.yaw=0,this.pitch=0,this.kunci=0,this.tinggi=.98}buka(){let e=this.G;this.on=!0,this.yaw=e.p.yaw,this.pitch=0;let t=e.kucing.filter(n=>n.jarak<6).sort((n,s)=>n.jarak-s.jarak)[0];if(this.tinggi=t&&t.jarak<3.4?.46:.98,t){let n=t.head,s=this.mata();this.yaw=Math.atan2(n.x-s.x,n.z-s.z),this.pitch=Math.atan2(n.y-s.y,Math.hypot(n.x-s.x,n.z-s.z))}this.z=this.zoom=1,this.fov=52,document.body.classList.add("foto"),e.bunyi.pick(!0),this.bingkai()}tutup(){this.on=!1,document.body.classList.remove("foto"),this.G.bunyi.pick(!1),this.G.p.yaw=this.yaw,this.G.kam.yaw=this.yaw+Math.PI}mata(){let e=this.G.p;return{x:e.pos.x+Math.sin(this.yaw)*.12,y:e.gy+this.tinggi,z:e.pos.z+Math.cos(this.yaw)*.12}}bingkai(){let e=innerWidth,t=innerHeight,n=t>e,s=n?4/5:3/2,r=n?20:150,a=n?170:62,o=Math.min(e-r*2,(t-a*2)*s),c=o/s;this.f={w:o,h:c,x:(e-o)/2,y:(t-c)/2-(n?28:0),a:s},Object.assign(Oo("vf").style,{width:o+"px",height:c+"px",left:this.f.x+"px",top:this.f.y+"px"})}aim(e,t){let n=.0034/this.z;this.yaw-=e*n,this.pitch=Fo(this.pitch+t*n,-1.1,1.1)}setZoom(e){this.zoom=Fo(e,1,4),document.querySelectorAll("#zoom button").forEach(t=>t.setAttribute("aria-pressed",Math.abs(t.dataset.z-this.zoom)<.3))}update(e,t){this.tinggi=Hf(this.tinggi,this.G.kucing.some(d=>d.jarak<3.4)?.46:.98,3,e);let n=this.mata(),s=this.G.masa;this.z=Hf(this.z,this.zoom,10,e);let r=innerHeight>innerWidth,a=r?60:46;t.fov=2*Math.atan(Math.tan(a*Bo/2)/this.z)/Bo,t.updateProjectionMatrix();let o=.0022/this.z;t.position.set(n.x,n.y,n.z);let c=this.yaw+Math.sin(s*.9)*o,l=this.pitch+Math.sin(s*1.27)*o;t.lookAt(n.x+Math.sin(c)*Math.cos(l),n.y+Math.sin(l),n.z+Math.cos(c)*Math.cos(l)),t.updateMatrixWorld();let h=this.cari(t)[0],u=Oo("af");if(this.sasar=h,h){u.hidden=!1;let d=Fo(h.r*2.5,44,260);Object.assign(u.style,{width:d+"px",height:d+"px",transform:`translate(${h.sx-d/2}px,${h.sy-d/2}px)`}),this.kunci=Math.min(1,this.kunci+e*2.6),u.classList.toggle("ok",this.kunci>=1);let p=this.lama;this.lama=this.kunci>=1,this.lama&&!p&&this.G.bunyi.tik()}else u.hidden=!0,this.kunci=0,this.lama=!1;Oo("kata").textContent=h?h.k.pejam?"Eyes closed, wait for it":h.ok<.35?"Get closer":this.kunci<1?"Focusing":"Good shot, press now":"Find a cat, or just enjoy the view"}cari(e){let t=[],n=new C,s=innerWidth,r=innerHeight,a=this.f;for(let o of this.G.kucing){if(n.copy(o.head).project(e),n.z>1)continue;let c=(n.x*.5+.5)*s,l=(-n.y*.5+.5)*r,h=o.head.distanceTo(e.position),u=.14*o.s*r/(2*h*Math.tan(e.fov*Bo/2));c<a.x+u*.5||c>a.x+a.w-u*.5||l<a.y+u*.5||l>a.y+a.h-u*.5||h>14||this.terlindung(e.position,o.head)||t.push({k:o,sx:c,sy:l,r:u,d:h,ok:Fo(u*2/(a.h*.16),0,1)})}return t.sort((o,c)=>c.r-o.r)}terlindung(e,t){for(let s=2;s<13;s++){let r=s/14,a=e.x+(t.x-e.x)*r,o=e.z+(t.z-e.z)*r,c=e.y+(t.y-e.y)*r;if(this.G.dunia.padat(a,c,o))return!0}return!1}nilai(){let e=this.sasar;if(!e)return null;let t=this.f,n=e.k,s=Math.abs((e.sx-t.x)/t.w-.5),r=Math.abs((e.sy-t.y)/t.h-.5),a=Math.min(Math.abs(s-.167),s),o=1;return e.ok>.75&&o++,a<.09&&r<.3&&!n.pejam&&this.kunci>=1&&o++,{id:n.id,nama:n.nama,bintang:o,petua:o===3?"Perfect shot":n.pejam?"Try again when the eyes are open":e.ok<=.75?"Move closer or zoom in for more stars":"Put the cat in the centre or on a third"}}async snap(){if(this.sibuk)return;this.sibuk=!0;let e=this.G,t=e.renderer,n=e.cam,s=this.nilai(),r=this.f;e.bunyi.shutter();let a=Oo("kilat");a.classList.remove("on"),a.offsetWidth,a.classList.add("on"),navigator.vibrate?.(18);let o=r.a<1,c=o?1080:1620,l=o?1350:1080,h=t.getPixelRatio(),u=n.aspect,d=n.fov,p=innerWidth,g=innerHeight,b=new ln(c,l,{samples:4,colorSpace:yt});n.setViewOffset(p,g,r.x,r.y,r.w,r.h),n.updateProjectionMatrix(),t.setPixelRatio(1),t.setSize(c,l,!1),e.dunia.haloU.uH.value=l*(g/r.h)/(2*Math.tan(d*Bo/2)),t.render(e.scene,n),b.dispose();let m=document.createElement("canvas");m.width=c,m.height=l;let f=m.getContext("2d");f.drawImage(t.domElement,0,0,c,l),n.clearViewOffset(),e.saiz();let v=f.createLinearGradient(0,l-150,0,l);v.addColorStop(0,"rgba(30,8,18,0)"),v.addColorStop(1,"rgba(30,8,18,.55)"),f.fillStyle=v,f.fillRect(0,l-150,c,150),f.fillStyle="#fff",f.textBaseline="alphabetic",f.font="800 34px R,sans-serif",f.fillText("ia.lensa",40,l-40),f.font="800 26px R,sans-serif",f.textAlign="right",f.fillText("LENS-E in Nekozaka",c-40,l-42);let y=await new Promise(A=>m.toBlob(A,"image/jpeg",.9)),x={id:Date.now(),blob:y,kucing:s?.id??null,nama:s?.nama??"Nekozaka",bintang:s?.bintang??0,w:c,h:l};await Vo.simpan(x),this.sibuk=!1,e.selepasSnap(x,s)}};var{clamp:es,damp:xn}=St,he=i=>document.getElementById(i),tu=i=>Math.atan2(Math.sin(i),Math.cos(i));Object.assign(eh,window.SAIZ_ASET??{});var Pi=[{id:"kopi",nama:"Kopi",manja:!0,pose:["walk","sit"],x:-2.2,z:7.4,yaw:.4,suara:1.12,ayat:"Loves a cuddle. Stand still and Kopi comes to you.",petua:"A cat waits by the ia.lensa shop",titik:[[-2.2,7.4],[-1.2,5.2],[-2.6,3.2],[1.4,6.6],[.4,9.4]]},{id:"oyen",nama:"Oyen",pose:["walk","sit"],x:2.6,z:-.6,yaw:-.6,suara:.94,ayat:"Always near the fish shop. Runs away if you run.",petua:"Someone orange is near the fish shop",titik:[[2.6,-.6],[2.9,-3],[1.2,.8],[-1.8,-2.4],[.4,-6.4],[2.4,-9],[-2.2,-11.6]]},{id:"mochi",nama:"Mochi",selamba:!0,tidur:!0,pose:["walk","loaf"],x:2.35,z:-25,yaw:-.3,s:1.05,suara:1.3,ayat:"Sleeps 20 hours a day, then looks for a new place to sleep.",petua:"One more sleeps past the train tracks",titik:[[2.35,-25]]}],ts={get:(i,e)=>{try{return JSON.parse(localStorage.getItem("neko-"+i))??e}catch{return e}},set:(i,e)=>{try{localStorage.setItem("neko-"+i,JSON.stringify(e))}catch{}}},At=ts.get("maju",{belai:{},foto:{},tamat:!1}),Rn=new Ja({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1});Rn.toneMapping=zl;Rn.toneMappingExposure=1.22;Rn.outputColorSpace=yt;Rn.sortObjects=!0;he("pentas").appendChild(Rn.domElement);var kn=new Pr,Et=new Tt(50,1,.08,900),$i=Math.min(devicePixelRatio||1,2),K={scene:kn,cam:Et,renderer:Rn,masa:0,kucing:[],bunyi:new ko,saiz:ns};window.G=K;var vt=K.bunyi;vt.muted=ts.get("senyap",!1);function ns(){Rn.setPixelRatio($i),Rn.setSize(innerWidth,innerHeight),Et.aspect=innerWidth/innerHeight,Et.updateProjectionMatrix(),K.dunia&&(K.dunia.haloU.uH.value=innerHeight*$i/(2*Math.tan(Et.fov*Math.PI/360))),K.foto?.on&&K.foto.bingkai()}addEventListener("resize",ns);ns();var xe=K.kam={yaw:Math.PI,pitch:.16,jauh:3.5,d:3.5,t:new C,diam:9,shake:0};function _y(i){let e=K.p,t=K.belai,n=innerHeight>innerWidth,s=xe.yaw,r=xe.pitch,a=xe.jauh*(n?1.12:1),o=.86,c=n?58:46,l=0;t&&(s=t.kam,r=.2,a=n?2.15:2.25,o=n?.5:.27,c=n?52:42),xe.diam+=i;let h=Math.hypot(e.mau.x,e.mau.z);if(!t&&h>.2&&xe.diam>1.1){let v=tu(e.yaw+Math.PI-xe.yaw);Math.abs(v)<2.5&&(xe.yaw+=es(v,-1,1)*i*1.15*h),xe.pitch=xn(xe.pitch,.16,.6,i)}xe.yv=xe.yv===void 0?s:xe.yv+tu(s-xe.yv)*(1-Math.exp(-(t||xe.lembut>0?5:22)*i)),xe.pv=xn(xe.pv??r,r,t||xe.lembut>0?5:22,i),xe.lembut=Math.max(0,(xe.lembut??0)-i),xe.fv=xn(xe.fv??c,c,5,i);let u=t?{x:(e.pos.x+t.k.pos.x)/2,z:(e.pos.z+t.k.pos.z)/2}:e.pos;xe.t.x=xn(xe.t.x,u.x,14,i),xe.t.z=xn(xe.t.z,u.z,14,i),xe.t.y=xn(xe.t.y,e.gy+o,7,i);let d=Math.cos(xe.pv),p=Math.sin(xe.yv)*d,g=Math.cos(xe.yv)*d,b=Math.sin(xe.pv),m=a;for(let v=.5;v<=a;v+=.12)if(!K.dunia.kameraMuat(xe.t.x+p*v,xe.t.z+g*v)){m=v-.15;break}xe.d=m<xe.d?xn(xe.d,m,18,i):xn(xe.d,m,3.2,i);let f=(1-xe.d/a)*.9;Et.position.set(xe.t.x+p*xe.d,Math.max(e.gy+.22,xe.t.y+b*xe.d+f),xe.t.z+g*xe.d),Et.fov=xe.fv,Et.updateProjectionMatrix(),Et.lookAt(xe.t.x,xe.t.y+(t?.04:n?.42:.2),xe.t.z)}var Ft={},vn={x:0,y:0,lari:!1},rr=new Map,nu=null,is=()=>K.main&&!K.menu;addEventListener("keydown",i=>{if(i.repeat||!is()){i.code==="Escape"&&au();return}Ft[i.code]=1,i.code==="KeyE"&&Yf(),i.code==="KeyF"&&(K.foto.on?K.foto.tutup():ru()),i.code==="Space"&&(i.preventDefault(),K.foto.on&&K.foto.snap()),i.code==="KeyQ"&&Jf(),i.code==="Escape"&&(K.foto.on?K.foto.tutup():K.belai&&Xo())});addEventListener("keyup",i=>{Ft[i.code]=0});addEventListener("blur",()=>{for(let i in Ft)Ft[i]=0});var ar=he("sentuh");ar.addEventListener("contextmenu",i=>i.preventDefault());ar.addEventListener("pointerdown",i=>{if(!is())return;ar.setPointerCapture(i.pointerId);let e=i.pointerType!=="mouse"&&i.clientX<innerWidth*.45&&i.clientY>innerHeight*.32&&!K.foto.on&&!K.belai&&!nu,t={x:i.clientX,y:i.clientY,x0:i.clientX,y0:i.clientY,kiri:e};if(rr.set(i.pointerId,t),e){nu=t;let n=he("joy");n.classList.add("on"),n.style.left=t.x0+"px",n.style.top=t.y0+"px"}});ar.addEventListener("pointermove",i=>{let e=rr.get(i.pointerId);if(!e)return;let t=i.clientX-e.x,n=i.clientY-e.y;if(e.x=i.clientX,e.y=i.clientY,e.kiri){let r=e.x-e.x0,a=e.y-e.y0,o=62,c=Math.hypot(r,a);c>o&&(r*=o/c,a*=o/c),he("joy").firstElementChild.style.transform=`translate(${r}px,${a}px)`;let l=Math.min(1,c/o);vn.x=r/o,vn.y=a/o,vn.lari=c>o*1.18,he("joy").classList.toggle("lari",vn.lari),l<.12&&(vn.x=vn.y=0);return}if(K.belai){su(Math.hypot(t,n));return}let s=[...rr.values()].filter(r=>!r.kiri);if(s.length===2){let r=Math.hypot(s[0].x-s[1].x,s[0].y-s[1].y);if(e.cubit){let a=r/e.cubit;K.foto.on?K.foto.setZoom(K.foto.zoom*a):xe.jauh=es(xe.jauh/a,2.2,5.5)}s.forEach(a=>a.cubit=r);return}if(K.foto.on){K.foto.aim(t,n);return}xe.yaw-=t*.0062,xe.pitch=es(xe.pitch+n*.0042,-.12,.85),xe.diam=0});var jf=i=>{let e=rr.get(i.pointerId);if(e){if(rr.delete(i.pointerId),e.kiri){nu=null,vn.x=vn.y=0,vn.lari=!1;let t=he("joy");t.classList.remove("on","lari"),t.firstElementChild.style.transform=""}for(let t of rr.values())t.cubit=0}};ar.addEventListener("pointerup",jf);ar.addEventListener("pointercancel",jf);addEventListener("wheel",i=>{is()&&(K.foto.on?K.foto.setZoom(K.foto.zoom*Math.exp(-i.deltaY*.0014)):xe.jauh=es(xe.jauh*Math.exp(i.deltaY*.0011),2.2,5.5))},{passive:!0});document.addEventListener("gesturestart",i=>i.preventDefault());document.addEventListener("dblclick",i=>i.preventDefault());function wy(){let i=K.p,e=vn.x+(Ft.KeyD||Ft.ArrowRight?1:0)-(Ft.KeyA||Ft.ArrowLeft?1:0),t=vn.y+(Ft.KeyS||Ft.ArrowDown?1:0)-(Ft.KeyW||Ft.ArrowUp?1:0),n=Math.hypot(e,t);n>1&&(e/=n,t/=n),(K.foto.on||K.belai||!is())&&(e=t=0);let s=xe.yaw+Math.PI,r=Math.cos(s),a=Math.sin(s);i.mau.x=-e*r-t*a,i.mau.z=e*a-t*r,i.mau.lari=vn.lari||!!(Ft.ShiftLeft||Ft.ShiftRight),Ft.ShiftLeft&&n<.1&&(i.mau.lari=!1)}var qo=null,Wo=[];function Sy(){let i=null;for(let e of K.kucing){if(e.state==="lari")continue;let t=e.jarak,n=Math.abs(tu(Math.atan2(e.pos.x-K.p.pos.x,e.pos.z-K.p.pos.z)-K.p.yaw));t<1.55&&(n<1.9||t<.8)&&(!i||t<i.jarak)&&(i=e)}i!==qo&&(qo=i,he("aksi").classList.toggle("on",!!i),he("aksi").setAttribute("aria-label",i?`Pet ${i.nama}`:""),he("aksinama").textContent=i?`Pet ${i.nama}`:"",i&&vt.tik())}function Yf(){!is()||K.foto.on||K.belai||qo&&Kf(qo)}function Kf(i){let e=K.p,t=[-.45,.3],n=i.pos.x,s=i.pos.z,r=Math.atan2(n-e.pos.x,s-e.pos.z),a=null,o=Math.atan2(t[0],t[1]);for(let d=0;d<24;d++){let p=r-o+(d%2?-1:1)*Math.ceil(d/2)*.26,g=Math.cos(p),b=Math.sin(p),m=n-(t[0]*g+t[1]*b),f=s-(-t[0]*b+t[1]*g),v=K.dunia.halang({x:e.pos.x,z:e.pos.z},{x:m,z:f},.28);if(Math.hypot(v.x-m,v.z-f)<.03){a={x:m,z:f,y:p};break}}if(!a){tp("Not enough room here");return}let c=(a.x+n)/2,l=(a.z+s)/2,h=d=>{let p=0;for(;p<2.3&&K.dunia.kameraMuat(c+Math.sin(d)*(p+.1),l+Math.cos(d)*(p+.1));)p+=.1;return p},u=[[a.y-.95,.35],[a.y-.55,.3],[a.y-1.35,.25],[a.y-.1,.1],[a.y-1.8,.05],[a.y+.4,0],[a.y-2.4,0]].map(([d,p])=>[h(d)+p,d]).sort((d,p)=>p[0]-d[0])[0][1];K.belai={k:i,...a,t:0,kam:u},i.state="belai",i.set(i.diam),i.aim=a.y-.35,i.usap=0,i.isi=0,e.sayang=!1,e.usap=0,e.usapT=0,e.mulaAksi("belai",{rendah:i.diam==="loaf"}),e.hadap=a.y,xe.lembut=1.2,document.body.classList.add("belai"),he("barnama").textContent=i.nama,he("barisi").style.transform="scaleX(0)",he("petua").textContent=matchMedia("(pointer:coarse)").matches?"Stroke the screen":"Hold and drag to stroke",vt.meow(i.def.suara,.8)}function su(i){let e=K.belai;!e||e.tamat||(e.gerak=Math.min(1,(e.gerak??0)+i/90),e.k.isi=Math.min(1,e.k.isi+i/2600))}function Xo(){let i=K.belai;if(!i)return;let e=i.k;e.state="duduk",e.wait=4+Math.random()*4,e.usap=0,e.aim=void 0,K.belai=null,K.p.clear(),K.p.hadap=null,vt.dengkur(0),xe.lembut=1.2,xe.yaw=K.p.yaw+Math.PI,document.body.classList.remove("belai")}function Ey(i){let e=K.belai,t=K.p;if(!e)return;e.t+=i;let n=e.k,s=1-Math.exp(-9*i);if(t.pos.x+=(e.x-t.pos.x)*s,t.pos.z+=(e.z-t.pos.z)*s,Ft.KeyE&&e.t>.5&&su(i*420),e.gerak=xn(e.gerak??0,0,2.6,i),n.usap=xn(n.usap,e.gerak>.06?1:0,7,i),t.usap=n.usap,t.usapT=(t.usapT??0)+i*(3+7*e.gerak),t.sayang=n.isi>.35,n.sayang=n.isi,vt.dengkur(n.usap),he("barisi").style.transform=`scaleX(${n.isi})`,n.usap>.4&&Math.random()<i*3.4&&Vf(n,1),n.isi>=1&&!e.tamat){e.tamat=1,Vf(n,14),vt.hati(),navigator.vibrate?.([20,40,30]);let r=!At.belai[n.id];At.belai[n.id]=1,Qf(),setTimeout(()=>{Xo(),Ly(n,r?`${n.nama} likes you now`:`${n.nama} is happy to see you`,r?n.def.ayat:"Good cat, good day.")},1500)}}var Ay=()=>new qi({map:Ty(),transparent:!0,depthWrite:!1}),ta;function Ty(){if(ta)return ta;let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d");return e.fillStyle="#ff5c86",e.strokeStyle="#fff",e.lineWidth=5,e.beginPath(),e.moveTo(32,54),e.bezierCurveTo(4,34,8,10,22,10),e.bezierCurveTo(29,10,32,17,32,20),e.bezierCurveTo(32,17,35,10,42,10),e.bezierCurveTo(56,10,60,34,32,54),e.closePath(),e.stroke(),e.fill(),ta=new Ws(i),ta.colorSpace=yt,ta}function Vf(i,e){for(let t=0;t<e;t++){let n=new zs(Ay());n.material.toneMapped=!1;let s=Math.random()*6.28,r=.05+Math.random()*.13;n.position.set(i.head.x+Math.cos(s)*r,i.head.y+.12,i.head.z+Math.sin(s)*r),n.renderOrder=9,n.userData={v:[Math.cos(s)*.16*(e>1?2.4:1),.42+Math.random()*.35,Math.sin(s)*.16*(e>1?2.4:1)],t:0,L:1+Math.random()*.6,s:.075+Math.random()*.06},kn.add(n),Wo.push(n)}}function Ry(i){for(let e=Wo.length-1;e>=0;e--){let t=Wo[e],n=t.userData;n.t+=i;let s=n.t/n.L;if(s>=1){kn.remove(t),t.material.dispose(),Wo.splice(e,1);continue}n.v[0]*=1-i*1.5,n.v[2]*=1-i*1.5,n.v[1]*=1-i*.8,t.position.x+=n.v[0]*i+Math.sin(n.t*6+e)*i*.05,t.position.y+=n.v[1]*i,t.position.z+=n.v[2]*i,t.scale.setScalar(n.s*Math.min(1,s*7)*(1+.1*Math.sin(n.t*9))),t.material.opacity=1-Math.max(0,(s-.65)/.35)}}function Jf(){if(!is()||K.belai)return;vt.chirp("happy",3);let i=null;for(let e of K.kucing)e.jarak<9&&e.state==="duduk"&&(e.panggil=3.2,e.kelip=3,(!i||e.jarak<i.jarak)&&(i=e));i&&setTimeout(()=>vt.meow(i.def.suara,es(1.4-i.jarak/7,.2,1)),380)}function ru(){!is()||K.belai||K.foto.buka()}K.selepasSnap=(i,e)=>{let t=he("mini"),n=URL.createObjectURL(i.blob);if(t.onload=()=>URL.revokeObjectURL(n),t.src=n,he("polaroid").classList.remove("on"),he("polaroid").offsetWidth,he("polaroid").classList.add("on"),e){he("polnama").textContent=e.nama,he("polbintang").innerHTML=Zf(e.bintang),he("polpetua").textContent=e.petua;let s=!At.foto[e.id];At.foto[e.id]=Math.max(At.foto[e.id]??0,e.bintang),Qf(),s&&vt.hati()}else he("polnama").textContent="Nekozaka",he("polbintang").innerHTML="",he("polpetua").textContent="Saved to your album"};var Zf=i=>[1,2,3].map(e=>`<svg viewBox="0 0 24 24" class="${e<=i?"p":""}"><path d="m12 2.6 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9z"/></svg>`).join("");async function jo(){let i=await Vo.semua();na("album"),he("albumisi").innerHTML="",he("albumkosong").hidden=!!i.length;for(let e of i){let t=document.createElement("button"),n=URL.createObjectURL(e.blob);t.className="gb",t.style.aspectRatio=e.w+"/"+e.h,t.innerHTML=`<img alt="Photo of ${e.nama}" src="${n}"><span>${e.nama}</span>`,t.onclick=()=>Cy(e,n),he("albumisi").append(t)}}function Cy(i,e){he("lihat").hidden=!1,he("lihatimg").src=e;let t=`lens-e-nekozaka-${i.id}.jpg`,n=new File([i.blob],t,{type:"image/jpeg"}),s=navigator.canShare?.({files:[n]});he("kongsi").hidden=!s,he("kongsi").onclick=()=>navigator.share({files:[n]}).catch(()=>{}),he("muatturun").onclick=()=>{let r=document.createElement("a");r.href=e,r.download=t,r.click()},he("buangfoto").onclick=async()=>{await Vo.buang(i.id),he("lihat").hidden=!0,jo()}}var Py=()=>Pi.filter(i=>At.belai[i.id]&&At.foto[i.id]).length,Iy=()=>Pi.filter(i=>At.belai[i.id]||At.foto[i.id]).length;function Qf(){ts.set("maju",At),$f(),Py()===Pi.length&&!At.tamat&&(At.tamat=!0,ts.set("maju",At),setTimeout(()=>{K.foto.on&&K.foto.tutup(),K.belai?setTimeout(()=>na("tamat"),5200):na("tamat")},2600))}function $f(){he("kira").textContent=`${Iy()} / ${Pi.length}`;let i=Pi.find(e=>!(At.belai[e.id]&&At.foto[e.id]));he("tugas").textContent=i?At.belai[i.id]?`Take a photo of ${i.nama}`:i.petua:"Everyone on this street knows you"}function ep(){he("bukuisi").innerHTML=Pi.map(i=>{let e=At.belai[i.id],t=At.foto[i.id],n=e||t;return`<div class="kc ${n?"":"x"}"><img alt="" src="./aset/kc-${i.id}.webp"><div><b>${n?i.nama:"???"}</b><p>${n?i.ayat:i.petua}</p><em class="${e?"p":""}">${Gf.paw}${e?"Petted":"Not petted yet"}</em><em class="${t?"p":""}">${Gf.cam}${t?`<i>${Zf(t)}</i>`:"No photo yet"}</em></div></div>`}).join(""),na("buku")}var Gf={paw:document.querySelector("#aksi svg").outerHTML,cam:document.querySelector("#btnfoto svg").outerHTML};function na(i){au(!0),he(i).hidden=!1,K.menu=i,document.body.classList.add("panel"),he(i).querySelector("button")?.focus({preventScroll:!0})}function au(i){if(K.menu){if(!he("lihat").hidden&&!i){he("lihat").hidden=!0;return}he(K.menu).hidden=!0,K.menu=null,document.body.classList.remove("panel")}}var Wf;function Ly(i,e,t){he("kadimg").src=`./aset/kc-${i.id}.webp`,he("kadtajuk").textContent=e,he("kadayat").textContent=t,he("kad").classList.add("on"),clearTimeout(Wf),Wf=setTimeout(()=>he("kad").classList.remove("on"),4200)}var qf;function tp(i){he("bisik").textContent=i,he("bisik").classList.add("on"),clearTimeout(qf),qf=setTimeout(()=>he("bisik").classList.remove("on"),2600)}he("aksi").onclick=Yf;he("btnfoto").onclick=ru;he("btnalbum").onclick=jo;he("btnbuku").onclick=ep;he("shut").onclick=()=>K.foto.snap();he("keluarfoto").onclick=()=>K.foto.tutup();he("albumfoto").onclick=()=>{K.foto.tutup(),jo()};he("psst").onclick=Jf;he("keluarbelai").onclick=Xo;document.querySelectorAll("#zoom button").forEach(i=>i.onclick=()=>K.foto.setZoom(+i.dataset.z));document.querySelectorAll("[data-tutup]").forEach(i=>i.onclick=()=>au());he("tutuplihat").onclick=()=>he("lihat").hidden=!0;var np=()=>{he("btnbunyi").setAttribute("aria-pressed",vt.muted),he("btnbunyi").setAttribute("aria-label",vt.muted?"Sound is off":"Sound is on")};he("btnbunyi").onclick=()=>{vt.mute(!vt.muted),ts.set("senyap",vt.muted),np()};np();Rn.domElement.addEventListener("webglcontextlost",i=>{i.preventDefault(),setTimeout(()=>location.reload(),600)});document.addEventListener("visibilitychange",()=>{document.hidden?vt.ctx?.suspend():K.main&&vt.ctx?.resume()});var iu=0,eu=0,Xf=0,oi=[];function Dy(){let i=new Dn(1,1).rotateX(-Math.PI/2),e=(t,n,s)=>{let r=new Qe(i,new Ct({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,uniforms:{o:{value:t}},vertexShader:"varying vec2 v; void main() { v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 v; uniform float o; void main() { float d = length(v - 0.5) * 2.0; gl_FragColor = vec4(0.05, 0.02, 0.05, o * pow(max(0.0, 1.0 - d), 1.5)); }"}));return r.scale.set(n,1,s),r.renderOrder=2,kn.add(r),r};return{badan:e(.62,.95,.75),L:e(.6,.3,.44),R:e(.6,.3,.44),k:K.kucing.map(t=>e(.72,.42*t.s,.5*t.s))}}var Go=new C;function Ny(){let i=K.p,e=i.gy+.012;oi.badan.position.set(i.pos.x,e,i.pos.z),oi.badan.rotation.y=i.yaw;for(let n of["L","R"]){Go.setFromMatrixPosition(i.j["foot"+n].matrixWorld);let s=es((Go.y-i.gy-.1)/.16,0,1);oi[n].position.set(Go.x,e+.002,Go.z),oi[n].rotation.y=i.yaw,oi[n].material.uniforms.o.value=.62*(1-s*.7)}K.kucing.forEach((n,s)=>{oi.k[s].position.set(n.pos.x,n.y+.012,n.pos.z),oi.k[s].rotation.y=n.yaw});let t=!K.foto.on;for(let n of["badan","L","R"])oi[n].visible=t;i.kulit.visible=t,i.root.visible=t}function ou(i){K.masa+=i;let e=K.p;wy(),Ey(i),e.kemas(i);let t=K.dunia.prob(e.pos.x,e.pos.z),n=e.kulit.material.uniforms;n.uAmb.value.lerp(t.amb,1-Math.exp(-6*i)),n.uSv.value=xn(n.uSv.value,t.sun,6,i);let s={p:e,tanah:(r,a)=>K.dunia.tanah(r,a),prob:(r,a)=>K.dunia.prob(r,a),halang:(r,a,o,c)=>K.dunia.halang(r,a,o,c),kamera:Et.position,sibuk:!!K.belai||K.foto.on};for(let r of K.kucing)r.update(i,s),K.main&&e.kel>2.2&&r.jarak<2.4&&r.state!=="lari"&&r.state!=="belai"&&r.terkejut(e.pos)?(vt.meow(r.def.suara*1.2,.7),tp(`You scared ${r.nama}. Walk, don't run`)):r.state==="duduk"&&!r.def.tidur&&Math.random()<i*.045&&r.jarak<9&&vt.meow(r.def.suara,es(1-r.jarak/9,.05,.6));Sy(),K.foto.on?K.foto.update(i,Et):K.pembuka?K.pembuka(i):_y(i),K.dunia.update(i,e.pos,Et,K.main?vt:null),(K.foto.on!==K._f||Math.abs(Et.fov-K._fov)>.05)&&(K._f=K.foto.on,K._fov=Et.fov,K.dunia.haloU.uH.value=innerHeight*$i/(2*Math.tan(Et.fov*Math.PI/360))),Ry(i),Ny(),K.main&&(vt.detik(),vt.servo(...e.motion.map(r=>r*.35)))}function ip(i){requestAnimationFrame(ip);let e=(i-iu)/1e3;if(iu=i,document.hidden||e<=0)return;let t=Math.min(e,.05);(!K.menu||K.menu==="tamat")&&ou(t),!K.foto.sibuk&&(Rn.render(kn,Et),K.main&&e<.2&&(eu=xn(eu,e,1.5,e),++Xf>90&&(Xf=0,eu>1/46&&$i>.9&&($i=Math.max(.85,$i-.25),ns()))))}xo.cb=i=>{he("bar").style.transform=`scaleX(${Math.min(1,i)})`,he("peratus").textContent=Math.round(Math.min(1,i)*100)+"%"};async function Uy(){let i={},e=Pi.flatMap(a=>a.pose.map(o=>`${a.id}-${o}`)),[t,n,s,...r]=await Promise.all([No.buka(kn),Hr("kucing.bin"),Io.buka(),...e.map(a=>Ys(`kc-${a}.webp`))]);e.forEach((a,o)=>i[a]=r[o]),K.dunia=t,K.p=s,kn.add(s.root,s.kulit),await s.kamera(),kn.add(s.kam),s.item=null,s.tanah=(a,o)=>t.tanah(a,o),s.halang=(a,o,c)=>t.halang(a,o,c),s.pos.set(.35,0,15.9),s.yaw=Math.PI,s.onstep=a=>K.main&&vt.step(a),K.kucing=Pi.map(a=>new Lo(n,a.id,a,i,kn)),K.foto=new Ho(K),oi=Dy(),ns(),xe.t.set(s.pos.x,.9,s.pos.z),$f();for(let a=0;a<40;a++)ou(1/60);Rn.compile(kn,Et),K.pembuka=a=>{K.pk=(K.pk??0)+a;let o=K.pk*.07;Et.fov=innerHeight>innerWidth?62:44,Et.updateProjectionMatrix(),Et.position.set(Math.sin(o)*.9,1.15+Math.sin(o*.8)*.12,11.4),Et.lookAt(.35,innerHeight>innerWidth?.35:.85,15.9)},K.siap=!0,requestAnimationFrame(a=>{iu=a,ip(a)}),he("mula").disabled=!1,document.body.classList.add("sedia"),he("mula").textContent=Object.keys(At.belai).length?"Continue":"Play"}he("mula").onclick=()=>{!K.siap||K.main||(vt.start(),vt.hati(),K.main=!0,K.pembuka=null,xe.yv=xe.yaw=0,xe.lembut=1.6,xe.d=3,document.body.classList.add("main"),he("muka").classList.add("pergi"),setTimeout(()=>he("muka").hidden=!0,700),ts.get("ajar",0)||(ts.set("ajar",1),setTimeout(()=>he("ajar").classList.add("on"),900),setTimeout(()=>he("ajar").classList.remove("on"),9e3)))};K.langkah=ou;K.api={mulaBelai:Kf,usap:su,tamatBelai:Xo,bukaFoto:ru,panel:na,bukaAlbum:jo,bukaBuku:ep,K:Ft,maju:At,kam:xe,saiz:ns,setMutu:i=>{$i=i,ns()}};Uy().catch(i=>{console.error(i),he("ralat").hidden=!1,he("ralat").textContent="The game could not load. Check your connection and refresh the page."});export{ou as langkah};
