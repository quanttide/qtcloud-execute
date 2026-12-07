import { allObjectives, allTenants, childrenOf, objectiveById, rootsOf, tenantOf } from './models/okr'
import type { KeyResult, Level, Objective, Tenant } from './models/okr'

/** 级标自带这级的分工，页头就不必再讲一遍 */
const LEVEL_LABEL: Record<Level, string> = {
  company: '公司级 · 定方向',
  business: '业务级 · 定结果',
  function: '职能级 · 做细分',
}

const COLUMN_ORDER: Level[] = ['company', 'business', 'function']

const GRAPH = { nodeW: 176, nodeH: 44, colGap: 64, rowGap: 16, headH: 30 }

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
      {keyResult.detail ? <p className="krDetail">{keyResult.detail}</p> : null}
    </li>
  )
}

/**
 * 公司级的一条关键结果就是一条业务线的入口：收起时只报这条线的规模，
 * 点开才铺开这条业务的目标、关键结果与它细分到的职能。没有对应业务目标的那几条
 * （比如量潮课堂自己定的方向）就只是一行关键结果，不套折叠。
 */
function CompanyKeyResult({ keyResult }: { keyResult: KeyResult }) {
  const line = objectiveById(keyResult.id)

  if (!line) {
    return (
      <li className="kr">
        <p className="krLine">
          <span className="krText">{keyResult.text}</span>
          <span className="krId">{keyResult.id}</span>
        </p>
        {keyResult.detail ? <p className="krDetail">{keyResult.detail}</p> : null}
      </li>
    )
  }

  return (
    <li>
      <details className="disclosure">
        <summary>
          <span className="krText">{keyResult.text}</span>
          <span className="krMeta">{scaleOf(line)}</span>
          <span className="krId">{keyResult.id}</span>
        </summary>
        {keyResult.detail ? <p className="krDetail">{keyResult.detail}</p> : null}
        <ObjectiveBlock objective={line} hideGoal={bare(line.goal) === bare(keyResult.text)} />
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
  const children = childrenOf(objective.id)
  const functionLines = objective.level === 'business' ? children : []
  // 下级目标未必都写在上级的关键结果里（量潮课堂自己定的方向不是班级），剩下那些照挂着
  const looseLines =
    objective.level === 'company'
      ? children.filter((child) => !objective.keyResults.some((kr) => kr.id === child.id))
      : []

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
      {looseLines.map((child) => (
        <ObjectiveBlock key={child.id} objective={child} />
      ))}
    </article>
  )
}

/**
 * 目标关系图：关系只有一条边（parent），所以按级分列、线从上级连到下级。
 * 关键结果不出现在图上；只有一根独苗、没有连线的租户不出图。
 */
function TenantGraph({ tenant }: { tenant: Tenant }) {
  const nodes = allObjectives().filter((objective) => tenantOf(objective) === tenant.id)
  const columns = COLUMN_ORDER.filter((level) => nodes.some((node) => node.level === level))

  const placed = columns.flatMap((level, column) =>
    nodes
      .filter((node) => node.level === level)
      .sort((a, b) => {
        const rankOf = (item: Objective) => (item.parent ? (objectiveById(item.parent)?.rank ?? 0) : 0)
        return rankOf(a) === rankOf(b) ? a.rank - b.rank : rankOf(a) - rankOf(b)
      })
      .map((objective, row) => ({
        objective,
        x: column * (GRAPH.nodeW + GRAPH.colGap),
        y: GRAPH.headH + row * (GRAPH.nodeH + GRAPH.rowGap),
      })),
  )

  const at = new Map(placed.map((item) => [item.objective.id, item]))
  const edges = placed.flatMap((child) => {
    const parent = child.objective.parent ? at.get(child.objective.parent) : undefined
    return parent ? [{ from: parent, to: child }] : []
  })

  if (edges.length === 0) return null

  const width = columns.length * GRAPH.nodeW + (columns.length - 1) * GRAPH.colGap
  const tallest = Math.max(...columns.map((level) => nodes.filter((n) => n.level === level).length))
  const height = GRAPH.headH + tallest * (GRAPH.nodeH + GRAPH.rowGap) - GRAPH.rowGap
  const markerId = `arrow-${tenant.id}`

  return (
    <details className="disclosure graph">
      <summary>
        <span className="krText">看目标关系</span>
        <span className="krMeta">
          {nodes.length} 个目标 · {edges.length} 条连线
        </span>
      </summary>
      <div className="graphBody">
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={`${tenant.name}的目标关系：按级分三列，线从上级连到下级`}
        >
          <defs>
            <marker
              id={markerId}
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="5"
              markerHeight="5"
              orient="auto-start-reverse"
            >
              <path className="graphArrow" d="M 0 0 L 10 5 L 0 10 z" />
            </marker>
          </defs>
          {columns.map((level, column) => (
            <text
              className="graphHead"
              key={level}
              x={column * (GRAPH.nodeW + GRAPH.colGap)}
              y={18}
            >
              {LEVEL_LABEL[level].split(' · ')[1]}
            </text>
          ))}
          {edges.map(({ from, to }) => {
            const y1 = from.y + GRAPH.nodeH / 2
            const y2 = to.y + GRAPH.nodeH / 2
            const midX = (from.x + GRAPH.nodeW + to.x) / 2
            return (
              <path
                className="graphEdge"
                key={`${from.objective.id}-${to.objective.id}`}
                markerEnd={`url(#${markerId})`}
                d={`M ${from.x + GRAPH.nodeW} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${to.x - 2} ${y2}`}
              />
            )
          })}
          {placed.map(({ objective, x, y }) => (
            <g key={objective.id}>
              <rect
                className={`graphNode graphNode--${objective.level}`}
                x={x}
                y={y}
                width={GRAPH.nodeW}
                height={GRAPH.nodeH}
                rx={8}
              />
              <text
                className={`graphName graphName--${objective.level}`}
                x={x + GRAPH.nodeW / 2}
                y={y + GRAPH.nodeH / 2 + 5}
                textAnchor="middle"
              >
                {objective.name}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </details>
  )
}

export default function App() {
  return (
    <main className="page">
      <header className="masthead">
        <h1>量潮执行云Lite</h1>
        <p className="lede">上一级由下一级支撑。点开一条，看它往下怎么分。</p>
      </header>

      {allTenants().map((tenant) => {
        const roots = rootsOf(tenant.id)
        if (roots.length === 0) return null

        return (
          <section className="tenant" id={tenant.id} key={tenant.id}>
            <h2 className="tenantName">{tenant.name}</h2>
            <TenantGraph tenant={tenant} />
            {roots.map((root) => (
              <ObjectiveBlock key={root.id} objective={root} hideName={root.level === 'company'} />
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
