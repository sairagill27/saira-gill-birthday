// The CSS sphere stays visible if Three.js or WebGL fails.
try {
  const THREE = await import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js');
  const box = document.getElementById('sphere');
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 20);
  camera.position.z = 4;

  const ball = new THREE.Mesh(
    new THREE.SphereGeometry(1.1, 64, 64),
    new THREE.MeshPhysicalMaterial({ color: 0xd9ccf0, roughness: 0.08, clearcoat: 1, transparent: true, opacity: 0.75, iridescence: 1 })
  );
  scene.add(ball, new THREE.HemisphereLight(0xffffff, 0x9a86c0, 2));
  const gold = new THREE.DirectionalLight(0xc6a66b, 3);
  gold.position.set(3, 2, 2);
  scene.add(gold);

  const points = [];
  for (let i = 0; i < 70; i++) {
    const a = Math.random() * Math.PI * 2, r = 1.3 + Math.random() * 0.25;
    points.push(new THREE.Vector3(Math.cos(a) * r, (Math.random() - 0.5) * 0.7, Math.sin(a) * r));
  }
  const stars = new THREE.Points(new THREE.BufferGeometry().setFromPoints(points),
    new THREE.PointsMaterial({ color: 0xa88743, size: 0.035 }));
  scene.add(stars);

  box.appendChild(renderer.domElement);
  box.classList.add('ready');
  const resize = () => renderer.setSize(box.clientWidth, box.clientWidth);
  addEventListener('resize', resize);
  resize();

  let x = 0, y = 0;
  addEventListener('pointermove', e => {
    if (e.pointerType === 'mouse') { x = e.clientX / innerWidth - 0.5; y = e.clientY / innerHeight - 0.5; }
  });
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (still) renderer.render(scene, camera);
  else renderer.setAnimationLoop(t => {
    stars.rotation.y = t * 0.0002;
    scene.rotation.set(y * 0.3, x * 0.4, 0);
    renderer.render(scene, camera);
  });
} catch (error) {
  console.warn('3D sphere unavailable, showing the CSS sphere.', error);
}
