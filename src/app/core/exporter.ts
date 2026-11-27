import {SiteDocument} from './model';
import {baseCss,renderDocumentHtml,responsiveCss} from './site-renderer';
import JSZip from 'jszip';

export async function buildWebsiteZip(doc:SiteDocument):Promise<Blob>{
 const zip=new JSZip();
 const folder=zip.folder(doc.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'website')!;
 const homeIndex=Math.max(0,doc.pages.findIndex(p=>p.id===doc.homePageId));
 const ordered=[...doc.pages.slice(homeIndex),...doc.pages.slice(0,homeIndex)];
 for(const page of ordered){
  const originalIndex=doc.pages.indexOf(page);const clone=structuredClone(doc);
  clone.pages.forEach((p,pi)=>p.sections.forEach((s,si)=>{
   if(!s.image?.startsWith('data:'))return;
   const match=s.image.match(/^data:([^;]+);base64,(.+)$/);if(!match)return;
   const subtype=match[1].split('/')[1];const ext=subtype==='svg+xml'?'svg':subtype==='jpeg'?'jpg':subtype||'bin';const filename=`image-${pi+1}-${si+1}.${ext}`;
   folder.folder('assets/images')!.file(filename,match[2],{base64:true});s.image=`assets/images/${filename}`;
  }));
  const pageIndex=clone.pages.indexOf(page)===-1?originalIndex:clone.pages.findIndex(p=>p.id===page.id);
  folder.file(page.id===doc.homePageId?'index.html':`${page.slug.toLowerCase().replace(/[^a-z0-9-]/g,'-')}.html`,renderDocumentHtml(clone,pageIndex));
 }
 folder.folder('css')!.file('style.css',baseCss(doc)).file('responsive.css',responsiveCss(doc));
 folder.folder('js')!.file('script.js',`document.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener('click',event=>{const target=document.querySelector(link.getAttribute('href'));if(target){event.preventDefault();target.scrollIntoView({behavior:'smooth'})}}));`);
 folder.file('README.md',`# ${doc.name}\n\nThis is a standalone static website. Open index.html locally or upload this folder to GitHub Pages, Netlify, Vercel, or any static host. All styles, scripts, and uploaded images are included locally.\n`);
 return zip.generateAsync({type:'blob'});
}
export async function exportWebsite(doc:SiteDocument):Promise<void>{const blob=await buildWebsiteZip(doc);const link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download=`${doc.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'website'}.zip`;link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000)}
