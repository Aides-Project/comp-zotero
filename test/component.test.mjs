import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import manifest from '../component/component.json' with {type:'json'}

test('Starter keeps supplied facts and asks for missing input', () => {
  assert.equal(manifest.id, 'zotero')
  const skill=readFileSync(new URL('../component/skills/example/SKILL.md',import.meta.url),'utf8')
  assert.match(skill, /names and numbers intact/)
  assert.match(skill, /missing, ask/)
})
