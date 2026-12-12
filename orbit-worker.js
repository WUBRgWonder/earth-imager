// Produce one Earth-fixed snapshot at a time. Never queue frames behind the renderer.
importScripts('https://cdn.jsdelivr.net/npm/satellite.js@5.0.0/dist/satellite.min.js');
let records;
onmessage=({data})=>{
  if(data.lines){
    records=data.lines.map(([a,b])=>satellite.twoline2satrec(a,b));
    return;
  }
  const date=new Date(data.time),gm=satellite.gstime(date);
  const xyz=new Float32Array(records.length*3);
  for(let i=0;i<records.length;i++){
    const p=satellite.propagate(records[i],date)?.position;
    if(!p||!Number.isFinite(p.x))continue;
    const e=satellite.eciToEcf(p,gm);
    xyz[i*3]=e.x/6371;
    xyz[i*3+1]=e.z/6371;
    xyz[i*3+2]=-e.y/6371;
  }
  postMessage({xyz,warp:data.warp,time:data.time},[xyz.buffer]);
};
