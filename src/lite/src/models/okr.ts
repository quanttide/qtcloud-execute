import tenants from '../../data/tenants'

/**
 * 执行档案的契约：三级 OKR 是一棵树。
 *
 * 形状固定在这里，内容放 data/okr/ 下一文件一对象；页面只认形状，
 * 数据来源换掉（例如日后接 provider）时页面不动。
 *
 * 关系只在目标之间，一条边、按 id 走：`Objective.parent`（上级目标的 id；树根不填）。
 *
 * 关键结果不建边：它是目标的验收条目，没有「依赖另一条关键结果」这回事。正本里职能级
 * 关键结果后面的「——业务级「…」的细分」是引注（说这条在响应上级哪条验收），不进数据，
 * 也不画进关系图。
 *
 * 公司级到业务级的边还有一层 id 约定：公司级关键结果的 id 就是它对应业务目标的 id
 * （qtdata / qtclass / qtcloud），业务目标的 parent 指回公司级目标。这样公司级的
 * 一条关键结果就是一条业务线的入口，页面上能直接把它和业务目标接起来。
 *
 * 「关键结果」之后的章节（任务、事项、现状与背景、已暂缓）不进这份契约：它们属于
 * 工作日志与路线图，不进执行档案。
 *
 * 租户（tenant）是最外一层：一个租户一棵树。`Objective.tenant` 只在树根（没有 parent 的目标）
 * 上写一份，下级靠 parent 链归属，不重复填。租户名与顺序在 `data/tenants.ts`。
 */
export type Level = 'company' | 'business' | 'function'

export type Tenant = { id: string; name: string }

export type KeyResult = {
  /** 公司/业务级用 slug，职能级用 L1 / P1 这类站内编号 */
  id: string
  text: string
  /** 正本里「——」后面的分解；分解已由下级的关键结果承载时不写，以免页面上重复 */
  detail?: string
}

export type Objective = {
  id: string
  /** 所属租户；只有树根必填，下级靠 parent 链归属 */
  tenant?: string
  level: Level
  /** 同级内的展示顺序，小者在前 */
  rank: number
  name: string
  goal: string
  /** 上级目标的 id；树根不填 */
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

export function allTenants(): Tenant[] {
  return tenants
}

/** 顺 parent 链找到树根，读根上的租户 */
export function tenantOf(objective: Objective): string | undefined {
  let current = objective
  while (current.parent) {
    const parent = objectiveById(current.parent)
    if (!parent) return undefined
    current = parent
  }
  return current.tenant
}

/** 某租户的树根（没有上级的目标）。租户可以没有公司级目标，从业务级开始 */
export function rootsOf(tenant: string): Objective[] {
  return allObjectives()
    .filter((objective) => objective.parent === undefined && objective.tenant === tenant)
    .sort((a, b) => a.rank - b.rank)
}
