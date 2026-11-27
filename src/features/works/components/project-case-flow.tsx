"use client"

import * as React from "react"
import {
  BaseEdge,
  EdgeLabelRenderer,
  Handle,
  Position,
  ReactFlow,
  ReactFlowProvider,
  getSmoothStepPath,
  useReactFlow,
  type Edge,
  type EdgeProps,
  type Node,
  type NodeProps,
} from "@xyflow/react"
import "@xyflow/react/dist/style.css"
import {
  Activity,
  AlertTriangle,
  Boxes,
  CheckCircle2,
  Clock,
  Cpu,
  Database,
  Eye,
  GitBranch,
  Keyboard,
  Layers,
  Lock,
  MessageSquare,
  Radio,
  RefreshCw,
  Rocket,
  ShieldCheck,
  Sparkles,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react"
import type { CaseFlowIconKey } from "@/data"
import { cn } from "@/lib/utils"

export type CaseFlowStep = "problem" | "solution" | "result"

export interface CaseFlowActionItem {
  id: string
  icon: CaseFlowIconKey
  step: CaseFlowStep
  stepLabel: string
  title: string
  metric: string
  details: string
  points: string[]
  edgeToNextLabel?: string
}

export interface CaseFlowLaneGroup {
  step: CaseFlowStep
  stepNumber: string
  label: string
  actions: CaseFlowActionItem[]
}

export interface CaseFlowData {
  lanes: CaseFlowLaneGroup[]
  feedbackEdgeLabel?: string
}

type StageGroupData = {
  step: CaseFlowStep
  stepNumber: string
  label: string
  width: number
  height: number
  [key: string]: unknown
}

type ActionNodeData = CaseFlowActionItem & {
  width: number
  isDesktop: boolean
  isActive: boolean
  onSelect: (
    action: CaseFlowActionItem,
    element: HTMLElement | null,
  ) => void
  [key: string]: unknown
}

type StageGroupNode = Node<StageGroupData, "stageGroup">
type ActionFlowNode = Node<ActionNodeData, "actionNode">
type AnyCaseFlowNode = StageGroupNode | ActionFlowNode

type CaseFlowEdgeData = {
  label?: string
  strokeColor: string
  [key: string]: unknown
}

type CaseFlowCustomEdge = Edge<CaseFlowEdgeData, "caseFlowEdge">

interface ActiveTooltipState {
  action: CaseFlowActionItem
  centerX: number
  anchorTop: number
}

const ACTION_ICONS: Record<CaseFlowIconKey, LucideIcon> = {
  activity: Activity,
  alert: AlertTriangle,
  boxes: Boxes,
  check: CheckCircle2,
  clock: Clock,
  cpu: Cpu,
  database: Database,
  eye: Eye,
  "git-branch": GitBranch,
  keyboard: Keyboard,
  layers: Layers,
  lock: Lock,
  message: MessageSquare,
  radio: Radio,
  refresh: RefreshCw,
  rocket: Rocket,
  shield: ShieldCheck,
  sparkles: Sparkles,
  zap: Zap,
}

const STEP_STYLES: Record<
  CaseFlowStep,
  {
    groupBox: string
    groupHeader: string
    dot: string
    iconColor: string
    tileBorder: string
    activeRing: string
    edgeStroke: string
  }
> = {
  problem: {
    groupBox:
      "border-terracotta/35 bg-terracotta/[0.05] dark:border-terracotta/40 dark:bg-terracotta/[0.08]",
    groupHeader: "text-terracotta dark:text-[#E29A7C]",
    dot: "bg-terracotta",
    iconColor: "text-terracotta dark:text-[#E29A7C]",
    tileBorder: "border-terracotta/30 group-hover:border-terracotta/70",
    activeRing: "ring-2 ring-terracotta/45 ring-offset-2 ring-offset-background",
    edgeStroke: "#A96548",
  },
  solution: {
    groupBox:
      "border-moss-green/35 bg-moss-green/[0.06] dark:border-sage-mist/40 dark:bg-sage-mist/[0.08]",
    groupHeader: "text-moss-green dark:text-sage-mist",
    dot: "bg-moss-green",
    iconColor: "text-moss-green dark:text-sage-mist",
    tileBorder: "border-moss-green/30 group-hover:border-moss-green/70",
    activeRing: "ring-2 ring-moss-green/45 ring-offset-2 ring-offset-background",
    edgeStroke: "#74816C",
  },
  result: {
    groupBox:
      "border-antique-gold/45 bg-antique-gold/[0.07] dark:border-antique-gold/45 dark:bg-antique-gold/[0.09]",
    groupHeader: "text-[#8F6F36] dark:text-antique-gold",
    dot: "bg-antique-gold",
    iconColor: "text-[#8F6F36] dark:text-antique-gold",
    tileBorder: "border-antique-gold/40 group-hover:border-antique-gold/80",
    activeRing: "ring-2 ring-antique-gold/55 ring-offset-2 ring-offset-background",
    edgeStroke: "#C4A875",
  },
}

function StageGroupBox({ data }: NodeProps<StageGroupNode>) {
  const styles = STEP_STYLES[data.step]

  return (
    <div
      style={{ width: data.width, height: data.height }}
      className={cn(
        "pointer-events-none flex flex-col rounded-2xl border border-dashed px-3.5 pt-2.5",
        styles.groupBox,
      )}
    >
      <span
        className={cn(
          "font-mono text-[11px] font-medium tracking-[0.02em]",
          styles.groupHeader,
        )}
      >
        {data.stepNumber} · {data.label}
      </span>
    </div>
  )
}

function ActionIconNode({ data }: NodeProps<ActionFlowNode>) {
  const styles = STEP_STYLES[data.step]
  const Icon = ACTION_ICONS[data.icon] ?? Activity

  return (
    <div
      style={{ width: data.width }}
      className="relative flex flex-col items-center"
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          data.onSelect(data, e.currentTarget)
        }}
        className="nodrag nopan group flex cursor-pointer flex-col items-center gap-2 focus-visible:outline-none"
      >
        {/* Square Icon Tile with edge port handles */}
        <div
          className={cn(
            "relative flex size-14 items-center justify-center rounded-2xl border bg-card shadow-xs transition-[border-color,box-shadow,transform] duration-150 group-hover:shadow-sm group-focus-visible:ring-2 group-focus-visible:ring-antique-gold group-active:scale-[0.96]",
            styles.tileBorder,
            data.isActive && styles.activeRing,
          )}
        >
          <Handle
            type="target"
            position={data.isDesktop ? Position.Left : Position.Top}
            className="pointer-events-none !size-2 !rounded-full !border !border-border/80 !bg-card"
          />

          <Icon
            className={cn("size-5", styles.iconColor)}
            strokeWidth={1.6}
            aria-hidden="true"
          />

          <Handle
            type="source"
            position={data.isDesktop ? Position.Right : Position.Bottom}
            className="pointer-events-none !size-2 !rounded-full !border !border-border/80 !bg-card"
          />
        </div>

        {/* Centered Label Below Icon */}
        <span className="max-w-full px-1 text-center font-sans text-xs font-medium leading-snug text-foreground/90">
          {data.title}
        </span>
      </button>
    </div>
  )
}

function CaseFlowEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
}: EdgeProps<CaseFlowCustomEdge>) {
  const [edgePath, labelX, labelY] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    borderRadius: 12,
    offset: 16,
  })

  return (
    <>
      <BaseEdge
        id={id}
        path={edgePath}
        style={{
          stroke: data?.strokeColor ?? "#A96548",
          strokeWidth: 1.5,
          strokeDasharray: "4 4",
        }}
      />
      {data?.label && (
        <EdgeLabelRenderer>
          <div
            style={{
              transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
            }}
            className="nodrag nopan pointer-events-none absolute rounded-full border border-antique-gold/55 bg-card/95 px-2 py-0.5 font-mono text-[10px] leading-none text-foreground/85 shadow-2xs"
          >
            {data.label}
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  )
}

const NODE_TYPES = {
  stageGroup: StageGroupBox,
  actionNode: ActionIconNode,
}

const EDGE_TYPES = {
  caseFlowEdge: CaseFlowEdge,
}

function CaseFlowCanvas({
  projectId,
  flowData,
  activeActionId,
  containerWidth,
  onSelectAction,
}: {
  projectId: string
  flowData: CaseFlowData
  activeActionId: string | null
  containerWidth: number
  onSelectAction: (
    action: CaseFlowActionItem,
    element: HTMLElement | null,
  ) => void
}) {
  const { fitView } = useReactFlow()
  const [isDesktop, setIsDesktop] = React.useState(true)

  React.useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)")
    const update = () => setIsDesktop(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  const { nodes, edges, mobileHeight } = React.useMemo(() => {
    const flatActions = flowData.lanes.flatMap((lane) => lane.actions)

    if (isDesktop) {
      // 3 Side-by-side dashed group boxes flowing left-to-right
      const nodeWidth = 108
      const nodeStepX = 166
      const groupPadX = 24
      const groupGapX = 28
      const groupHeight = 178
      const nodeOffsetY = 50

      let currentGroupX = 0
      const groupNodes: StageGroupNode[] = []
      const actionNodes: ActionFlowNode[] = []

      for (const lane of flowData.lanes) {
        const count = Math.max(1, lane.actions.length)
        const groupWidth =
          groupPadX * 2 + nodeWidth + (count - 1) * nodeStepX

        groupNodes.push({
          id: `${projectId}-group-${lane.step}`,
          type: "stageGroup",
          position: { x: currentGroupX, y: 0 },
          data: {
            step: lane.step,
            stepNumber: lane.stepNumber,
            label: lane.label,
            width: groupWidth,
            height: groupHeight,
          },
          zIndex: -1,
          draggable: false,
          selectable: false,
          connectable: false,
        })

        lane.actions.forEach((action, idx) => {
          actionNodes.push({
            id: `${projectId}-act-${action.id}`,
            type: "actionNode",
            position: {
              x: currentGroupX + groupPadX + idx * nodeStepX,
              y: nodeOffsetY,
            },
            data: {
              ...action,
              width: nodeWidth,
              isDesktop: true,
              isActive: activeActionId === action.id,
              onSelect: onSelectAction,
            },
            zIndex: 10,
            draggable: false,
            selectable: false,
            connectable: false,
          })
        })

        currentGroupX += groupWidth + groupGapX
      }

      const builtEdges: CaseFlowCustomEdge[] = []
      for (let i = 0; i < flatActions.length - 1; i++) {
        const from = flatActions[i]
        const to = flatActions[i + 1]
        if (!from || !to) continue
        builtEdges.push({
          id: `${projectId}-edge-${from.id}-${to.id}`,
          source: `${projectId}-act-${from.id}`,
          target: `${projectId}-act-${to.id}`,
          type: "caseFlowEdge",
          animated: true,
          data: {
            label: from.edgeToNextLabel,
            strokeColor: STEP_STYLES[from.step].edgeStroke,
          },
        })
      }

      return {
        nodes: [...groupNodes, ...actionNodes] as AnyCaseFlowNode[],
        edges: builtEdges,
        mobileHeight: 220,
      }
    }

    // Mobile Vertical Flow — full container width
    const groupWidth = Math.max(280, containerWidth || 340)
    const nodeWidth = Math.min(200, groupWidth - 40)
    const groupPadTop = 44
    const nodeStepY = 120
    const groupGapY = 24

    let currentGroupY = 0
    const groupNodes: StageGroupNode[] = []
    const actionNodes: ActionFlowNode[] = []

    for (const lane of flowData.lanes) {
      const count = Math.max(1, lane.actions.length)
      const groupHeight = groupPadTop + count * nodeStepY - 10

      groupNodes.push({
        id: `${projectId}-group-${lane.step}`,
        type: "stageGroup",
        position: { x: 0, y: currentGroupY },
        data: {
          step: lane.step,
          stepNumber: lane.stepNumber,
          label: lane.label,
          width: groupWidth,
          height: groupHeight,
        },
        zIndex: -1,
        draggable: false,
        selectable: false,
        connectable: false,
      })

      lane.actions.forEach((action, idx) => {
        actionNodes.push({
          id: `${projectId}-act-${action.id}`,
          type: "actionNode",
          position: {
            x: (groupWidth - nodeWidth) / 2,
            y: currentGroupY + groupPadTop + idx * nodeStepY,
          },
          data: {
            ...action,
            width: nodeWidth,
            isDesktop: false,
            isActive: activeActionId === action.id,
            onSelect: onSelectAction,
          },
          zIndex: 10,
          draggable: false,
          selectable: false,
          connectable: false,
        })
      })

      currentGroupY += groupHeight + groupGapY
    }

    const builtEdges: CaseFlowCustomEdge[] = []
    for (let i = 0; i < flatActions.length - 1; i++) {
      const from = flatActions[i]
      const to = flatActions[i + 1]
      if (!from || !to) continue
      builtEdges.push({
        id: `${projectId}-edge-${from.id}-${to.id}`,
        source: `${projectId}-act-${from.id}`,
        target: `${projectId}-act-${to.id}`,
        type: "caseFlowEdge",
        animated: true,
        data: {
          label: from.edgeToNextLabel,
          strokeColor: STEP_STYLES[from.step].edgeStroke,
        },
      })
    }

    return {
      nodes: [...groupNodes, ...actionNodes] as AnyCaseFlowNode[],
      edges: builtEdges,
      mobileHeight: Math.max(520, currentGroupY - groupGapY + 12),
    }
  }, [
    activeActionId,
    containerWidth,
    flowData,
    isDesktop,
    onSelectAction,
    projectId,
  ])

  React.useEffect(() => {
    const frame = requestAnimationFrame(() => {
      void fitView({ padding: 0.02, duration: 150 })
    })
    return () => cancelAnimationFrame(frame)
  }, [containerWidth, fitView, isDesktop, projectId])

  return (
    <div
      style={{ height: isDesktop ? 210 : mobileHeight }}
      className="relative w-full"
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={NODE_TYPES}
        edgeTypes={EDGE_TYPES}
        onNodeClick={(event, node) => {
          if (node.type === "actionNode") {
            const target = event.currentTarget as HTMLElement | null
            onSelectAction(node.data as ActionNodeData, target)
          }
        }}
        fitView
        fitViewOptions={{ padding: 0.02 }}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
        panOnDrag={false}
        zoomOnScroll={false}
        zoomOnPinch={false}
        zoomOnDoubleClick={false}
        panOnScroll={false}
        preventScrolling={false}
        proOptions={{ hideAttribution: true }}
        className="!bg-transparent [&_.react-flow__pane]:!cursor-default [&_.react-flow__pane]:!bg-transparent"
      />
    </div>
  )
}

export function ProjectCaseFlow({
  projectId,
  flowData,
  heading = "Case Flow",
  subheading = "Click any action node to inspect details",
  closeTooltipLabel = "Close tooltip",
}: {
  projectId: string
  flowData: CaseFlowData
  heading?: string
  subheading?: string
  closeTooltipLabel?: string
}) {
  const [mounted, setMounted] = React.useState(false)
  const [containerWidth, setContainerWidth] = React.useState(0)
  const [tooltip, setTooltip] = React.useState<ActiveTooltipState | null>(null)
  const wrapperRef = React.useRef<HTMLDivElement | null>(null)
  const tooltipRef = React.useRef<HTMLDivElement | null>(null)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  React.useEffect(() => {
    setTooltip(null)
  }, [projectId])

  React.useEffect(() => {
    const el = wrapperRef.current
    if (!el) return

    const measure = () => setContainerWidth(el.clientWidth)
    measure()

    if (typeof ResizeObserver === "undefined") return
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [mounted])

  React.useEffect(() => {
    if (!tooltip) return

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as globalThis.Node | null
      if (tooltipRef.current?.contains(target)) return
      setTooltip(null)
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setTooltip(null)
      }
    }

    document.addEventListener("pointerdown", handlePointerDown)
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [tooltip])

  const handleSelectAction = React.useCallback(
    (action: CaseFlowActionItem, element: HTMLElement | null) => {
      setTooltip((prev) => {
        if (prev?.action.id === action.id) return null

        const wrapper = wrapperRef.current
        if (!wrapper || !element) {
          return {
            action,
            centerX: (wrapper?.clientWidth ?? 320) / 2,
            anchorTop: 120,
          }
        }

        const wrapperRect = wrapper.getBoundingClientRect()
        const nodeRect = element.getBoundingClientRect()

        return {
          action,
          centerX: nodeRect.left - wrapperRect.left + nodeRect.width / 2,
          anchorTop: nodeRect.top - wrapperRect.top,
        }
      })
    },
    [],
  )

  if (flowData.lanes.every((lane) => lane.actions.length === 0)) return null

  const tooltipWidth = Math.min(288, Math.max(240, (containerWidth || 320) - 24))
  const clampedLeft = tooltip
    ? Math.min(
        Math.max(12, tooltip.centerX - tooltipWidth / 2),
        Math.max(12, (containerWidth || 320) - tooltipWidth - 12),
      )
    : 12
  const tooltipStyles = tooltip ? STEP_STYLES[tooltip.action.step] : null

  return (
    <div className="border-t border-border/60 pt-6 lg:pt-8">
      <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <h3 className="font-heading text-xl font-medium text-foreground">
          {heading}
        </h3>
        <p className="font-mono text-xs text-muted-foreground">{subheading}</p>
      </div>

      <div ref={wrapperRef} className="relative w-full">
        {mounted ? (
          <ReactFlowProvider>
            <CaseFlowCanvas
              projectId={projectId}
              flowData={flowData}
              activeActionId={tooltip?.action.id ?? null}
              containerWidth={containerWidth}
              onSelectAction={handleSelectAction}
            />
          </ReactFlowProvider>
        ) : (
          <div className="h-[520px] w-full md:h-[210px]" />
        )}

        {tooltip && tooltipStyles && (
          <div
            ref={tooltipRef}
            role="dialog"
            aria-label={tooltip.action.title}
            style={{
              width: tooltipWidth,
              left: clampedLeft,
              top: tooltip.anchorTop - 10,
              transform: "translateY(-100%)",
            }}
            onPointerDown={(e) => e.stopPropagation()}
            className="absolute z-30 flex flex-col gap-2 rounded-2xl border border-border/80 bg-soft-ivory/98 p-4 text-sm text-foreground shadow-xl backdrop-blur-xl dark:border-white/15 dark:bg-[#1C201C]/98"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 font-mono text-[11px] font-medium",
                    tooltipStyles.groupHeader,
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn("size-1.5 rounded-full", tooltipStyles.dot)}
                  />
                  {tooltip.action.stepLabel}
                </span>

                <span className="rounded-full border border-border/70 bg-muted/60 px-2 py-0.5 font-mono text-[10px] text-foreground/80">
                  {tooltip.action.metric}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setTooltip(null)}
                aria-label={closeTooltipLabel}
                className="flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-antique-gold focus-visible:outline-none"
              >
                <X className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <p className="font-heading text-base font-medium leading-snug text-foreground">
              {tooltip.action.title}
            </p>

            <p className="font-sans text-xs leading-relaxed text-foreground/80">
              {tooltip.action.details}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
