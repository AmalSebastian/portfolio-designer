import {describe,it,expect} from 'vitest';
import {createDocument} from './templates';
import {renderDocumentHtml} from './site-renderer';

describe('standalone site renderer',()=>{
 it('renders semantic standalone HTML with local stylesheet and script links',()=>{
  const doc=createDocument();const html=renderDocumentHtml(doc);
  expect(html).toContain('<!doctype html>');expect(html).toContain('css/style.css');expect(html).toContain('js/script.js');expect(html).toContain('name="viewport"');
  expect(html).not.toContain('ng-');
 });
 it('escapes user content and links pages to relative HTML files',()=>{
  const doc=createDocument();doc.pages.push({...doc.pages[0],id:'about-id',name:'About',slug:'about',sections:[]});
  doc.pages[0].sections[0].title='<script>alert(1)</script>';
  const html=renderDocumentHtml(doc);
  expect(html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;');expect(html).toContain('href="about.html"');
 });
});
