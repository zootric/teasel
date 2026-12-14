import sys,os,json,struct; sys.path.insert(0,'/private/tmp/claude-501/s/632758485524/scratchpad')
from build import *
R='/Users/mak/Projects/zootric/zootric/arlow'
K={'te':-20,'ea':-4,'as':-24,'se':-8,'el':8}; TRIM=40
parts,pos=make(K,TRIM); b=bounds(parts)
x0,y0,x1,y1=b; W=x1-x0; H=y1-y0
d=svg_path(parts)
# shift path to origin via transform on group is allowed but keep paths clean: use viewBox
vb=f'{x0:.1f} {-y1:.1f} {W:.1f} {H:.1f}'
os.makedirs(f'{R}/public/brand/favicon',exist_ok=True)
def wm(fill,name,desc):
    w=1000; h=round(w*H/W)
    open(f'{R}/public/brand/{name}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" width="{w}" height="{h}" role="img" aria-labelledby="t"><title id="t">teasel</title><path fill="{fill}" d="{d}"/></svg>\n')
wm('#2A1F17','teasel-wordmark','primary')
wm('#F4EDE0','teasel-wordmark-on-dark','on dark')
wm('#000000','teasel-wordmark-mono-black','')
wm('#FFFFFF','teasel-wordmark-mono-white','')
# the t
parts_t=[p for p in parts][:1]
tb=parts_t[0][1]; td=parts_t[0][0]
tw=tb[2]-tb[0]; th=tb[3]-tb[1]; tcx=(tb[0]+tb[2])/2; tcy=-(tb[1]+tb[3])/2
def tile(bg,fg,frac=0.58,size=100):
    s=size*frac/th
    # centre on ink bounds
    tx=size/2-tcx*s; ty=size/2-tcy*s
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}" width="512" height="512"><title>teasel</title><rect width="{size}" height="{size}" fill="{bg}"/><path fill="{fg}" transform="translate({tx:.3f} {ty:.3f}) scale({s:.5f})" d="{td}"/></svg>\n'
open(f'{R}/public/brand/favicon/icon-walnut.svg','w').write(tile('#3A2A1F','#F4EDE0',0.72))
open(f'{R}/public/brand/favicon/icon-oatmeal.svg','w').write(tile('#EAE3D7','#2A1F17',0.72))
open(f'{R}/public/brand/favicon/icon-maskable.svg','w').write(tile('#3A2A1F','#F4EDE0',0.56))
json.dump({'vb':vb,'W':W,'H':H,'xh':964,'bounds':b,'pos':pos,'t':tb},open('meta.json','w'))
print(vb,W,H,pos,tb)
