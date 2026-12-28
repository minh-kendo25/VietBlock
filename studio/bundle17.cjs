const fs=require('fs');
module.exports=()=>fs.readFileSync('community17.js','utf8').trim()
 .replace('__PORTRAIT__',fs.readFileSync('creator17.jpg').toString('base64'))
 .replace('__SNAPSHOT__',JSON.stringify(JSON.parse(fs.readFileSync('repo17.json','utf8').replace(/^\uFEFF/,''))))+
 '\n'+fs.readFileSync("invite17.js","utf8").trim()+'\n';
