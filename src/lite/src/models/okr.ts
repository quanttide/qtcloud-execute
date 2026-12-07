/**
 * 执行档案的契约：三级 OKR 是一棵树。
 *
 * 形状固定在这里，内容放 data/okr/ 下一文件一对象；页面只认形状，
 * 数据来源换掉（例如日后接 provider）时页面不动。
 *
 * 两条边都按 id 走，不用文本：
 * - `Objective.parent`：上级目标的 id；公司级不填。
 * - `KeyResult.derivesFrom`：职能级细分自上级哪几条关键结果，填上级 KR 的 id。
 *   一条业务级关键结果常被拆到两条职能线上，所以是数组。
 *
 * 公司级到业务级的边还有一层 id 约定：公司级关键结果的 id 就是它对应业务目标的 id
 * （qtdata / qtclass / qtcloud），业务目标的 parent 指回公司级目标。这样公司级的
 * 一条关键结果就是一条业务线的入口，页面上能直接把它和业务目标接起来。
 *
 * 「关键结果」之后的章节（任务、事项、现状与背景、已暂缓）不进这份契约：它们属于
 * 工作日志与路线图，不进执行档案。
 */
export type Level = 'company' | 'business' | 'function'

export type KeyResult = {
  /** 公司/业务级用 slug，职能级用 L1 / P1 这类站内编号 */
  id: string
  text: string
  /** 职能级必填：细分自上级业务级哪几条关键结果 */
  derivesFrom?: string[]
}

export type Objective = {
  id: string
  level: Level
  /** 同级内的展示顺序，小者在前 */
  rank: number
  name: string
  goal: string
  /** 上级目标的 id；公司级不填 */
  parent?: string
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
}

export function objectiveById(id: string): Objective | undefined {
  return allObjectives().find((objective) => objective.id === id)
}

export function objectivesOf(level: Level): Objective[] {
  return allObjectives()
    .filter((objective) => objective.level === level)
    .sort((a, b) => a.rank - b.rank)
}

/** 一个目标的直接下级，按 rank 排 */
export function childrenOf(id: string): Objective[] {
  return allObjectives()
    .filter((objective) => objective.parent === id)
    .sort((a, b) => a.rank - b.rank)
}
