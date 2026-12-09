import { architecture, nodesOf } from './models/architecture'
import type { Architecture, Layer, Node } from './models/architecture'
import { allTenants, childrenOf, rootsOf } from './models/okr'
import type { Level, Objective, Tenant } from './models/okr'

/** 三级在这页上就是三列：定方向、定结果、做细分 */
const COLUMNS: Level[] = ['company', 'business', 'function']

const COLUMN_LABEL: Record<Level, string> = {
  company: '定方向',
  business: '定结果',
  function: '做细分',
}

const LEVEL_LABEL: Record<Level, string> = {
  company: '公司级',
  business: '业务级',
  function: '职能级',
}

/** 边上的名字按「下级是哪一级」给：接业务级是上下对齐，接职能级是意义细分 */
const EDGE_LABEL: Record<Level, string> = {
  company: '',
  business: '对齐',
  function: '细分',
}

/* 构图参数：公司级最大、业务级中等、职能级最小，尺寸本身在讲层级 */
const BOX: Record<Level, { w: number; h: number }> = {
  company: { w: 216, h: 72 },
  business: { w: 188, h: 58 },
  function: { w: 172, h: 50 },
}
const COL_GAP = 96
const ROW_GAP = 24
const HEAD = 40
const PAD = 12

/** 前序遍历：根在前，同级按 rank */
function treeOrder(roots: Objective[]): Objective[] {
  return roots.flatMap((root) => [root, ...treeOrder(childrenOf(root.id))])
}

function scaleOf(objective: Objective): string {
  return `${objective.keyResults.length} 条关键结果`
}

/**
 * 目标关系图是这页的主角，不是配图：它在每个租户段的第一屏，默认展开、不折叠。
 * 图上只有目标（名字 + 几条关键结果），关键结果本身留给下面的注解。
 */
function Graph({ tenant }: { tenant: Tenant }) {
  const nodes = treeOrder(rootsOf(tenant.id))
  const levels = COLUMNS.filter((level) => nodes.some((node) => node.level === level))

  // 每列的 x：前缀列宽累加；每列的 y：相对最高的那列垂直居中
  const columnWidth = levels.map((level) =>
    Math.max(...nodes.filter((node) => node.level === level).map((node) => BOX[node.level].w)),
  )
  const columnX = levels.map((_, index) =>
    PAD + columnWidth.slice(0, index).reduce((sum, width) => sum + width + COL_GAP, 0),
  )

  const perColumn = levels.map((level) => nodes.filter((node) => node.level === level))
  const columnHeight = perColumn.map(
    (items) =>
      items.length * Math.max(...items.map((node) => BOX[node.level].h)) +
      (items.length - 1) * ROW_GAP,
  )
  const tallest = Math.max(...columnHeight)

  const placed = perColumn.flatMap((items, index) => {
    const offsetY = HEAD + (tallest - columnHeight[index]) / 2
    let y = offsetY
    return items.map((objective) => {
      const box = BOX[objective.level]
      const item = { objective, x: columnX[index] + (columnWidth[index] - box.w) / 2, y }
      y += Math.max(...items.map((node) => BOX[node.level].h)) + ROW_GAP
      return item
    })
  })

  const at = new Map(placed.map((item) => [item.objective.id, item]))
  const edges = placed.flatMap((child) => {
    const parent = child.objective.parent ? at.get(child.objective.parent) : undefined
    return parent ? [{ from: parent, to: child }] : []
  })

  const width = columnX[columnX.length - 1] + columnWidth[columnWidth.length - 1] + PAD
  const height = HEAD + tallest + PAD
  const markerId = `arrow-${tenant.id}`

  return (
    <figure className="canvas">
      <div className="canvasScroll">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`${tenant.name}的目标关系：三列按级排开，实线由上级指向下级`}
      >
        <defs>
          <marker
            id={markerId}
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path className="edgeHead" d="M 0 0 L 10 5 L 0 10 z" />
          </marker>
        </defs>

        {levels.map((level, index) => (
          <text className="colHead" key={level} x={columnX[index]} y={22}>
            {COLUMN_LABEL[level]}
          </text>
        ))}

        {edges.map(({ from, to }) => {
          const y1 = from.y + BOX[from.objective.level].h / 2
          const y2 = to.y + BOX[to.objective.level].h / 2
          const x1 = from.x + BOX[from.objective.level].w
          const midX = (x1 + to.x) / 2
          return (
            <g key={`${from.objective.id}-${to.objective.id}`}>
              <path
                className="edge"
                markerEnd={`url(#${markerId})`}
                d={`M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${to.x - 3} ${y2}`}
              />
              <text className="edgeLabel" x={midX} y={(y1 + y2) / 2 - 8} textAnchor="middle">
                {EDGE_LABEL[to.objective.level]}
              </text>
            </g>
          )
        })}

        {placed.map(({ objective, x, y }) => {
          const box = BOX[objective.level]
          return (
            <g key={objective.id}>
              <rect className={`node node--${objective.level}`} x={x} y={y} width={box.w} height={box.h} rx={12} />
              <text className={`nodeName nodeName--${objective.level}`} x={x + box.w / 2} y={y + box.h / 2 - 2} textAnchor="middle">
                {objective.name}
              </text>
              <text className={`nodeMeta nodeMeta--${objective.level}`} x={x + box.w / 2} y={y + box.h / 2 + 19} textAnchor="middle">
                {scaleOf(objective)}
              </text>
            </g>
          )
        })}
      </svg>
      </div>
      <figcaption>
        实线是上下级，从上级指向下级；同一列是同一级。上层的关键结果由下层承接。
        <span className="scrollHint">窄屏上左右滑动看图。</span>
      </figcaption>
    </figure>
  )
}

/** 注解：图讲结构，这里逐条交代目标与关键结果 */
function Notes({ tenant }: { tenant: Tenant }) {
  return (
    <div className="notes">
      {treeOrder(rootsOf(tenant.id)).map((objective) => (
        <article className="note" key={objective.id}>
          <header className="noteHead">
            <h3 className="noteName">{objective.name}</h3>
            <span className="noteLevel">
              {LEVEL_LABEL[objective.level]} · {COLUMN_LABEL[objective.level]}
            </span>
          </header>
          <p className="noteGoal">{objective.goal}</p>
          <ul className="noteKrs">
            {objective.keyResults.map((keyResult) => (
              <li key={keyResult.id}>
                <span className="krText">{keyResult.text}</span>
                <span className="krId">{keyResult.id}</span>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  )
}

/** 系统构成也是图：三列分层，实线是调用关系 */
const SYSTEM_COLUMNS: { layer: Layer; label: string }[] = [
  { layer: 'access', label: '访问面' },
  { layer: 'data', label: '数据面' },
  { layer: 'support', label: '支撑' },
]

const SYSTEM_BOX = { w: 208, h: 58 }
const SYSTEM_COL_GAP = 168
const SYSTEM_ROW_GAP = 46
const SYSTEM_HEAD = 40
const SYSTEM_PAD = 12

function SystemGraph({ target }: { target: Architecture }) {
  const columns = SYSTEM_COLUMNS.map(({ layer, label }) => ({
    layer,
    label,
    nodes: nodesOf(target, layer),
  })).filter((column) => column.nodes.length > 0)

  const columnX = columns.map((_, index) => SYSTEM_PAD + index * (SYSTEM_BOX.w + SYSTEM_COL_GAP))
  const columnHeight = columns.map(
    (column) => column.nodes.length * SYSTEM_BOX.h + (column.nodes.length - 1) * SYSTEM_ROW_GAP,
  )
  const tallest = Math.max(...columnHeight)

  const placed = columns.flatMap((column, index) => {
    const offsetY = SYSTEM_HEAD + (tallest - columnHeight[index]) / 2
    return column.nodes.map((node, row) => ({
      node,
      x: columnX[index],
      y: offsetY + row * (SYSTEM_BOX.h + SYSTEM_ROW_GAP),
    }))
  })
  const at = new Map(placed.map((item) => [item.node.id, item]))

  const width = columnX[columnX.length - 1] + SYSTEM_BOX.w + SYSTEM_PAD + 72
  const height = SYSTEM_HEAD + tallest + SYSTEM_PAD
  const markerId = `system-arrow-${target.system}`

  return (
    <figure className="canvas">
      <div className="canvasScroll">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={`${target.system} 的系统构成：${columns.map((column) => column.label).join('、')}三列，实线由调用方指向被调用方`}
        >
          <defs>
            <marker
              id={markerId}
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path className="edgeHead" d="M 0 0 L 10 5 L 0 10 z" />
            </marker>
          </defs>

          {columns.map((column, index) => (
            <text className="colHead" key={column.layer} x={columnX[index]} y={22}>
              {column.label}
            </text>
          ))}

          {target.edges.map((edge) => {
            const from = at.get(edge.from)
            const to = at.get(edge.to)
            if (!from || !to) return null

            const sameColumn = from.x === to.x
            const rowDelta = sameColumn ? Math.round((to.y - from.y) / (SYSTEM_BOX.h + SYSTEM_ROW_GAP)) : 0

            // 同列相邻：箱底直接画到箱顶，标签放右侧
            if (sameColumn && rowDelta === 1) {
              const x = from.x + SYSTEM_BOX.w / 2
              const y1 = from.y + SYSTEM_BOX.h
              const y2 = to.y
              return (
                <g key={`${edge.from}-${edge.to}`}>
                  <path className="edge" markerEnd={`url(#${markerId})`} d={`M ${x} ${y1} L ${x} ${y2 - 4}`} />
                </g>
              )
            }

            const forward = to.x > from.x
            const startX = sameColumn
              ? from.x + SYSTEM_BOX.w
              : forward
                ? from.x + SYSTEM_BOX.w
                : from.x
            const startY = sameColumn ? from.y + SYSTEM_BOX.h / 2 : from.y + SYSTEM_BOX.h / 2
            const endX = sameColumn ? to.x + SYSTEM_BOX.w : forward ? to.x : to.x + SYSTEM_BOX.w
            const endY = to.y + SYSTEM_BOX.h / 2
            const bulge = sameColumn ? 56 : 0
            const curve = sameColumn
              ? `M ${startX} ${startY} C ${startX + bulge} ${startY}, ${endX + bulge} ${endY}, ${endX + 4} ${endY}`
              : `M ${startX} ${startY} C ${(startX + endX) / 2} ${startY}, ${(startX + endX) / 2} ${endY}, ${endX + (forward ? -4 : 4)} ${endY}`

            return (
              <g key={`${edge.from}-${edge.to}`}>
                <path className="edge" markerEnd={`url(#${markerId})`} d={curve} />
              </g>
            )
          })}

          {placed.map(({ node, x, y }) => (
            <g key={node.id}>
              <rect className={`node node--${node.layer}`} x={x} y={y} width={SYSTEM_BOX.w} height={SYSTEM_BOX.h} rx={12} />
              <text className="nodeName nodeName--system" x={x + SYSTEM_BOX.w / 2} y={y + SYSTEM_BOX.h / 2 - 3} textAnchor="middle">
                {node.name}
              </text>
              <text className="nodeMeta nodeMeta--company" x={x + SYSTEM_BOX.w / 2} y={y + SYSTEM_BOX.h / 2 + 17} textAnchor="middle">
                {node.endpoint ?? node.tech}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <figcaption>
        实线由调用方指向被调用方；同一列是同一层。具体调用什么见下方「谁调谁」。
        <span className="scrollHint">窄屏上左右滑动看图。</span>
      </figcaption>
    </figure>
  )
}

/** 构图的注解：每个部件交代职责、技术形态、输入与部署 */
function SystemNotes({ target }: { target: Architecture }) {
  const nameOf = (id: string) => target.nodes.find((node) => node.id === id)?.name ?? id

  return (
    <div className="notes">
      <article className="sysNote">
        <header className="sysNoteHead">
          <h3 className="sysNoteName">谁调谁</h3>
          <span className="noteLevel">调用关系</span>
        </header>
        <ul className="sysNoteList">
          {target.edges.map((edge) => (
            <li key={`${edge.from}-${edge.to}`}>
              {nameOf(edge.from)} → {nameOf(edge.to)}：{edge.label}
            </li>
          ))}
        </ul>
      </article>
      {SYSTEM_COLUMNS.flatMap(({ layer, label }) =>
        nodesOf(target, layer).map((node: Node) => (
          <article className="sysNote" key={node.id}>
            <header className="sysNoteHead">
              <h3 className="sysNoteName">{node.name}</h3>
              <span className="noteLevel">{label}</span>
            </header>
            <p className="noteGoal">{node.role}</p>
            <ul className="sysNoteList">
              <li>
                <span className="krText">{node.tech}</span>
              </li>
              {node.endpoint ? (
                <li>
                  <span className="krText">入口：{node.endpoint}</span>
                </li>
              ) : null}
              {node.reads ? (
                <li>
                  <span className="krText">输入：{node.reads}</span>
                </li>
              ) : null}
              {node.deploy ? (
                <li>
                  <span className="krText">部署：{node.deploy}</span>
                </li>
              ) : null}
            </ul>
          </article>
        )),
      )}
      <p className="sysNoteScope">明确不在依赖范围：{target.outOfScope.join('、')}。</p>
    </div>
  )
}

export default function App() {
  return (
    <main className="page">
      <header className="masthead">
        <h1>量潮执行云Lite</h1>
        <p className="lede">
          公司定方向，业务定结果，职能把业务结果在各自职能上重写一遍。
        </p>
      </header>

      {allTenants().map((tenant) => {
        if (rootsOf(tenant.id).length === 0) return null
        return (
          <section className="tenant" id={tenant.id} key={tenant.id}>
            <h2 className="tenantName">{tenant.name}</h2>
            <Graph tenant={tenant} />
            <Notes tenant={tenant} />
          </section>
        )
      })}

      {architecture('qtclass') ? (
        <section className="tenant" id="system-map">
          <h2 className="tenantName">系统构成 · 量潮课堂</h2>
          <p className="lede">
            {architecture('qtclass')!.summary}盘点于 {architecture('qtclass')!.asOf}。
          </p>
          <SystemGraph target={architecture('qtclass')!} />
          <SystemNotes target={architecture('qtclass')!} />
        </section>
      ) : null}

      <footer className="colophon">
        文字取自执行档案正本，逐字不改写。关键结果之后的事项、任务与背景不进这里。
      </footer>
    </main>
  )
}
