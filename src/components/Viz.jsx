import * as d3 from 'd3';
import { useEffect, useMemo, useRef, useState } from 'react';

import VIZ_JSON from '~/data/viz.json';

const vizOptions = [
  { value: 'state-def', label: 'Default' },
  { value: 'state-group', label: 'T2DM Status' },
  { value: 'state-age', label: 'Decade' },
  { value: 'state-site', label: 'Site' },
  { value: 'state-split', label: 'Splits' },
  { value: 'state-Clinical', label: 'Clinical' },
  { value: 'state-ECG', label: 'ECG' },
  { value: 'state-FLIO', label: 'FLIO' },
  { value: 'state-OCT', label: 'OCT' },
  { value: 'state-OCTA', label: 'OCTA' },
  { value: 'state-CFP', label: 'CFP' },
  { value: 'state-Fitness', label: 'Fitness' },
  { value: 'state-CGM', label: 'CGM' },
  { value: 'state-Env', label: 'Env' },
];

const XY_FORCE = 0.039;
const ALPHA_DECAY = 0.01;
const FORCE_COLLIDE = 0.25;

const FIXED_ORDER = {
  group: ['Healthy', 'Pre-T2DM', 'Non-insulin T2DM', 'Insulin T2DM'],
  split: ['train', 'val', 'test'],
};

// Sorted unique values per key (computed once, independent of size)
const getUniqueValues = (data) => {
  const sets = {};
  data.forEach((item) => {
    Object.keys(item).forEach((key) => {
      (sets[key] ??= new Set()).add(item[key]);
    });
  });
  const result = {};
  Object.keys(sets).forEach((key) => {
    result[key] = FIXED_ORDER[key] ?? Array.from(sets[key]).sort();
  });
  return result;
};

// x target per category value for the current width
const getTargetX = (uniqueValues, width) => {
  const adjustedWidth = width * 0.85;
  const result = {};
  Object.keys(uniqueValues).forEach((key) => {
    const values = uniqueValues[key];
    const l = values.length;
    result[key] = {};
    values.forEach((v, i) => {
      result[key][v] =
        (i * adjustedWidth) / l + adjustedWidth / (2 * l) - adjustedWidth / 2;
    });
  });
  return result;
};

const stateKey = (state) =>
  state === 'state-def' ? null : state.split('-')[1];

const VizComponent = () => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const wrapperRef = useRef(null);
  const simulationRef = useRef(null);
  const targetXRef = useRef({});
  const stateRef = useRef('state-def');

  const [dimensions, setDimensions] = useState({ width: 1424, height: 900 });
  const [selectedState, setSelectedState] = useState('state-def');

  const nodes = VIZ_JSON;
  const uniqueValues = useMemo(() => getUniqueValues(nodes), [nodes]);

  // Pre-bucket nodes by color so each frame does one fill() per color
  const colorBuckets = useMemo(() => {
    const color = d3.scaleOrdinal(d3.schemeTableau10);
    const buckets = new Map();
    nodes.forEach((d) => {
      const c = color(d.group);
      if (!buckets.has(c)) buckets.set(c, []);
      buckets.get(c).push(d);
    });
    return Array.from(buckets.entries());
  }, [nodes]);

  // Debounced resize
  useEffect(() => {
    let timeout;
    const handleResize = () => {
      if (!wrapperRef.current) return;
      const width = wrapperRef.current.clientWidth;
      const height = Math.max(
        480,
        Math.min(width * 0.7, window.innerHeight * 0.85),
      );
      setDimensions((prev) =>
        prev.width === width && prev.height === height
          ? prev
          : { width, height },
      );
    };
    const onResize = () => {
      clearTimeout(timeout);
      timeout = setTimeout(handleResize, 150);
    };

    handleResize();
    window.addEventListener('resize', onResize);
    return () => {
      clearTimeout(timeout);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // Build the simulation (rebuilt on resize)
  useEffect(() => {
    const { width, height } = dimensions;
    const canvas = canvasRef.current;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    const context = canvas.getContext('2d');
    const font = `${Math.max(14, width * 0.015)}px Arial`;

    // Top band reserved for the column labels
    const LABEL_AREA = 90;
    const PAD = 8;
    const plotHalfW = width / 2 - PAD;
    const plotHalfH = (height - LABEL_AREA) / 2 - PAD;
    const centerY = LABEL_AREA + (height - LABEL_AREA) / 2;
    let scale = 1;

    targetXRef.current = getTargetX(uniqueValues, width);

    const ticked = () => {
      // Zoom out so every column fits inside the canvas
      let maxX = 1;
      let maxY = 1;
      for (let i = 0; i < nodes.length; ++i) {
        const d = nodes[i];
        const ax = Math.abs(d.x) + d.age;
        const ay = Math.abs(d.y) + d.age;
        if (ax > maxX) maxX = ax;
        if (ay > maxY) maxY = ay;
      }
      const targetScale = Math.min(1, plotHalfW / maxX, plotHalfH / maxY);
      scale += (targetScale - scale) * 0.15;

      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, width, height);
      context.save();
      context.translate(width / 2, centerY);

      context.font = font;
      context.textAlign = 'center';
      context.textBaseline = 'bottom';

      const k = stateKey(stateRef.current);
      if (k) {
        // Single pass: running sum + count per category
        const sums = new Map();
        for (let i = 0; i < nodes.length; ++i) {
          const d = nodes[i];
          const s = sums.get(d[k]);
          if (s) {
            s.sum += d.x;
            s.count += 1;
          } else {
            sums.set(d[k], { sum: d.x, count: 1 });
          }
        }

        const top = -centerY;
        context.lineWidth = 5;
        context.setLineDash([15, 15]);
        context.beginPath();
        sums.forEach(({ sum, count }) => {
          const avg = (sum / count) * scale;
          context.moveTo(avg, height - centerY);
          context.lineTo(avg, top + LABEL_AREA + 10);
        });
        context.stroke();

        sums.forEach(({ sum, count }, mk) => {
          context.fillText(
            `${mk} (${count})`,
            (sum / count) * scale,
            top + LABEL_AREA - 15,
          );
        });
      } else {
        context.fillText(
          `(n = ${nodes.length})`,
          0,
          -centerY + LABEL_AREA - 15,
        );
      }

      context.scale(scale, scale);

      for (const [fill, bucket] of colorBuckets) {
        context.beginPath();
        for (let i = 0; i < bucket.length; ++i) {
          const d = bucket[i];
          const r = Math.max(0, d.age - 1);
          context.moveTo(d.x + r, d.y);
          context.arc(d.x, d.y, r, 0, 2 * Math.PI);
        }
        context.fillStyle = fill;
        context.fill();
      }

      context.restore();
    };

    const simulation = d3
      .forceSimulation(nodes)
      .alphaTarget(0.003)
      .alphaDecay(ALPHA_DECAY)
      .force('y', d3.forceY(0).strength(XY_FORCE))
      .force(
        'collide',
        d3
          .forceCollide()
          .radius((d) => d.age + 1)
          .iterations(3)
          .strength(FORCE_COLLIDE),
      )
      .on('tick', ticked);

    const k = stateKey(stateRef.current);
    simulation.force(
      'x',
      d3
        .forceX((d) => (k ? targetXRef.current[k][d[k]] : 0))
        .strength(XY_FORCE),
    );

    simulationRef.current = simulation;

    // Pause while scrolled off-screen
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (simulation.alpha() >= simulation.alphaMin()) simulation.restart();
      } else {
        simulation.stop();
      }
    });
    observer.observe(canvas);

    return () => {
      observer.disconnect();
      simulation.stop();
      simulation.on('tick', null);
      simulationRef.current = null;
    };
  }, [dimensions, nodes, uniqueValues, colorBuckets]);

  // Re-target when the selected view changes
  useEffect(() => {
    stateRef.current = selectedState;
    const simulation = simulationRef.current;
    if (!simulation) return;

    const k = stateKey(selectedState);
    simulation.force(
      'x',
      d3
        .forceX((d) => (k ? targetXRef.current[k][d[k]] : 0))
        .strength(XY_FORCE),
    );
    simulation.alpha(1).restart();
  }, [selectedState]);

  return (
    <div
      ref={containerRef}
      className='mx-auto flex max-w-screen-2xl flex-col items-center'
    >
      <ul className='w-full items-center divide-x rounded-lg border border-gray-200 bg-white py-1 px-2 text-sm font-medium text-gray-900 sm:flex'>
        {vizOptions.map((option) => (
          <li className='w-full' key={option.value}>
            <div className='flex items-center pl-2'>
              <input
                id={option.value}
                type='radio'
                checked={selectedState === option.value}
                onChange={() => setSelectedState(option.value)}
                name='state'
                className='h-4 w-4 border-gray-300 bg-gray-100 text-blue-600 focus:ring-2 focus:ring-blue-500'
              />
              <label
                htmlFor={option.value}
                className='w-max py-3 pr-2 pl-2 text-sm font-medium text-gray-900'
              >
                {option.label}
              </label>
            </div>
          </li>
        ))}
      </ul>

      <div ref={wrapperRef} className='mt-4 w-full'>
        <canvas ref={canvasRef} id='viz' className='block' />
      </div>
    </div>
  );
};

export default VizComponent;
