// Run from repository root: node video/process/tools/mix-bgm.cjs
// User-supplied music remains local; do not overwrite source or delivery files.
const fs=require('node:fs'),path=require('node:path'),{execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'../../..');
const ff=process.env.FFMPEG||path.join(process.env.LOCALAPPDATA,'Microsoft/WinGet/Links/ffmpeg.exe');
const source=path.join(root,'local-assets/video/process.mp4');
const music=path.join(root,'video/Instrumental.mp3');
const output=path.join(root,'local-assets/video/\uC791\uC5C5+\uC74C\uC6D0(1201).mp4');
const work=path.join(root,'local-assets/video/process-bgm-1201');
fs.mkdirSync(work,{recursive:true});
if(fs.existsSync(output))throw Error('Output exists; refusing to overwrite: '+output);
const html=fs.readFileSync(path.join(root,'video/process/index.html'),'utf8');
const spans=[...html.matchAll(/<audio\b[^>]*>/g)].map(m=>{const a=m[0];return [Number(a.match(/data-start="([^"]+)"/)[1]),Number(a.match(/data-duration="([^"]+)"/)[1])]}).map(([s,d])=>[Math.max(0,s-.25),s+d+.15]);
const merged=[];for(const s of spans){const prev=merged.at(-1);if(prev&&s[0]-prev[1]<1.2)prev[1]=s[1];else merged.push([...s]);}
// Normalized music: about -31 LUFS under speech, -25 LUFS in longer gaps.
const dips=merged.map(([s,e])=>`if(lt(t,${s}),0,if(lt(t,${s+.25}),(t-${s})/.25,if(lt(t,${e}),1,if(lt(t,${e+.8}),1-(t-${e})/.8,0))))`);
const gain=`0.8-0.4*min(1,${dips.join('+')})`;
function run(args){return execFileSync(ff,['-hide_banner',...args],{encoding:'utf8',maxBuffer:12*1024*1024,stdio:['ignore','pipe','pipe']});}
const bed=path.join(work,'music-normalized.wav');
run(['-y','-i',music,'-t','170','-af','loudnorm=I=-23:TP=-3:LRA=9,aresample=48000','-c:a','pcm_s24le',bed]);
const graph=`[1:a]equalizer=f=2500:t=q:w=0.8:g=-3,volume='${gain}':eval=frame,afade=t=in:d=1.2,afade=t=out:st=167:d=3[m];[0:a][m]amix=inputs=2:duration=first:normalize=0,atrim=duration=170[a]`;
fs.writeFileSync(path.join(work,'mix-filter.txt'),graph);
const premix=path.join(work,'premix.wav');
run(['-y','-i',source,'-i',bed,'-filter_complex',graph,'-map','[a]','-ar','48000','-c:a','pcm_s24le',premix]);
const {spawnSync}=require('node:child_process');
function measure(file){const r=spawnSync(ff,['-hide_banner','-i',file,'-vn','-af','loudnorm=I=-16:TP=-1.5:LRA=9:print_format=json','-f','null','-'],{encoding:'utf8',maxBuffer:8*1024*1024});if(r.status!==0)throw Error(r.stderr);return JSON.parse(r.stderr.match(/\{\s*"input_i"[\s\S]*?\}/)[0]);}
const m=measure(premix);
const norm=`loudnorm=I=-16:TP=-1.5:LRA=9:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}:linear=true`;
run(['-n','-i',source,'-i',premix,'-map','0:v:0','-map','1:a:0','-c:v','copy','-af',norm,'-c:a','aac','-b:a','320k','-ar','48000','-t','170','-movflags','+faststart',output]);
const result={source,music,output,voiceClips:spans.length,duckingSpans:merged,final:measure(output)};
fs.writeFileSync(path.join(work,'verification.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result,null,2));

