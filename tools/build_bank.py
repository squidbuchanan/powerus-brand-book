"""Builds assets/bank (+ thumb/) and bank-data.js from the v3 site's images and the existing bank.
Usage: build_bank.py V3_ASSETS_DIR   (the site's public/v2/assets folder)"""
import json, os, shutil, subprocess, sys
V=sys.argv[1].rstrip('/')+'/'; R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/site/'
B=R+'assets/bank/'; T=B+'thumb/'; os.makedirs(T,exist_ok=True)
# (bank file name, v3 site source or None = existing bank file, label, on the new site?)
N=lambda f,src,l:(f,src,l,1)      # new file pulled from the v3 site
D=lambda f,l:(f,None,l,1)         # already in the bank, and used on the v3 site
O=lambda f,l:(f,None,l,0)         # bank only
P=[
('guardian','Guardian','Tactical · Interceptor',[
 N('guardian-3-rocky-ridge.jpg','guardian-v3/g3-rocky.jpg','Guardian 3 · rocky ridge'),
 N('guardian-3-bench-prep.jpg','field-1221/guardian-prep.jpg','Guardian · bench prep'),
 N('guardian-3-hillside-launch.jpg','about-v3/mission-launch.jpg','Guardian · hillside launch'),
 N('guardian-3-intercept-sky.jpg','guardian-v3/intercept-sky.jpg','Guardian 3 · intercept'),
 N('guardian-3-dusk-tall.jpg','products/guardian-3-field-dusk.jpg','Guardian 3 · dusk, portrait'),
 N('guardian-3-cradle-launch.jpg','guardian-v3/cradle-launch.jpg','Guardian 3 · cradle launch'),
 N('guardian-3-cradle-launch-dust.jpg','missions/counter-uas.jpg','Guardian 3 · launch, dust'),
 N('guardian-3-cradle-interior.jpg','guardian-v3/cradle-interior.jpg','Guardian 3 · cradle interior'),
 N('guardian-3-dusk-wide.jpg','guardian-v3/g3-dusk.jpg','Guardian 3 · dusk, wide crop'),
 N('guardian-3-cradle-open.jpg','products/cradle-open-field.jpg','Guardian 3 · cradle, lid open'),
 D('guardian-3-aether-03.jpg','Guardian 3 · cradle lid'),
 O('guardian-3-aether-01.jpg','Guardian 3 · Aether'),O('guardian-3-aether-02.jpg','Guardian 3 · Aether'),
 O('guardian-3-aether-04.jpg','Guardian 3 · Aether'),O('guardian-3-aether-06.jpg','Guardian 3 · Aether'),
 O('guardian-3-aether-07.jpg','Guardian 3 · Aether'),O('guardian-3-aether-08.jpg','Guardian 3 · Aether'),
 O('guardian-3-aether-09.jpg','Guardian 3 · Aether'),O('guardian-3-aether-10.jpg','Guardian 3 · Aether'),
 O('guardian-3-aether-screenshot-01.jpg','Guardian 3 · screen'),O('guardian-3-burst-01.jpg','Guardian 3 · burst'),
 O('guardian-2-01.jpg','Guardian 2'),O('guardian-2-02.jpg','Guardian 2'),O('guardian-2-uae-01.jpg','Guardian 2 · UAE'),
 O('guardian-1-closeup-01.jpg','Guardian 1 · close-up'),O('guardian-1-closeup-02.jpg','Guardian 1 · close-up'),O('guardian-1-factory-01.jpg','Guardian 1 · factory')],
 [N('guardian-3-cutout-02.png','cutouts/guardian-3.webp','Guardian 3'),N('guardian-2-cutout-02.png','cutouts/guardian-2.png','Guardian 2'),
  N('guardian-1-cutout-02.png','cutouts/guardian-1.png','Guardian 1'),O('guardian-3-cutout-01.png','Guardian 3 · alt'),
  O('guardian-2-cutout-01.png','Guardian 2 · alt'),O('guardian-1-cutout-01.png','Guardian 1 · alt')]),
('matrix','Matrix','Tactical',[
 D('matrix-7-hero-01.jpg','Matrix 7 · hero'),D('matrix-7-field-01.jpg','Matrix 7 · field'),
 N('matrix-7-desert-hover.jpg','matrix-v3/closing-flight-sky.jpg','Matrix 7 · desert hover'),
 N('matrix-doorway.jpg','matrix-v3/doorway.jpg','Matrix · doorway'),
 N('matrix-operator-launch.jpg','missions/originals/missions-intro.jpg','Matrix · operator launch'),
 N('matrix-operator-goggles.jpg','field-1221/operator-goggles.jpg','Matrix · operator in goggles'),
 N('matrix-10i-ground.jpg','matrix-10i-v3/hero-poster.jpg','Matrix 10i · on the ground'),
 N('matrix-10i-ridge.jpg','matrix-v3/hero-montage-poster.jpg','Matrix 10i · ridge, film still'),
 N('matrix-7i-low-pass.jpg','matrix-7i-v3/hero.jpg','Matrix 7i · low pass'),
 D('matrix-5-hero-01.jpg','Matrix 5 · hero'),
 N('matrix-5-operator.jpg','products/matrix-5-operator.jpg','Matrix 5 · operator'),
 N('matrix-3-hero-01.jpg','matrix-3-v3/hero.jpg','Matrix 3 · corridor'),
 N('matrix-3-field-01.jpg','matrix-3-v3/field.jpg','Matrix 3 · field'),
 N('matrix-homepage-film.jpg','v3/hero-poster-1221.jpg','Matrix · homepage film still'),
 O('matrix-10-hero-01.jpg','Matrix 10 · hero'),O('matrix-t-hero-01.jpg','Matrix T · hero')],
 [N('matrix-7-cutout-02.png','cutouts/matrix.png','Matrix 7'),N('matrix-7i-cutout-01.png','cutouts/matrix-7i.png','Matrix 7i'),
  N('matrix-10-cutout-02.png','cutouts/matrix-10.png','Matrix 10'),N('matrix-5-cutout-02.png','cutouts/matrix-5.png','Matrix 5'),
  N('matrix-pilot-kit-cutout-01.png','products/matrix-d.png','Matrix Pilot Kit'),
  O('matrix-7-cutout-01.png','Matrix 7 · alt'),O('matrix-10-cutout-01.png','Matrix 10 · alt'),O('matrix-5-cutout-01.png','Matrix 5 · alt')]),
('oz','Oz','Software · Ground control',[D('xnav-ai-hero-01.jpg','Oz · field station')],
 [O('xnav-ai-cutout-01.png','Oz · field station')]),
('dragon','Dragon','Heavy-lift',[
 D('dragon-h1000-hero-01.jpg','Dragon H1000 · sling load'),D('dragon-h500-hero-01.jpg','Dragon H500 · hero'),
 N('dragon-cargo-field.jpg','dragon-v3/cargo-field.jpg','Dragon · cargo over field'),
 N('dragon-payload-drop.jpg','field-1221/dragon-drop.jpg','Dragon · payload drop'),
 N('dragon-flight.jpg','field-1221/dragon-flight.jpg','Dragon · in flight'),
 N('dragon-fleet-overhead.jpg','v3/dragon-1222.jpg','Dragon · fleet, overhead'),
 O('dragon-h100-hero-01.jpg','Dragon H100 · hero')],
 [N('dragon-h1000-cutout-02.png','cutouts/dragon.png','Dragon H1000'),N('dragon-h500-cutout-02.png','cutouts/dragon-h500.png','Dragon H500'),
  N('dragon-h100-cutout-02.png','cutouts/dragon-h100.png','Dragon H100'),O('dragon-h1000-cutout-01.png','Dragon H1000 · sling load'),
  O('dragon-h500-cutout-01.png','Dragon H500 · alt'),O('dragon-h100-cutout-01.png','Dragon H100 · alt')]),
('xfold','xFold','Spy · Travel · Cinema',[
 D('xfold-spy-hero-01.jpg','xFold Spy · hero'),D('xfold-travel-hero-01.jpg','xFold Travel · hero'),
 N('xfold-prep-grass.jpg','field-1221/xfold-prep.jpg','xFold · prep in grass'),
 N('xfold-sensor-grass.jpg','field-1221/sensor-grass.jpg','xFold · sensor close-up'),
 O('xfold-cinema-hero-01.jpg','xFold Cinema · hero')],
 [N('xfold-spy-cutout-02.png','cutouts/spy.png','xFold Spy'),N('xfold-travel-cutout-02.png','cutouts/xfold-travel.png','xFold Travel'),
  N('xfold-cinema-cutout-02.png','cutouts/xfold-cinema.png','xFold Cinema'),
  N('payload-gremsy-lynx.png','spy-v3/gremsy-lynx-gimbal.png','Payload · Gremsy Lynx'),
  N('payload-herelink-blue.png','spy-v3/herelink-blue-v1-1-ground-controller.png','Controller · Herelink Blue'),
  N('payload-flir-hadron-640.png','spy-v3/teledyne-flir-hadron-640-sensor-module.png','Payload · FLIR Hadron 640'),
  N('payload-3-axis-gimbal.png','spy-v3/uni-co-tech-3-axis-gimbal.png','Payload · 3-axis gimbal'),
  O('xfold-spy-cutout-01.png','xFold Spy · alt'),O('xfold-travel-cutout-01.png','xFold Travel · alt'),O('xfold-cinema-cutout-01.png','xFold Cinema · alt')]),
('reach','Reach','Fixed-wing ISR',[
 D('reach-hero-01.jpg','Reach · hero'),N('reach-desert-topdown.jpg','reach-v3/reach-desert-topdown.jpg','Reach · desert, overhead'),
 N('reach-operator.jpg','reach-v3/operator.jpg','Reach · operator setup')],
 [D('reach-cutout-01.png','Reach')]),
('blue-sky','Blue Sky','Maritime',[
 D('blue-sky-hero-01.jpg','Blue Sky · hero'),N('blue-sky-shoreline.jpg','blue-sky-v3/hero.jpg','Blue Sky · shoreline'),
 N('blue-sky-underway.jpg','bsh-v3/underway.jpg','Blue Sky · underway'),N('blue-sky-helm.jpg','v3/bluesky-1222.jpg','Blue Sky · helm view'),
 D('blue-sky-horizon-hero-01.jpg','Blue Sky · harbor'),N('blue-sky-conversion.jpg','bsh-v3/conversion.jpg','Blue Sky · conversion'),
 N('blue-sky-operator.jpg','bsh-v3/operator.jpg','Blue Sky · shore operator')],
 [N('blue-sky-cutout-02.png','cutouts/blue-sky.png','Blue Sky'),N('blue-sky-horizon-cutout-02.png','cutouts/blue-sky-horizon.png','Blue Sky Horizon'),
  O('blue-sky-cutout-01.png','Blue Sky · alt'),O('blue-sky-horizon-cutout-01.png','Blue Sky Horizon · alt')]),
('firebreak','Firebreak','Heavy-lift · Wildfire',[
 D('firebreak-hero-01.jpg','Firebreak · hero'),N('firebreak-flight-pair.jpg','firebreak-v3/flight-pair.jpg','Firebreak · flight pair'),
 N('firebreak-night-fireline.jpg','missions/originals/wildfire.png','Wildfire · night fireline')],
 [N('firebreak-cutout-02.png','cutouts/firebreak.png','Firebreak'),O('firebreak-cutout-01.png','Firebreak · alt')]),
('harvest','Harvest','Heavy-lift · Agriculture',[
 N('harvest-field-hover.jpg','products/dragon-agriculture-hero.png','Harvest · field hover'),D('harvest-hero-01.jpg','Harvest · spraying'),
 N('harvest-camera-field.jpg','harvest-v3/camera-field.jpg','Harvest · camera close-up'),
 N('harvest-field-rows.jpg','missions/originals/agriculture.png','Agriculture · field rows')],
 [O('harvest-cutout-01.png','Harvest · alt 1'),O('harvest-cutout-02.png','Harvest · alt 2')]),
('field','Field & Crew','People · Missions',[
 N('field-defense-overwatch.jpg','missions/defense-web.jpg','Defense · overwatch'),
 N('field-crew-watching.jpg','about-v3/hero-crew-desktop.jpg','Crew · eyes up'),
 N('field-airman-goggles.jpg','field-1221/airman-goggles.jpg','Airman · goggles raised'),
 N('field-goggles-closeup.jpg','field-1221/goggles-closeup-wide.jpg','Goggles · close-up'),
 N('field-airman-handling.jpg','missions/defense/cta-airforce.jpg','Airmen · hands on'),
 N('field-thermal-responders.jpg','missions/isr.jpg','ISR · thermal, responders')],[]),
('infrastructure','Infrastructure','Critical sites',[
 N('infrastructure-coastal-refinery.jpg','missions/critical-infrastructure.jpg','Coastal refinery'),
 N('infrastructure-substation.jpg','protect/ci-substation.jpg','Substation'),
 N('infrastructure-radar-mast.jpg','products/radar-sensor-mast.jpg','Radar and sensor mast')],[]),
('factory','Factory','Rock Hill · Production',[
 N('factory-production-line.jpg','careers-v3/production-line.jpg','Guardian · production line'),
 N('factory-guardian-tail.jpg','internships/hero-guardian.jpg','Guardian · on the bench'),
 N('factory-guardian-cart.jpg','internships/guardian-cart.jpg','Factory · moving stock'),
 N('factory-floor.jpg','internships/factory-floor.webp','Factory floor'),
 N('factory-field-cases.jpg','company/about-floor.jpg','Factory · field cases'),
 N('factory-line-work.jpg','internships/line-04.jpg','Line work'),
 N('factory-line-row.jpg','internships/line-row.jpg','Line · parts row'),
 N('factory-matrix-assembly.jpg','products/guardian-factory.png','Matrix · assembly bench')],[]),
]
def sips(*a): 
    r=subprocess.run(['sips',*a],capture_output=True,text=True); assert r.returncode==0 and 'Error' not in r.stderr,(a,r.stderr); return r.stdout
def wh(p):
    o=sips('-g','pixelWidth','-g','pixelHeight',p).split(); return int(o[o.index('pixelWidth:')+1]),int(o[o.index('pixelHeight:')+1])
out=[];seen=set();miss=[]
for id,name,fam,ph,cu in P:
    e={'id':id,'name':name,'family':fam}
    for k,l in(('p',ph),('c',cu)):
        rows=[]
        for f,src,label,new in l:
            assert f not in seen,f; seen.add(f); d=B+f
            if src:
                s=V+src
                if not os.path.exists(s): miss.append(src); continue
                png=f.endswith('.png')
                if os.path.splitext(s)[1]==os.path.splitext(f)[1]: shutil.copyfile(s,d)
                elif png: sips('-s','format','png',s,'--out',d)
                else: sips('-s','format','jpeg','-s','formatOptions','88',s,'--out',d)
            if not os.path.exists(d): miss.append(f); continue
            w,h=wh(d); t=T+f
            shutil.copyfile(d,t)
            if max(w,h)>720: sips('-Z','720',*([] if f.endswith('.png') else ['-s','formatOptions','70']),t)
            rows.append([f,f'{w} × {h}',label,new])
        e[k]=rows
    out.append(e)
open(R+'bank-data.js','w').write('/* Generated by tools/build_bank.py. Row: [file, size, label, on the new site] */\nwindow.POWERUS_BANK = '+json.dumps(out,ensure_ascii=False,indent=1)+';\n')
print('photos',sum(len(e['p']) for e in out),'cutouts',sum(len(e['c']) for e in out),'on new site',sum(r[3] for e in out for r in e['p']+e['c']),'missing',miss)
print('left in bank, not listed:',sorted(f for f in os.listdir(B) if f not in seen and f!='thumb'))
