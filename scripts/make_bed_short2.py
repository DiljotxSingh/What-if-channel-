import subprocess,sys
# usage: python3 scripts/make_bed_short2.py public/sfx/ep07 public/sfx episodes/ep07-billion  (Earshot sounds: countdown beep, dark cinematic drone, rocket engine rumble)
S,X,E=sys.argv[1:4]
L=[]  # (file, start, gain_dB, extra filters)
L.append((f"{S}/dark_cinematic_drone.wav",0.0,-6,"aloop=loop=1:size=384000,atrim=0:7.4,afade=t=in:d=1.0,afade=t=out:st=7.25:d=0.12"))
L.append((f"{S}/rocket_engine_rumble.wav",0.0,-8,"atrim=0:7.4,afade=t=in:d=6.0:curve=exp,afade=t=out:st=7.25:d=0.12"))
for t in [0.0,0.95,1.85,2.7,3.5,4.2,4.85,5.45,6.0,6.5,6.95]: L.append((f"{X}/heartbeat.wav",t,-4,""))
for t in [2.0,3.0,4.0,5.0,6.0]: L.append((f"{S}/countdown_beep.wav",t,-10,""))
L.append((f"{S}/countdown_beep.wav",6.75,-6,""))
L.append((f"{X}/tension-riser.wav",3.45,-6,"afade=t=out:st=3.7:d=0.1"))
for t in [8.0,9.0]: L.append((f"{X}/heartbeat.wav",t,-8,""))
L.append((f"{X}/low-boom.wav",9.62,-2,""))
L.append((f"{X}/sub-drop.wav",9.62,-4,""))
L.append((f"{X}/eerie.wav",10.2,-14,"afade=t=out:st=1.0:d=1.5"))
cmd=["ffmpeg","-loglevel","error","-y"]
for f,*_ in L: cmd+=["-i",f]
fc=[]
for i,(f,t,g,x) in enumerate(L):
    ch=(x+"," if x else "")
    fc.append(f"[{i}:a]aresample=48000,aformat=channel_layouts=stereo,{ch}volume={g}dB,adelay={int(t*1000)}|{int(t*1000)}[s{i}]")
fc.append("".join(f"[s{i}]" for i in range(len(L)))+f"amix=inputs={len(L)}:normalize=0,atrim=0:12.5,afade=t=out:st=11.6:d=0.9[out]")
cmd+=["-filter_complex",";".join(fc),"-map","[out]",f"{E}/short2-open-bed.wav"]
subprocess.run(cmd,check=True)
