import json,sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.recordingPen import RecordingPen
from fontTools.pens.boundsPen import BoundsPen
g=TTFont('Fraunces-400-soft-144.ttf'); gs=g.getGlyphSet()
SEQ=[('t','t'),('e','e'),('a','a'),('s.alt','s'),('e','e'),('l','l')]
TRACK=-40  # -0.02em at 2000 upm
def glyph_rec(name,trim):
    p=RecordingPen(); gs[name].draw(p)
    if name=='t' and trim:
        out=[]
        ci=0
        for op,a in p.value:
            if op=='moveTo': ci+=1
            if ci==2: a=tuple(((x-trim) if x>=455 else x,y) for x,y in a)
            out.append((op,a))
        p.value=out
    return p
def make(kerns,trim=0,track=TRACK):
    x=0; parts=[]; pos=[]
    for i,(n,_) in enumerate(SEQ):
        pos.append(x)
        rec=glyph_rec(n,trim)
        pen=SVGPathPen(gs,ntos=lambda v:('%.1f'%v).rstrip('0').rstrip('.'))
        tp=TransformPen(pen,(1,0,0,-1,x,0)); rec.replay(tp)
        parts.append(pen.getCommands())
        bp=BoundsPen(gs); rec.replay(TransformPen(bp,(1,0,0,1,x,0)))
        parts[-1]=(parts[-1],bp.bounds)
        adv=gs[n].width
        k=kerns.get(SEQ[i][1]+SEQ[i+1][1],0) if i<len(SEQ)-1 else 0
        x+=adv+track+k
    return parts,pos
def svg_path(parts):
    return ''.join(p for p,_ in parts)
def bounds(parts):
    bs=[b for _,b in parts]
    return (min(b[0] for b in bs),min(b[1] for b in bs),max(b[2] for b in bs),max(b[3] for b in bs))
