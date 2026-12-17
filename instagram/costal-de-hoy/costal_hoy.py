# Genera la imagen "EL COSTAL DE HOY" (1080x1350) sin tocar los colores de la foto.
import sys, json
from PIL import Image, ImageDraw, ImageFont, ImageOps
GF='/usr/share/fonts/truetype/google-fonts/'
GRANATE=(138,28,43); DORADO=(232,197,120)
LOGO='/mnt/user-data/uploads/VAMOLOSNOTA/logo_circulo_vamolosnota_1024.png'
W,H=1080,1350
def f(s,p='Bold'): return ImageFont.truetype(GF+'Poppins-%s.ttf'%p,s)
def fit(d,t,w,s,p='Bold'):
    while s>22 and d.textlength(t,font=f(s,p))>w: s-=2
    return f(s,p)
def hacer(src,recorte,linea,salida,titulo='EL COSTAL DE HOY'):
    im=Image.new('RGB',(W,H),GRANATE); d=ImageDraw.Draw(im)
    top,bot,m=170,190,36
    t=titulo; ft=fit(d,t,W-120,84)
    d.text(((W-d.textlength(t,font=ft))/2,(top-ft.size)/2-8),t,font=ft,fill='white')
    ph=ImageOps.exif_transpose(Image.open(src)).convert('RGB'); w,h=ph.size
    ph=ph.crop((int(recorte[0]*w),int(recorte[1]*h),int(recorte[2]*w),int(recorte[3]*h)))
    caja=(W-2*m,H-top-bot)
    ph=ImageOps.contain(ph,caja,Image.LANCZOS)
    x=(W-ph.width)//2; y=top+(caja[1]-ph.height)//2
    d.rectangle([x-5,y-5,x+ph.width+4,y+ph.height+4],outline=DORADO,width=3)
    im.paste(ph,(x,y))
    yb=H-bot
    fl=fit(d,linea,W-100,34,'Medium'); d.text(((W-d.textlength(linea,font=fl))/2,yb+22),linea,font=fl,fill=DORADO)
    logo=Image.open(LOGO).convert('RGBA').resize((92,92),Image.LANCZOS); im.paste(logo,(60,yb+78),logo)
    p='¿TE GUSTA? PREGÚNTANOS'; fp=fit(d,p,W-240,46); d.text((170,yb+76),p,font=fp,fill='white')
    q='WhatsApp 692 942 182 · vamolosnota.es'; fq=fit(d,q,W-240,30,'Medium'); d.text((170,yb+76+fp.size+8),q,font=fq,fill=DORADO)
    im.save(salida,quality=93)
if __name__=='__main__':
    for it in json.load(open(sys.argv[1])): hacer(it['src'],it['recorte'],it['linea'],it['salida'],it.get('titulo','EL COSTAL DE HOY')); print(it['salida'])
