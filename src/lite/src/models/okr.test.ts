import { describe, expect, it } from 'vitest'
import { allObjectives, objectivesOf } from './okr'

describe('执行档案契约', () => {
  it('三级都各有目标', () => {
    expect(objectivesOf('company')).toHaveLength(1)
    expect(objectivesOf('business').length).toBeGreaterThanOrEqual(3)
    expect(objectivesOf('function').length).toBeGreaterThanOrEqual(1)
  })

  it('每组都有目标与至少一条关键结果', () => {
    for (const objective of allObjectives()) {
      expect(objective.goal.trim().length).toBeGreaterThan(0)
      expect(objective.keyResults.length).toBeGreaterThan(0)
      for (const keyResult of objective.keyResults) {
        expect(keyResult.id.trim().length).toBeGreaterThan(0)
        expect(keyResult.text.trim().length).toBeGreaterThan(0)
      }
    }
  })

  it('id 不重复', () => {
    const ids = allObjectives().map((objective) => objective.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('职能级关键结果标注细分自哪条业务级关键结果，且那条确实存在', () => {
    const businessKeyResults = objectivesOf('business').flatMap((objective) =>
      objective.keyResults.map((keyResult) => keyResult.text),
    )

    for (const objective of objectivesOf('function')) {
      for (const keyResult of objective.keyResults) {
        expect(keyResult.derivesFrom, `${objective.name} ${keyResult.id}`).toBeTruthy()
        expect(
          businessKeyResults.some((text) => text.includes(keyResult.derivesFrom!)),
          `${objective.name} ${keyResult.id} 的 derivesFrom 在业务级找不到：${keyResult.derivesFrom}`,
        ).toBe(true)
      }
    }
  })
})
