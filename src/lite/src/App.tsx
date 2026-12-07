import { allTenants, childrenOf, objectiveById, rootsOf } from './models/okr'
import type { KeyResult, Level, Objective } from './models/okr'

/** 级标自带这级的分工，页头就不必再讲一遍 */
const LEVEL_LABEL: Record<Level, string> = {
  company: '公司级 · 定方向',
  business: '业务级 · 定结果',
  function: '职能级 · 做细分',
}

/** 只比字，不比句号与空白：公司级关键结果与它对应业务目标的目标句本来就是同一句话 */
const bare = (text: string) => text.replace(/[。\s]/g, '')

/** 收起状态下先报规模：这条业务线下面有几条关键结果、几个职能 */
function scaleOf(objective: Objective): string {
  const functions = childrenOf(objective.id).length
  const keyResults = `${objective.keyResults.length} 条关键结果`
  return functions > 0 ? `${keyResults} · ${functions} 个职能` : keyResults
}

function KeyResultRow({ keyResult }: { keyResult: KeyResult }) {
  return (
    <li className="kr">
      <p className="krLine">
        <span className="krText">{keyResult.text}</span>
        <span className="krId">{keyResult.id}</span>
      </p>
      {keyResult.derivesFrom?.length ? (
        <p className="krFrom">
          细分自
          {keyResult.derivesFrom.map((id) => (
            <span className="ref" key={id}>
              {id}
            </span>
          ))}
        </p>
      ) : null}
    </li>
  )
}

/**
 * 公司级的一条关键结果就是一条业务线的入口：收起时只报这条线的规模，
 * 点开才铺开这条业务的目标、关键结果与它细分到的职能。
 */
function CompanyKeyResult({ keyResult }: { keyResult: KeyResult }) {
  const line = objectiveById(keyResult.id)
  return (
    <li>
      <details className="disclosure">
        <summary>
          <span className="krText">{keyResult.text}</span>
          {line ? <span className="krMeta">{scaleOf(line)}</span> : null}
          <span className="krId">{keyResult.id}</span>
        </summary>
        {line ? (
          <ObjectiveBlock objective={line} hideGoal={bare(line.goal) === bare(keyResult.text)} />
        ) : null}
      </details>
    </li>
  )
}

function ObjectiveBlock({
  objective,
  hideGoal = false,
  hideName = false,
}: {
  objective: Objective
  hideGoal?: boolean
  hideName?: boolean
}) {
  const isRoot = objective.parent === undefined
  const functionLines = objective.level === 'business' ? childrenOf(objective.id) : []

  return (
    <article className={`node node--${objective.level}${isRoot ? ' node--root' : ''}`}>
      <header className="nodeHead">
        <span className="badge">{LEVEL_LABEL[objective.level]}</span>
        {hideName ? null : <h3 className="nodeName">{objective.name}</h3>}
      </header>
      {hideGoal ? null : <p className="nodeGoal">{objective.goal}</p>}
      <ul className="krs">
        {objective.keyResults.map((keyResult) =>
          objective.level === 'company' ? (
            <CompanyKeyResult key={keyResult.id} keyResult={keyResult} />
          ) : (
            <KeyResultRow key={keyResult.id} keyResult={keyResult} />
          ),
        )}
      </ul>
      {functionLines.length > 0 ? <p className="split">细分到职能</p> : null}
      {functionLines.map((child) => (
        <ObjectiveBlock key={child.id} objective={child} />
      ))}
    </article>
  )
}

export default function App() {
  return (
    <main className="page">
      <header className="masthead">
        <h1>量潮执行档案</h1>
        <p className="lede">上一级由下一级支撑。点开一条，看它往下怎么分。</p>
      </header>

      {allTenants().map((tenant) => {
        const roots = rootsOf(tenant.id)
        if (roots.length === 0) return null

        return (
          <section className="tenant" id={tenant.id} key={tenant.id}>
            <h2 className="tenantName">{tenant.name}</h2>
            {roots.map((root) => (
              <ObjectiveBlock
                key={root.id}
                objective={root}
                hideName={root.level === 'company'}
              />
            ))}
          </section>
        )
      })}

      <footer className="colophon">
        文字取自执行档案正本，逐字不改写。关键结果之后的事项、任务与背景不进这里。
      </footer>
    </main>
  )
}
