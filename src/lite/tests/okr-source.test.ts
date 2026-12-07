import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { allObjectives } from '../src/models/okr'

/**
 * 文字不改写：页面上的每条目标与关键结果都必须在执行档案仓的正本文件里逐字出现。
 * 正本不在（只 clone 了本仓）时整组跳过，不影响构建。
 */
const PROFILE_ROOT = resolve(process.cwd(), '../../../../data/profile')

const SOURCES: Record<string, string> = {
  'quanttide-tech': 'quanttide-tech/index.md',
  qtdata: 'quanttide-tech/qtdata/index.md',
  qtclass: 'quanttide-tech/qtclass/index.md',
  qtcloud: 'quanttide-tech/qtcloud/index.md',
  'qtclass-learn': 'quanttide-tech/qtclass/learn.md',
  'qtclass-product': 'quanttide-tech/qtclass/product.md',
}

const available = existsSync(PROFILE_ROOT)

describe.skipIf(!available)('内容与执行档案正本一致', () => {
  it('每条目标与关键结果都能在正本文件里逐字找到', () => {
    for (const objective of allObjectives()) {
      const relative = SOURCES[objective.id]
      expect(relative, `未登记正本文件：${objective.id}`).toBeTruthy()
      const source = readFileSync(resolve(PROFILE_ROOT, relative), 'utf8')

      expect(source.includes(objective.goal), `${objective.id} 目标不在正本里`).toBe(true)
      for (const keyResult of objective.keyResults) {
        expect(
          source.includes(keyResult.text),
          `${objective.id} ${keyResult.id} 与正本不一致：${keyResult.text}`,
        ).toBe(true)
      }
    }
  })
})
