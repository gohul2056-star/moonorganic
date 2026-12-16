import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { BottleShape } from '../../types';

interface ProductVisualProps {
  shape: BottleShape;
  accentColor?: string;
  name: string;
  className?: string;
}

/**
 * Studio-lit 3D-shaded editorial product mockup matching the VELVETY reference aesthetic.
 */
export const ProductVisual: React.FC<ProductVisualProps> = ({
  shape,
  accentColor = '#3B5E3C',
  name,
  className = 'w-full h-full',
}) => {
  const gradId = `grad-${shape}-${accentColor.replace('#', '')}`;
  const shadowId = `shadow-${shape}`;

  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      <svg
        viewBox="0 0 200 220"
        className="w-4/5 h-4/5 drop-shadow-[0_14px_18px_rgba(38,60,43,0.18)] transition-transform duration-500 group-hover:scale-105 group-hover:-translate-y-1"
        aria-label={name}
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={accentColor} stopOpacity="0.95" />
            <stop offset="28%" stopColor="#6B8E67" stopOpacity="0.92" />
            <stop offset="65%" stopColor={accentColor} />
            <stop offset="100%" stopColor="#1D2E20" />
          </linearGradient>
          <radialGradient id={shadowId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#263C2B" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#263C2B" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ground shadow */}
        <ellipse cx="100" cy="198" rx="46" ry="9" fill={`url(#${shadowId})`} />

        {shape === 'pump' && (
          <g>
            {/* Pump nozzle */}
            <path d="M95 26 H125 V32 H103 V44 H95 Z" fill="#2A332A" />
            <rect x="88" y="44" width="24" height="10" rx="2" fill="#D4D7D0" />
            <rect x="86" y="54" width="28" height="8" rx="2" fill="#30382F" />
            {/* Bottle body */}
            <rect x="66" y="62" width="68" height="130" rx="14" fill={`url(#${gradId})`} />
            {/* Highlight */}
            <rect x="74" y="70" width="8" height="114" rx="4" fill="#FFFFFF" fillOpacity="0.14" />
            {/* Minimal label */}
            <rect x="76" y="96" width="48" height="60" rx="2" fill="#F6F7EF" fillOpacity="0.9" />
            <text x="100" y="118" textAnchor="middle" fontSize="6.5" fontFamily="serif" fill="#263C2B" letterSpacing="1.2">
              MOON
            </text>
            <text x="100" y="128" textAnchor="middle" fontSize="5" fontFamily="sans-serif" fill="#626C60" letterSpacing="1">
              ORGANIC
            </text>
            <line x1="86" y1="136" x2="114" y2="136" stroke="#91A68F" strokeWidth="0.8" />
          </g>
        )}

        {shape === 'jar' && (
          <g>
            {/* Silver/Brushed Cap */}
            <rect x="52" y="76" width="96" height="22" rx="4" fill="#D8DDD5" />
            <rect x="52" y="76" width="96" height="6" rx="2" fill="#ECEFE9" />
            {/* Jar Body */}
            <rect x="48" y="98" width="104" height="88" rx="16" fill={`url(#${gradId})`} />
            <rect x="56" y="106" width="10" height="72" rx="5" fill="#FFFFFF" fillOpacity="0.14" />
            <rect x="68" y="122" width="64" height="40" rx="2" fill="#F6F7EF" fillOpacity="0.92" />
            <text x="100" y="139" textAnchor="middle" fontSize="7" fontFamily="serif" fill="#263C2B" letterSpacing="1.4">
              MOON
            </text>
            <text x="100" y="149" textAnchor="middle" fontSize="5" fontFamily="sans-serif" fill="#626C60" letterSpacing="1">
              ORGANIC
            </text>
          </g>
        )}

        {shape === 'dropper' && (
          <g>
            {/* Dropper bulb */}
            <path d="M92 28 C92 20 108 20 108 28 L108 46 H92 Z" fill="#262C26" />
            <rect x="86" y="46" width="28" height="12" rx="2" fill="#D4D7D0" />
            {/* Shoulder */}
            <path d="M86 58 L64 78 V186 C64 192 70 194 74 194 H126 C130 194 136 192 136 186 V78 L114 58 Z" fill={`url(#${gradId})`} />
            <rect x="72" y="84" width="7" height="100" rx="3.5" fill="#FFFFFF" fillOpacity="0.16" />
            <rect x="76" y="106" width="48" height="58" rx="2" fill="#F6F7EF" fillOpacity="0.92" />
            <text x="100" y="129" textAnchor="middle" fontSize="6.5" fontFamily="serif" fill="#263C2B" letterSpacing="1.2">
              MOON
            </text>
            <text x="100" y="139" textAnchor="middle" fontSize="5" fontFamily="sans-serif" fill="#626C60" letterSpacing="1">
              ELIXIR
            </text>
          </g>
        )}

        {shape === 'tube' && (
          <g>
            {/* Tube body */}
            <path d="M68 42 H132 L120 166 H80 Z" fill={`url(#${gradId})`} />
            <rect x="68" y="36" width="64" height="8" rx="1" fill="#2F4A30" />
            <rect x="84" y="166" width="32" height="22" rx="3" fill="#D8DDD5" />
            <rect x="78" y="72" width="6" height="80" rx="3" fill="#FFFFFF" fillOpacity="0.14" />
            <text x="100" y="104" textAnchor="middle" fontSize="7" fontFamily="serif" fill="#F6F7EF" letterSpacing="1.4">
              MOON
            </text>
            <text x="100" y="114" textAnchor="middle" fontSize="4.8" fontFamily="sans-serif" fill="#DCE8D4" letterSpacing="1">
              ORGANIC
            </text>
          </g>
        )}

        {shape === 'spray' && (
          <g>
            <rect x="90" y="34" width="20" height="22" rx="3" fill="#2A332A" />
            <rect x="86" y="56" width="28" height="8" rx="2" fill="#D4D7D0" />
            <rect x="70" y="64" width="60" height="126" rx="12" fill={`url(#${gradId})`} />
            <rect x="78" y="72" width="7" height="110" rx="3.5" fill="#FFFFFF" fillOpacity="0.16" />
            <rect x="78" y="96" width="44" height="58" rx="2" fill="#F6F7EF" fillOpacity="0.92" />
            <text x="100" y="118" textAnchor="middle" fontSize="6.5" fontFamily="serif" fill="#263C2B" letterSpacing="1.2">
              MOON
            </text>
            <text x="100" y="128" textAnchor="middle" fontSize="4.8" fontFamily="sans-serif" fill="#626C60" letterSpacing="1">
              HYDRO-MIST
            </text>
          </g>
        )}

        {shape === 'soap' && (
          <g>
            {/* 3D Soap Bar */}
            <rect x="46" y="74" width="108" height="96" rx="14" fill={`url(#${gradId})`} />
            <rect x="54" y="82" width="92" height="80" rx="10" fill="none" stroke="#DCE8D4" strokeOpacity="0.35" strokeWidth="1.5" />
            {/* Kraft paper belly band */}
            <rect x="46" y="102" width="108" height="40" fill="#F6F7EF" fillOpacity="0.94" />
            <text x="100" y="120" textAnchor="middle" fontSize="8" fontFamily="serif" fill="#263C2B" letterSpacing="1.5">
              MOON ORGANIC
            </text>
            <text x="100" y="131" textAnchor="middle" fontSize="5" fontFamily="sans-serif" fill="#626C60" letterSpacing="1">
              HANDMADE BAR
            </text>
          </g>
        )}

        {shape === 'pouch' && (
          <g>
            <path d="M58 50 H142 L150 184 C150 189 146 192 140 192 H60 C54 192 50 189 50 184 Z" fill={`url(#${gradId})`} />
            <line x1="60" y1="64" x2="140" y2="64" stroke="#DCE8D4" strokeOpacity="0.4" strokeWidth="1.5" />
            <rect x="66" y="86" width="68" height="72" rx="2" fill="#F6F7EF" fillOpacity="0.94" />
            <text x="100" y="114" textAnchor="middle" fontSize="7.5" fontFamily="serif" fill="#263C2B" letterSpacing="1.3">
              MOON
            </text>
            <text x="100" y="126" textAnchor="middle" fontSize="5" fontFamily="sans-serif" fill="#626C60" letterSpacing="1">
              PURE HERBAL
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};

interface ThreeProductCanvasProps {
  accentColor?: string;
  shape?: BottleShape;
  heightClass?: string;
}

/**
 * Interactive Three.js 3D product showcase with realistic studio lighting,
 * gentle floating animation, and drag-to-rotate interaction.
 */
export const ThreeProductCanvas: React.FC<ThreeProductCanvasProps> = ({
  accentColor = '#3B5E3C',
  shape = 'dropper',
  heightClass = 'h-[360px] md:h-[440px]',
}) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      36,
      container.clientWidth / (container.clientHeight || 1),
      0.1,
      100
    );
    camera.position.set(0, 0.4, 5.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.1);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff9ee, 2.2);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xdce8d4, 1.3);
    rimLight.position.set(-4, 2, -3);
    scene.add(rimLight);

    // Product Group
    const group = new THREE.Group();
    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(accentColor),
      roughness: 0.22,
      metalness: 0.08,
      clearcoat: 0.65,
      clearcoatRoughness: 0.15,
    });

    const capMat = new THREE.MeshStandardMaterial({
      color: 0xd8ddd5,
      roughness: 0.28,
      metalness: 0.55,
    });

    const labelMat = new THREE.MeshStandardMaterial({
      color: 0xf6f7ef,
      roughness: 0.75,
    });

    if (shape === 'jar') {
      const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.92, 1.15, 48), bodyMat);
      jar.position.y = -0.2;
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.96, 0.96, 0.32, 48), capMat);
      cap.position.y = 0.54;
      const label = new THREE.Mesh(
        new THREE.CylinderGeometry(0.96, 0.95, 0.55, 48, 1, true, -Math.PI * 0.35, Math.PI * 0.7),
        labelMat
      );
      label.position.y = -0.2;
      group.add(jar, cap, label);
    } else if (shape === 'soap') {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.0, 0.55), bodyMat);
      const band = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.42, 0.58), labelMat);
      group.add(bar, band);
    } else {
      // Bottle / Dropper / Pump
      const bottle = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.7, 1.85, 48), bodyMat);
      bottle.position.y = -0.25;
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.25, 32), capMat);
      collar.position.y = 0.8;
      const top = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.42, 32), new THREE.MeshStandardMaterial({ color: 0x263c2b, roughness: 0.4 }));
      top.position.y = 1.12;
      const label = new THREE.Mesh(
        new THREE.CylinderGeometry(0.69, 0.7, 0.95, 48, 1, true, -Math.PI * 0.4, Math.PI * 0.8),
        labelMat
      );
      label.position.y = -0.22;
      group.add(bottle, collar, top, label);
    }

    // Subtle botanical ring accent
    const ringGeo = new THREE.TorusGeometry(1.45, 0.012, 16, 80);
    const ringMat = new THREE.MeshStandardMaterial({ color: 0x91a68f, roughness: 0.5 });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2.4;
    ring.rotation.y = 0.2;
    scene.add(ring);

    scene.add(group);

    let isDragging = false;
    let prevX = 0;
    let targetRotY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const delta = e.clientX - prevX;
      targetRotY += delta * 0.012;
      prevX = e.clientX;
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      if (!isDragging) {
        targetRotY += 0.005;
      }
      group.rotation.y += (targetRotY - group.rotation.y) * 0.08;
      group.position.y = Math.sin(t * 1.4) * 0.08;
      ring.rotation.z = t * 0.15;
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / (container.clientHeight || 1);
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.dispose();
      if (container.contains(dom)) container.removeChild(dom);
    };
  }, [accentColor, shape]);

  return (
    <div
      ref={mountRef}
      className={`w-full ${heightClass} cursor-grab active:cursor-grabbing relative`}
      title="Drag to rotate 3D product"
    />
  );
};
