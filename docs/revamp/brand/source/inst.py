from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
f=TTFont('dl/Fraunces.ttf')
g=instantiateVariableFont(f,{'wght':400,'SOFT':100,'opsz':144,'WONK':0},inplace=False)
g.save('Fraunces-400-soft-144.ttf')
from fontTools.pens.boundsPen import BoundsPen
gs=g.getGlyphSet(); cm=g.getBestCmap()
print(g['head'].unitsPerEm, g['OS/2'].sxHeight)
for ch in 'teasl':
    n=cm[ord(ch)]; bp=BoundsPen(gs); gs[n].draw(bp); print(ch,n,gs[n].width,bp.bounds)
