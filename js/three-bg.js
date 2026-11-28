/* ============================================================
   THREE.JS 3D BACKGROUND & HERO HOLOGRAPHIC CORE
   ============================================================ */

(function () {
  if (typeof THREE === "undefined") return;

  // ---- 1. Ambient Full-Screen Particle Starfield ----
  const bgCanvas = document.getElementById("bg-canvas");
  if (bgCanvas) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({
      canvas: bgCanvas,
      alpha: true,
      antialias: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const particleCount = 700;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const cyan = new THREE.Color(0x00d4ff);
    const violet = new THREE.Color(0x7c3aed);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 14;

      const mix = cyan.clone().lerp(violet, Math.random());
      colors[i * 3] = mix.r;
      colors[i * 3 + 1] = mix.g;
      colors[i * 3 + 2] = mix.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.65
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    let mouseX = 0;
    let mouseY = 0;
    window.addEventListener("mousemove", (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.6;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.6;
    });

    window.addEventListener("resize", () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    function animateBg() {
      requestAnimationFrame(animateBg);
      points.rotation.y += 0.0007;
      points.rotation.x += 0.0003;
      camera.position.x += (mouseX - camera.position.x) * 0.03;
      camera.position.y += (-mouseY - camera.position.y) * 0.03;
      camera.lookAt(scene.position);
      renderer.render(scene, camera);
    }
    animateBg();
  }

  // ---- 2. Hero Interactive 3D Holographic Core ----
  const heroZone = document.getElementById("hero-3d-interactive-zone");
  if (heroZone) {
    const heroCanvas = document.createElement("canvas");
    heroCanvas.id = "hero-3d-canvas";
    heroZone.prepend(heroCanvas);

    const hScene = new THREE.Scene();
    const hCamera = new THREE.PerspectiveCamera(
      50,
      heroZone.clientWidth / heroZone.clientHeight,
      0.1,
      100
    );
    hCamera.position.z = 5.2;

    const hRenderer = new THREE.WebGLRenderer({
      canvas: heroCanvas,
      alpha: true,
      antialias: true
    });
    hRenderer.setSize(heroZone.clientWidth, heroZone.clientHeight);
    hRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Outer wireframe icosahedron
    const outerGeo = new THREE.IcosahedronGeometry(1.55, 1);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x00d4ff,
      wireframe: true,
      transparent: true,
      opacity: 0.45
    });
    const outerMesh = new THREE.Mesh(outerGeo, outerMat);
    hScene.add(outerMesh);

    // Inner glowing octahedron core
    const innerGeo = new THREE.OctahedronGeometry(0.85, 0);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x7c3aed,
      wireframe: true,
      transparent: true,
      opacity: 0.85
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    hScene.add(innerMesh);

    // Orbital ring
    const ringGeo = new THREE.TorusGeometry(2.05, 0.015, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x00ff9f,
      transparent: true,
      opacity: 0.55
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 3;
    hScene.add(ringMesh);

    // Core orbit particles
    const orbitCount = 120;
    const orbitPos = new Float32Array(orbitCount * 3);
    for (let i = 0; i < orbitCount; i++) {
      const r = 1.9 + Math.random() * 0.7;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      orbitPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      orbitPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      orbitPos[i * 3 + 2] = r * Math.cos(phi);
    }
    const orbitGeo = new THREE.BufferGeometry();
    orbitGeo.setAttribute("position", new THREE.BufferAttribute(orbitPos, 3));
    const orbitMat = new THREE.PointsMaterial({
      color: 0x00d4ff,
      size: 0.045,
      transparent: true,
      opacity: 0.8
    });
    const orbitPoints = new THREE.Points(orbitGeo, orbitMat);
    hScene.add(orbitPoints);

    let targetRotX = 0;
    let targetRotY = 0;
    let pulseScale = 1;

    heroZone.addEventListener("mousemove", (e) => {
      const rect = heroZone.getBoundingClientRect();
      targetRotY = ((e.clientX - rect.left) / rect.width - 0.5) * 1.6;
      targetRotX = ((e.clientY - rect.top) / rect.height - 0.5) * 1.6;
    });

    heroZone.addEventListener("click", () => {
      pulseScale = 1.28;
    });

    const resizeHero = () => {
      if (!heroZone.clientWidth || !heroZone.clientHeight) return;
      hCamera.aspect = heroZone.clientWidth / heroZone.clientHeight;
      hCamera.updateProjectionMatrix();
      hRenderer.setSize(heroZone.clientWidth, heroZone.clientHeight);
    };
    window.addEventListener("resize", resizeHero);

    function animateHero() {
      requestAnimationFrame(animateHero);
      pulseScale += (1 - pulseScale) * 0.08;

      outerMesh.rotation.y += 0.005 + targetRotY * 0.015;
      outerMesh.rotation.x += 0.003 + targetRotX * 0.015;
      outerMesh.scale.setScalar(pulseScale);

      innerMesh.rotation.y -= 0.01;
      innerMesh.rotation.z += 0.006;
      innerMesh.scale.setScalar(2 - pulseScale * 0.9);

      ringMesh.rotation.z += 0.008;
      ringMesh.rotation.y += 0.003;
      orbitPoints.rotation.y -= 0.003;

      hRenderer.render(hScene, hCamera);
    }
    animateHero();
  }
})();
