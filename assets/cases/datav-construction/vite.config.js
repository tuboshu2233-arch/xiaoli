import {defineConfig} from 'vite';
import vue from '@vitejs/plugin-vue2';
export default defineConfig({base:'./',define:{'process.env.NODE_ENV':JSON.stringify('production')},plugins:[vue()],resolve:{extensions:['.mjs','.js','.ts','.json','.vue'],alias:{vue:'vue/dist/vue.esm.js'}},build:{outDir:'dist',lib:{entry:'entry.js',name:'DataVConstruction',formats:['iife'],fileName:()=> 'demo.js'},cssCodeSplit:false,rollupOptions:{output:{assetFileNames:'[name][extname]'}}}});
