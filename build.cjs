const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8'),uri=s=>'data:text/javascript;base64,'+Buffer.from(s).toString('base64')
const core=uri(read(require.resolve('three').replace('three.cjs','three.core.js')))
const moduleURL=uri(read(require.resolve('three').replace('three.cjs','three.module.js')).replaceAll('./three.core.js',core))
fs.writeFileSync('index.html',read('source.html').replace(/<script>var exports=.*?const T=exports,/s,()=>'<script type="module">import * as T from "'+moduleURL+'";const '))
