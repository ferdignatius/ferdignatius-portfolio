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
import { X } from "lucide-react"
import { cn } from "@/lib/utils"

export type CaseFlowStep = "problem" | "solution" | "result"

export interface CaseFlowActionItem {
  id: string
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

type SwimlaneBandData = {
  step: CaseFlowStep
  stepNumber: string
  label: string
  width: number
  height: number
  isDesktop: boolean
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

type SwimlaneBandNode = Node<SwimlaneBandData, "swimlaneBand">
type ActionFlowNode = Node<ActionNodeData, "actionNode">
type AnyCaseFlowNode = SwimlaneBandNode | ActionFlowNode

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

const STEP_STYLES: Record<
  CaseFlowStep,
  {
    laneBg: string
    badgeBg: string
    badgeText: string
    dot: string
    cardHoverBorder: string
    edgeStroke: string
  }
> = {
  problem: {
    laneBg: "bg-terracotta/[0.06] dark:bg-terracotta/[0.09]",
    badgeBg: "bg-terracotta text-soft-ivory",
    badgeText: "text-terracotta dark:text-[#E29A7C]",
    dot: "bg-terracotta",
    cardHoverBorder: "hover:border-terracotta/70",
    edgeStroke: "#A96548",
  },
  solution: {
    laneBg: "bg-moss-green/[0.07] dark:bg-sage-mist/[0.09]",
    badgeBg: "bg-moss-green text-soft-ivory",
    badgeText: "text-moss-green dark:text-sage-mist",
    dot: "bg-moss-green",
    cardHoverBorder: "hover:border-moss-green/70",
    edgeStroke: "#74816C",
  },
  result: {
    laneBg: "bg-antique-gold/[0.08] dark:bg-antique-gold/[0.1]",
    badgeBg: "bg-antique-gold text-deep-charcoal",
    badgeText: "text-[#8F6F36] dark:text-antique-gold",
    dot: "bg-antique-gold",
    cardHoverBorder: "hover:border-antique-gold/80",
    edgeStroke: "#C4A875",
  },
}

function SwimlaneBand({ data }: NodeProps<SwimlaneBandNode>) {
  const styles = STEP_STYLES[data.step]

  if (!data.isDesktop) {
    return (
      <div
        style={{ width: data.width, height: data.height }}
        className={cn(
          "pointer-events-none flex flex-col rounded-xl border border-border/50",
          styles.laneBg,
        )}
      >
        <div className="flex items-center gap-2 border-b border-border/45 px-3.5 py-2">
          <span
            className={cn(
              "inline-flex size-5 items-center justify-center rounded-full font-mono text-[11px] font-medium",
              styles.badgeBg,
            )}
          >
            {data.stepNumber}
          </span>
          <span className="font-sans text-xs font-medium text-foreground/90">
            {data.label}
          </span>
        </div>
      </div>
    )
  }

  return (
    <div
      style={{ width: data.width, height: data.height }}
      className={cn(
        "pointer-events-none flex items-center rounded-xl border border-border/50",
        styles.laneBg,
      )}
    >
      <div className="flex h-full w-[132px] shrink-0 flex-col justify-center gap-1.5 rounded-l-xl border-r border-border/50 bg-card/55 px-3.5">
        <span
          className={cn(
            "inline-flex size-6 items-center justify-center rounded-full font-mono text-[11px] font-medium",
            styles.badgeBg,
          )}
        >
          {data.stepNumber}
        </span>
        <span className="font-sans text-xs font-medium leading-tight text-foreground">
          {data.label}
        </span>
      </div>
    </div>
  )
}

function ActionCardNode({ data }: NodeProps<ActionFlowNode>) {
  const styles = STEP_STYLES[data.step]

  return (
    <div style={{ width: data.width }} className="relative">
      <Handle
        type="target"
        position={data.isDesktop ? Position.Left : Position.Top}
        className="pointer-events-none !size-2 !border-0 !bg-transparent !opacity-0"
      />

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          data.onSelect(data, e.currentTarget)
        }}
        className={cn(
          "nodrag nopan flex w-full cursor-pointer flex-col gap-1 rounded-xl border border-border/80 bg-card px-3.5 py-2.5 text-left shadow-xs transition-[border-color,box-shadow,transform] duration-150 hover:shadow-sm focus-visible:ring-2 focus-visible:ring-antique-gold focus-visible:outline-none active:scale-[0.98]",
          styles.cardHoverBorder,
          data.isActive && "border-antique-gold ring-1 ring-antique-gold/45",
        )}
      >
        <span className="truncate font-sans text-xs font-medium text-foreground sm:text-sm">
          {data.title}
        </span>
        <span className="flex items-center gap-1.5 truncate font-mono text-[11px] text-foreground/70">
          <span
            aria-hidden="true"
            className={cn("size-1.5 shrink-0 rounded-full", styles.dot)}
          />
          <span className="truncate">{data.metric}</span>
        </span>
      </button>

      <Handle
        type="source"
        position={data.isDesktop ? Position.Right : Position.Bottom}
        className="pointer-events-none !size-2 !border-0 !bg-transparent !opacity-0"
      />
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
    offset: 18,
  })

  return (
    <>
      <BaseEdge
        id={id}
        path={edgePath}
        style={{
          stroke: data?.strokeColor ?? "#A96548",
          strokeWidth: 1.75,
          strokeDasharray: "5 4",
        }}
      />
      {data?.label && (
        <EdgeLabelRenderer>
          <div
            style={{
              transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
            }}
            className="nodrag nopan pointer-events-none absolute rounded-full border border-antique-gold/55 bg-card/95 px-2.5 py-0.5 font-mono text-[11px] leading-none text-foreground/85 shadow-2xs"
          >
            {data.label}
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  )
}

const NODE_TYPES = {
  swimlaneBand: SwimlaneBand,
  actionNode: ActionCardNode,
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
    const totalActions = flatActions.length

    if (isDesktop) {
      const colStep = 248
      const startX = 156
      const laneHeight = 96
      const laneGap = 8
      const bandWidth = Math.max(920, startX + totalActions * colStep)

      const bandNodes: SwimlaneBandNode[] = flowData.lanes.map(
        (lane, laneIdx) => ({
          id: `${projectId}-lane-${lane.step}`,
          type: "swimlaneBand",
          position: { x: 0, y: laneIdx * (laneHeight + laneGap) },
          data: {
            step: lane.step,
            stepNumber: lane.stepNumber,
            label: lane.label,
            width: bandWidth,
            height: laneHeight,
            isDesktop: true,
          },
          zIndex: -1,
          draggable: false,
          selectable: false,
          connectable: false,
        }),
      )

      let colIdx = 0
      const actionNodes: ActionFlowNode[] = flowData.lanes.flatMap(
        (lane, laneIdx) =>
          lane.actions.map((action) => {
            const x = startX + colIdx * colStep
            const y = laneIdx * (laneHeight + laneGap) + 19
            colIdx += 1
            return {
              id: `${projectId}-act-${action.id}`,
              type: "actionNode",
              position: { x, y },
              data: {
                ...action,
                width: 164,
                isDesktop: true,
                isActive: activeActionId === action.id,
                onSelect: onSelectAction,
              },
              zIndex: 10,
              draggable: false,
              selectable: false,
              connectable: false,
            }
          }),
      )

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
        nodes: [...bandNodes, ...actionNodes] as AnyCaseFlowNode[],
        edges: builtEdges,
        mobileHeight: 310,
      }
    }

    // Mobile Vertical Flow — full container width
    const bandWidth = Math.max(280, containerWidth || 340)
    const cardWidth = bandWidth - 32
    const lanePaddingTop = 50
    const actionStepY = 92
    const laneGapY = 28

    let currentLaneY = 0
    const bandNodes: SwimlaneBandNode[] = []
    const actionNodes: ActionFlowNode[] = []

    for (const lane of flowData.lanes) {
      const bandHeight = lanePaddingTop + lane.actions.length * actionStepY - 4

      bandNodes.push({
        id: `${projectId}-lane-${lane.step}`,
        type: "swimlaneBand",
        position: { x: 0, y: currentLaneY },
        data: {
          step: lane.step,
          stepNumber: lane.stepNumber,
          label: lane.label,
          width: bandWidth,
          height: bandHeight,
          isDesktop: false,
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
            x: 16,
            y: currentLaneY + lanePaddingTop + idx * actionStepY,
          },
          data: {
            ...action,
            width: cardWidth,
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

      currentLaneY += bandHeight + laneGapY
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
      nodes: [...bandNodes, ...actionNodes] as AnyCaseFlowNode[],
      edges: builtEdges,
      mobileHeight: Math.max(480, currentLaneY - laneGapY + 12),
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
      void fitView({ padding: 0.01, duration: 150 })
    })
    return () => cancelAnimationFrame(frame)
  }, [containerWidth, fitView, isDesktop, projectId])

  return (
    <div
      style={{ height: isDesktop ? 310 : mobileHeight }}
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
        fitViewOptions={{ padding: 0.01 }}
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
          <div className="h-[520px] w-full md:h-[310px]" />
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
                    tooltipStyles.badgeText,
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
