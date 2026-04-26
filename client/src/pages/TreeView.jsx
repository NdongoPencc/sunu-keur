import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ZoomIn, ZoomOut, User } from 'lucide-react';

// ─── Constantes visuelles ────────────────────────────────────────────────────
const R = 28;          // rayon nœud
const COL_W = 90;      // largeur colonne par enfant
const ROW_H = 160;     // hauteur entre générations
const SPOUSE_GAP = 80; // espace entre épouses

const LINK_COLOR = {
  parent: '#16a34a', grand_parent: '#15803d',
  mariage: '#dc2626', alliance_matrimoniale: '#f97316',
  frere: '#3b82f6', soeur: '#3b82f6',
  disciple: '#d97706', maitre: '#b45309',
  ami_spirituel: '#0891b2', lien_familial: '#9ca3af',
};
const LINK_LABEL = {
  parent: 'Parent', grand_parent: 'Grand-parent',
  mariage: 'Mariage', alliance_matrimoniale: 'Alliance',
  frere: 'Frère', soeur: 'Sœur',
  disciple: 'Disciple', maitre: 'Maître',
  ami_spirituel: 'Ami spirituel', lien_familial: 'Lien familial',
};

// ─── Algorithme de layout ────────────────────────────────────────────────────
// Retourne { id → {x, y} } pour tous les nœuds d'une famille
function computeLayout(nodes, links) {
  const byId = Object.fromEntries(nodes.map(n => [n.id, n]));

  // Construire enfants (liens parent uniquement)
  const childrenOf = {};
  const parentsOf = {};
  const spousesOf = {};
  nodes.forEach(n => { childrenOf[n.id] = []; parentsOf[n.id] = []; spousesOf[n.id] = []; });

  links.forEach(l => {
    const { source: s, target: t, type } = l;
    if (!byId[s] || !byId[t]) return;
    if (type === 'parent' || type === 'grand_parent') {
      if (!childrenOf[s].includes(t)) childrenOf[s].push(t);
      if (!parentsOf[t].includes(s)) parentsOf[t].push(s);
    }
    if (type === 'mariage' || type === 'alliance_matrimoniale') {
      if (!spousesOf[s].includes(t)) spousesOf[s].push(t);
      if (!spousesOf[t].includes(s)) spousesOf[t].push(s);
    }
  });

  // Racines = nœuds sans parent dans cet ensemble
  const roots = nodes.filter(n => parentsOf[n.id].length === 0).map(n => n.id);

  const pos = {};
  let xCursor = 0;

  // Calcule la largeur minimale d'un sous-arbre
  function subtreeWidth(id, visited = new Set()) {
    if (visited.has(id)) return COL_W;
    visited.add(id);
    const children = childrenOf[id] || [];
    if (!children.length) return COL_W;
    return children.reduce((sum, cid) => sum + subtreeWidth(cid, visited), 0);
  }

  function place(id, depth, visited = new Set()) {
    if (visited.has(id) || pos[id]) return;
    visited.add(id);

    const children = (childrenOf[id] || []).filter(cid => !pos[cid]);
    const spouses = (spousesOf[id] || []).filter(sid => !pos[sid] && byId[sid]);

    if (!children.length && !spouses.length) {
      pos[id] = { x: xCursor * COL_W, y: depth * ROW_H };
      xCursor++;
      return;
    }

    // Placer les épouses à côté (même ligne, à droite)
    const spousePositions = [];
    spouses.forEach((sid, si) => {
      if (!pos[sid]) {
        spousePositions.push({ id: sid, offsetX: (si + 1) * SPOUSE_GAP });
      }
    });

    // Placer les enfants en dessous
    const startX = xCursor;
    if (children.length) {
      children.forEach(cid => place(cid, depth + 1, visited));
      const endX = xCursor - 1;
      pos[id] = { x: ((startX + endX) / 2) * COL_W, y: depth * ROW_H };
    } else {
      pos[id] = { x: xCursor * COL_W, y: depth * ROW_H };
      xCursor++;
    }

    // Positionner les épouses par rapport au père
    spousePositions.forEach(sp => {
      pos[sp.id] = { x: pos[id].x + sp.offsetX, y: pos[id].y };
    });
  }

  roots.forEach(rid => { place(rid, 0); xCursor += 1; });
  nodes.forEach(n => { if (!pos[n.id]) { pos[n.id] = { x: xCursor * COL_W, y: 0 }; xCursor++; } });

  return pos;
}

// ─── Composant nœud ──────────────────────────────────────────────────────────
function Node({ node, x, y, onClick }) {
  const isHistoric = node.isHistoricalFigure;
  return (
    <g transform={`translate(${x},${y})`} style={{ cursor: 'pointer' }} onClick={onClick}>
      <circle r={R + 2} fill="rgba(0,0,0,0.06)" cx={1} cy={2} />
      <circle r={R} fill="white"
        stroke={isHistoric ? '#b45309' : '#16a34a'} strokeWidth={2.5} />
      {node.photo
        ? <image href={node.photo} x={-R + 4} y={-R + 4} width={(R - 4) * 2} height={(R - 4) * 2} style={{ clipPath: 'circle()' }} />
        : <text textAnchor="middle" dominantBaseline="middle" fontSize={20} style={{ userSelect: 'none' }}>👤</text>
      }
      {/* Nom */}
      <text y={R + 14} textAnchor="middle" fontSize={10} fontWeight="700" fill="#1B4332">
        {node.name?.length > 16 ? node.name.slice(0, 15) + '…' : node.name}
      </text>
      {node.nickname && (
        <text y={R + 25} textAnchor="middle" fontSize={8} fill="#6b7280" fontStyle="italic">
          «{node.nickname.length > 18 ? node.nickname.slice(0, 17) + '…' : node.nickname}»
        </text>
      )}
      {node.birthYear && (
        <text y={R + (node.nickname ? 35 : 25)} textAnchor="middle" fontSize={8} fill="#9ca3af">
          {node.birthYear}{node.deathYear ? `–${node.deathYear}` : ''}
        </text>
      )}
    </g>
  );
}

// ─── Composant arbre SVG ─────────────────────────────────────────────────────
function FamilyTree({ nodes, links }) {
  const navigate = useNavigate();
  const svgRef = useRef(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 40, y: 40 });
  const [drag, setDrag] = useState(null);
  const [tooltip, setTooltip] = useState(null);

  const pos = computeLayout(nodes, links);
  const byId = Object.fromEntries(nodes.map(n => [n.id, n]));

  // Centrer horizontalement au chargement
  useEffect(() => {
    const xs = Object.values(pos).map(p => p.x);
    if (!xs.length) return;
    const svgW = svgRef.current?.clientWidth || 800;
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const treeW = maxX - minX + COL_W;
    const scale = Math.min(1, (svgW - 80) / treeW);
    setZoom(scale);
    setPan({ x: (svgW - treeW * scale) / 2 - minX * scale, y: 40 });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nodes.length]);

  const onMouseDown = e => { if (e.target.closest('[data-node]')) return; setDrag({ ox: e.clientX - pan.x, oy: e.clientY - pan.y }); };
  const onMouseMove = e => { if (!drag) return; setPan({ x: e.clientX - drag.ox, y: e.clientY - drag.oy }); };
  const onMouseUp = () => setDrag(null);
  const onWheel = e => { e.preventDefault(); setZoom(z => Math.min(3, Math.max(0.2, +(z - e.deltaY * 0.001).toFixed(3)))); };

  return (
    <div className="relative flex-1 overflow-hidden rounded-xl border border-gray-200 bg-white">
      {/* Zoom */}
      <div className="absolute top-3 right-3 z-10 flex items-center gap-1 bg-white rounded-lg shadow border border-gray-100 px-2 py-1">
        <button onClick={() => setZoom(z => Math.min(3, +(z + 0.1).toFixed(1)))} className="p-1 hover:bg-gray-100 rounded"><ZoomIn className="w-4 h-4" /></button>
        <span className="text-xs text-gray-500 w-10 text-center">{Math.round(zoom * 100)}%</span>
        <button onClick={() => setZoom(z => Math.max(0.2, +(z - 0.1).toFixed(1)))} className="p-1 hover:bg-gray-100 rounded"><ZoomOut className="w-4 h-4" /></button>
      </div>

      <svg ref={svgRef} className="w-full h-full"
        style={{ cursor: drag ? 'grabbing' : 'grab' }}
        onMouseDown={onMouseDown} onMouseMove={onMouseMove}
        onMouseUp={onMouseUp} onMouseLeave={onMouseUp} onWheel={onWheel}>
        <g transform={`translate(${pan.x},${pan.y}) scale(${zoom})`}>

          {/* ── Liens ── */}
          {links.map((l, i) => {
            const sp = pos[l.source];
            const tp = pos[l.target];
            if (!sp || !tp) return null;
            const color = LINK_COLOR[l.type] || '#9ca3af';
            const label = LINK_LABEL[l.type] || l.type;
            const isVertical = l.type === 'parent' || l.type === 'grand_parent';

            // Lien vertical : courbe bezier du bas du parent vers le haut de l'enfant
            const x1 = sp.x, y1 = sp.y;
            const x2 = tp.x, y2 = tp.y;
            const d = isVertical
              ? `M ${x1} ${y1 + R} C ${x1} ${(y1 + y2) / 2}, ${x2} ${(y1 + y2) / 2}, ${x2} ${y2 - R}`
              : `M ${x1 + (x2 > x1 ? R : -R)} ${y1} L ${x2 + (x2 > x1 ? -R : R)} ${y2}`;

            return (
              <g key={i}>
                <path d={d} fill="none" stroke={color} strokeWidth={1.8} strokeOpacity={0.7} />
                <path d={d} fill="none" stroke="transparent" strokeWidth={14}
                  onMouseEnter={e => setTooltip({ label, color, x: e.clientX, y: e.clientY })}
                  onMouseMove={e => setTooltip(v => ({ ...v, x: e.clientX, y: e.clientY }))}
                  onMouseLeave={() => setTooltip(null)} />
              </g>
            );
          })}

          {/* ── Nœuds ── */}
          {nodes.map(n => {
            const p = pos[n.id];
            if (!p) return null;
            return (
              <g key={n.id} data-node="1">
                <Node node={n} x={p.x} y={p.y} onClick={() => navigate(`/person/${n.id}`)} />
              </g>
            );
          })}
        </g>
      </svg>

      {tooltip && (
        <div className="fixed z-50 px-2 py-1 rounded text-xs text-white pointer-events-none shadow"
          style={{ left: tooltip.x + 12, top: tooltip.y - 28, backgroundColor: tooltip.color }}>
          {tooltip.label}
        </div>
      )}

      <div className="absolute bottom-3 left-3 text-xs text-gray-400">
        Glisser · Molette pour zoomer · Clic = profil
      </div>
    </div>
  );
}

// ─── Page principale ──────────────────────────────────────────────────────────
const LEGEND = [
  ['Parent/Enfant', '#16a34a'], ['Mariage', '#dc2626'],
  ['Alliance', '#f97316'], ['Fratrie', '#3b82f6'], ['Disciple/Maître', '#d97706'],
];

export default function TreeView() {
  const [allNodes, setAllNodes] = useState([]);
  const [allLinks, setAllLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeFamily, setActiveFamily] = useState(null);

  useEffect(() => {
    axios.get('/api/relationships/tree')
      .then(({ data }) => {
        setAllNodes(data.nodes);
        setAllLinks(data.links);
        const fams = [...new Set(data.nodes.map(n => n.familyGroup).filter(Boolean))].sort();
        if (fams.length) setActiveFamily(fams[0]);
      })
      .catch(() => setError("Impossible de charger l'arbre."))
      .finally(() => setLoading(false));
  }, []);

  const families = [...new Set(allNodes.map(n => n.familyGroup).filter(Boolean))].sort();

  // Nœuds + liens de la famille active
  // On inclut aussi les épouses/époux d'autres familles liés par mariage
  const familyNodeIds = new Set(allNodes.filter(n => n.familyGroup === activeFamily).map(n => n.id));

  // Ajouter les époux/épouses d'autres familles qui ont un lien mariage avec cette famille
  allLinks.forEach(l => {
    if (l.type === 'mariage' || l.type === 'alliance_matrimoniale') {
      if (familyNodeIds.has(l.source) && !familyNodeIds.has(l.target)) familyNodeIds.add(l.target);
      if (familyNodeIds.has(l.target) && !familyNodeIds.has(l.source)) familyNodeIds.add(l.source);
    }
  });

  const visibleNodes = allNodes.filter(n => familyNodeIds.has(n.id));
  const visibleLinks = allLinks.filter(l => familyNodeIds.has(l.source) && familyNodeIds.has(l.target));

  return (
    <div className="flex flex-col px-4 py-4 gap-3" style={{ height: 'calc(100vh - 64px)' }}>

      <div className="flex items-center gap-2 shrink-0">
        <h1 className="text-xl font-bold text-primary-800">Arbre Généalogique</h1>
        <div className="flex flex-wrap gap-x-4 gap-y-1 ml-auto text-xs text-gray-500">
          {LEGEND.map(([label, color]) => (
            <span key={label} className="flex items-center gap-1.5">
              <span className="w-5 h-0.5 rounded inline-block" style={{ backgroundColor: color }} />
              {label}
            </span>
          ))}
        </div>
      </div>

      {/* Onglets familles */}
      {!loading && !error && (
        <div className="flex gap-2 flex-wrap shrink-0">
          {families.map(fam => (
            <button key={fam} onClick={() => setActiveFamily(fam)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                activeFamily === fam
                  ? 'bg-primary-700 text-white border-primary-700'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-primary-400 hover:text-primary-700'
              }`}>
              {fam}
              <span className={`ml-1.5 text-xs ${activeFamily === fam ? 'text-primary-200' : 'text-gray-400'}`}>
                ({allNodes.filter(n => n.familyGroup === fam).length})
              </span>
            </button>
          ))}
        </div>
      )}

      {loading && (
        <div className="flex-1 flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
        </div>
      )}
      {error && <div className="flex-1 flex items-center justify-center text-red-500 text-sm">{error}</div>}

      {!loading && !error && activeFamily && (
        <FamilyTree key={activeFamily} nodes={visibleNodes} links={visibleLinks} />
      )}
    </div>
  );
}
