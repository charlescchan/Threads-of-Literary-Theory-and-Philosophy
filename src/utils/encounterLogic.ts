import { ERAS, THREADS } from '../data/literaryTheoryData';
import { MONOGRAPHS } from '../data/monographs';
import { NUCLEUS_DOMAINS, REALITY_STAGES } from '../data/strandsAndRealityData';
import type {
  EraDefinition,
  NucleusDomain,
  RealityStage,
  ResolvedLineageEdge,
  Theorist,
  ThreadDefinition,
  ThreadId,
} from '../types/theory';
import type { CanvasNodeLayout } from './canvasLayout';
import type { Point2D } from './nodeLayoutTransforms';
import { buildAllLineageEdges, compareTheorists } from './theoryGraph';

export interface LineageChainStep {
  from: Theorist;
  to: Theorist;
  edge: ResolvedLineageEdge;
  /** True when traversing an influence edge against historical direction (parallel branches) */
  reversed: boolean;
}

export interface LineageBridge {
  kind: 'direct' | 'directed-chain' | 'undirected-bridge' | 'none';
  steps: LineageChainStep[];
  theoristIds: string[];
}

export interface PhilosophicalEncounterModel {
  left: Theorist;
  right: Theorist;
  leftEra: EraDefinition | undefined;
  rightEra: EraDefinition | undefined;
  yearDelta: number;
  chronologyLabel: string;
  directEdges: ResolvedLineageEdge[];
  bridge: LineageBridge;
  sharedThreads: ThreadDefinition[];
  leftOnlyThreads: ThreadDefinition[];
  rightOnlyThreads: ThreadDefinition[];
  sharedDomains: NucleusDomain[];
  leftDomains: NucleusDomain[];
  rightDomains: NucleusDomain[];
  leftStages: RealityStage[];
  rightStages: RealityStage[];
  convergences: string[];
  tensions: string[];
}

/**
 * Finds the closest eligible philosopher node underneath or colliding with a dragged node.
 * Returns null when the dragged circle is over open canvas space.
 */
export function findDropCollisionTarget(
  draggedId: string,
  draggedPos: Point2D,
  nodes: readonly CanvasNodeLayout[],
  excludedIds?: ReadonlySet<string>
): CanvasNodeLayout | null {
  const draggedNode = nodes.find((n) => n.id === draggedId);
  const draggedRadius = draggedNode?.radius ?? 22;

  let best: CanvasNodeLayout | null = null;
  let bestDist = Infinity;

  for (const candidate of nodes) {
    if (candidate.id === draggedId) continue;
    if (excludedIds?.has(candidate.id)) continue;

    const hitRadius = Math.max(74, draggedRadius + candidate.radius + 26);
    const dist = Math.hypot(draggedPos.x - candidate.x, draggedPos.y - candidate.y);
    if (dist <= hitRadius && dist < bestDist) {
      best = candidate;
      bestDist = dist;
    }
  }

  return best;
}

/**
 * Produces a concise live canvas badge label while hovering one philosopher over another.
 */
export function getCollisionPreviewLabel(
  theorists: Theorist[],
  draggedId: string,
  targetId: string
): { relationTag: string; relationKind: 'extends' | 'ruptures' | 'reframes' | 'shared' | 'encounter' } {
  const cmp = compareTheorists(theorists, draggedId, targetId);
  if (!cmp) {
    return { relationTag: 'DROP TO COMPARE', relationKind: 'encounter' };
  }

  if (cmp.directEdges.length > 0) {
    const rel = cmp.directEdges[0].relation;
    return {
      relationTag: `${rel.toUpperCase()} · DROP TO COMPARE`,
      relationKind: rel,
    };
  }

  if (cmp.sharedThreads.length > 0) {
    const count = cmp.sharedThreads.length;
    return {
      relationTag: `${count} SHARED ${count === 1 ? 'STRAND' : 'STRANDS'} · DROP TO COMPARE`,
      relationKind: 'shared',
    };
  }

  return {
    relationTag: 'DROP TO COMPARE',
    relationKind: 'encounter',
  };
}

/**
 * Finds the shortest intellectual lineage chain connecting two philosophers.
 * Prefers a directed historical chain (earlier -> later); if none exists (parallel traditions),
 * finds the shortest undirected path through shared ancestors or descendants.
 */
export function findShortestLineageChain(
  theorists: Theorist[],
  firstId: string,
  secondId: string
): LineageBridge {
  const byId = new Map(theorists.map((t) => [t.id, t]));
  const first = byId.get(firstId);
  const second = byId.get(secondId);
  if (!first || !second || first.id === second.id) {
    return { kind: 'none', steps: [], theoristIds: [] };
  }

  const allEdges = buildAllLineageEdges(theorists);

  // Check direct edge first (either direction)
  const direct = allEdges.find(
    (e) =>
      (e.sourceId === first.id && e.targetId === second.id) ||
      (e.sourceId === second.id && e.targetId === first.id)
  );
  if (direct) {
    const from = byId.get(direct.sourceId)!;
    const to = byId.get(direct.targetId)!;
    return {
      kind: 'direct',
      steps: [{ from, to, edge: direct, reversed: false }],
      theoristIds: [from.id, to.id],
    };
  }

  // Build directed adjacency (source -> target)
  const outgoing = new Map<string, ResolvedLineageEdge[]>();
  const undirected = new Map<string, Array<{ nextId: string; edge: ResolvedLineageEdge; reversed: boolean }>>();

  for (const edge of allEdges) {
    const outList = outgoing.get(edge.sourceId) ?? [];
    outList.push(edge);
    outgoing.set(edge.sourceId, outList);

    const uFrom = undirected.get(edge.sourceId) ?? [];
    uFrom.push({ nextId: edge.targetId, edge, reversed: false });
    undirected.set(edge.sourceId, uFrom);

    const uTo = undirected.get(edge.targetId) ?? [];
    uTo.push({ nextId: edge.sourceId, edge, reversed: true });
    undirected.set(edge.targetId, uTo);
  }

  const bfsDirected = (startId: string, goalId: string): LineageChainStep[] | null => {
    const visited = new Set<string>([startId]);
    const parent = new Map<string, { prevId: string; edge: ResolvedLineageEdge }>();
    const queue: string[] = [startId];

    while (queue.length > 0) {
      const curr = queue.shift()!;
      if (curr === goalId) {
        const steps: LineageChainStep[] = [];
        let node = goalId;
        while (node !== startId) {
          const info = parent.get(node)!;
          steps.unshift({
            from: byId.get(info.prevId)!,
            to: byId.get(node)!,
            edge: info.edge,
            reversed: false,
          });
          node = info.prevId;
        }
        return steps;
      }
      for (const edge of outgoing.get(curr) ?? []) {
        if (!visited.has(edge.targetId)) {
          visited.add(edge.targetId);
          parent.set(edge.targetId, { prevId: curr, edge });
          queue.push(edge.targetId);
        }
      }
    }
    return null;
  };

  // Try directed path in chronological direction first, then reverse
  const [earlier, later] = first.sortYear <= second.sortYear ? [first, second] : [second, first];
  const directedSteps = bfsDirected(earlier.id, later.id) ?? bfsDirected(later.id, earlier.id);
  if (directedSteps && directedSteps.length > 0) {
    return {
      kind: 'directed-chain',
      steps: directedSteps,
      theoristIds: [directedSteps[0].from.id, ...directedSteps.map((s) => s.to.id)],
    };
  }

  // Fallback: shortest undirected intellectual bridge (e.g. shared ancestor or shared heir)
  const visited = new Set<string>([first.id]);
  const parent = new Map<
    string,
    { prevId: string; edge: ResolvedLineageEdge; reversed: boolean }
  >();
  const queue: string[] = [first.id];

  while (queue.length > 0) {
    const curr = queue.shift()!;
    if (curr === second.id) {
      const steps: LineageChainStep[] = [];
      let node = second.id;
      while (node !== first.id) {
        const info = parent.get(node)!;
        steps.unshift({
          from: byId.get(info.prevId)!,
          to: byId.get(node)!,
          edge: info.edge,
          reversed: info.reversed,
        });
        node = info.prevId;
      }
      return {
        kind: 'undirected-bridge',
        steps,
        theoristIds: [first.id, ...steps.map((s) => s.to.id)],
      };
    }

    for (const link of undirected.get(curr) ?? []) {
      if (!visited.has(link.nextId)) {
        visited.add(link.nextId);
        parent.set(link.nextId, { prevId: curr, edge: link.edge, reversed: link.reversed });
        queue.push(link.nextId);
      }
    }
  }

  return { kind: 'none', steps: [], theoristIds: [] };
}

/**
 * Builds the complete Left-vs-Right Philosophical Encounter synthesis between any two theorists.
 */
export function buildPhilosophicalEncounter(
  theorists: Theorist[],
  leftId: string,
  rightId: string
): PhilosophicalEncounterModel | null {
  const cmp = compareTheorists(theorists, leftId, rightId);
  if (!cmp) return null;

  const { first: left, second: right, directEdges, yearDelta } = cmp;
  const eraById = new Map(ERAS.map((e) => [e.id, e]));
  const threadById = new Map(THREADS.map((t) => [t.id, t]));

  const leftEra = eraById.get(left.eraId);
  const rightEra = eraById.get(right.eraId);

  const resolveThreads = (ids: ThreadId[]) =>
    ids
      .map((id) => threadById.get(id))
      .filter((t): t is ThreadDefinition => Boolean(t));

  const sharedThreads = resolveThreads(cmp.sharedThreads);
  const leftOnlyThreads = resolveThreads(cmp.onlyFirstThreads);
  const rightOnlyThreads = resolveThreads(cmp.onlySecondThreads);

  const leftDomains = NUCLEUS_DOMAINS.filter((d) => d.featuredTheoristIds.includes(left.id));
  const rightDomains = NUCLEUS_DOMAINS.filter((d) => d.featuredTheoristIds.includes(right.id));
  const rightDomainIds = new Set(rightDomains.map((d) => d.id));
  const sharedDomains = leftDomains.filter((d) => rightDomainIds.has(d.id));

  const leftStages = REALITY_STAGES.filter((s) => s.featuredTheoristIds.includes(left.id));
  const rightStages = REALITY_STAGES.filter((s) => s.featuredTheoristIds.includes(right.id));

  const bridge = findShortestLineageChain(theorists, left.id, right.id);

  let chronologyLabel: string;
  if (yearDelta <= 18) {
    chronologyLabel = 'Contemporaries';
  } else {
    const earlier = left.sortYear < right.sortYear ? left : right;
    const later = left.sortYear < right.sortYear ? right : left;
    chronologyLabel = `${earlier.name} precedes ${later.name} by ~${yearDelta.toLocaleString()} years`;
  }

  const convergences: string[] = [];
  const tensions: string[] = [];

  if (directEdges.length > 0) {
    for (const edge of directEdges) {
      if (edge.relation === 'extends') {
        convergences.push(
          `${edge.targetName} directly extends ${edge.sourceName}: ${edge.note}`
        );
      } else if (edge.relation === 'ruptures') {
        tensions.push(
          `${edge.targetName} explicitly ruptures with ${edge.sourceName}: ${edge.note}`
        );
      } else {
        tensions.push(
          `${edge.targetName} reframes ${edge.sourceName}’s project: ${edge.note}`
        );
      }
    }
  }

  if (sharedThreads.length > 0) {
    const names = sharedThreads.map((t) => t.name).join(' · ');
    convergences.push(
      `Both anchor ${sharedThreads.length === 1 ? 'a shared conceptual strand' : `${sharedThreads.length} shared conceptual strands`}: ${names}.`
    );
  }

  if (sharedDomains.length > 0) {
    convergences.push(
      `Shared Philosophical Nucleus terrain in ${sharedDomains.map((d) => d.name).join(' & ')}.`
    );
  }

  if (leftEra && rightEra && leftEra.id === rightEra.id) {
    convergences.push(
      `Both emerge within the same historical epoch (${leftEra.name}, ${leftEra.span}).`
    );
  } else if (leftEra && rightEra) {
    tensions.push(
      `Epistemic span: ${left.name} writes from ${leftEra.shortName} (${left.movement}), while ${right.name} speaks from ${rightEra.shortName} (${right.movement}).`
    );
  }

  if (leftStages[0] && rightStages[0] && leftStages[0].step !== rightStages[0].step) {
    tensions.push(
      `Shift in how reality is framed: ${left.name} centers "${leftStages[0].title}" whereas ${right.name} shifts toward "${rightStages[0].title}".`
    );
  }

  if (leftOnlyThreads[0] && rightOnlyThreads[0]) {
    tensions.push(
      `Distinct primary lenses: ${left.name} brings ${leftOnlyThreads[0].name} into focus, while ${right.name} emphasizes ${rightOnlyThreads[0].name}.`
    );
  }

  if (convergences.length === 0) {
    const leftMono = MONOGRAPHS[left.id];
    const rightMono = MONOGRAPHS[right.id];
    if (bridge.steps.length > 0) {
      convergences.push(
        `Connected across the archive via a ${bridge.steps.length}-step lineage bridge linking ${left.name} and ${right.name}.`
      );
    } else if (leftMono && rightMono) {
      convergences.push(
        `Both interrogate how language, interpretation, and historical consciousness shape what readers take as true.`
      );
    }
  }

  if (tensions.length === 0) {
    tensions.push(
      `${left.name} (${left.movement}) and ${right.name} (${right.movement}) approach shared questions through distinct vocabularies and reading practices.`
    );
  }

  return {
    left,
    right,
    leftEra,
    rightEra,
    yearDelta,
    chronologyLabel,
    directEdges,
    bridge,
    sharedThreads,
    leftOnlyThreads,
    rightOnlyThreads,
    sharedDomains,
    leftDomains,
    rightDomains,
    leftStages,
    rightStages,
    convergences,
    tensions,
  };
}

export interface EncounterTabSyncState<TTab extends string> {
  syncTabs: boolean;
  leftTab: TTab;
  rightTab: TTab;
  lastTouchedSide: 'left' | 'right';
}

/**
 * Updates active tabs across the Left and Right Philosophical Encounter monographs.
 * When `syncTabs` is true, changing either side updates both columns together;
 * when false, each column navigates its 7 monograph tabs independently.
 */
export function resolveEncounterTabUpdate<TTab extends string>(
  state: EncounterTabSyncState<TTab>,
  side: 'left' | 'right',
  nextTab: TTab
): EncounterTabSyncState<TTab> {
  if (state.syncTabs) {
    return {
      syncTabs: true,
      leftTab: nextTab,
      rightTab: nextTab,
      lastTouchedSide: side,
    };
  }
  return {
    syncTabs: false,
    leftTab: side === 'left' ? nextTab : state.leftTab,
    rightTab: side === 'right' ? nextTab : state.rightTab,
    lastTouchedSide: side,
  };
}

/**
 * Toggles Sync Tabs ON or OFF. Re-enabling sync aligns both sides to whichever
 * column was most recently interacted with.
 */
export function toggleEncounterTabSync<TTab extends string>(
  state: EncounterTabSyncState<TTab>
): EncounterTabSyncState<TTab> {
  if (state.syncTabs) {
    return {
      ...state,
      syncTabs: false,
    };
  }
  const alignedTab = state.lastTouchedSide === 'right' ? state.rightTab : state.leftTab;
  return {
    ...state,
    syncTabs: true,
    leftTab: alignedTab,
    rightTab: alignedTab,
  };
}

