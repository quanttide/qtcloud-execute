import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'
import { allObjectives, allTenants } from './models/okr'

describe('执行档案展示页', () => {
  it('每个租户一个标题，三级标签都在页面上', () => {
    render(<App />)
    for (const tenant of allTenants()) {
      expect(screen.getAllByText(tenant.name).length).toBeGreaterThan(0)
    }
    const badges: [RegExp, string][] = [
      [/公司级/, '公司级 · 定方向'],
      [/业务级/, '业务级 · 定结果'],
      [/职能级/, '职能级 · 做细分'],
    ]
    for (const [pattern, full] of badges) {
      expect(screen.getAllByText(pattern).length).toBeGreaterThan(0)
      expect(screen.getAllByText(full).length).toBeGreaterThan(0)
    }
  })

  it('两个租户各占一段，量潮科技在前、量潮课堂在后', () => {
    const { container } = render(<App />)
    const text = container.textContent ?? ''
    expect(text.indexOf('量潮科技')).toBeLessThan(text.indexOf('量潮课堂'))
    expect(container.querySelectorAll('section.tenant').length).toBe(allTenants().length)
  })

  it('打开即见：公司目标加三条业务线入口，其余先收起', () => {
    const { container } = render(<App />)
    const text = container.textContent ?? ''
    expect(text).toContain('从项目制转型产品制，通过自研平台完成平台化的转型。')
    expect(text).toContain('通过平台完成流程并接新单')

    const entryRows = container.querySelectorAll('.node--company > .krs > li > .disclosure')
    expect(entryRows.length, '一上来只该有三条业务线入口').toBe(3)
    expect(container.querySelectorAll('details[open]').length, '默认不展开任何一级').toBe(0)
  })

  it('量潮课堂租户的班级目标也上来了', () => {
    const { container } = render(<App />)
    const text = container.textContent ?? ''
    expect(text).toContain('创意班形成稳定的试课与交作业节奏')
    expect(text).toContain('生产实习班就是浙理工微专业这个班')
  })

  it('每一条目标与关键结果都在文档里，折叠的也算', () => {
    const { container } = render(<App />)
    const text = container.textContent ?? ''
    const bare = (sentence: string) => sentence.replace(/[。\s]/g, '')

    for (const objective of allObjectives()) {
      const parent = allObjectives().find((item) => item.id === objective.parent)
      const sameAsParentKeyResult = (parent?.keyResults ?? []).some(
        (keyResult) => bare(keyResult.text) === bare(objective.goal),
      )

      expect(
        text.includes(objective.goal) || sameAsParentKeyResult,
        `${objective.name} 的目标没渲染`,
      ).toBe(true)
      for (const keyResult of objective.keyResults) {
        expect(text, `${objective.name} ${keyResult.id} 没渲染`).toContain(keyResult.text)
      }
    }
  })

  it('三级按上下咬合排：公司关键结果 → 业务目标 → 职能关键结果', () => {
    const { container } = render(<App />)
    const text = container.textContent ?? ''
    const at = (needle: string) => text.indexOf(needle)

    expect(at('通过平台完成流程并接新单')).toBeLessThan(at('量潮数据业务通过平台完成流程并接新单'))
    expect(at('产品在实训基地能用')).toBeLessThan(at('五门课各完成一轮开课并结课'))
    expect(at('报名、学生反馈、学习管理、交作业四项功能在课堂可用')).toBeLessThan(
      at('课堂信息板收敛成一个'),
    )
  })

  it('下级目标不靠关键结果 id 也挂得上：量潮课堂的两个班级', () => {
    const { container } = render(<App />)
    const text = container.textContent ?? ''
    expect(text).toContain('每个班有班委')
    expect(text).toContain('创意班形成稳定的试课与交作业节奏')
    expect(text).toContain('生产实习班就是浙理工微专业这个班')
  })

  it('公司级关键结果与它对应的业务目标句同文，页面上只出现一次', () => {
    const { container } = render(<App />)
    const text = container.textContent ?? ''
    for (const sentence of ['逐渐成长为公司的主营业务']) {
      expect(text.split(sentence).length - 1, `${sentence} 重复贴了`).toBe(1)
    }
  })

  it('关系图跟着目标走：有连线的租户才有图，图里只有目标', () => {
    const { container } = render(<App />)
    const graphs = container.querySelectorAll('details.graph')
    expect(graphs.length, '两个租户都有上下级，两张图').toBe(2)
    const first = graphs[0]
    expect(first.textContent ?? '').toContain('个目标')
    expect(first.querySelectorAll('rect').length).toBeGreaterThan(1)
    // 量潮科技这棵：1 个公司级 + 3 个业务级 + 2 个职能级，五条连线
    expect(first.querySelectorAll('rect').length, '图上只有目标，没有关键结果').toBe(6)
    expect(first.querySelectorAll('path.graphEdge').length).toBe(5)
  })

  it('只读：零按钮、零链接，展开靠原生 details', () => {
    const { container } = render(<App />)
    expect(container.querySelectorAll('button').length).toBe(0)
    expect(container.querySelectorAll('a').length).toBe(0)
  })
})
