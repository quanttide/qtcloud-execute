import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'
import { allObjectives, allTenants, childrenOf, rootsOf } from './models/okr'
import type { Objective } from './models/okr'

/** 前序遍历，跟页面上的顺序一致 */
function treeOrder(roots: Objective[]): Objective[] {
  return roots.flatMap((root) => [root, ...treeOrder(childrenOf(root.id))])
}

describe('执行档案展示页', () => {
  it('每个租户一段：标题、一张图、一份注解', () => {
    const { container } = render(<App />)
    for (const tenant of allTenants()) {
      expect(screen.getAllByText(tenant.name).length).toBeGreaterThan(0)
      const section = container.querySelector(`section#${tenant.id}`)
      expect(section, `${tenant.name} 没有分段`).toBeTruthy()
      expect(section!.querySelectorAll('svg[role="img"]').length).toBe(1)
      expect(section!.querySelectorAll('.note').length).toBe(treeOrder(rootsOf(tenant.id)).length)
    }
  })

  it('图是主角：图在注解之前，且默认展开（页面上没有折叠）', () => {
    const { container } = render(<App />)
    expect(container.querySelectorAll('details').length, '不该再有折叠').toBe(0)

    for (const tenant of allTenants()) {
      const section = container.querySelector(`section#${tenant.id}`)!
      const graph = section.querySelector('svg[role="img"]')!
      const notes = section.querySelector('.notes')!
      const order = graph.compareDocumentPosition(notes)
      expect(order & Node.DOCUMENT_POSITION_FOLLOWING, '图该在注解之前').toBeTruthy()
    }
  })

  it('图上只有目标，没有关键结果', () => {
    const { container } = render(<App />)
    for (const tenant of allTenants()) {
      const section = container.querySelector(`section#${tenant.id}`)!
      const graph = section.querySelector('svg[role="img"]')!
      expect(graph.querySelectorAll('rect').length).toBe(treeOrder(rootsOf(tenant.id)).length)

      const graphText = graph.textContent ?? ''
      for (const objective of treeOrder(rootsOf(tenant.id))) {
        expect(graphText, `图上不该出现关键结果：${objective.name}`).not.toContain(
          objective.keyResults[0].text,
        )
      }
    }
  })

  it('三级列头都在图上', () => {
    const { container } = render(<App />)
    const heads = Array.from(container.querySelectorAll('.colHead')).map((node) => node.textContent)
    expect(heads).toContain('定方向')
    expect(heads).toContain('定结果')
    expect(heads).toContain('做细分')
  })

  it('注解逐条交代：每条目标句与关键结果都在页面上', () => {
    const { container } = render(<App />)
    const text = container.textContent ?? ''
    for (const objective of allObjectives()) {
      expect(text, `${objective.name} 的目标没渲染`).toContain(objective.goal)
      for (const keyResult of objective.keyResults) {
        expect(text, `${objective.name} ${keyResult.id} 没渲染`).toContain(keyResult.text)
      }
    }
  })

  it('注解按树的顺序排：上级在前、下级在后', () => {
    const { container } = render(<App />)
    const names = Array.from(container.querySelectorAll('.noteName')).map((node) => node.textContent)
    expect(names).toEqual(
      allTenants().flatMap((tenant) =>
        treeOrder(rootsOf(tenant.id)).map((objective) => objective.name),
      ),
    )
  })

  it('只读：零按钮、零链接', () => {
    const { container } = render(<App />)
    expect(container.querySelectorAll('button').length).toBe(0)
    expect(container.querySelectorAll('a').length).toBe(0)
  })

  it('系统构成节在页面上，且关系有标注', () => {
    const { container } = render(<App />)
    expect(screen.getByRole('heading', { name: /系统构成/ })).toBeTruthy()
    const text = container.textContent ?? ''
    expect(text).toContain('访问面')
    expect(text).toContain('数据面')
    expect(text).toContain('lite.class.quanttide.com')
    expect(text).toContain('明确不在依赖范围')
  })
})
