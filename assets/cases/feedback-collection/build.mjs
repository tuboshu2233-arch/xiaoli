import {build} from 'esbuild';
import {readFile} from 'node:fs/promises';
const original='https://user-images.githubusercontent.com/5378891/197385811-55df8480-7ff4-44bd-9d43-a7dade598d70.png';
await build({entryPoints:['main.jsx'],outfile:'app.bundle.js',bundle:true,minify:true,format:'iife',platform:'browser',jsx:'automatic',target:['safari16','chrome110'],legalComments:'linked',define:{'process.env.NODE_ENV':'"production"'},plugins:[{name:'localize-official-tour-image',setup(b){b.onLoad({filter:/tour-basic\.tsx$/},async args=>({contents:(await readFile(args.path,'utf8')).replace(original,'./media/tour.png'),loader:'tsx'}))}}]});
console.log('Built 7 official Ant Design examples.');
