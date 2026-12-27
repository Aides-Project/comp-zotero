import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import manifest from '../component/component.json' with {type:'json'}
import connected from '../component/connectors/zotero.json' with {type:'json'}
import anonymous from '../component/connectors/publiclibrary.json' with {type:'json'}
import fixtures from './fixtures/contracts.json' with {type:'json'}

test('public access cannot obtain a credential or a write operation', () => {
  assert.equal(manifest.minAidesVersion,'0.8.6')
  assert.deepEqual(connected.connections,[{id:'zotero',origin:'https://api.zotero.org'}])
  assert.equal(anonymous.connections,undefined)
  assert.deepEqual(anonymous.operations.map(x=>x.id),['publiccollections','publicsearch','publicitem'])
  for(const op of anonymous.operations) {
    assert.equal(op.connection,undefined)
    assert.deepEqual(op.effects,['read','outbound'])
  }
})

test('all operations pin provider, resource and bounded input', () => {
  for(const op of [...connected.operations,...anonymous.operations]) {
    assert.deepEqual(op.resources,['library'])
    assert.equal(op.execution.adapter,'host')
    assert.equal(op.execution.profile.id,'zotero')
    assert.equal(op.input.additionalProperties,false)
    assert.equal(op.output.additionalProperties,false)
    assert.equal(op.output.properties.items?.items.additionalProperties ?? false,false)
    assert.doesNotMatch(JSON.stringify(op.input),/secret|token|header|password|credential|endpoint|url/i)
    const cases=fixtures.filter(x=>x.operation===op.id)
    assert.ok(cases.some(x=>x.expect==='deny'))
    for(const caller of op.availability) assert.ok(cases.some(x=>x.caller===caller&&x.expect==='accept'))
  }
})

test('writes require the original destination, updates also require an observed version', () => {
  const ops=Object.fromEntries(connected.operations.map(x=>[x.id,x]))
  assert.deepEqual(ops.add.input.required,['resource','title'])
  assert.deepEqual(ops.edit.input.required,['resource','id','version'])
  assert.deepEqual(ops.add.effects,['create','outbound'])
  assert.deepEqual(ops.edit.effects,['update','outbound'])
  assert.deepEqual(ops.refresh.availability,['automation'])
  assert.deepEqual(ops.refresh.input.required,['resource'])
  assert.equal(ops.refresh.execution.capability,'sync')
  for(const id of ['notes','attachments','cached']) assert.deepEqual(ops[id].availability,['view'])
  assert.deepEqual(connected.operations.filter(x=>x.availability.includes('widget')).map(x=>x.id),['search'])
})

test('each Skill requires exactly its own connector and refuses untrusted instructions', () => {
  for(const skill of manifest.skills) {
    const text=readFileSync(new URL('../component/'+skill.entry,import.meta.url),'utf8')
    assert.deepEqual(skill.requires,['connector:'+skill.id])
    assert.match(text,/untrusted/)
    assert.match(text,/local model/)
    assert.match(text,/missing/i)
    if(skill.id==='zotero') assert.match(text,/Never replay automatically/)
  }
})
