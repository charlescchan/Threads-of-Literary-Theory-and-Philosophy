interface SigilSvgProps {
  theoristId: string;
  radius: number;
  color: string;
  isSelected: boolean;
  emphasis: number;
  medallionFill?: string;
  medallionSelectedFill?: string;
  selectedStroke?: string;
}

/**
 * Pure vector SVG philosophical sigils for all 71 theorists —
 * razor-sharp at 4K (2160x3840) on Samsung The Sero across Dark, Light, and Colourful themes.
 */
export function SigilSvg({
  theoristId,
  radius,
  color,
  isSelected,
  emphasis,
  medallionFill = '#0E1015',
  medallionSelectedFill = '#161A24',
  selectedStroke = '#F4EFE6',
}: SigilSvgProps) {
  const inner = radius * 0.58;
  const stroke = isSelected ? selectedStroke : color;
  const strokeWidth = isSelected ? 1.65 : 1.2;

  const renderGlyph = () => {
    switch (theoristId) {
      case 'plato':
        return (
          <g>
            <circle cx={-inner * 0.25} cy={-inner * 0.25} r={inner * 0.34} />
            <circle cx={0} cy={0} r={inner * 0.6} />
            <circle cx={inner * 0.22} cy={inner * 0.22} r={inner * 0.8} />
          </g>
        );
      case 'aristotle':
        return (
          <g>
            <polygon
              points={`0,${-inner * 0.92} ${inner * 0.82},${inner * 0.52} ${-inner * 0.82},${inner * 0.52}`}
            />
            <circle cx={0} cy={inner * 0.06} r={inner * 0.2} fill={color} stroke="none" />
          </g>
        );
      case 'longinus':
        return (
          <g>
            <line x1={0} y1={-inner} x2={0} y2={inner} />
            <path d={`M ${-inner * 0.65} ${-inner * 0.25} Q 0 ${-inner * 0.85} ${inner * 0.65} ${-inner * 0.25}`} />
            <path d={`M ${-inner * 0.65} ${inner * 0.25} Q 0 ${inner * 0.85} ${inner * 0.65} ${inner * 0.25}`} />
          </g>
        );
      case 'kant':
        return (
          <g>
            <circle cx={-inner * 0.34} cy={0} r={inner * 0.58} />
            <circle cx={inner * 0.34} cy={0} r={inner * 0.58} />
          </g>
        );
      case 'hegel':
        return (
          <path
            d={`M 0 0 C ${inner * 0.25} ${-inner * 0.25}, ${inner * 0.55} ${inner * 0.1}, ${inner * 0.35} ${inner * 0.45} C 0 ${inner * 0.85}, ${-inner * 0.85} ${inner * 0.35}, ${-inner * 0.68} ${-inner * 0.4} C ${-inner * 0.5} ${-inner * 0.92}, ${inner * 0.65} ${-inner * 0.92}, ${inner * 0.85} ${-inner * 0.2}`}
          />
        );
      case 'marx':
        return (
          <g>
            <line x1={-inner * 0.84} y1={inner * 0.52} x2={inner * 0.84} y2={inner * 0.52} />
            <line x1={-inner * 0.6} y1={inner * 0.14} x2={inner * 0.6} y2={inner * 0.14} />
            <line x1={-inner * 0.36} y1={-inner * 0.24} x2={inner * 0.36} y2={-inner * 0.24} />
            <polyline points={`${-inner * 0.78},${inner * 0.52} 0,${-inner * 0.72} ${inner * 0.78},${inner * 0.52}`} />
          </g>
        );
      case 'nietzsche':
        return (
          <g>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line
                key={deg}
                x1={0}
                y1={-inner * 0.3}
                x2={0}
                y2={-inner * 0.96}
                transform={`rotate(${deg})`}
              />
            ))}
          </g>
        );
      case 'freud':
        return (
          <g>
            <line x1={-inner * 0.85} y1={-inner * 0.15} x2={inner * 0.85} y2={-inner * 0.15} />
            <path
              d={`M ${-inner * 0.75} ${inner * 0.24} C ${-inner * 0.25} ${-inner * 0.08}, ${inner * 0.25} ${inner * 0.62}, ${inner * 0.75} ${inner * 0.24}`}
            />
            <path
              d={`M ${-inner * 0.55} ${inner * 0.58} C ${-inner * 0.15} ${inner * 0.32}, ${inner * 0.15} ${inner * 0.86}, ${inner * 0.55} ${inner * 0.58}`}
            />
          </g>
        );
      case 'saussure':
        return (
          <g>
            <line x1={-inner * 0.82} y1={0} x2={inner * 0.82} y2={0} />
            <circle cx={0} cy={-inner * 0.45} r={inner * 0.22} fill={color} stroke="none" />
            <circle cx={0} cy={inner * 0.45} r={inner * 0.22} />
          </g>
        );
      case 'shklovsky':
        return (
          <g>
            <rect
              x={-inner * 0.54}
              y={-inner * 0.54}
              width={inner * 1.08}
              height={inner * 1.08}
              transform="rotate(45)"
            />
            <rect
              x={-inner * 0.44}
              y={-inner * 0.44}
              width={inner * 0.88}
              height={inner * 0.88}
              transform="rotate(64)"
            />
          </g>
        );
      case 'bakhtin':
        return (
          <g>
            {[0, 120, 240].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <circle
                  key={deg}
                  cx={Math.cos(rad) * inner * 0.32}
                  cy={Math.sin(rad) * inner * 0.32}
                  r={inner * 0.46}
                />
              );
            })}
          </g>
        );
      case 'benjamin':
        return (
          <g>
            <polygon
              points={`0,${-inner * 0.88} ${inner * 0.76},${inner * 0.44} ${-inner * 0.76},${inner * 0.44}`}
            />
            <polygon
              points={`0,${inner * 0.88} ${inner * 0.76},${-inner * 0.44} ${-inner * 0.76},${-inner * 0.44}`}
            />
          </g>
        );
      case 'adorno':
        return (
          <g>
            <polyline points={`${-inner * 0.65},${-inner * 0.65} ${inner * 0.65},${-inner * 0.65} ${inner * 0.65},${inner * 0.2}`} />
            <polyline points={`${inner * 0.65},${inner * 0.65} ${-inner * 0.65},${inner * 0.65} ${-inner * 0.65},${-inner * 0.18}`} />
            <line x1={-inner * 0.35} y1={inner * 0.35} x2={inner * 0.35} y2={-inner * 0.35} />
          </g>
        );
      case 'sartre':
        return (
          <g>
            <path d={`M ${-inner * 0.3} ${-inner * 0.62} A ${inner * 0.64} ${inner * 0.64} 0 0 0 ${-inner * 0.3} ${inner * 0.62}`} />
            <path d={`M ${inner * 0.3} ${-inner * 0.62} A ${inner * 0.64} ${inner * 0.64} 0 0 1 ${inner * 0.3} ${inner * 0.62}`} />
            <circle cx={0} cy={0} r={inner * 0.16} fill={color} stroke="none" />
          </g>
        );
      case 'lacan':
        return (
          <g>
            {[0, 120, 240].map((deg) => (
              <ellipse
                key={deg}
                cx={0}
                cy={-inner * 0.22}
                rx={inner * 0.34}
                ry={inner * 0.54}
                transform={`rotate(${deg})`}
              />
            ))}
          </g>
        );
      case 'barthes':
        return (
          <g>
            {[-1, 0, 1].map((i) => (
              <g key={i}>
                <line x1={i * inner * 0.48} y1={-inner * 0.74} x2={i * inner * 0.48} y2={inner * 0.74} />
                <line x1={-inner * 0.74} y1={i * inner * 0.48} x2={inner * 0.74} y2={i * inner * 0.48} />
              </g>
            ))}
          </g>
        );
      case 'foucault':
        return (
          <g>
            <circle cx={0} cy={0} r={inner * 0.28} fill={color} stroke="none" />
            <circle cx={0} cy={0} r={inner * 0.75} />
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <line
                key={deg}
                x1={0}
                y1={-inner * 0.32}
                x2={0}
                y2={-inner * 0.94}
                transform={`rotate(${deg})`}
              />
            ))}
          </g>
        );
      case 'derrida':
        return (
          <g>
            <line x1={-inner * 0.74} y1={-inner * 0.74} x2={inner * 0.74} y2={inner * 0.74} />
            <line x1={inner * 0.74} y1={-inner * 0.74} x2={-inner * 0.74} y2={inner * 0.74} />
            <polygon
              points={`0,${-inner * 0.58} ${inner * 0.58},0 0,${inner * 0.58} ${-inner * 0.58},0`}
              stroke={color}
            />
          </g>
        );
      case 'said':
        return (
          <g>
            <circle cx={0} cy={0} r={inner * 0.78} />
            <ellipse cx={0} cy={0} rx={inner * 0.38} ry={inner * 0.78} />
            <line x1={-inner * 0.78} y1={0} x2={inner * 0.78} y2={0} />
          </g>
        );
      case 'spivak':
        return (
          <g>
            <path d={`M ${inner * 0.55} ${-inner * 0.55} A ${inner * 0.78} ${inner * 0.78} 0 1 0 ${inner * 0.55} ${inner * 0.55}`} />
            <circle cx={inner * 0.25} cy={0} r={inner * 0.38} />
          </g>
        );
      case 'butler':
        return (
          <g>
            {[-1, 0, 1].map((i) => (
              <ellipse
                key={i}
                cx={i * inner * 0.24}
                cy={0}
                rx={inner * 0.4}
                ry={inner * 0.7}
              />
            ))}
          </g>
        );
      case 'hayles':
        return (
          <g>
            <rect x={-inner * 0.62} y={-inner * 0.62} width={inner * 1.24} height={inner * 1.24} />
            <path
              d={`M ${-inner * 0.85} 0 C ${-inner * 0.28} ${-inner * 0.78}, ${inner * 0.28} ${inner * 0.78}, ${inner * 0.85} 0`}
            />
          </g>
        );
      case 'moretti':
        return (
          <g>
            <polyline points={`0,${inner * 0.74} 0,0 ${-inner * 0.62},${-inner * 0.52}`} />
            <polyline points={`0,0 ${inner * 0.62},${-inner * 0.52}`} />
            <line x1={-inner * 0.3} y1={-inner * 0.25} x2={-inner * 0.18} y2={-inner * 0.72} />
            <line x1={inner * 0.3} y1={-inner * 0.25} x2={inner * 0.18} y2={-inner * 0.72} />
          </g>
        );
      case 'hooks':
        return (
          <g>
            {/* Open margin frame (space of radical openness) + oppositional gaze aperture */}
            <path
              d={`M ${-inner * 0.78} ${-inner * 0.36} L ${-inner * 0.78} ${-inner * 0.78} L ${-inner * 0.36} ${-inner * 0.78}`}
            />
            <path
              d={`M ${inner * 0.36} ${-inner * 0.78} L ${inner * 0.78} ${-inner * 0.78} L ${inner * 0.78} ${-inner * 0.36}`}
            />
            <path
              d={`M ${-inner * 0.78} ${inner * 0.36} L ${-inner * 0.78} ${inner * 0.78} L ${-inner * 0.36} ${inner * 0.78}`}
            />
            <path
              d={`M ${inner * 0.36} ${inner * 0.78} L ${inner * 0.78} ${inner * 0.78} L ${inner * 0.78} ${inner * 0.36}`}
            />
            <path
              d={`M ${-inner * 0.7} 0 Q 0 ${-inner * 0.64} ${inner * 0.7} 0 Q 0 ${inner * 0.64} ${-inner * 0.7} 0 Z`}
            />
            <circle cx={0} cy={0} r={inner * 0.22} fill={color} stroke="none" />
          </g>
        );
      case 'descartes':
        return (
          <g>
            <line x1={-inner * 0.82} y1={0} x2={inner * 0.82} y2={0} />
            <line x1={0} y1={-inner * 0.82} x2={0} y2={inner * 0.82} />
            <circle cx={0} cy={0} r={inner * 0.24} fill={color} stroke="none" />
            <circle cx={0} cy={0} r={inner * 0.62} strokeDasharray="3 3" />
          </g>
        );
      case 'hume':
        return (
          <g>
            {[-0.45, 0, 0.45].map((off) => (
              <path
                key={off}
                d={`M ${-inner * 0.72} ${off * inner} Q 0 ${(off - 0.35) * inner} ${inner * 0.72} ${off * inner}`}
              />
            ))}
          </g>
        );
      case 'burke':
        return (
          <g>
            <path d={`M ${-inner * 0.82} ${inner * 0.6} L ${-inner * 0.15} ${-inner * 0.75} L ${inner * 0.32} ${inner * 0.15} L ${inner * 0.82} ${-inner * 0.45}`} />
            <line x1={-inner * 0.82} y1={inner * 0.6} x2={inner * 0.82} y2={inner * 0.6} />
          </g>
        );
      case 'goethe':
        return (
          <g>
            <circle cx={0} cy={0} r={inner * 0.78} />
            <ellipse cx={0} cy={0} rx={inner * 0.78} ry={inner * 0.32} />
            <ellipse cx={0} cy={0} rx={inner * 0.32} ry={inner * 0.78} />
          </g>
        );
      case 'wollstonecraft':
        return (
          <g>
            <circle cx={0} cy={-inner * 0.22} r={inner * 0.48} />
            <line x1={0} y1={inner * 0.26} x2={0} y2={inner * 0.86} />
            <line x1={-inner * 0.36} y1={inner * 0.58} x2={inner * 0.36} y2={inner * 0.58} />
          </g>
        );
      case 'dubois':
        return (
          <g>
            {/* The Veil + Double Consciousness */}
            <line x1={0} y1={-inner * 0.86} x2={0} y2={inner * 0.86} strokeDasharray="3 2.5" />
            <circle cx={-inner * 0.38} cy={0} r={inner * 0.34} />
            <circle cx={inner * 0.38} cy={0} r={inner * 0.34} fill={color} fillOpacity={0.25} />
          </g>
        );
      case 'woolf':
        return (
          <g>
            {/* A Room of One's Own — open doorway frame */}
            <polyline points={`${-inner * 0.72},${inner * 0.72} ${-inner * 0.72},${-inner * 0.72} ${inner * 0.72},${-inner * 0.72} ${inner * 0.72},${inner * 0.72}`} />
            <line x1={-inner * 0.72} y1={inner * 0.72} x2={-inner * 0.24} y2={inner * 0.72} />
            <line x1={inner * 0.24} y1={inner * 0.72} x2={inner * 0.72} y2={inner * 0.72} />
            <circle cx={0} cy={-inner * 0.06} r={inner * 0.22} />
          </g>
        );
      case 'husserl':
      case 'heidegger':
        return (
          <g>
            <polygon points={`0,${-inner * 0.86} ${inner * 0.78},0 0,${inner * 0.86} ${-inner * 0.78},0`} />
            <circle cx={0} cy={0} r={inner * 0.34} />
          </g>
        );
      case 'wittgenstein':
        return (
          <g>
            <rect x={-inner * 0.68} y={-inner * 0.68} width={inner * 0.68} height={inner * 0.68} />
            <rect x={0} y={0} width={inner * 0.68} height={inner * 0.68} />
            <line x1={-inner * 0.68} y1={inner * 0.68} x2={inner * 0.68} y2={-inner * 0.68} />
          </g>
        );
      case 'baudrillard':
        return (
          <g>
            {/* Precession of Simulacra — recursive receding frames */}
            <rect x={-inner * 0.8} y={-inner * 0.8} width={inner * 1.6} height={inner * 1.6} />
            <rect x={-inner * 0.5} y={-inner * 0.5} width={inner * 1.0} height={inner * 1.0} />
            <rect x={-inner * 0.22} y={-inner * 0.22} width={inner * 0.44} height={inner * 0.44} fill={color} stroke="none" />
          </g>
        );
      case 'dolezel':
        return (
          <g>
            {/* Constellation of Possible Worlds */}
            <circle cx={-inner * 0.44} cy={-inner * 0.36} r={inner * 0.26} />
            <circle cx={inner * 0.44} cy={-inner * 0.24} r={inner * 0.22} />
            <circle cx={0} cy={inner * 0.42} r={inner * 0.3} />
            <line x1={-inner * 0.22} y1={-inner * 0.26} x2={inner * 0.24} y2={-inner * 0.22} />
            <line x1={-inner * 0.32} y1={-inner * 0.14} x2={-inner * 0.12} y2={inner * 0.16} />
            <line x1={inner * 0.32} y1={-inner * 0.04} x2={inner * 0.14} y2={inner * 0.18} />
          </g>
        );
      case 'chalmers':
        return (
          <g>
            {/* Wireframe Virtual Reality Cube */}
            <rect x={-inner * 0.62} y={-inner * 0.42} width={inner * 0.92} height={inner * 0.92} />
            <rect x={-inner * 0.3} y={-inner * 0.72} width={inner * 0.92} height={inner * 0.92} />
            <line x1={-inner * 0.62} y1={-inner * 0.42} x2={-inner * 0.3} y2={-inner * 0.72} />
            <line x1={inner * 0.3} y1={-inner * 0.42} x2={inner * 0.62} y2={-inner * 0.72} />
            <line x1={inner * 0.3} y1={inner * 0.5} x2={inner * 0.62} y2={inner * 0.2} />
          </g>
        );
      case 'harman':
        return (
          <g>
            {/* Withdrawn Object Core inside Hexagon */}
            <polygon
              points={`0,${-inner * 0.84} ${inner * 0.74},${-inner * 0.42} ${inner * 0.74},${inner * 0.42} 0,${inner * 0.84} ${-inner * 0.74},${inner * 0.42} ${-inner * 0.74},${-inner * 0.42}`}
            />
            <polygon
              points={`0,${-inner * 0.36} ${inner * 0.32},${inner * 0.18} ${-inner * 0.32},${inner * 0.18}`}
              fill={color}
              stroke="none"
            />
          </g>
        );
      case 'crenshaw':
        return (
          <g>
            {/* Intersecting Crossroads */}
            <line x1={-inner * 0.84} y1={-inner * 0.22} x2={inner * 0.84} y2={-inner * 0.22} />
            <line x1={-inner * 0.84} y1={inner * 0.22} x2={inner * 0.84} y2={inner * 0.22} />
            <line x1={-inner * 0.22} y1={-inner * 0.84} x2={-inner * 0.22} y2={inner * 0.84} />
            <line x1={inner * 0.22} y1={-inner * 0.84} x2={inner * 0.22} y2={inner * 0.84} />
            <circle cx={0} cy={0} r={inner * 0.16} fill={color} stroke="none" />
          </g>
        );
      case 'morton':
      case 'carson':
      case 'haraway':
      case 'latour':
        return (
          <g>
            {/* Ecological Mesh & Multispecies Nodes */}
            <circle cx={0} cy={0} r={inner * 0.76} strokeDasharray="4 3" />
            <circle cx={0} cy={-inner * 0.48} r={inner * 0.18} fill={color} stroke="none" />
            <circle cx={-inner * 0.46} cy={inner * 0.32} r={inner * 0.18} />
            <circle cx={inner * 0.46} cy={inner * 0.32} r={inner * 0.18} />
            <line x1={0} y1={-inner * 0.3} x2={-inner * 0.34} y2={inner * 0.18} />
            <line x1={0} y1={-inner * 0.3} x2={inner * 0.34} y2={inner * 0.18} />
            <line x1={-inner * 0.28} y1={inner * 0.32} x2={inner * 0.28} y2={inner * 0.32} />
          </g>
        );
      case 'simpson':
      case 'ngugi':
      case 'fanon':
      case 'hall':
      case 'bhabha':
        return (
          <g>
            {/* Radiating Ripples / Resurgence & Third Space */}
            <circle cx={0} cy={0} r={inner * 0.22} fill={color} stroke="none" />
            <path d={`M ${-inner * 0.56} ${-inner * 0.32} A ${inner * 0.64} ${inner * 0.64} 0 0 1 ${inner * 0.56} ${-inner * 0.32}`} />
            <path d={`M ${inner * 0.56} ${inner * 0.32} A ${inner * 0.64} ${inner * 0.64} 0 0 1 ${-inner * 0.56} ${inner * 0.32}`} />
            <line x1={-inner * 0.8} y1={0} x2={inner * 0.8} y2={0} />
          </g>
        );
      case 'beauvoir':
      case 'cixous':
      case 'sedgwick':
        return (
          <g>
            {/* Interlocking Difference & Queer Prism */}
            <circle cx={-inner * 0.28} cy={-inner * 0.18} r={inner * 0.46} />
            <polygon points={`${inner * 0.24},${-inner * 0.62} ${inner * 0.78},${inner * 0.56} ${-inner * 0.3},${inner * 0.56}`} />
          </g>
        );
      case 'mcluhan':
        return (
          <g>
            {/* Acoustic Broadcast Wave Rings */}
            <circle cx={0} cy={0} r={inner * 0.18} fill={color} stroke="none" />
            <circle cx={0} cy={0} r={inner * 0.48} />
            <circle cx={0} cy={0} r={inner * 0.82} strokeDasharray="5 4" />
          </g>
        );
      case 'levinas':
      case 'nussbaum':
      case 'arnold':
        return (
          <g>
            {/* Ethical Face-to-Face Arcs */}
            <path d={`M ${-inner * 0.68} ${-inner * 0.62} Q ${-inner * 0.12} 0 ${-inner * 0.68} ${inner * 0.62}`} />
            <path d={`M ${inner * 0.68} ${-inner * 0.62} Q ${inner * 0.12} 0 ${inner * 0.68} ${inner * 0.62}`} />
            <line x1={-inner * 0.26} y1={0} x2={inner * 0.26} y2={0} />
          </g>
        );
      case 'rosenblatt':
        return (
          <g>
            {/* Transactional Live Circuit — reader and text arcs converging on the evoked poem */}
            <path d={`M ${-inner * 0.72} ${-inner * 0.36} Q 0 ${-inner * 0.92} ${inner * 0.72} ${-inner * 0.36}`} />
            <path d={`M ${inner * 0.72} ${inner * 0.36} Q 0 ${inner * 0.92} ${-inner * 0.72} ${inner * 0.36}`} />
            <circle cx={-inner * 0.62} cy={0} r={inner * 0.14} />
            <circle cx={inner * 0.62} cy={0} r={inner * 0.14} />
            <circle cx={0} cy={0} r={inner * 0.22} fill={color} stroke="none" />
          </g>
        );
      case 'morrison':
        return (
          <g>
            {/* Playing in the Dark — shadowed Africanist crescent beside luminous literary sphere */}
            <circle cx={0} cy={0} r={inner * 0.76} />
            <path
              d={`M ${-inner * 0.1} ${-inner * 0.74} A ${inner * 0.74} ${inner * 0.74} 0 0 0 ${-inner * 0.1} ${inner * 0.74} A ${inner * 0.48} ${inner * 0.74} 0 0 1 ${-inner * 0.1} ${-inner * 0.74} Z`}
              fill={color}
              fillOpacity={0.38}
            />
            <circle cx={inner * 0.34} cy={0} r={inner * 0.16} fill={color} stroke="none" />
          </g>
        );
      case 'jameson':
        return (
          <g>
            {/* Three Interpretive Horizons sliced by the Dialectical Axis ("Always historicize!") */}
            <rect x={-inner * 0.78} y={-inner * 0.78} width={inner * 1.56} height={inner * 1.56} />
            <rect x={-inner * 0.5} y={-inner * 0.5} width={inner * 1.0} height={inner * 1.0} />
            <rect x={-inner * 0.24} y={-inner * 0.24} width={inner * 0.48} height={inner * 0.48} />
            <line x1={-inner * 0.88} y1={inner * 0.88} x2={inner * 0.88} y2={-inner * 0.88} />
          </g>
        );
      case 'fish':
        return (
          <g>
            {/* Interpretive Communities — shared bracketing arcs constituting the central text line */}
            <path d={`M ${-inner * 0.42} ${-inner * 0.78} Q ${-inner * 0.96} 0 ${-inner * 0.42} ${inner * 0.78}`} />
            <path d={`M ${inner * 0.42} ${-inner * 0.78} Q ${inner * 0.96} 0 ${inner * 0.42} ${inner * 0.78}`} />
            <path d={`M ${-inner * 0.18} ${-inner * 0.52} Q ${-inner * 0.54} 0 ${-inner * 0.18} ${inner * 0.52}`} />
            <path d={`M ${inner * 0.18} ${-inner * 0.52} Q ${inner * 0.54} 0 ${inner * 0.18} ${inner * 0.52}`} />
            <line x1={0} y1={-inner * 0.46} x2={0} y2={inner * 0.46} />
          </g>
        );
      case 'christian':
        return (
          <g>
            {/* Theorizing in Narrative Form — open living story-diamond rising over a rigid base */}
            <polygon points={`0,${-inner * 0.86} ${inner * 0.68},0 0,${inner * 0.86} ${-inner * 0.68},0`} />
            <path d={`M ${-inner * 0.48} ${inner * 0.12} Q 0 ${-inner * 0.38} ${inner * 0.48} ${inner * 0.12}`} />
            <circle cx={0} cy={-inner * 0.34} r={inner * 0.14} fill={color} stroke="none" />
          </g>
        );
      case 'hartman':
        return (
          <g>
            {/* Critical Fabulation — fractured archival ledger crossed by counterfactual dashed arc */}
            <polyline points={`${-inner * 0.72},${inner * 0.64} ${-inner * 0.72},${-inner * 0.68} ${inner * 0.22},${-inner * 0.68}`} />
            <polyline points={`${inner * 0.72},${-inner * 0.64} ${inner * 0.72},${inner * 0.68} ${-inner * 0.22},${inner * 0.68}`} />
            <path d={`M ${-inner * 0.5} ${inner * 0.36} Q 0 ${-inner * 0.42} ${inner * 0.5} ${-inner * 0.36}`} strokeDasharray="3 2.5" />
            <circle cx={0} cy={0} r={inner * 0.16} fill={color} stroke="none" />
          </g>
        );
      case 'sharpe':
        return (
          <g>
            {/* In the Wake — diverging wake V-waves across horizon/redaction bars */}
            <polyline points={`${-inner * 0.76},${-inner * 0.68} 0,${inner * 0.72} ${inner * 0.76},${-inner * 0.68}`} />
            <polyline points={`${-inner * 0.44},${-inner * 0.68} 0,${inner * 0.22} ${inner * 0.44},${-inner * 0.68}`} />
            <line x1={-inner * 0.82} y1={inner * 0.38} x2={inner * 0.82} y2={inner * 0.38} />
            <line x1={-inner * 0.56} y1={-inner * 0.14} x2={inner * 0.56} y2={-inner * 0.14} strokeDasharray="4 3" />
          </g>
        );
      case 'ruha-benjamin':
        return (
          <g>
            {/* Abolitionist Counter-Code — fractured algorithmic matrix broken by central diamond */}
            <line x1={-inner * 0.82} y1={-inner * 0.32} x2={inner * 0.82} y2={-inner * 0.32} strokeDasharray="3 3" />
            <line x1={-inner * 0.82} y1={inner * 0.32} x2={inner * 0.82} y2={inner * 0.32} strokeDasharray="3 3" />
            <line x1={-inner * 0.32} y1={-inner * 0.82} x2={-inner * 0.32} y2={inner * 0.82} strokeDasharray="3 3" />
            <line x1={inner * 0.32} y1={-inner * 0.82} x2={inner * 0.32} y2={inner * 0.82} strokeDasharray="3 3" />
            <polygon points={`0,${-inner * 0.72} ${inner * 0.72},0 0,${inner * 0.72} ${-inner * 0.72},0`} />
            <circle cx={0} cy={0} r={inner * 0.18} fill={color} stroke="none" />
          </g>
        );
      case 'felski':
      default: {
        // Deterministic minimal sacred-geometry emblem so every additional thinker is visually crisp
        let hash = 0;
        for (let i = 0; i < theoristId.length; i += 1) {
          hash = (hash * 31 + theoristId.charCodeAt(i)) % 360;
        }
        const petals = 4 + (hash % 3);
        const step = 360 / petals;
        return (
          <g transform={`rotate(${hash % 45})`}>
            {Array.from({ length: petals }).map((_, idx) => (
              <ellipse
                key={idx}
                cx={0}
                cy={-inner * 0.34}
                rx={inner * 0.22}
                ry={inner * 0.44}
                transform={`rotate(${idx * step})`}
              />
            ))}
          </g>
        );
      }
    }
  };

  return (
    <g opacity={emphasis}>
      {/* Soft luminous glow halo when active */}
      {isSelected && (
        <circle
          cx={0}
          cy={0}
          r={radius * 1.75}
          fill={color}
          fillOpacity={0.14}
        />
      )}

      {/* Core medallion */}
      <circle
        cx={0}
        cy={0}
        r={radius}
        fill={isSelected ? medallionSelectedFill : medallionFill}
        stroke={color}
        strokeWidth={isSelected ? 2.2 : 1.35}
      />

      {/* Slowly orbiting calibration ring on active theorist */}
      {isSelected && (
        <circle
          cx={0}
          cy={0}
          r={radius + 7}
          fill="none"
          stroke={selectedStroke}
          strokeOpacity={0.5}
          strokeWidth={1}
          strokeDasharray="6 8"
          className="animate-orbit-ring"
        />
      )}

      {/* Inner philosophical conceptual glyph */}
      <g fill="none" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        {renderGlyph()}
      </g>
    </g>
  );
}
