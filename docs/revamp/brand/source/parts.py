import sys; sys.path.insert(0,'/private/tmp/claude-501/s/632758485524/scratchpad')
from build import *
parts,pos=make({'te':-20,'ea':-4,'as':-24,'se':-8,'el':8},40); b=bounds(parts)
R='/Users/mak/Projects/zootric/zootric/arlow'
ps=''.join(f'<path id="g{i+1}" fill="currentColor" d="{p}"/>' for i,(p,_) in enumerate(parts))
open(R+'/public/brand/teasel-wordmark-parts.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{b[0]:.1f} {-b[3]:.1f} {b[2]-b[0]:.1f} {b[3]-b[1]:.1f}" role="img" aria-labelledby="t"><title id="t">teasel</title>{ps}</svg>\n')
