import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import manifest from '../component/component.json' with {type:'json'}
import en from '../component/locales/en.json' with {type:'json'}
import zh from '../component/locales/zh-Hans.json' with {type:'json'}
import preview from './fixtures/preview.json' with {type:'json'}

const read = file => JSON.parse(readFileSync(new URL('../component/'+file,import.meta.url),'utf8'))
const nodes = list => list.flatMap(node=>[node,...nodes(node.children??[])])
const library=read('views/library.json')
const published=read('views/public.json')
const offline=read('views/offline.json')

test('all views and widgets use native controls and translated messages',()=>{
  assert.deepEqual(Object.keys(en).sort(),Object.keys(zh).sort())
  for(const entry of [...manifest.views,...manifest.widgets]){
    const page=read(entry.entry)
    assert.equal(page.presentationVersion,4)
    for(const key of JSON.stringify(page).matchAll(/@l10n:([A-Za-z0-9._-]+)/g)){
      for (const table of [en,zh]) assert.ok(table[key[1]],key[1])
    }
    for(const source of page.dataSources) assert.ok(preview[source.id]?.items?.length)
  }
})

test('each connected write uses the original resource and an explicit gesture',()=>{
  const actions=Object.fromEntries(library.actions.map(action=>[action.id,action.input]))
  assert.deepEqual(library.dataSources.map(s=>s.operation),['collections','search'])
  assert.equal(actions.add.resource,'$state.destination')
  assert.equal(actions.edit.resource,'$row.resource')
  assert.equal(actions.edit.id,'$row.id')
  assert.equal(actions.edit.version,'$row.version')
  assert.equal(actions.edit.collection,'$state.editCollection')
  for(const id of ['item','notes','attachments','add','edit']){
    assert.ok(nodes(library.layout).some(x=>x.type==='button'&&x.action===id))
    assert.ok(nodes(library.layout).some(x=>x.type==='result'&&x.action===id))
  }
  assert.ok(nodes(library.layout).find(node=>node.id==='destination').required)
  assert.doesNotMatch(JSON.stringify(library.dataSources),/destination|editTag|newAuthor|newTitle/)
})

test('public, offline and widget paths remain distinct',()=>{
  assert.deepEqual(published.actions.map(x=>x.operation),['publicitem'])
  assert.ok(published.dataSources.every(x=>x.operation.startsWith('public')))
  assert.deepEqual(offline.dataSources,[])
  assert.deepEqual(offline.actions.map(x=>x.operation),['cached'])
  const widget=read(manifest.widgets[0].entry)
  assert.deepEqual(widget.actions,[])
  assert.equal(widget.target,'library')
  assert.deepEqual(widget.dataSources[0].input,{})
  assert.deepEqual(nodes(widget.layout).find(x=>x.type==='list').fields,['title','added','id','link'])
})

test('blank title still loads recent items, DOI and collection filters',()=>{
  for(const page of [library,published]){
    const source=page.dataSources.find(r=>r.id==='search')
    assert.equal(source.input.search,'$state.query')
    assert.equal(source.input.query,undefined)
    assert.equal(source.input.collection,'$state.collection')
    assert.equal(source.input.doi,'$state.doi')
  }
  for(const table of [en,zh]) for(const connector of manifest.connectors){
    const hint=table['connector.'+connector.id+'.resourceHint']
    assert.match(hint,/users\/123/)
    assert.match(hint,/groups\/456/)
  }
})

test('Recently added previews use localized sample titles and dates only',()=>{
  const {size,widgetPresentation,...live}=read('widgets/recent.json')
  assert.equal(size,'medium')
  assert.equal(widgetPresentation.version,1)
  assert.deepEqual(widgetPresentation.variants,{small:{maxRows:1},medium:{maxRows:3},large:{maxRows:6}})
  const {rows}=widgetPresentation.sample
  assert.equal(rows.length,4)
  for(const row of rows){
    assert.deepEqual(Object.keys(row).sort(),['title','value'])
    assert.match(row.title,/^@l10n:widget\.recent\.sample\.\w+\.title$/)
    assert.equal(row.value,row.title.replace(/\.title$/,'.added'))
    assert.match(en[row.value.slice(6)],/^[A-Z][a-z]{2} \d{1,2}$/)
    assert.match(zh[row.value.slice(6)],/^\d{1,2}月\d{1,2}日$/)
  }
  for(const table of [en,zh]) assert.equal(new Set(rows.map(r=>table[r.title.slice(6)])).size,rows.length)
  assert.doesNotMatch(JSON.stringify(live),/widget\.recent\.sample\./)
  assert.deepEqual(live.dataSources.map(s=>s.operation),['search'])
})
