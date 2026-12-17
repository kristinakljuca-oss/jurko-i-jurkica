import sys
from PIL import Image,ImageFilter,ImageDraw
import numpy as np
from scipy import ndimage
def cut(path,out_prefix,minfrac=0.004,dil=18):
    im=Image.open(path).convert('RGB');a=np.asarray(im).astype(int)
    white=(a.min(axis=2)>236)
    lab,n=ndimage.label(white);border=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
    fg=~np.isin(lab,list(border));fg=ndimage.binary_opening(fg,iterations=2)
    l2,n2=ndimage.label(ndimage.binary_dilation(fg,iterations=dil));objs=ndimage.find_objects(l2)
    alpha=np.asarray(Image.fromarray((fg*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2)))
    rgba=np.dstack([a.astype(np.uint8),alpha]);res=[]
    items=[]
    for i,sl in enumerate(objs):
        h=sl[0].stop-sl[0].start;w=sl[1].stop-sl[1].start
        if h*w<a.shape[0]*a.shape[1]*minfrac: continue
        items.append((sl,i))
    # sort by row then column
    items.sort(key=lambda t:(round((t[0][0].start+t[0][0].stop)/2/(a.shape[0]/3)),t[0][1].start))
    for k,(sl,i) in enumerate(items):
        crop=rgba[sl].copy();crop[...,3]=crop[...,3]*(l2[sl]==i+1);f=f'{out_prefix}_{k}.png';Image.fromarray(crop).save(f);res.append(f)
    return res
if __name__=='__main__':
    allf=[]
    for key in sys.argv[1:]:
        r=cut(f'raw/{key}.png',f'cut/{key}');print(key,len(r));allf+=r
    W=200;cols=10;rows=(len(allf)+cols-1)//cols
    sheet=Image.new('RGB',(W*cols,(W+20)*rows),(205,230,205));d=ImageDraw.Draw(sheet)
    for i,f in enumerate(allf):
        im=Image.open(f);im.thumbnail((W-16,W-16));x=(i%cols)*W;y=(i//cols)*(W+20);sheet.paste(im,(x+8,y+8),im);d.text((x+4,y+W),f.split('/')[-1][:-4],fill=(0,0,0))
    sheet.save('cut/pregled.jpg',quality=80)
