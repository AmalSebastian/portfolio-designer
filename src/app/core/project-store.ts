import {Injectable,signal} from '@angular/core';
import {SiteDocument} from './model';
const KEY='portfoliai-projects-v1';
@Injectable({providedIn:'root'})
export class ProjectStore {
 readonly projects=signal<SiteDocument[]>(this.readLocal()); readonly status=signal<'saved'|'saving'|'error'>('saved');
 private dbPromise?:Promise<IDBDatabase>;
 private readLocal():SiteDocument[]{try{return JSON.parse(localStorage.getItem(KEY)??'[]') as SiteDocument[]}catch{return[]}}
 private db():Promise<IDBDatabase>{if(!('indexedDB'in globalThis))return Promise.reject(new Error('IndexedDB unavailable'));return this.dbPromise??=new Promise((resolve,reject)=>{const req=indexedDB.open('portfoliai',1);req.onupgradeneeded=()=>req.result.createObjectStore('projects',{keyPath:'id'});req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)});}
 async all():Promise<SiteDocument[]>{try{const db=await this.db();return await new Promise((resolve,reject)=>{const req=db.transaction('projects').objectStore('projects').getAll();req.onsuccess=()=>resolve(req.result as SiteDocument[]);req.onerror=()=>reject(req.error)})}catch{return this.readLocal()}}
 async refresh():Promise<void>{this.projects.set(await this.all())}
 async save(doc:SiteDocument):Promise<void>{this.status.set('saving');doc.updatedAt=new Date().toISOString();const rows=[doc,...this.projects().filter(p=>p.id!==doc.id)];try{const db=await this.db();await new Promise<void>((resolve,reject)=>{const req=db.transaction('projects','readwrite').objectStore('projects').put(doc);req.onsuccess=()=>resolve();req.onerror=()=>reject(req.error)});this.projects.set(rows);this.status.set('saved')}catch{try{localStorage.setItem(KEY,JSON.stringify(rows));this.projects.set(rows);this.status.set('saved')}catch{this.status.set('error');throw new Error('Could not save project in this browser.')}}}
 async delete(id:string):Promise<void>{try{const db=await this.db();await new Promise<void>((resolve,reject)=>{const r=db.transaction('projects','readwrite').objectStore('projects').delete(id);r.onsuccess=()=>resolve();r.onerror=()=>reject(r.error)})}catch{}const rows=this.projects().filter(p=>p.id!==id);this.projects.set(rows);try{localStorage.setItem(KEY,JSON.stringify(rows))}catch{}}
 async get(id:string):Promise<SiteDocument|undefined>{return(await this.all()).find(p=>p.id===id)}
}
