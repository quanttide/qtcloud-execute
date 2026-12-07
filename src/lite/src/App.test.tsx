import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'
import { allObjectives } from './models/okr'

describe('执行档案展示页', () => {
  it('三级标签都在页面上', () => {
    render(<App />)
    for (const tag of ['公司级', '业务级', '职能级']) {
      expect(screen.getAllByText(tag).length).toBeGreaterThan(0)
    }
  })

  it('打开即见内容：公司目标与量潮课堂的关键结果', () => {
    const { container } = render(<App />)
    const text = container.textContent ?? ''
    expect(text).toContain('从项目制转型产品制，通过自研平台完成平台化的转型。')
    expect(text).toContain('付费报名与收款确认流程跑通')
    expect(text).toContain('付费学员走完报名 + 收款确认的完整流程')
    expect(text).toContain('细分自')
  })

  it('每一条目标与关键结果都渲染，不漏', () => {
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

    expect(at('量潮数据业务通过平台完成流程并接新单')).toBeLessThan(at('以这个数据处理订单为案例'))
    expect(at('产品在实训基地能用')).toBeLessThan(at('编程班、创意班、办公班各完成一轮开课'))
    expect(at('报名、学生反馈、学习管理、交作业四项功能在课堂可用')).toBeLessThan(
      at('课堂信息板收敛成一个'),
    )
  })

  it('公司级关键结果与它对应的业务目标句同文，页面上只出现一次', () => {
    const { container } = render(<App />)
    const text = container.textContent ?? ''
    for (const sentence of [
      '量潮数据业务通过平台完成流程并接新单',
      '量潮课堂实现人才培养体系的收支平衡',
      '逐渐成长为公司的主营业务',
    ]) {
      expect(text.split(sentence).length - 1, `${sentence} 重复贴了`).toBe(1)
    }
  })

  it('只读镜像：零按钮、零链接', () => {
    const { container } = render(<App />)
    expect(container.querySelectorAll('button').length).toBe(0)
    expect(container.querySelectorAll('a').length).toBe(0)
  })
})
