/**
 * 执行档案的契约：三级 OKR。
 *
 * 形状固定在这里，内容放 data/okr/ 下一文件一对象；页面只认这个形状，
 * 数据来源换掉（例如日后接 provider）时页面不动。
 *
 * 三级不是引用关系而是意义细分：职能级的关键结果用 derivesFrom 标注它
 * 细分自哪条业务级关键结果（该字符串须在业务级关键结果里出现）。
 */
export type Level = 'company' | 'business' | 'function'

export type KeyResult = {
  /** 编号：公司/业务级用 slug，职能级用 L1 / P1 这类站内编号 */
  id: string
  text: string
  /** 职能级必填：细分自哪条业务级关键结果 */
  derivesFrom?: string
}

export type Objective = {
  id: string
  level: Level
  /** 同级内的展示顺序，小者在前 */
  rank: number
  name: string
  goal: string
  keyResults: KeyResult[]
}

const modules = import.meta.glob<Objective>('/data/okr/*.ts', {
  eager: true,
  import: 'default',
})

export function allObjectives(): Objective[] {
  return Object.keys(modules)
    .sort()
    .map((path) => modules[path])
    .sort((a, b) => (a.level === b.level ? a.rank - b.rank : 0))
}

export function objectivesOf(level: Level): Objective[] {
  return allObjectives()
    .filter((objective) => objective.level === level)
    .sort((a, b) => a.rank - b.rank)
}
