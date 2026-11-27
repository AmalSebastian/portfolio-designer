export type SectionType = 'hero'|'about'|'projects'|'skills'|'services'|'contact'|'features'|'gallery'|'testimonials'|'pricing'|'faq'|'cta'|'experience'|'text'|'image'|'button'|'footer'|'navbar';
export interface Theme { primary:string; secondary:string; background:string; surface:string; text:string; muted:string; accent:string; font:string; radius:string; spacing:string; }
export type Breakpoint='tablet'|'mobile';
export interface ResponsiveStyle {fontSize?:string;padding?:string;columns?:number;align?:'left'|'center'|'right';visible?:boolean;}
export interface Section { id:string; type:SectionType; title:string; subtitle:string; body:string; items:string[]; image?:string; visible:boolean; style:Record<string,string>; responsive?:Partial<Record<Breakpoint,ResponsiveStyle>>; }
export interface SitePage { id:string; name:string; slug:string; sections:Section[]; }
export interface SiteDocument { schemaVersion:number; id:string; name:string; templateId:string; updatedAt:string; theme:Theme; pages:SitePage[]; homePageId:string; }
export const defaultTheme:Theme={primary:'#6d5dfc',secondary:'#eae7ff',background:'#faf9ff',surface:'#ffffff',text:'#17152b',muted:'#77758c',accent:'#ff9f70',font:'Inter, ui-sans-serif, system-ui, sans-serif',radius:'18px',spacing:'88px'};
export const uid=()=>globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
export function section(type:SectionType,title:string,subtitle='',body='',items:string[]=[]):Section{return{id:uid(),type,title,subtitle,body,items,visible:true,style:{}}}
export function validateDocument(value:unknown):value is SiteDocument {
 if(!value||typeof value!=='object')return false;const d=value as SiteDocument;
 const color=/^#[\da-f]{3,8}$/i;
 const safeText=(v:unknown)=>typeof v==='string'&&v.length<=20000;
 const types=new Set<SectionType>(['hero','about','projects','skills','services','contact','features','gallery','testimonials','pricing','faq','cta','experience','text','image','button','footer','navbar']);
 const validResponsive=(r:Section['responsive'])=>!r||Object.values(r).every(x=>!x||(!x.fontSize||/^\d{1,3}px$/.test(x.fontSize))&&(!x.padding||/^\d{1,3}px$/.test(x.padding))&&(!x.columns||Number.isInteger(x.columns)&&x.columns>=1&&x.columns<=4)&&(!x.align||['left','center','right'].includes(x.align))&&(x.visible===undefined||typeof x.visible==='boolean'));
 return d.schemaVersion===1&&safeText(d.id)&&safeText(d.name)&&Array.isArray(d.pages)&&d.pages.length>0&&
  !!d.theme&&[d.theme.primary,d.theme.secondary,d.theme.background,d.theme.surface,d.theme.text,d.theme.muted,d.theme.accent].every(c=>typeof c==='string'&&color.test(c))&&typeof d.theme.font==='string'&&/^[\w\s,.''()\-]+$/.test(d.theme.font)&&/^\d+(px|rem|em|%)$/.test(d.theme.radius)&&/^\d+(px|rem|em|%)$/.test(d.theme.spacing)&&
  Array.isArray(d.pages)&&d.pages.every(p=>safeText(p.id)&&safeText(p.name)&&typeof p.slug==='string'&&/^[a-z0-9-]+$/.test(p.slug)&&Array.isArray(p.sections)&&p.sections.every(s=>safeText(s.id)&&/^[\w-]+$/.test(s.id)&&types.has(s.type)&&safeText(s.title)&&safeText(s.subtitle)&&safeText(s.body)&&Array.isArray(s.items)&&s.items.every(safeText)&&typeof s.visible==='boolean'&&validResponsive(s.responsive)&&(!s.image||typeof s.image==='string'&&(/^(data:image\/(png|jpeg|webp|gif|svg\+xml);base64,[a-z\d+/=]+)$/i.test(s.image)||/^(?!\/|.*\.\.\/)[a-z\d_./-]+\.(png|jpe?g|webp|gif|svg)$/i.test(s.image)))))&&d.pages.some(p=>p.id===d.homePageId);
}
