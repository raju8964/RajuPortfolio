import React, { useEffect, useRef, useState, useMemo } from 'react';
import { Canvas, extend, useFrame, useThree } from '@react-three/fiber';
import { Physics, RigidBody, useRopeJoint, useSphericalJoint, CuboidCollider, BallCollider } from '@react-three/rapier';
import { MeshLineGeometry, MeshLineMaterial } from 'meshline';
import * as THREE from 'three';

extend({ MeshLineGeometry, MeshLineMaterial });

// Generate high-resolution front and back textures for the ID card
function generateCardTextures(profileImg) {
  const width = 1024;
  const height = 1536;

  // --- Front Texture ---
  const frontCanvas = document.createElement('canvas');
  frontCanvas.width = width;
  frontCanvas.height = height;
  const ctxF = frontCanvas.getContext('2d');

  // Base Card Background
  ctxF.fillStyle = '#0d1117';
  ctxF.fillRect(0, 0, width, height);

  // Outer Border & Inner Card Container
  ctxF.lineWidth = 16;
  ctxF.strokeStyle = '#30363d';
  ctxF.strokeRect(10, 10, width - 20, height - 20);

  ctxF.fillStyle = '#161b22';
  ctxF.beginPath();
  ctxF.roundRect(30, 30, width - 60, height - 60, 24);
  ctxF.fill();

  // Top Header Banner
  const headerGrad = ctxF.createLinearGradient(0, 30, width, 220);
  headerGrad.addColorStop(0, '#161b22');
  headerGrad.addColorStop(0.5, '#1c2128');
  headerGrad.addColorStop(1, '#161b22');
  ctxF.fillStyle = headerGrad;
  ctxF.beginPath();
  ctxF.roundRect(30, 30, width - 60, 210, [24, 24, 0, 0]);
  ctxF.fill();

  // Accent Line under header
  ctxF.fillStyle = '#58a6ff';
  ctxF.fillRect(30, 240, width - 60, 8);

  // Lanyard hole cutout representation
  ctxF.fillStyle = '#0d1117';
  ctxF.beginPath();
  ctxF.arc(width / 2, 85, 30, 0, Math.PI * 2);
  ctxF.fill();
  ctxF.strokeStyle = '#30363d';
  ctxF.lineWidth = 6;
  ctxF.stroke();

  // Header Title
  ctxF.fillStyle = '#ffffff';
  ctxF.font = 'bold 42px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctxF.textAlign = 'center';
  ctxF.fillText('RAJU.ANDROID', width / 2, 175);

  // Green Online Dot next to title
  ctxF.fillStyle = '#39d353';
  ctxF.beginPath();
  ctxF.arc(width / 2 - 180, 160, 12, 0, Math.PI * 2);
  ctxF.fill();

  // Profile Picture Frame
  const px = width / 2, py = 490, pr = 185;
  ctxF.save();
  ctxF.beginPath();
  ctxF.arc(px, py, pr, 0, Math.PI * 2);
  ctxF.closePath();
  ctxF.clip();

  if (profileImg && profileImg.complete && profileImg.naturalWidth > 0) {
    ctxF.drawImage(profileImg, px - pr, py - pr, pr * 2, pr * 2);
  } else {
    ctxF.fillStyle = '#21262d';
    ctxF.fillRect(px - pr, py - pr, pr * 2, pr * 2);
    ctxF.fillStyle = '#58a6ff';
    ctxF.font = 'bold 120px sans-serif';
    ctxF.fillText('RM', px, py + 40);
  }
  ctxF.restore();

  // Profile Ring Border
  ctxF.beginPath();
  ctxF.arc(px, py, pr + 4, 0, Math.PI * 2);
  ctxF.lineWidth = 12;
  ctxF.strokeStyle = '#58a6ff';
  ctxF.stroke();

  // Name
  ctxF.fillStyle = '#ffffff';
  ctxF.font = 'bold 60px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctxF.textAlign = 'center';
  ctxF.fillText('RAJU MANJHI', width / 2, 765);

  // Role
  ctxF.fillStyle = '#58a6ff';
  ctxF.font = 'bold 38px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctxF.fillText('Senior Android Engineer', width / 2, 835);

  // Experience & Location
  ctxF.fillStyle = '#8b949e';
  ctxF.font = '500 30px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctxF.fillText('6+ Years Exp • Chandigarh, India', width / 2, 890);

  // Status Badge Pill
  const pillW = 480, pillH = 74, pillX = width / 2 - pillW / 2, pillY = 955;
  ctxF.fillStyle = 'rgba(57, 211, 83, 0.12)';
  ctxF.strokeStyle = 'rgba(57, 211, 83, 0.5)';
  ctxF.lineWidth = 3;
  ctxF.beginPath();
  ctxF.roundRect(pillX, pillY, pillW, pillH, 37);
  ctxF.fill();
  ctxF.stroke();

  // Status Dot inside Pill
  ctxF.fillStyle = '#39d353';
  ctxF.beginPath();
  ctxF.arc(pillX + 48, pillY + 37, 12, 0, Math.PI * 2);
  ctxF.fill();

  ctxF.fillStyle = '#39d353';
  ctxF.font = 'bold 28px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctxF.textAlign = 'left';
  ctxF.fillText('OPEN TO FULL-TIME ROLES', pillX + 78, pillY + 47);

  // Divider Line
  ctxF.fillStyle = '#30363d';
  ctxF.fillRect(80, 1090, width - 160, 4);

  // Highlights / Core Stack
  ctxF.textAlign = 'center';
  ctxF.fillStyle = '#e6edf3';
  ctxF.font = 'bold 28px sans-serif';
  ctxF.fillText('KOTLIN • JAVA • TV & IOT • BLE', width / 2, 1160);

  ctxF.fillStyle = '#8b949e';
  ctxF.font = '500 24px sans-serif';
  ctxF.fillText('HP Sprocket • Streamefy • Yarru Games', width / 2, 1215);

  // Barcode Section
  ctxF.fillStyle = '#ffffff';
  ctxF.fillRect(140, 1310, width - 280, 80);
  ctxF.fillStyle = '#000000';
  let bX = 160;
  while (bX < width - 170) {
    const w = (bX % 7 === 0 || bX % 13 === 0) ? 7 : 3;
    ctxF.fillRect(bX, 1315, w, 70);
    bX += w + Math.floor((bX % 5) + 3);
  }

  ctxF.fillStyle = '#8b949e';
  ctxF.font = 'bold 24px monospace';
  ctxF.fillText('ID: RM-8964-ANDROID-SR • VERIFIED', width / 2, 1435);

  const frontTexture = new THREE.CanvasTexture(frontCanvas);
  frontTexture.anisotropy = 16;
  frontTexture.colorSpace = THREE.SRGBColorSpace;

  // --- Back Texture ---
  const backCanvas = document.createElement('canvas');
  backCanvas.width = width;
  backCanvas.height = height;
  const ctxB = backCanvas.getContext('2d');

  ctxB.fillStyle = '#0d1117';
  ctxB.fillRect(0, 0, width, height);

  ctxB.lineWidth = 16;
  ctxB.strokeStyle = '#30363d';
  ctxB.strokeRect(10, 10, width - 20, height - 20);

  ctxB.fillStyle = '#161b22';
  ctxB.beginPath();
  ctxB.roundRect(30, 30, width - 60, height - 60, 24);
  ctxB.fill();

  // Subtle grid background
  ctxB.strokeStyle = 'rgba(88, 166, 255, 0.06)';
  ctxB.lineWidth = 2;
  for (let x = 30; x < width - 30; x += 45) {
    ctxB.beginPath(); ctxB.moveTo(x, 30); ctxB.lineTo(x, height - 30); ctxB.stroke();
  }
  for (let y = 30; y < height - 30; y += 45) {
    ctxB.beginPath(); ctxB.moveTo(30, y); ctxB.lineTo(width - 30, y); ctxB.stroke();
  }

  // Top Hole Cutout
  ctxB.fillStyle = '#0d1117';
  ctxB.beginPath();
  ctxB.arc(width / 2, 85, 30, 0, Math.PI * 2);
  ctxB.fill();
  ctxB.strokeStyle = '#30363d';
  ctxB.lineWidth = 6;
  ctxB.stroke();

  // Back Header
  ctxB.fillStyle = '#58a6ff';
  ctxB.font = 'bold 40px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctxB.textAlign = 'center';
  ctxB.fillText('RAJU.ANDROID', width / 2, 175);

  // Center Emblem Container
  const ew = 320, eh = 320, ex = width / 2 - ew / 2, ey = 310;
  ctxB.fillStyle = '#21262d';
  ctxB.strokeStyle = '#58a6ff';
  ctxB.lineWidth = 6;
  ctxB.beginPath();
  ctxB.roundRect(ex, ey, ew, eh, 32);
  ctxB.fill();
  ctxB.stroke();

  // Android Robot / Chip Graphic
  ctxB.fillStyle = '#39d353';
  ctxB.font = 'bold 140px sans-serif';
  ctxB.fillText('🤖', width / 2, ey + 205);

  // Text Info
  ctxB.fillStyle = '#ffffff';
  ctxB.font = 'bold 52px sans-serif';
  ctxB.fillText('RAJU MANJHI', width / 2, 700);

  ctxB.fillStyle = '#58a6ff';
  ctxB.font = 'bold 32px sans-serif';
  ctxB.fillText('B.Tech CSE • Punjab Technical Univ', width / 2, 760);

  ctxB.fillStyle = '#8b949e';
  ctxB.font = '500 28px sans-serif';
  ctxB.fillText('Enterprise Printing & BLE Hardware', width / 2, 830);
  ctxB.fillText('OTT & Video Streaming Apps', width / 2, 875);
  ctxB.fillText('Google Play Monetization & IAP', width / 2, 920);

  // Simulated QR Code
  const qrSize = 260, qrX = width / 2 - qrSize / 2, qrY = 1010;
  ctxB.fillStyle = '#ffffff';
  ctxB.fillRect(qrX, qrY, qrSize, qrSize);

  ctxB.fillStyle = '#000000';
  ctxB.fillRect(qrX + 20, qrY + 20, 70, 70);
  ctxB.fillRect(qrX + qrSize - 90, qrY + 20, 70, 70);
  ctxB.fillRect(qrX + 20, qrY + qrSize - 90, 70, 70);
  ctxB.fillRect(qrX + 35, qrY + 35, 40, 40);
  ctxB.fillRect(qrX + qrSize - 75, qrY + 35, 40, 40);
  ctxB.fillRect(qrX + 35, qrY + qrSize - 75, 40, 40);

  for (let row = 0; row < 7; row++) {
    for (let col = 0; col < 7; col++) {
      if ((row + col) % 2 === 0) {
        ctxB.fillRect(qrX + 30 + col * 30, qrY + 30 + row * 30, 18, 18);
      }
    }
  }

  ctxB.fillStyle = '#8b949e';
  ctxB.font = 'bold 24px monospace';
  ctxB.fillText('SCAN TO CONNECT WITH ME', width / 2, 1335);

  ctxB.fillStyle = '#39d353';
  ctxB.font = 'bold 26px monospace';
  ctxB.fillText('github.com/raju8964', width / 2, 1385);

  const backTexture = new THREE.CanvasTexture(backCanvas);
  backTexture.anisotropy = 16;
  backTexture.colorSpace = THREE.SRGBColorSpace;

  return { frontTexture, backTexture };
}

// Rope / Ribbon Physics Joint Chain
function LanyardPhysicsChain({ profileImg }) {
  const { viewport } = useThree();

  // Create Physics Body Refs
  const fixed = useRef();
  const j1 = useRef();
  const j2 = useRef();
  const j3 = useRef();
  const card = useRef();
  const lineRef = useRef();

  // Create card textures
  const { frontTexture, backTexture } = useMemo(() => {
    return generateCardTextures(profileImg);
  }, [profileImg]);

  // Joint Connections
  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 0.7]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 0.7]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 0.7]);
  useSphericalJoint(j3, card, [[0, 0, 0], [0, 1.4, 0]]);

  // Pointer Drag State
  const [isHovered, setHovered] = useState(false);
  const isDragging = useRef(false);
  const dragPlane = useRef(new THREE.Plane(new THREE.Vector3(0, 0, 1), 0));
  const raycaster = useRef(new THREE.Raycaster());

  // Mouse Drag Logic
  const handlePointerDown = (e) => {
    e.stopPropagation();
    e.target.setPointerCapture(e.pointerId);
    isDragging.current = true;
    if (card.current) {
      card.current.wakeUp();
    }
  };

  const handlePointerUp = (e) => {
    e.stopPropagation();
    e.target.releasePointerCapture(e.pointerId);
    isDragging.current = false;
    if (card.current) {
      card.current.wakeUp();
    }
  };

  const handlePointerMove = (e) => {
    if (!isDragging.current || !card.current) return;

    // Project mouse 3D position onto plane at card depth
    raycaster.current.setFromCamera(e.pointer, e.camera);
    const point = new THREE.Vector3();
    raycaster.current.ray.intersectPlane(dragPlane.current, point);

    if (point) {
      const cardPos = card.current.translation();
      const forceX = (point.x - cardPos.x) * 35;
      const forceY = (point.y - cardPos.y) * 35;
      const forceZ = (point.z - cardPos.z) * 35;

      card.current.setLinvel({ x: forceX, y: forceY, z: forceZ }, true);
    }
  };

  // Initial pendulum nudge on load
  useEffect(() => {
    const timer = setTimeout(() => {
      if (card.current) {
        card.current.wakeUp();
        card.current.applyImpulse({ x: 0.6, y: 0.2, z: 0.3 }, true);
        card.current.applyTorqueImpulse({ x: 0.05, y: 0.15, z: -0.1 }, true);
      }
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  // Update Ribbon Curve each frame
  useFrame(() => {
    if (!fixed.current || !j1.current || !j2.current || !j3.current || !card.current || !lineRef.current) {
      return;
    }

    const pFixed = fixed.current.translation();
    const p1 = j1.current.translation();
    const p2 = j2.current.translation();
    const p3 = j3.current.translation();
    const pCard = card.current.translation();

    // Top clip position on card
    const cardRot = card.current.rotation();
    const q = new THREE.Quaternion(cardRot.x, cardRot.y, cardRot.z, cardRot.w);
    const clipOffset = new THREE.Vector3(0, 1.4, 0).applyQuaternion(q);
    const pClip = new THREE.Vector3(pCard.x + clipOffset.x, pCard.y + clipOffset.y, pCard.z + clipOffset.z);

    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(pFixed.x, pFixed.y, pFixed.z),
      new THREE.Vector3(p1.x, p1.y, p1.z),
      new THREE.Vector3(p2.x, p2.y, p2.z),
      new THREE.Vector3(p3.x, p3.y, p3.z),
      pClip
    ]);

    const points = curve.getPoints(32).flatMap((p) => [p.x, p.y, p.z]);
    lineRef.current.setPoints(points);
  });

  // Materials for 6 faces of BoxGeometry:
  // 0: Right, 1: Left, 2: Top, 3: Bottom, 4: Front (+Z), 5: Back (-Z)
  const cardMaterials = useMemo(() => {
    const sideMat = new THREE.MeshStandardMaterial({
      color: '#161b22',
      metalness: 0.8,
      roughness: 0.2
    });

    const frontMat = new THREE.MeshStandardMaterial({
      map: frontTexture,
      roughness: 0.3,
      metalness: 0.1
    });

    const backMat = new THREE.MeshStandardMaterial({
      map: backTexture,
      roughness: 0.3,
      metalness: 0.1
    });

    return [sideMat, sideMat, sideMat, sideMat, frontMat, backMat];
  }, [frontTexture, backTexture]);

  return (
    <>
      {/* Anchor Point (Fixed at top) */}
      <RigidBody ref={fixed} type="fixed" position={[0, 4.2, 0]}>
        <BallCollider args={[0.1]} />
      </RigidBody>

      {/* Chain Nodes */}
      <RigidBody ref={j1} position={[0, 3.4, 0]} linearDamping={1} angularDamping={1}>
        <BallCollider args={[0.1]} />
      </RigidBody>

      <RigidBody ref={j2} position={[0, 2.6, 0]} linearDamping={1} angularDamping={1}>
        <BallCollider args={[0.1]} />
      </RigidBody>

      <RigidBody ref={j3} position={[0, 1.8, 0]} linearDamping={1} angularDamping={1}>
        <BallCollider args={[0.1]} />
      </RigidBody>

      {/* Main Hanging ID Card */}
      <RigidBody
        ref={card}
        position={[0, -0.2, 0]}
        type="dynamic"
        colliders={false}
        linearDamping={2.5}
        angularDamping={4.0}
        restitution={0.2}
        friction={0.5}
      >
        <CuboidCollider args={[0.85, 1.25, 0.05]} />

        {/* 3D Card Group */}
        <group
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerMove={handlePointerMove}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
        >
          {/* Card Body */}
          <mesh material={cardMaterials}>
            <boxGeometry args={[1.7, 2.5, 0.06]} />
          </mesh>

          {/* Top Metal Clip */}
          <mesh position={[0, 1.32, 0]}>
            <torusGeometry args={[0.1, 0.03, 16, 32]} />
            <meshStandardMaterial color={isHovered ? "#79c0ff" : "#58a6ff"} metalness={0.9} roughness={0.1} />
          </mesh>
          <mesh position={[0, 1.25, 0]}>
            <boxGeometry args={[0.22, 0.12, 0.1]} />
            <meshStandardMaterial color="#30363d" metalness={0.8} roughness={0.2} />
          </mesh>
        </group>
      </RigidBody>

      {/* Ribbon Lanyard Strap Mesh */}
      <mesh>
        <meshLineGeometry ref={lineRef} />
        <meshLineMaterial
          color="#58a6ff"
          lineWidth={0.16}
          depthTest={true}
          transparent={true}
          opacity={0.95}
        />
      </mesh>
    </>
  );
}

// Main Lanyard Canvas Wrapper
export default function Lanyard() {
  const [profileImg, setProfileImg] = useState(null);

  // Load profile image
  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = './assets/profile_image.jpg';
    img.onload = () => {
      setProfileImg(img);
    };
    img.onerror = () => {
      console.warn("Profile image could not be loaded for Lanyard badge, using fallback.");
    };
  }, []);

  return (
    <div className="lanyard-canvas-container">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 25 }}
        gl={{ alpha: true, antialias: true }}
        style={{ background: 'transparent', width: '100%', height: '100%' }}
      >
        <ambientLight intensity={1.4} />
        <directionalLight position={[5, 5, 5]} intensity={1.8} />
        <directionalLight position={[-5, -5, -5]} intensity={0.6} />
        <pointLight position={[0, 0, 5]} intensity={0.8} color="#58a6ff" />

        <Physics gravity={[0, -35, 0]} interpolate={false}>
          <LanyardPhysicsChain profileImg={profileImg} />
        </Physics>
      </Canvas>
    </div>
  );
}
