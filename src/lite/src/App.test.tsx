import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('执行档案展示页', () => {
  it('三级标题都在', () => {
    render(<App />)
    for (const tag of ['公司级', '业务级', '职能级']) {
      expect(screen.getByRole('heading', { name: tag })).toBeTruthy()
    }
  })

  it('打开即见内容：公司目标与量潮课堂的关键结果', () => {
    const { container } = render(<App />)
    const text = container.textContent ?? ''
    expect(text).toContain('从项目制转型产品制，通过自研平台完成平台化的转型。')
    expect(text).toContain('付费报名与收款确认流程跑通')
    expect(text).toContain('付费学员走完报名 + 收款确认的完整流程')
    expect(text).toContain('细分自：付费报名与收款确认流程跑通')
  })

  it('只读镜像：零按钮、零链接', () => {
    const { container } = render(<App />)
    expect(container.querySelectorAll('button').length).toBe(0)
    expect(container.querySelectorAll('a').length).toBe(0)
  })
})
