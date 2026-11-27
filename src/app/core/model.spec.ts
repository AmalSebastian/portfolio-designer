import {describe,it,expect} from 'vitest';
import {createDocument,templates} from './templates';
import {validateDocument} from './model';
import {componentRegistry} from './registry';

describe('website document model',()=>{
 it('creates valid projects from all ten templates',()=>{
  expect(templates).toHaveLength(10);
  for(const template of templates){const doc=createDocument(template.id);expect(validateDocument(doc)).toBe(true);expect(doc.pages[0].sections.length).toBeGreaterThan(1)}
 });
 it('rejects malformed project imports',()=>{
  expect(validateDocument({schemaVersion:99,pages:[]})).toBe(false);
  expect(validateDocument({...createDocument(),pages:[]})).toBe(false);
 });
 it('provides a default registered component for every section type',()=>{
  expect(Object.keys(componentRegistry).length).toBeGreaterThanOrEqual(18);
  for(const definition of Object.values(componentRegistry)){expect(definition.defaults().id).toBeTruthy()}
 });
});
