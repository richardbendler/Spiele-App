from PIL import Image, ImageDraw
import sys
S=4; W=1024*S
def gradient(w,h,top,bottom):
    g=Image.new('RGB',(w,h)); d=ImageDraw.Draw(g)
    for y in range(h):
        a=y/(h-1); d.line([(0,y),(w,y)],fill=tuple(int(top[i]*(1-a)+bottom[i]*a) for i in range(3)))
    return g
def glyph(size, scale=1.0, color=(255,255,255,255)):
    """Würfel mit runden Ecken und dicker Linie, leicht gedreht, plus fünf Augen"""
    L=Image.new('RGBA',(size,size),(0,0,0,0)); d=ImageDraw.Draw(L)
    c=size/2; side=int(size*0.40*scale); r=int(side*0.24); lw=int(size*0.057*scale)
    box=[c-side/2,c-side/2,c+side/2,c+side/2]
    d.rounded_rectangle(box,radius=r,outline=color,width=lw)
    pr=int(side*0.085); off=side*0.25
    for dx,dy in [(-1,-1),(1,-1),(0,0),(-1,1),(1,1)]:
        x=c+dx*off; y=c+dy*off; d.ellipse([x-pr,y-pr,x+pr,y+pr],fill=color)
    return L.rotate(-14, resample=Image.BICUBIC, center=(c,c))
top=(0xE3,0x94,0x46); bottom=(0xC9,0x73,0x22)
# 1) App-Icon (iOS, quadratisch, ohne Transparenz)
bg=gradient(W,W,top,bottom).convert('RGBA'); bg.alpha_composite(glyph(W))
bg.convert('RGB').resize((1024,1024),Image.LANCZOS).save('icon.png')
# 2) Android adaptive Vordergrund (transparent, Motiv in der sicheren Zone ~66%)
fg=glyph(W,scale=0.78); fg.resize((1024,1024),Image.LANCZOS).save('adaptive-foreground.png')
# 3) Monochrom
fg.resize((1024,1024),Image.LANCZOS).save('adaptive-monochrome.png')
# 4) Splash-Motiv
glyph(W,scale=1.0).resize((1024,1024),Image.LANCZOS).save('splash.png')
# Vorschau: neben dem Pubology-Icon
pub=Image.open(sys.argv[1]).convert('RGB').resize((400,400))
prev=Image.new('RGB',(860,440),(30,30,30)); prev.paste(pub,(20,20)); prev.paste(Image.open('icon.png').resize((400,400)),(440,20)); prev.save('preview.png')
