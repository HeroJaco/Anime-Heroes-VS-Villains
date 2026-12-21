import sys
p = sys.argv[1]; s = open(p, encoding='utf-8').read()
rep = {
"function pngSprite(b64,k=1,key,walk){":
"function pngSprite(b64,k=1,key,walk,stride){",
"  // walk = its frame-by-frame walk (SPRITE_WALK), if it has one: c.wf holds the frames and the cut-up walk is not used.\n":
"  // walk = its frame-by-frame walk (SPRITE_WALK), if it has one: c.wf holds the frames and the cut-up walk is not used.\n"
"  // stride = how far one cycle of those frames carries it, as a share of its standing height (SPRITE_STRIDE), or none.\n",
"  if(walk)c.wf=walk.map(b=>{":
"  c.ws=walk&&stride||0;\n  if(walk)c.wf=walk.map(b=>{",
"  const WK=(HIRES()?typeof SPRITE_WALK_HD!=='undefined'&&SPRITE_WALK_HD:typeof SPRITE_WALK!=='undefined'&&SPRITE_WALK)||{};   // frame-by-frame walks\n":
"  const WK=(HIRES()?typeof SPRITE_WALK_HD!=='undefined'&&SPRITE_WALK_HD:typeof SPRITE_WALK!=='undefined'&&SPRITE_WALK)||{};   // frame-by-frame walks\n"
"  const ST=(HIRES()?typeof SPRITE_STRIDE_HD!=='undefined'&&SPRITE_STRIDE_HD:typeof SPRITE_STRIDE!=='undefined'&&SPRITE_STRIDE)||{};   // their strides\n",
"FSPR[id]=pngSprite(p,k,FOES[id].img,WK[FOES[id].img])}":
"FSPR[id]=pngSprite(p,k,FOES[id].img,WK[FOES[id].img],ST[FOES[id].img])}",
"FSPR[id+':bare']=pngSprite(p,k,FOES[id].bare,WK[FOES[id].bare])}":
"FSPR[id+':bare']=pngSprite(p,k,FOES[id].bare,WK[FOES[id].bare],ST[FOES[id].bare])}",
"FSPR[id+'#'+i]=p?pngSprite(p,k,P2.img,WK[P2.img]):FSPR[id]":
"FSPR[id+'#'+i]=p?pngSprite(p,k,P2.img,WK[P2.img],ST[P2.img]):FSPR[id]",
"const FRAME_CAD=1.1;   // walk cycles per second at the villain's normal speed\n":
"const FRAME_CAD=1.1;   // walk cycles per second at the villain's normal speed, for frames with no measured stride\n"
"// frames with a measured stride (spr.ws): one cycle per stride walked, so the planted foot stays put on the ground,\n"
"// unless that makes the steps too slow or too fast (WALK_CAD), then the stride stretches and the feet glide a little\n"
"function frameStride(f,spr){\n"
"  const v=f.spd*RG[f.r].w,b=spr.ws&&BOX.get(spr);\n"
"  if(!b)return v/FRAME_CAD;\n"
"  const cyc=spr.ws*(b.y1+1-b.y0)*unitScale(f.r,f.size);   // game pixels per cycle\n"
"  return v/Math.max(WALK_CAD[0],Math.min(WALK_CAD[1],v/cyc));\n"
"}\n",
"const D=spr.wf?f.spd*RG[f.r].w/FRAME_CAD:walkStride(f,spr,R)":
"const D=spr.wf?frameStride(f,spr):walkStride(f,spr,R)",
}
for a, b in rep.items():
    assert s.count(a) == 1, a[:70]
    s = s.replace(a, b)
open(p, 'w', encoding='utf-8', newline='\n').write(s)
print('patched', p)
