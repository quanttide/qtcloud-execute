import { describe, expect, it } from 'vitest'
import type { Level } from './okr'
import { allObjectives, childrenOf, objectiveById, objectivesOf } from './okr'

const levelOf = (id: string): Level | undefined => objectiveById(id)?.level

describe('执行档案契约：三级是一棵树', () => {
  it('三级都各有目标，公司级唯一', () => {
    expect(objectivesOf('company')).toHaveLength(1)
    expect(objectivesOf('business').length).toBeGreaterThanOrEqual(3)
    expect(objectivesOf('function').length).toBeGreaterThanOrEqual(1)
  })

  it('每组都有目标与至少一条关键结果，字段非空', () => {
    for (const objective of allObjectives()) {
      expect(objective.goal.trim().length).toBeGreaterThan(0)
      expect(objective.keyResults.length).toBeGreaterThan(0)
      for (const keyResult of objective.keyResults) {
        expect(keyResult.id.trim().length).toBeGreaterThan(0)
        expect(keyResult.text.trim().length).toBeGreaterThan(0)
      }
    }
  })

  it('目标 id 不重复', () => {
    const ids = allObjectives().map((objective) => objective.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('公司级没有上级，业务级接公司级，职能级接业务级', () => {
    const expected: Record<Level, Level | null> = {
      company: null,
      business: 'company',
      function: 'business',
    }

    for (const objective of allObjectives()) {
      expect(expected[objective.level], `${objective.name} 的级不在三级里`).not.toBeUndefined()
      const parentLevel = expected[objective.level]

      if (parentLevel === null) {
        expect(objective.parent, '公司级不该有上级').toBeUndefined()
        continue
      }

      expect(objective.parent, `${objective.name} 少了上级`).toBeTruthy()
      expect(levelOf(objective.parent!), `${objective.name} 的上级不指向${parentLevel}级`).toBe(
        parentLevel,
      )
    }
  })

  it('顺着 parent 都走得到公司级', () => {
    for (const objective of allObjectives()) {
      const walked: string[] = []
      let current = objective
      while (current.parent) {
        expect(walked, `${objective.name} 的上级链成环`).not.toContain(current.id)
        walked.push(current.id)
        const parent = objectiveById(current.parent)
        expect(parent, `${objective.name} 的上级不存在：${current.parent}`).toBeTruthy()
        current = parent!
      }
      expect(current.level, `${objective.name} 的上级链没走到公司级`).toBe('company')
    }
  })

  it('公司级每条关键结果就是一条业务线的入口，id 与业务目标一致', () => {
    for (const company of objectivesOf('company')) {
      for (const keyResult of company.keyResults) {
        const line = objectiveById(keyResult.id)
        expect(line, `公司级关键结果 ${keyResult.id} 找不到对应业务目标`).toBeTruthy()
        expect(line!.level).toBe('business')
        expect(line!.parent).toBe(company.id)
        expect(childrenOf(company.id).map((child) => child.id)).toContain(keyResult.id)
      }
    }
  })

  it('职能级关键结果都标注细分自上级哪几条关键结果，且那几条确实存在', () => {
    for (const objective of objectivesOf('function')) {
      const parent = objectiveById(objective.parent!)
      expect(parent, `${objective.name} 的上级不存在`).toBeTruthy()
      const parentIds = parent!.keyResults.map((keyResult) => keyResult.id)

      for (const keyResult of objective.keyResults) {
        expect(
          keyResult.derivesFrom?.length,
          `${objective.name} ${keyResult.id} 没标细分自谁`,
        ).toBeGreaterThan(0)
        for (const id of keyResult.derivesFrom!) {
          expect(parentIds, `${objective.name} ${keyResult.id} 细分自不存在的 ${id}`).toContain(id)
        }
      }
    }
  })
})
