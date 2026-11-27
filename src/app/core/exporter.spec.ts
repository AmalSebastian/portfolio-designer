import {describe,it,expect} from 'vitest';
import JSZip from 'jszip';
import {createDocument} from './templates';
import {buildWebsiteZip} from './exporter';

describe('standalone website export',()=>{
 it('packages self-contained HTML, CSS, JavaScript, pages and uploaded assets',async()=>{
  const doc=createDocument();doc.pages.push({...doc.pages[0],id:'about-id',name:'About',slug:'about',sections:[]});
  doc.pages[0].sections[0].image='data:image/png;base64,aGVsbG8=';
  const zip=await JSZip.loadAsync(await buildWebsiteZip(doc));const files=Object.keys(zip.files);
  expect(files).toContain('modern-developer/index.html');expect(files).toContain('modern-developer/about.html');
  expect(files).toContain('modern-developer/css/style.css');expect(files).toContain('modern-developer/css/responsive.css');
  expect(files).toContain('modern-developer/js/script.js');expect(files.some(p=>p.includes('assets/images/image-1-1.png'))).toBe(true);
  const html=await zip.file('modern-developer/index.html')!.async('string');expect(html).not.toContain('angular');expect(html).toContain('about.html');expect(html).toContain('assets/images/image-1-1.png');
 });
});
