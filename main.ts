import f from"fs"
let e=process.env,i=e.MAKEFUN_INPUT_DIR||"/input",o=e.MAKEFUN_OUTPUT_DIR||"/output",n=f.readdirSync(i)[0],k=s=>s.split("\t")[1].replace(/\d+/g,m=>m.padStart(99,0))
f.writeFileSync(o+"/"+n.slice(0,-2)+"out",(f.readFileSync(i+"/"+n)+"").slice(0,-1).split("\n").sort((a,b)=>(a=k(a))>(b=k(b))?1:a<b?-1:0).join("\n")+"\n")
