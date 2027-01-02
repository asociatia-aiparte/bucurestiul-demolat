# python3 bl/ren.py scena cam.json iesire.jpg [W H spp]  : randare Cycles, lumină fizică
import bpy,json,sys,numpy as np,math,os,time
from mathutils import Vector
SC,CAMF,OUT=sys.argv[1:4];W,H,SPP=[int(v) for v in (sys.argv[4:7] or (1600,900,64))]
HQ=os.environ.get('HQ');FIN_=HQ or os.environ.get('FIN')
if W<1300 and not FIN_:SPP=min(SPP,12)
J=json.load(open(SC+'.json'));LK=json.load(open('bl/look.json'));B=np.memmap(SC+'.bin',dtype=np.uint8,mode='r');C=json.load(open(CAMF)) if os.path.exists(CAMF) else json.loads(CAMF)
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
arr=lambda q,t:np.frombuffer(B[q[0]:q[0]+q[1]*4].tobytes(),dtype=t)
lin=lambda h:[(c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4) for c in ((h>>16&255)/255,(h>>8&255)/255,(h&255)/255)]
rng=np.random.default_rng(5)
cx,ch,cz=C['cam'];tx,th,tz=C['tinta'];cam_p=Vector((cx,-cz,ch));tin=Vector((tx,-tz,th))
IMG={}
def img(n):
    if n not in IMG:IMG[n]=bpy.data.images.load(os.path.abspath(f'bl/tex/{n}.png'))
    return IMG[n]
PL=set('piatra beton ornament buciard bosaj soclu tencSp tencC tencuiala socluSp stG stAlb alb casa1 casa2 casa3 casa4 casa5 casa6 piatraJ piatraA ornJ casaG casaH blocG streasina zugraveala carB carG caramida biserica pridvor bordura gradena alba'.split())
FIN=set('frunze ace'.split());STICLA=set('geam geamT geamA geamTr geamOp cadran'.split())
def material(m,semn=None):
    M=bpy.data.materials.new(m);M.use_nodes=True;N=M.node_tree;n=N.nodes;L=N.links;n.clear();o=n.new('ShaderNodeOutputMaterial');p=n.new('ShaderNodeBsdfPrincipled');L.new(p.outputs[0],o.inputs[0])
    if semn:
        t=n.new('ShaderNodeTexImage');t.image=img(semn);L.new(t.outputs[0],p.inputs['Base Color']);L.new(t.outputs[1],p.inputs['Alpha']);p.inputs['Roughness'].default_value=.9;return M
    col=lin(LK['CULORI'].get(m,0x888888));p.inputs['Roughness'].default_value=min(1,LK['RUG'].get(m,.88));p.inputs['Metallic'].default_value=min(1,LK['MET'].get(m,0)*1.0)
    col=[a*b for a,b in zip(col,{'olane':(.74,.6,.52),'scoarta':(.55,.5,.48),'bronz':(.42,.38,.34),'bronzP':(.45,.42,.4),'tramR':(.62,.3,.3),'dac1':(.62,.35,.32),'dac3':(.7,.8,1)}.get(m,(1,1,1)))]
    geo=n.new('ShaderNodeNewGeometry')
    def noise(scale,det=6,vec=None,rough=.6):
        q=n.new('ShaderNodeTexNoise');q.inputs['Scale'].default_value=scale;q.inputs['Detail'].default_value=det;q.inputs['Roughness'].default_value=rough;L.new(vec or geo.outputs['Position'],q.inputs['Vector']);return q.outputs[0]
    def mp(v,a,b,c,d):
        q=n.new('ShaderNodeMapRange');L.new(v,q.inputs[0]);
        for i,x in enumerate((a,b,c,d)):q.inputs[i+1].default_value=x
        return q.outputs[0]
    def mul(a,b):
        q=n.new('ShaderNodeMix');q.data_type='RGBA';q.blend_type='MULTIPLY';q.inputs[0].default_value=1
        for s,x in ((q.inputs[6],a),(q.inputs[7],b)):
            if isinstance(x,(list,tuple)):s.default_value=(*x[:3],1)
            else:L.new(x,s)
        return q.outputs[2]
    def mixc(f,a,b):
        q=n.new('ShaderNodeMix');q.data_type='RGBA';L.new(f,q.inputs[0]) if not isinstance(f,float) else setattr(q.inputs[0],'default_value',f)
        for s,x in ((q.inputs[6],a),(q.inputs[7],b)):
            if isinstance(x,(list,tuple)):s.default_value=(*x[:3],1)
            else:L.new(x,s)
        return q.outputs[2]
    def grey(v):
        q=n.new('ShaderNodeCombineColor')
        for i in range(3):L.new(v,q.inputs[i])
        return q.outputs[0]
    def bump(h,dist,st=1,prev=None):
        q=n.new('ShaderNodeBump');q.inputs['Distance'].default_value=dist;q.inputs['Strength'].default_value=st;L.new(h,q.inputs['Height'])
        if prev:L.new(prev,q.inputs['Normal'])
        return q.outputs[0]
    def scal(s):
        q=n.new('ShaderNodeVectorMath');q.operation='MULTIPLY';L.new(geo.outputs['Position'],q.inputs[0]);q.inputs[1].default_value=s;return q.outputs[0]
    def foto(f,vec,lin_=0,cutie=0):
        q=n.new('ShaderNodeTexImage')
        if f not in IMG:IMG[f]=bpy.data.images.load(os.path.abspath('bl/tex/foto/'+f))
        q.image=IMG[f]
        if lin_:q.image.colorspace_settings.name='Non-Color'
        if cutie:q.projection='BOX';q.projection_blend=.2
        L.new(vec,q.inputs['Vector']);return q.outputs[0]
    MD=C.get('mod') or ''
    def emis(c,k):
        p.inputs['Emission Color'].default_value=(*c,1);p.inputs['Emission Strength'].default_value=k
    if m in('aziR','aziB'):
        c=(.62,.05,.03) if m=='aziR' else (.05,.2,.62);p.inputs['Base Color'].default_value=(*c,1);p.inputs['Roughness'].default_value=.5;tr=n.new('ShaderNodeBsdfTransparent');mx=n.new('ShaderNodeMixShader');mx.inputs[0].default_value=.5;L.new(tr.outputs[0],mx.inputs[1]);L.new(p.outputs[0],mx.inputs[2]);L.new(mx.outputs[0],o.inputs[0]);return M
    if MD.startswith('int') and m in('bec','sticlaM','cerInt'):
        p.inputs['Base Color'].default_value=(.8,.8,.8,1);emis((1,.82,.55) if m=='bec' else (.86,.93,1),7 if m=='bec' else 2.6);return M
    if MD=='noapte' and m in('camera','perdea','geamOp','bec','globN','farA','camera2'):
        if m in('camera','perdea','geamOp'):
            r=n.new('ShaderNodeNewGeometry');t=n.new('ShaderNodeMapRange');L.new(r.outputs['Random Per Island'],t.inputs[0]);a=.66 if m!='geamOp' else .4;t.inputs[1].default_value=a;t.inputs[2].default_value=a+.01;t.inputs[3].default_value=0;t.inputs[4].default_value=1.5 if m!='geamOp' else .9;p.inputs['Base Color'].default_value=(.02,.02,.025,1);p.inputs['Emission Color'].default_value=(1,.62,.27,1);L.new(t.outputs[0],p.inputs['Emission Strength'])
        else:emis((1,.8,.5),9)
        return M
    if m in STICLA:
        g=n.new('ShaderNodeBsdfGlossy');g.inputs['Roughness'].default_value=.02;g.inputs[0].default_value=(1,1,1,1);tr=n.new('ShaderNodeBsdfTransparent');tr.inputs[0].default_value=(.72,.78,.76,1);f=n.new('ShaderNodeFresnel');f.inputs[0].default_value=1.65;mx=n.new('ShaderNodeMixShader');L.new(f.outputs[0],mx.inputs[0]);L.new(tr.outputs[0],mx.inputs[1]);L.new(g.outputs[0],mx.inputs[2]);L.new(bump(noise(1.7,2),.02,.25),g.inputs['Normal']);
        if m in('geamOp','geamA','geamTr'):p.inputs['Roughness'].default_value=.05;p.inputs['Base Color'].default_value=(*[c*.5 for c in col],1);return M
        L.new(mx.outputs[0],o.inputs[0]);return M
    if m in FIN:
        r=n.new('ShaderNodeRampColor') if False else None;isl=geo.outputs['Random Per Island'];c1=mixc(isl,(.045,.095,.018),(.13,.19,.035));c2=mul(c1,grey(mp(noise(.7,2),.3,.7,.7,1.25)));t=n.new('ShaderNodeBsdfTranslucent');L.new(mul(c2,(1.5,1.7,.7)),t.inputs[0]);L.new(c2,p.inputs['Base Color']);p.inputs['Roughness'].default_value=.42;mx=n.new('ShaderNodeMixShader');mx.inputs[0].default_value=.42;L.new(p.outputs[0],mx.inputs[1]);L.new(t.outputs[0],mx.inputs[2]);L.new(mx.outputs[0],o.inputs[0]);return M
    nr=None;c=col
    if m in('piatraP','bolovan'):
        # piatră cubică din fotografie (Poly Haven, CC0), cu relief; variația mare ascunde repetarea
        k=1/2.4;w=scal((k,k,0));t=foto('pavaj_c.jpg',w);hh=foto('pavaj_h.jpg',w,1);rr=foto('pavaj_r.jpg',w,1);c=mul(t,(.60,.615,.64));c=mul(c,grey(mp(noise(.33,5),.3,.7,.7,1.22)));c=mul(c,grey(mp(noise(2.1,4),.3,.7,.88,1.1)));L.new(mp(rr,0,1,.35,.95),p.inputs['Roughness']);nr=bump(noise(60,4),.002,.4,bump(hh,.045,1.0))
    elif m in('trotuar','dalaG'):
        b=n.new('ShaderNodeTexBrick');b.offset=.5;b.inputs['Scale'].default_value=1;b.inputs['Brick Width'].default_value=.6;b.inputs['Row Height'].default_value=.6;b.inputs['Mortar Size'].default_value=.008;b.inputs['Color1'].default_value=(.36,.34,.31,1);b.inputs['Color2'].default_value=(.27,.255,.235,1);b.inputs['Mortar'].default_value=(.07,.062,.05,1);L.new(scal((1,1,0)),b.inputs['Vector']);c=mul(b.outputs[0],grey(mp(noise(.6,8),.3,.72,.62,1.18)));nr=bump(noise(38,5),.005,.5,bump(b.outputs[1],-.01,.8))
    elif m in('asfalt','asfaltB'):
        c=mul((.085,.085,.088),grey(mp(noise(.35,10,rough=.72),.3,.7,.82,1.2)));c=mul(c,grey(mp(noise(90,2),.3,.7,.62,1.42)));c=mul(c,grey(mp(noise(1.1,3,scal((1,.08,1))),.55,.7,1,.8)));nr=bump(noise(140,3),.01,.9);p.inputs['Roughness'].default_value=.8
    elif m in('curte','nisa') and m=='curte':
        f=mp(noise(.55,7),.46,.62,0,1);pam=mixc(noise(3,8),(.17,.125,.08),(.33,.26,.175));c=mixc(f,pam,(.075,.105,.03));c=mul(c,grey(mp(noise(24,4),.3,.7,.75,1.2)));nr=bump(noise(16,9,rough=.7),.03,.8);p.inputs['Roughness'].default_value=.95
    elif m in('iarba','gardviu'):
        c=mixc(noise(1.1,7),(.035,.062,.012),(.1,.13,.032));nr=bump(noise(30,6,rough=.75),.05,1);p.inputs['Roughness'].default_value=.9
    elif m=='apa':
        c=(.02,.035,.028);p.inputs['Roughness'].default_value=.03;nr=bump(noise(2.2,4),.05,.5)
    else:
        T=LK['TX'].get(m)
        if T and T in LK['D']:
            u=n.new('ShaderNodeUVMap');u.uv_map='UV';s=n.new('ShaderNodeVectorMath');s.operation='MULTIPLY';L.new(u.outputs[0],s.inputs[0]);s.inputs[1].default_value=(1/LK['D'][T][0],1/LK['D'][T][1],1);t=n.new('ShaderNodeTexImage');t.image=img(T);L.new(s.outputs[0],t.inputs[0]);c=mul(t.outputs[0],col)
            if T in('caramida','carG','olane','solzi','sindrila','buciard','tabla','piatraP','bolovan','asize','biserica','zincP'):
                bw=n.new('ShaderNodeRGBToBW');L.new(t.outputs[0],bw.inputs[0]);nr=bump(bw.outputs[0],{'olane':.05,'caramida':.012,'carG':.012,'sindrila':.03,'solzi':.02}.get(T,.01),.8)
        if m in PL or T in('olane','tabla','solzi','sindrila','caramida','carG'):
            c=mul(c,grey(mp(noise(.45,8),.28,.74,.78,1.1)));c=mul(c,grey(mp(noise(1,6,scal((2.6,2.6,.22))),.42,.75,1.03,.8)))
            ao=n.new('ShaderNodeAmbientOcclusion');ao.samples=4;ao.inputs['Distance'].default_value=.55;c=mul(c,mixc(mp(ao.outputs[1],.35,.95,0,1),(.55,.49,.41),(1,1,1)))
            if m=='olane' and FIN_:
                q=n.new('ShaderNodeUVMap');q.uv_map='UV';z=n.new('ShaderNodeVectorMath');z.operation='MULTIPLY';L.new(q.outputs[0],z.inputs[0]);z.inputs[1].default_value=(1/2.4,1/2.7,1);c=mul(foto('olane_c.jpg',z.outputs[0]),(.86,.74,.68));c=mul(c,grey(mp(noise(.4,6),.3,.7,.75,1.2)));nr=bump(foto('olane_h.jpg',z.outputs[0],1),.06,1.0)
            elif T in('piatra','buciard') or m in PL:
                w=scal((1/3.1,)*3);t=foto('tenc_c.jpg',w,1,1);c=mul(c,grey(mp(t,.3,.72,.72,1.2)));nr=bump(foto('tenc_h.jpg',w,1,1),.012,.7,nr)
                if m in('casa1','casa2','casa3','casa4','casa5','casa6'):
                    # tencuială căzută pe alocuri: se vede cărămida
                    u=n.new('ShaderNodeUVMap');u.uv_map='UV';z=n.new('ShaderNodeVectorMath');z.operation='MULTIPLY';L.new(u.outputs[0],z.inputs[0]);z.inputs[1].default_value=(1/1.04,1/1.22,1);b=n.new('ShaderNodeTexImage');b.image=img('caramida');L.new(z.outputs[0],b.inputs[0]);f=mp(noise(.42,9,rough=.66),.655,.672,0,1);c=mixc(f,c,mul(b.outputs[0],(.62,.55,.5)));nr=bump(f,-.02,.9,nr)
            nr=bump(noise(55,6,rough=.7),.004,.35,bump(noise(3.2,3),.012,.35,nr))
        elif m not in('perdea','camera','negru'):nr=bump(noise(30,3),.003,.25,nr)
    if isinstance(c,(list,tuple)):p.inputs['Base Color'].default_value=(*c[:3],1)
    else:L.new(c,p.inputs['Base Color'])
    if nr:L.new(nr,p.inputs['Normal'])
    return M
def ceata(M):
    N=M.node_tree;L=N.links;o=[n for n in N.nodes if n.type=='OUTPUT_MATERIAL'][0];k=o.inputs[0].links
    if not k:return M
    src=k[0].from_socket;lp=N.nodes.new('ShaderNodeLightPath');e=N.nodes.new('ShaderNodeEmission');e.inputs[0].default_value=(.80,.885,1,1);e.inputs[1].default_value=C.get('ceata',8.6);m=N.nodes.new('ShaderNodeMapRange');m.interpolation_type='SMOOTHSTEP';L.new(lp.outputs['Ray Length'],m.inputs[0]);m.inputs[1].default_value=60;m.inputs[2].default_value=2300;m.inputs[3].default_value=0;m.inputs[4].default_value=.93;x=N.nodes.new('ShaderNodeMath');x.operation='MULTIPLY';L.new(m.outputs[0],x.inputs[0]);L.new(lp.outputs['Is Camera Ray'],x.inputs[1]);mx=N.nodes.new('ShaderNodeMixShader');L.new(x.outputs[0],mx.inputs[0]);L.new(src,mx.inputs[1]);L.new(e.outputs[0],mx.inputs[2]);L.new(mx.outputs[0],o.inputs[0]);return M
def obj(name,P,I,U,M,neted=False,gataM=0):
    me=bpy.data.meshes.new(name);nv=len(P)//3;nt=len(I)//3;me.vertices.add(nv);me.vertices.foreach_set('co',P);me.loops.add(nt*3);me.loops.foreach_set('vertex_index',I);me.polygons.add(nt);me.polygons.foreach_set('loop_start',np.arange(0,nt*3,3,dtype=np.int32))
    if U is not None:
        l=me.uv_layers.new(name='UV');l.uv.foreach_set('vector',U.reshape(-1,2)[I].ravel().astype(np.float32))
    me.update(calc_edges=True);me.materials.append(M if gataM else ceata(M));
    if neted:me.polygons.foreach_set('use_smooth',np.ones(nt,dtype=bool))
    ob=bpy.data.objects.new(name,me);sc.collection.objects.link(ob);return ob
t0=time.time();NET=set('bronz bronzP alama frunze scoarta tabla? cupolaSt dac1 dac2 dac3 dac4 dac5 piele'.split())
SOL=[]
for m,q in J['mat'].items():
    P=arr(q['p'],np.float32);I=arr(q['i'],np.int32);U=arr(q['u'],np.float32)
    if not len(I):continue
    if m in('piatraP','bolovan','asfalt','asfaltB','trotuar','curte','iarba','bordura','dalaG','marcaj'):
        from scipy.sparse import coo_matrix;from scipy.sparse.csgraph import connected_components as CC
        V=P.reshape(-1,3);_,k=np.unique(np.round(V*500).astype(np.int64),axis=0,return_inverse=True);k=k.ravel();T=k[I.reshape(-1,3)];nn=k.max()+1;_,lb=CC(coo_matrix((np.ones(len(T)*2),(np.r_[T[:,0],T[:,1]],np.r_[T[:,1],T[:,2]])),shape=(nn,nn)),directed=False);V=V.copy();V[:,2]+=(lb[k]*7919%29)*.00035;P=V.ravel().astype(np.float32)
    if m in('iarba','curte'):SOL.append((m,P.reshape(-1,3),I.reshape(-1,3)))
    ob=obj(m,P,I,U,material(m),m in NET)
# obiectele repetate: o singură formă, multe așezări
from mathutils import Matrix
CM=Matrix(((1,0,0,0),(0,0,-1,0),(0,1,0,0),(0,0,0,1)));CI=CM.inverted();MT={o.name:o.data.materials[0] for o in sc.collection.objects};nob=0
for k,q in enumerate(J.get('ins',[])):
    m=q['m'];P=arr(q['p'],np.float32);I=arr(q['i'],np.int32);X=arr(q['x'],np.float32).reshape(-1,4,4)
    if not len(I):continue
    if m not in MT:MT[m]=ceata(material(m))
    U=arr(q['u'],np.float32) if q['u'] else None
    ob=obj(f'i{k}',P,I,U,MT[m],m in NET,1);me=ob.data;sc.collection.objects.unlink(ob)
    for x in X:
        a=bpy.data.objects.new('i',me);a.matrix_world=CM@Matrix(x.T.tolist())@CI;sc.collection.objects.link(a);nob+=1
print('așezări',nob)
# iarba adevărată: fire, dese lângă cameră
def fire():
    V=[];K=[]
    for m,P,I in SOL:
        T=P[I];nrm=np.cross(T[:,1]-T[:,0],T[:,2]-T[:,0]);A=np.linalg.norm(nrm,axis=1)/2;ok=(np.abs(nrm[:,2])>.6*2*A)&(A>1e-4);T=T[ok];A=A[ok]
        d=np.hypot(T[:,:,0]-cam_p[0],T[:,:,1]-cam_p[1]).min(1)
        for r0,r1,den,hh,w in((0,14,900,.085,.006),(14,34,230,.1,.012),(34,75,60,.13,.024)):
            den=C.get('iarba',1)*den*(1 if m=='iarba' else .55);s=d<r1;a=A[s]
            if not len(a):continue
            cnt=rng.poisson(np.minimum(a*den,4e5));cnt=(cnt*min(1,9e5/max(1,cnt.sum()))).astype(int);k=np.repeat(np.nonzero(s)[0],cnt)
            if not len(k):continue
            u,v=rng.random((2,len(k)));f=u+v>1;u[f]=1-u[f];v[f]=1-v[f];p=T[k,0]+u[:,None]*(T[k,1]-T[k,0])+v[:,None]*(T[k,2]-T[k,0]);D=np.hypot(p[:,0]-cam_p[0],p[:,1]-cam_p[1]);g=(D>=r0)&(D<r1)
            if m=='curte':
                z=np.sin(p[:,0]*.9+np.sin(p[:,1]*.7)*2)+np.sin(p[:,1]*1.1+np.sin(p[:,0]*.5)*2);g&=z>.75
            p=p[g]
            if not len(p):continue
            a=rng.random(len(p))*6.283;h=hh*(.5+rng.random(len(p))*.9);dx=np.c_[np.cos(a),np.sin(a),0*a]*w/2;le=np.c_[np.cos(a+1.3),np.sin(a+1.3),0*a]*(h*rng.random(len(p))*.8)[:,None];up=np.c_[0*h,0*h,h];b=len(V) and sum(len(x) for x in V) or 0
            q=np.stack([p-dx,p+dx,p+up+le],1).reshape(-1,3);V.append(q);K.append(np.arange(len(q)).reshape(-1,3)+b)
    if V:
        P=np.concatenate(V).astype(np.float32);I=np.concatenate(K).astype(np.int32);M=bpy.data.materials.new('fir');M.use_nodes=True;N=M.node_tree;p=N.nodes['Principled BSDF'];g=N.nodes.new('ShaderNodeNewGeometry');r=N.nodes.new('ShaderNodeValToRGB');r.color_ramp.elements[0].color=(.045,.085,.014,1);r.color_ramp.elements[1].color=(.2,.21,.06,1);N.links.new(g.outputs['Random Per Island'],r.inputs[0]);N.links.new(r.outputs[0],p.inputs['Base Color']);p.inputs['Roughness'].default_value=.55;obj('fire',P.ravel(),I.ravel(),None,M);print('fire',len(I))
fire()
for i,s in enumerate(J['semne']):
    P=np.array(s['p'],np.float32).reshape(-1,3);P=np.c_[P[:,0],-P[:,2],P[:,1]].astype(np.float32);I=np.array(s['i'] or range(len(P)),np.int32);T=P[I[:3]];nn=np.cross(T[1]-T[0],T[2]-T[0]);nn/=np.linalg.norm(nn)+1e-9;P=P+nn*.006;obj('semn%d'%i,P.astype(np.float32).ravel(),I,np.array(s['u'],np.float32),material('s%d'%i,s['f']))
for q in J.get('lumini') or []:
    ld=bpy.data.lights.new('l','POINT');I=(C.get('mod') or '').startswith('int');ld.energy=q[3]*(3.2 if I else 1500);ld.color=(1,.86,.68) if I else (1,.72,.42);ld.shadow_soft_size=.18;lo=bpy.data.objects.new('l',ld);lo.location=(q[0],-q[2],q[1]);sc.collection.objects.link(lo)
for a,b,k in J.get('fl') or []:
    ld=bpy.data.lights.new('s','SPOT');ld.energy=k;ld.color=(1,.8,.55);ld.spot_size=math.radians(74);ld.spot_blend=.8;ld.shadow_soft_size=.4;lo=bpy.data.objects.new('s',ld);A=Vector((a[0],-a[2],a[1]));T=Vector((b[0],-b[2],b[1]));lo.location=A;lo.rotation_euler=(T-A).to_track_quat('-Z','Y').to_euler();sc.collection.objects.link(lo)
# teren îndepărtat
g=600000;
# cer
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;N=w.node_tree;bg=N.nodes['Background'];sk=N.nodes.new('ShaderNodeTexSky');
EL=math.radians(C.get('soare',[38,140])[0]);AZ=math.radians(C.get('soare',[38,140])[1])
sk.sun_elevation=EL;sk.sun_rotation=AZ
for a,v in dict(sun_disc=True,sun_size=math.radians(.6),sun_intensity=C.get('isoare',.55),altitude=80,aerosol_density=1.4,dust_density=1.6,ozone_density=1.2).items():
    try:setattr(sk,a,v)
    except Exception as e:pass
tc=N.nodes.new('ShaderNodeTexCoord');sep=N.nodes.new('ShaderNodeSeparateXYZ');N.links.new(tc.outputs['Generated'],sep.inputs[0])
def math_(op,a,b):
    q=N.nodes.new('ShaderNodeMath');q.operation=op
    for s,x in zip(q.inputs,(a,b)):
        if isinstance(x,(int,float)):s.default_value=x
        else:N.links.new(x,s)
    return q.outputs[0]
zz=math_('ADD',math_('MAXIMUM',sep.outputs[2],0.0),.12);cb=N.nodes.new('ShaderNodeCombineXYZ');N.links.new(math_('DIVIDE',sep.outputs[0],zz),cb.inputs[0]);N.links.new(math_('DIVIDE',sep.outputs[1],zz),cb.inputs[1]);cb.inputs[2].default_value=C.get('nor',3.3)
ns=N.nodes.new('ShaderNodeTexNoise');ns.inputs['Scale'].default_value=.62;ns.inputs['Detail'].default_value=9;ns.inputs['Roughness'].default_value=.56;ns.inputs['Distortion'].default_value=.35;N.links.new(cb.outputs[0],ns.inputs['Vector'])
mr=N.nodes.new('ShaderNodeMapRange');N.links.new(ns.outputs[0],mr.inputs[0]);mr.inputs[1].default_value=.5;mr.inputs[2].default_value=.74;mr.inputs[4].default_value=.85
lp=N.nodes.new('ShaderNodeLightPath');hz=N.nodes.new('ShaderNodeMapRange');N.links.new(sep.outputs[2],hz.inputs[0]);hz.inputs[1].default_value=.0;hz.inputs[2].default_value=.16;fac=math_('MULTIPLY',mr.outputs[0],hz.outputs[0])
mx=N.nodes.new('ShaderNodeMix');mx.data_type='RGBA';N.links.new(fac,mx.inputs[0]);N.links.new(sk.outputs[0],mx.inputs[6]);k=C.get('lnor',.62);mx.inputs[7].default_value=(k*1.0,k*.98,k*.96,1);jos=N.nodes.new('ShaderNodeMapRange');N.links.new(sep.outputs[2],jos.inputs[0]);jos.inputs[1].default_value=.035;jos.inputs[2].default_value=-.004;jos.inputs[3].default_value=0;jos.inputs[4].default_value=1;m2=N.nodes.new('ShaderNodeMix');m2.data_type='RGBA';N.links.new(jos.outputs[0],m2.inputs[0]);N.links.new(mx.outputs[2],m2.inputs[6]);h=C.get('ceata',8.6);m2.inputs[7].default_value=(.8*h,.885*h,h,1);N.links.new(m2.outputs[2],bg.inputs[0]);bg.inputs[1].default_value=C.get('cer',1.0)
if C.get('mod')=='noapte':
    for l in list(bg.inputs[0].links):N.links.remove(l)
    r=N.nodes.new('ShaderNodeValToRGB');N.links.new(sep.outputs[2],r.inputs[0]);r.color_ramp.elements[0].color=(.030,.034,.055,1);r.color_ramp.elements[1].color=(.0035,.006,.018,1);r.color_ramp.elements[1].position=.45
    vo=N.nodes.new('ShaderNodeTexVoronoi');vo.inputs['Scale'].default_value=95;N.links.new(tc.outputs['Generated'],vo.inputs['Vector']);st=N.nodes.new('ShaderNodeMapRange');N.links.new(vo.outputs[0],st.inputs[0]);st.inputs[1].default_value=.075;st.inputs[2].default_value=.03;st.inputs[3].default_value=0;st.inputs[4].default_value=.5
    ad=N.nodes.new('ShaderNodeMix');ad.data_type='RGBA';ad.blend_type='ADD';ad.inputs[0].default_value=1;N.links.new(r.outputs[0],ad.inputs[6]);N.links.new(st.outputs[0],ad.inputs[7]);N.links.new(ad.outputs[2],bg.inputs[0])
elif (C.get('mod') or '').startswith('int'):
    for l in list(bg.inputs[0].links):N.links.remove(l)
    bg.inputs[0].default_value=(.75,.85,1,1);bg.inputs[1].default_value=.12
# cameră cu verticale drepte, ca în fotografia de arhitectură
cd=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cd);sc.collection.objects.link(co);sc.camera=co;co.location=cam_p;d=tin-cam_p;hz_=math.hypot(d.x,d.y);pit=math.atan2(d.z,hz_);fov=math.radians(C['fov']);cd.sensor_fit='VERTICAL';cd.sensor_height=24;cd.lens=12/math.tan(fov/2);cd.clip_end=6000;cd.clip_start=.05
if abs(pit)<math.radians(27) and not C.get('nedrept'):
    co.rotation_euler=(math.pi/2,0,math.atan2(-d.x,d.y));cd.shift_y=math.tan(pit)*cd.lens/cd.sensor_height # sensor vertical
else:co.rotation_euler=d.to_track_quat('-Z','Y').to_euler()
if C.get('dof'):cd.dof.use_dof=True;cd.dof.focus_distance=d.length;cd.dof.aperture_fstop=C['dof']
sc.render.engine='CYCLES';cy=sc.cycles;cy.device='CPU';cy.samples=SPP;cy.use_adaptive_sampling=True;cy.adaptive_threshold=.05;cy.use_denoising=True;cy.denoiser='OPENIMAGEDENOISE';cy.max_bounces=4;cy.diffuse_bounces=2;cy.glossy_bounces=2;cy.transparent_max_bounces=12;cy.transmission_bounces=4;cy.sample_clamp_indirect=6;cy.caustics_reflective=False;cy.caustics_refractive=False
if HQ: # placa video (Mac: Metal) și calcul mai fin
    pr=bpy.context.preferences.addons['cycles'].preferences;gpu=None
    for tip in ('METAL','OPTIX','CUDA','HIP'):
        try:pr.compute_device_type=tip;pr.get_devices();D=[d for d in pr.devices if d.type==tip]
        except Exception:continue
        if D:
            for d in pr.devices:d.use=d.type==tip
            cy.device='GPU';gpu=D[0].name;break
    print('placa video:',gpu or 'nu am găsit, folosesc procesorul',flush=True)
    cy.adaptive_threshold=.02;cy.max_bounces=8;cy.diffuse_bounces=4;cy.glossy_bounces=4;cy.transparent_max_bounces=12;cy.sample_clamp_indirect=8;cy.denoising_prefilter='ACCURATE'
sc.render.resolution_x=W;sc.render.resolution_y=H;sc.render.image_settings.file_format='JPEG';sc.render.image_settings.quality=92;sc.view_settings.view_transform='AgX'
for l in('AgX - Medium High Contrast','AgX - Punchy'):
    try:sc.view_settings.look=l;break
    except Exception:pass
sc.view_settings.exposure=C.get('exp',0.0);sc.render.filepath=os.path.abspath(OUT);print('pregătit',round(time.time()-t0));t0=time.time();bpy.ops.render.render(write_still=True);print('randat',round(time.time()-t0))
