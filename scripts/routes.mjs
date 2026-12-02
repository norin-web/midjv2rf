import {mkdir,copyFile} from 'node:fs/promises';
await copyFile('dist/index.html','dist/404.html');
for(const route of ['app','about','support','contact','feedback','privacy','terms']){await mkdir(`dist/${route}`,{recursive:true});await copyFile('dist/index.html',`dist/${route}/index.html`);}
