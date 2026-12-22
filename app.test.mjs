import test from 'node:test';import assert from 'node:assert/strict';import {run,normalize,sample} from './app.mjs';
test('normalizes Arabic alef, diacritics, tatweel and ya',()=>assert.equal(normalize('إِلَـى'),'الي'));
test('supports mixed text and returns sentiment evidence',()=>{const r=run(sample);assert.equal(r.language,'mixed Arabic/Latin script');assert.equal(r.sentiment.label,'positive');assert.ok(r.retrieval.length);});
test('handles basic negation and unknown vocabulary',()=>{assert.equal(run({text:'not good'}).sentiment.label,'negative');assert.equal(run({text:'table'}).sentiment.label,'neutral or unknown');});
test('rejects malformed input',()=>assert.throws(()=>run({text:42})));
