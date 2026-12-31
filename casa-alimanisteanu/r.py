import bpy,sys,math,mathutils
a=dict(x.split('=',1) for x in sys.argv[1:])
era=a.get('era','1907');cam=a['cam'];W,H=map(int,a.get('res','960x640').split('x'));spp=int(a.get('spp',24));night=a.get('night')=='1'
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath='casa.glb')
S=bpy.context.scene
for o in list(bpy.data.objects):
    if o.type!='MESH':continue
    e=o.name.split('|')[-1].split('.')[0]
    if e not in('ambele',era):bpy.data.objects.remove(o)
def node(m,t,**k):
    n=m.node_tree.nodes.new(t)
    for q,v in k.items():
        if q in n.inputs:n.inputs[q].default_value=v
        else:setattr(n,q,v)
    return n
def img(f,data=False):
    i=bpy.data.images.load(f'//{f}' if 0 else __import__('os').path.abspath(f),check_existing=True)
    return i
for m in bpy.data.materials:
    if not m.node_tree:continue
    T=m.node_tree;L=T.links;b=next((n for n in T.nodes if n.type=='BSDF_PRINCIPLED'),None)
    if not b:continue
    n0=m.name.split('.')[0]
    if n0 in('piatra','ornament','soclu','tencuiala','lanterna','trotuar','bordura','context','alb'):
        col=b.inputs['Base Color'].default_value[:]
        geo=node(m,'ShaderNodeTexCoord');mp=node(m,'ShaderNodeMapping');mp.inputs['Scale'].default_value=(.25,.25,.25)
        t=node(m,'ShaderNodeTexImage');t.image=img('tex_piatra.png');t.projection='BOX';t.projection_blend=.3
        L.new(geo.outputs['Object'],mp.inputs[0]);L.new(mp.outputs[0],t.inputs[0])
        mx=node(m,'ShaderNodeMix',data_type='RGBA',blend_type='MULTIPLY');mx.inputs[0].default_value=1;mx.inputs[6].default_value=col;L.new(t.outputs[0],mx.inputs[7])
        ao=node(m,'ShaderNodeAmbientOcclusion');ao.inputs['Distance'].default_value=.35;ao.samples=4
        r=node(m,'ShaderNodeValToRGB');r.color_ramp.elements[0].position=.25;r.color_ramp.elements[0].color=(.36,.31,.25,1);r.color_ramp.elements[1].position=.85
        L.new(ao.outputs['AO'],r.inputs[0]);m2=node(m,'ShaderNodeMix',data_type='RGBA',blend_type='MULTIPLY');m2.inputs[0].default_value=1
        L.new(mx.outputs[2],m2.inputs[6]);L.new(r.outputs[0],m2.inputs[7]);L.new(m2.outputs[2],b.inputs['Base Color'])
        ns=node(m,'ShaderNodeTexNoise');ns.inputs['Scale'].default_value=30;ns.inputs['Detail'].default_value=6;L.new(geo.outputs['Object'],ns.inputs['Vector'])
        bv=node(m,'ShaderNodeBevel');bv.samples=2;bv.inputs[0].default_value=.012
        bp=node(m,'ShaderNodeBump');bp.inputs['Strength'].default_value=.22;bp.inputs['Distance'].default_value=.012;L.new(ns.outputs[0],bp.inputs['Height']);L.new(bv.outputs[0],bp.inputs['Normal']);L.new(bp.outputs[0],b.inputs['Normal'])
    if n0=='pavaj':
        geo=node(m,'ShaderNodeTexCoord');mp=node(m,'ShaderNodeMapping');mp.inputs['Scale'].default_value=(.22,.22,.22);mp.inputs['Rotation'].default_value=(0,0,.15)
        t=node(m,'ShaderNodeTexImage');t.image=img('tex_pavaj.jpg');L.new(geo.outputs['Object'],mp.inputs[0]);L.new(mp.outputs[0],t.inputs[0])
        hs=node(m,'ShaderNodeHueSaturation');hs.inputs['Value'].default_value=.52;L.new(t.outputs[0],hs.inputs['Color'])
        big=node(m,'ShaderNodeTexNoise');big.inputs['Scale'].default_value=.35;L.new(geo.outputs['Object'],big.inputs['Vector']);rr=node(m,'ShaderNodeValToRGB');rr.color_ramp.elements[0].position=.35;rr.color_ramp.elements[0].color=(.6,.57,.52,1);rr.color_ramp.elements[1].position=.65;L.new(big.outputs[0],rr.inputs[0])
        mx=node(m,'ShaderNodeMix',data_type='RGBA',blend_type='MULTIPLY');mx.inputs[0].default_value=1;L.new(hs.outputs[0],mx.inputs[6]);L.new(rr.outputs[0],mx.inputs[7]);L.new(mx.outputs[2],b.inputs['Base Color'])
        bp=node(m,'ShaderNodeBump');bp.inputs['Strength'].default_value=.9;bp.inputs['Distance'].default_value=.05;L.new(t.outputs[0],bp.inputs['Height']);L.new(bp.outputs[0],b.inputs['Normal']);b.inputs['Roughness'].default_value=.6
    if n0 in('cupola','ardezie'):
        geo=node(m,'ShaderNodeTexCoord');sp=node(m,'ShaderNodeSeparateXYZ');L.new(geo.outputs['Object'],sp.inputs[0])
        # rânduri de solzi de ardezie
        import mathutils as mu
        at=node(m,'ShaderNodeMath',operation='ARCTAN2')
        sx=node(m,'ShaderNodeMath',operation='SUBTRACT');sx.inputs[1].default_value=-3.3465;sy=node(m,'ShaderNodeMath',operation='SUBTRACT');sy.inputs[1].default_value=1.6249
        L.new(sp.outputs[0],sx.inputs[0]);L.new(sp.outputs[1],sy.inputs[0]);L.new(sx.outputs[0],at.inputs[0]);L.new(sy.outputs[0],at.inputs[1])
        cb=node(m,'ShaderNodeCombineXYZ')
        if n0=='cupola':
            ml=node(m,'ShaderNodeMath',operation='MULTIPLY');ml.inputs[1].default_value=3;L.new(at.outputs[0],ml.inputs[0]);L.new(ml.outputs[0],cb.inputs[0])
        else:
            ad=node(m,'ShaderNodeMath',operation='ADD');L.new(sp.outputs[0],ad.inputs[0]);L.new(sp.outputs[1],ad.inputs[1]);L.new(ad.outputs[0],cb.inputs[0])
        L.new(sp.outputs[2],cb.inputs[1])
        br=node(m,'ShaderNodeTexBrick');L.new(cb.outputs[0],br.inputs['Vector']);br.inputs['Scale'].default_value=1;br.inputs['Brick Width'].default_value=.2;br.inputs['Row Height'].default_value=.13;br.inputs['Mortar Size'].default_value=.008
        c=(.085,.12,.105,1) if (n0=='cupola' and era=='1907') else (.045,.05,.055,1)
        br.inputs['Color1'].default_value=c;br.inputs['Color2'].default_value=tuple(x*1.7 for x in c[:3])+(1,);br.inputs['Mortar'].default_value=tuple(x*.35 for x in c[:3])+(1,)
        L.new(br.outputs[0],b.inputs['Base Color']);bp=node(m,'ShaderNodeBump');bp.inputs['Strength'].default_value=.6;bp.inputs['Distance'].default_value=.02;bp.invert=True;L.new(br.outputs['Fac'],bp.inputs['Height']);L.new(bp.outputs[0],b.inputs['Normal'])
    if n0=='tabla':
        geo=node(m,'ShaderNodeTexCoord');wv=node(m,'ShaderNodeTexWave');wv.bands_direction='DIAGONAL' if 0 else 'X';mp=node(m,'ShaderNodeMapping');mp.inputs['Rotation'].default_value=(0,0,.515);L.new(geo.outputs['Object'],mp.inputs[0]);L.new(mp.outputs[0],wv.inputs[0]);wv.inputs['Scale'].default_value=.52
        rr=node(m,'ShaderNodeValToRGB');rr.color_ramp.elements[0].position=.93;rr.color_ramp.elements[1].position=.97;L.new(wv.outputs[0],rr.inputs[0]);bp=node(m,'ShaderNodeBump');bp.inputs['Distance'].default_value=.05;L.new(rr.outputs[0],bp.inputs['Height']);L.new(bp.outputs[0],b.inputs['Normal'])
        ns=node(m,'ShaderNodeTexNoise');ns.inputs['Scale'].default_value=.6;L.new(geo.outputs['Object'],ns.inputs['Vector']);mx=node(m,'ShaderNodeMix',data_type='RGBA');mx.inputs[6].default_value=(.11,.125,.125,1);mx.inputs[7].default_value=(.2,.215,.21,1);L.new(ns.outputs[0],mx.inputs[0]);L.new(mx.outputs[2],b.inputs['Base Color']);b.inputs['Roughness'].default_value=.55
    if n0=='zincI' and era=='1936':b.inputs['Base Color'].default_value=(.06,.065,.07,1)
    if n0=='geam':
        out=next(n for n in T.nodes if n.type=='OUTPUT_MATERIAL');g=node(m,'ShaderNodeBsdfGlossy');g.inputs['Roughness'].default_value=.02;tr=node(m,'ShaderNodeBsdfTransparent');tr.inputs[0].default_value=(.8,.85,.85,1);f=node(m,'ShaderNodeFresnel');f.inputs[0].default_value=1.75
        ns=node(m,'ShaderNodeTexNoise');ns.inputs['Scale'].default_value=1.3;bp=node(m,'ShaderNodeBump');bp.inputs['Strength'].default_value=.04;L.new(ns.outputs[0],bp.inputs['Height']);L.new(bp.outputs[0],g.inputs['Normal'])
        mx=node(m,'ShaderNodeMixShader');L.new(f.outputs[0],mx.inputs[0]);L.new(tr.outputs[0],mx.inputs[1]);L.new(g.outputs[0],mx.inputs[2]);L.new(mx.outputs[0],out.inputs[0])
    if n0=='felinar' or (night and n0=='camera'):
        b.inputs['Emission Color'].default_value=(1,.62,.28,1);b.inputs['Emission Strength'].default_value=(14 if n0=='felinar' else 1.4) if night else .3
        if night and n0=='camera':
            oi=node(m,'ShaderNodeTexCoord');ns=node(m,'ShaderNodeTexNoise');ns.inputs['Scale'].default_value=.33;L.new(oi.outputs['Object'],ns.inputs['Vector']);r=node(m,'ShaderNodeMapRange');r.inputs[1].default_value=.44;r.inputs[2].default_value=.6;r.inputs[3].default_value=.04;r.inputs[4].default_value=2.6;L.new(ns.outputs[0],r.inputs[0]);L.new(r.outputs[0],b.inputs['Emission Strength'])
V=mathutils.Vector
bl=lambda p:V((p[0],-p[2],p[1]))
bi=(.8996,.4368);tt=(.4368,-.8996);TC=(-3.3465,-1.6249)
def rel(o,t,y):return (bi[0]*o+tt[0]*t,y,bi[1]*o+tt[1]*t)
C={'1907':(rel(33,2.5,2.0),rel(0,-.5,8.6),29,.03),
 '1907':(rel(24.5,1.2,1.75),rel(0,-1.6,7.55),23.5,0),
 '1936':(rel(32,14,1.9),rel(0,-9.0,8.6),29,.0),
 'cupola':(rel(17,-5.5,14.5),rel(-3,0,16.6),44,0),
 'balcon':(rel(12.5,5.5,4.2),rel(0,0,7.4),34,0),
 'prav':(rel(10,8.5,1.75),rel(-1.5,5.2,3.3),27,0),
 'doamnei':(rel(9,-36,2.2),rel(-13.5,-24,8.2),27,0),
 'aer':(rel(46,-14,42),rel(-14,-6,4),42,0),
 'curte':((-52,34,-38),(-34,2,-6),34,0),'lei':(rel(11,2.4,3.6),rel(0,1.3,6.3),62,0),'arc':(rel(11.5,.6,7.5),rel(0,0,9.0),66,0),'arc2':(rel(8,.6,8.6),rel(0,.55,9.95),105,0),'con2':(rel(8,3.2,3.6),rel(0,1.6,4.9),70,0),'pav':(rel(9,-15,6.5),rel(-3.2,-7.0,9.6),44,0),'centr':(rel(4,-33,5),rel(-13,-25,9.0),36,0),'fer':(rel(8,-19,8),rel(-6.5,-13,8.8),46,0),'herma':(rel(12,-3,13.4),rel(3,-1.4,14),70,0)}
p,t,f,sh=C[cam]
cd=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cd);S.collection.objects.link(co);S.camera=co
P=bl(p);Q=bl(t)
if cam in('1907','1936','lei','balcon','prav','doamnei'): # verticale drepte
    d=(Q-P);flat=V((d.x,d.y,0));co.rotation_euler=flat.to_track_quat('-Z','Y').to_euler();cd.shift_y=(d.z/flat.length)*f/36
elif 0:pass
else:co.rotation_euler=(Q-P).to_track_quat('-Z','Y').to_euler()
FIT={'1907':(31.99,-4.45,-2.65,1031.54,534.49,4.12,1211/784),'1936':(50.66,-1.99,-2.82,1375.2,561.84,3.79,1211/873)}
if cam in FIT:
    o_,t_,yw,fp,v0,h_,asp=FIT[cam];P=bl(rel(o_,t_,h_));co.rotation_euler=V((math.cos(yw),-math.sin(yw),0)).to_track_quat('-Z','Y').to_euler();f=fp/1211*36;cd.shift_y=(v0-1211/asp/2)/1211
co.location=P;cd.lens=f;cd.clip_end=500
sun=bpy.data.lights.new('s','SUN');so=bpy.data.objects.new('s',sun);S.collection.objects.link(so)
sd=V(bl((bi[0]*.55-tt[0]*.62,.72,bi[1]*.55-tt[1]*.62)))
so.rotation_euler=sd.to_track_quat('Z','Y').to_euler();sun.angle=.012
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;N=w.node_tree;bg=next(n for n in N.nodes if n.type=='BACKGROUND')
tc=N.nodes.new('ShaderNodeTexCoord');sx=N.nodes.new('ShaderNodeSeparateXYZ');N.links.new(tc.outputs['Generated'],sx.inputs[0]);r=N.nodes.new('ShaderNodeValToRGB');N.links.new(sx.outputs[2],r.inputs[0]);N.links.new(r.outputs[0],bg.inputs[0])
e=r.color_ramp.elements
if night:
    e[0].color=(.30,.17,.13,1);e[1].color=(.018,.035,.10,1);e[1].position=.6;x=e.new(.16);x.color=(.12,.12,.2,1);bg.inputs[1].default_value=.55;sun.energy=0
else:
    e[0].color=(.86,.80,.68,1);e[1].color=(.13,.33,.70,1);e[1].position=.8;x=e.new(.22);x.color=(.38,.58,.82,1);bg.inputs[1].default_value=.8;sun.energy=4.4;sun.color=(1,.90,.75)
if night:
    import json
    for pt in json.load(open('shops.json')):
        l=bpy.data.lights.new('p','POINT');l.energy=200;l.color=(1,.62,.3);l.shadow_soft_size=.2;o=bpy.data.objects.new('p',l);o.location=bl(pt);S.collection.objects.link(o)
# nori subțiri
nz=N.nodes.new('ShaderNodeTexNoise');nz.inputs['Scale'].default_value=2.2;nz.inputs['Detail'].default_value=9;nz.inputs['Roughness'].default_value=.62
mpp=N.nodes.new('ShaderNodeMapping');mpp.inputs['Scale'].default_value=(1,1,3.6);mpp.inputs['Location'].default_value=(.35,.2,.1);N.links.new(tc.outputs['Generated'],mpp.inputs[0]);N.links.new(mpp.outputs[0],nz.inputs['Vector'])
rm=N.nodes.new('ShaderNodeMapRange');rm.inputs[1].default_value=.5;rm.inputs[2].default_value=.78;rm.inputs[3].default_value=0;rm.inputs[4].default_value=.75;N.links.new(nz.outputs[0],rm.inputs[0])
mc=N.nodes.new('ShaderNodeMix');mc.data_type='RGBA';N.links.new(rm.outputs[0],mc.inputs[0]);N.links.new(r.outputs[0],mc.inputs[6]);mc.inputs[7].default_value=(.16,.10,.12,1) if night else (1.05,1.0,.93,1);N.links.new(mc.outputs[2],bg.inputs[0])
if night:
    for pt in json.load(open('lamps.json'))+[list(rel(4-3.72+.75,0,3.4))]:
        l=bpy.data.lights.new('p','POINT');l.energy=170;l.color=(1,.70,.40);l.shadow_soft_size=.15;l.use_shadow=False;o=bpy.data.objects.new('p',l);o.location=bl(pt);S.collection.objects.link(o)
S.render.engine='CYCLES';c=S.cycles;c.samples=spp;c.use_adaptive_sampling=True;c.adaptive_threshold=.03;c.use_denoising=True;c.max_bounces=5;c.diffuse_bounces=3;c.transparent_max_bounces=6
S.render.resolution_x=W;S.render.resolution_y=H;S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.view_settings.exposure=1.35 if night else .42
S.render.image_settings.file_format='JPEG';S.render.image_settings.quality=92;S.render.filepath=__import__('os').path.abspath(a['out']);S.render.threads_mode='AUTO'
bpy.ops.render.render(write_still=True)
