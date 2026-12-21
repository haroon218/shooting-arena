// Copies the game (repo root) into www/ for the Android app.
const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..'),www=path.join(__dirname,'www');
fs.rmSync(www,{recursive:true,force:true});fs.mkdirSync(www);
fs.copyFileSync(path.join(root,'index.html'),path.join(www,'index.html'));
for(const d of ['assets','vendor'])fs.cpSync(path.join(root,d),path.join(www,d),{recursive:true});
console.log('Copied game into',www);
