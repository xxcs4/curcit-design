import json,glob,os
from PIL import Image
import numpy as np
src='out';dst='webp';os.makedirs(dst,exist_ok=True)
meta={};tot=0
for j in sorted(glob.glob(src+'/*.json')):
    pid=os.path.basename(j)[:-5];info=json.load(open(j))
    for r in ('0','90','180','270'):
        im=Image.open(f'{src}/{pid}_{r}.png').convert('RGBA');a=np.asarray(im).astype(np.float32)
        al=a[:,:,3];sh=(al<250)&(a[:,:,:3].max(2)<40)
        H,W=al.shape;fy=np.clip(np.minimum(np.arange(H),H-1-np.arange(H))/14,0,1);fx=np.clip(np.minimum(np.arange(W),W-1-np.arange(W))/14,0,1)
        fe=np.minimum(fy[:,None],fx[None,:])
        al[sh]=np.clip((al[sh]-12)*1.08,0,255)*fe[sh];a[:,:,3]=al
        im=Image.fromarray(a.astype(np.uint8),'RGBA');im.save(f'{dst}/{pid}_{r}.webp','WEBP',quality=84,method=6,alpha_quality=90)
        tot+=os.path.getsize(f'{dst}/{pid}_{r}.webp')
    meta[pid]={'z':info['z'],'r':{k:v for k,v in info['r'].items()}}
import base64
final='../p3d';os.makedirs(final,exist_ok=True)
for f in glob.glob(final+'/*'):os.remove(f)
json.dump(meta,open(final+'/meta.json','w'),separators=(',',':'))
spr={os.path.basename(f)[:-5]:'data:image/webp;base64,'+base64.b64encode(open(f,'rb').read()).decode() for f in sorted(glob.glob(dst+'/*.webp'))}
json.dump(spr,open(final+'/sprites.json','w'),separators=(',',':'))
print(len(meta),'parts',round(tot/1e6,2),'MB')
