const test=require('node:test'),assert=require('node:assert/strict');
const {indexText,searchKey,concordance}=require('./core');
test('NFC, punctuation and case',()=>assert.deepEqual(indexText('¡MÁS, ma\u0301s! mas').entries.map(([k,v])=>[k,v.length]),[['más',2],['mas',1]]));
test('accent tolerant queries preserve ñ',()=>{assert.equal(searchKey('ÉL'),'el');assert.notEqual(searchKey('año'),searchKey('ano'))});
test('UTF-16 offsets match slices',()=>{const d=indexText('🌒 ¿Qué tal?');assert.deepEqual(concordance(d,d.entries[0][1][0]),['🌒 ¿','Qué',' tal?'])});
test('no words',()=>assert.equal(indexText('… 23').size,0));
