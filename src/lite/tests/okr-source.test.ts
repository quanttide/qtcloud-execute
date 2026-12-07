import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { allObjectives } from '../src/models/okr'

/**
 * 正本守卫。两个方向都要守：
 * - 不改写：页面上每句目标与关键结果，须在执行档案正本里逐字出现；
 * - 不丢：正本「目标」与「关键结果」两节里的每一句，都要在页面上有着落。
 *   只守前者时，「搬一半」也算合格——公司级关键结果的分解段就这样丢过一次。
 *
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
  'vibe-creating': 'quanttide-class/vibe-creating/index.md',
  'production-internship': 'quanttide-class/production-internship/index.md',
  'quanttide-class': 'quanttide-class/index.md',
}

/** 只比字：去掉 Markdown 修饰与句读，免得因标点写法不同误判 */
function bare(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\*\*/g, '')
    .replace(/[\s。，、；：：「」（）()·—\-…"'!？?/]/g, '')
}

/** 取某个二级标题下的正文，到下一个二级标题为止 */
function section(markdown: string, title: string): string {
  const lines = markdown.split('\n')
  const start = lines.findIndex((line) => line.startsWith(`## ${title}`))
  if (start === -1) return ''
  const rest = lines.slice(start + 1)
  const end = rest.findIndex((line) => line.startsWith('## '))
  return (end === -1 ? rest : rest.slice(0, end)).join('\n')
}

/**
 * 一节里的条目：有列表项就只取列表项（列表后面的说明段落不算条目），
 * 没有列表项时整节就是一段（量潮数据的关键结果写成了段落）。
 */
function items(block: string): string[] {
  const lines = block
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
  const bullets = lines.filter((line) => line.startsWith('- ')).map((line) => line.slice(2))
  return bullets.length > 0 ? bullets : lines
}

/**
 * 一条关键结果里的实义分句。「——」前后的两段、以及「；」分开的分句都要各自有着落；
 * 「业务级「…」的细分」这类出处标注由 derivesFrom 承载，不再要求原文出现。
 */
function partsOf(item: string): string[] {
  return item
    .replace(/^\*\*[^*]+\*\*[：:]/, '')
    .replace(/^[A-Z]\d+\s+/, '')
    .split(/——|；/)
    .map((part) => part.trim())
    .filter((part) => part.length > 0)
    .filter((part) => !(/业务级/.test(part) && /细分/.test(part)))
}

const available = existsSync(PROFILE_ROOT)

describe.skipIf(!available)('内容与执行档案正本一致', () => {
  const page = () =>
    allObjectives().flatMap((objective) => [
      objective.goal,
      ...objective.keyResults.flatMap((keyResult) =>
        keyResult.detail ? [keyResult.text, keyResult.detail] : [keyResult.text],
      ),
    ])

  it('每条目标与关键结果都能在自己那份正本里逐字找到', () => {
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

  it('正本的每条关键结果都搬过来了，数量对得上', () => {
    for (const objective of allObjectives()) {
      const source = readFileSync(resolve(PROFILE_ROOT, SOURCES[objective.id]), 'utf8')
      const sourceItems = items(section(source, '关键结果'))
      expect(
        objective.keyResults.length,
        `${objective.id} 关键结果数量与正本不一致（正本 ${sourceItems.length} 条）`,
      ).toBe(sourceItems.length)
    }
  })

  it('正本里的目标句与关键结果每一句都在页面上有着落', () => {
    const fields = page().map(bare)

    for (const objective of allObjectives()) {
      const source = readFileSync(resolve(PROFILE_ROOT, SOURCES[objective.id]), 'utf8')
      const sentences = [
        ...items(section(source, '目标')),
        ...items(section(source, '关键结果')).flatMap(partsOf),
      ]

      for (const sentence of sentences) {
        const needle = bare(sentence)
        expect(needle.length, `${objective.id} 有一句在正本里是空的`).toBeGreaterThan(0)
        expect(
          fields.some((field) => field.includes(needle)),
          `${objective.id} 的这句没进页面：${sentence}`,
        ).toBe(true)
      }
    }
  })
})
