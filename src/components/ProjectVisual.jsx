const GRAPH_NODES = [
  { x: 160, y: 140, r: 12, label: 'TPNE' },
  { x: 62, y: 58, r: 6.5, label: 'XGB' },
  { x: 258, y: 62, r: 6.5, label: 'HGB' },
  { x: 52, y: 222, r: 6.5, label: 'ET' },
  { x: 262, y: 218, r: 6.5, label: 'SSL' },
];

const GRAPH_EDGES = [
  [160, 140, 62, 58],
  [160, 140, 258, 62],
  [160, 140, 52, 222],
  [160, 140, 262, 218],
  [52, 222, 262, 218],
  [62, 58, 258, 62],
];

export function GraphVisual() {
  return (
    <svg className="graph-visual" viewBox="0 0 320 290" role="presentation" aria-hidden="true">
      <g className="graph-visual__edges">
        {GRAPH_EDGES.map(([x1, y1, x2, y2]) => (
          <line key={`${x1}-${y1}-${x2}-${y2}`} x1={x1} y1={y1} x2={x2} y2={y2} />
        ))}
      </g>

      <g className="graph-visual__labels">
        <text x="160" y="282" textAnchor="middle">
          multi-round adversarial graph
        </text>
      </g>

      {GRAPH_NODES.map((node, index) => (
        <g key={node.label} className="graph-node">
          <circle
            className="graph-node__halo"
            cx={node.x}
            cy={node.y}
            r={node.r + 8}
            style={{ animationDelay: `${index * 0.45}s` }}
          />
          <circle
            className="graph-node__ring"
            cx={node.x}
            cy={node.y}
            r={node.r}
            fill="#fbf9f1"
            stroke="#0d0d0f"
            strokeWidth="3"
          />
          <circle cx={node.x} cy={node.y} r={Math.max(node.r / 3, 3)} fill="#0d0d0f" />
          <text
            x={node.x}
            y={node.y + node.r + 16}
            textAnchor="middle"
            className="graph-node__label"
          >
            {node.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function RadarVisual() {
  return (
    <div className="radar-wrap" aria-hidden="true">
      <div className="radar">
        <span className="radar__axis radar__axis--x" />
        <span className="radar__axis radar__axis--y" />
        <span className="radar__sweep" />
        <span className="radar__dot radar__dot--one" />
        <span className="radar__dot radar__dot--two" />
        <span className="radar__dot radar__dot--three" />
        <span className="radar__dot radar__dot--four" />
        <span className="radar__center" />
      </div>

      <div className="radar__readout">
        <span>
          22/tcp <b>OPEN</b>
        </span>
        <span>
          80/tcp <b>OPEN</b>
        </span>
        <span>
          443/tcp <b>TLS</b>
        </span>
      </div>
    </div>
  );
}

export default function ProjectVisual({ type }) {
  return type === 'radar' ? <RadarVisual /> : <GraphVisual />;
}
