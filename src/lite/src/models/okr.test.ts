import { describe, expect, it } from 'vitest'
import type { Level } from './okr'
import { allObjectives, allTenants, childrenOf, objectiveById, objectivesOf, rootsOf } from './okr'

const levelOf = (id: string): Level | undefined => objectiveById(id)?.level

/** 顺着 parent 走到树根 */
function rootOf(id: string) {
  let current = objectiveById(id)!
  while (current.parent) current = objectiveById(current.parent)!
  return current
}

describe('执行档案契约：一个租户一棵树', () => {
  it('每个租户都有树根，且树根上写明租户', () => {
    for (const tenant of allTenants()) {
      expect(rootsOf(tenant.id).length, `${tenant.name} 没有树根`).toBeGreaterThan(0)
    }
  })

  it('租户只注册在 data/tenants.ts 里，树根只写一份 tenant', () => {
    const ids = allTenants().map((tenant) => tenant.id)

    for (const objective of allObjectives()) {
      if (objective.parent === undefined) {
        expect(objective.tenant, `${objective.name} 是树根，却没写租户`).toBeTruthy()
        expect(ids, `${objective.name} 的租户没注册`).toContain(objective.tenant)
      } else {
        expect(objective.tenant, `${objective.name} 不是树根，租户该靠 parent 链推`).toBeUndefined()
      }
    }
  })

  it('每条目标都归属到某个注册过的租户', () => {
    const ids = allTenants().map((tenant) => tenant.id)
    for (const objective of allObjectives()) {
      expect(ids, `${objective.name} 属不到任何租户`).toContain(rootOf(objective.id).tenant)
    }
  })

  it('公司级目标至多一个，且名字与租户名一致', () => {
    const companies = objectivesOf('company')
    expect(companies.length).toBeLessThanOrEqual(allTenants().length)

    for (const company of companies) {
      const tenant = allTenants().find((item) => item.id === company.tenant)
      expect(tenant, `公司级 ${company.name} 没有对应租户`).toBeTruthy()
      expect(company.id).toBe(tenant!.id)
      expect(company.name).toBe(tenant!.name)
    }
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

  it('上下级级数对得上：业务级接公司级，职能级接业务级', () => {
    const expected: Record<Level, Level | null> = {
      company: null,
      business: 'company',
      function: 'business',
    }

    for (const objective of allObjectives()) {
      const parentLevel = expected[objective.level]
      if (objective.parent === undefined) {
        // 树根可以是公司级，也可以直接从业务级开始（这个租户还没写公司级目标）
        expect(['company', 'business']).toContain(objective.level)
        continue
      }
      expect(parentLevel, `${objective.name} ${objective.level} 级不该有上级`).toBeTruthy()
      expect(levelOf(objective.parent), `${objective.name} 的上级级数不对`).toBe(parentLevel)
    }
  })

  it('顺着 parent 都走到树根，不成环', () => {
    const tenantIds = allTenants().map((tenant) => tenant.id)
    for (const objective of allObjectives()) {
      const walked = new Set<string>()
      let current = objective
      while (current.parent) {
        expect(walked.has(current.id), `${objective.name} 的上级链成环`).toBe(false)
        walked.add(current.id)
        const parent = objectiveById(current.parent)
        expect(parent, `${objective.name} 的上级不存在：${current.parent}`).toBeTruthy()
        current = parent!
      }
      expect(tenantIds, `${objective.name} 的根租户没注册`).toContain(current.tenant)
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
