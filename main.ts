import{readdirSync as R,readFileSync as F,writeFileSync as W,mkdirSync as M}from"node:fs";
let i=process.env.MAKEFUN_INPUT_DIR||"/input",o=process.env.MAKEFUN_OUTPUT_DIR||"/output";
M(o,{recursive:true});
for(let f of R(i))if(f.endsWith(".in")){ // run-length encode each file
let[a,...s]=F(`${i}/${f}`,"utf8").trim().split(/\s+/);
W(`${o}/${f.slice(0,-3)}.out`,s.slice(0,+a).map(x=>x.replace(/(.)\1*/g,m=>m.length+m[0])).join("\n")+"\n")}
