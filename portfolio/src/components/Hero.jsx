import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import profileImg from '../assets/Photo1.jpg'
import resumePdf from '../assets/PRANESH KARTHI M S.pdf'
import { meta } from '../data'
import { GithubIcon, LinkedinIcon, WebsiteIcon, MailIcon, DownloadIcon } from './icons'

export default function Hero({ theme = 'dark' }) {
  const canvasRef = useRef(null)
  const mouseRef  = useRef({ x: 0, y: 0 })
  const matsRef   = useRef(null)

  /* ── Sync Three.js colors with active theme ── */
  useEffect(() => {
    const mats = matsRef.current
    if (!mats) return
    if (theme === 'light') {
      mats.purple.color.setHex(0x8b2cf5)
      mats.purple.opacity = 0.28
      mats.cyan.color.setHex(0x0891b2)
      mats.cyan.opacity = 0.28
      mats.violet.color.setHex(0x6d28d9)
      mats.violet.opacity = 0.24
      mats.particles.color.setHex(0x7c3aed)
      mats.particles.opacity = 0.45
    } else {
      mats.purple.color.setHex(0xc084fc)
      mats.purple.opacity = 0.55
      mats.cyan.color.setHex(0x22d3ee)
      mats.cyan.opacity = 0.5
      mats.violet.color.setHex(0x7c3aed)
      mats.violet.opacity = 0.55
      mats.particles.color.setHex(0xc084fc)
      mats.particles.opacity = 0.6
    }
  }, [theme])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    /* ── Three.js Scene ── */
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(canvas.clientWidth, canvas.clientHeight)
    renderer.setClearColor(0x000000, 0)

    const scene  = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(50, canvas.clientWidth / canvas.clientHeight, 0.1, 200)
    camera.position.z = 18

    /* ── Theme-aware Materials ── */
    const isLight = theme === 'light'
    const matPurple = new THREE.MeshBasicMaterial({ color: isLight ? 0x8b2cf5 : 0xc084fc, wireframe: true, transparent: true, opacity: isLight ? 0.28 : 0.55 })
    const matCyan   = new THREE.MeshBasicMaterial({ color: isLight ? 0x0891b2 : 0x22d3ee, wireframe: true, transparent: true, opacity: isLight ? 0.28 : 0.5 })
    const matViolet = new THREE.MeshBasicMaterial({ color: isLight ? 0x6d28d9 : 0x7c3aed, wireframe: true, transparent: true, opacity: isLight ? 0.24 : 0.55 })

    /* ── Floating Shapes ── */
    const shapes = []
    const config = [
      { geo: new THREE.IcosahedronGeometry(1.4, 1),    mat: matPurple, pos: [-8,  3, -5] },
      { geo: new THREE.OctahedronGeometry(1.1, 0),     mat: matCyan,   pos: [ 9,  4, -8] },
      { geo: new THREE.TorusGeometry(1.2, 0.35, 8,16), mat: matViolet, pos: [-6, -4, -6] },
      { geo: new THREE.IcosahedronGeometry(0.8, 1),    mat: matCyan,   pos: [ 7, -3, -4] },
      { geo: new THREE.TetrahedronGeometry(0.9, 0),    mat: matPurple, pos: [-3,  6, -9] },
      { geo: new THREE.OctahedronGeometry(0.6, 0),     mat: matCyan,   pos: [ 4,  6, -7] },
      { geo: new THREE.TorusGeometry(0.7, 0.25, 6,12), mat: matPurple, pos: [-9, -1, -10] },
      { geo: new THREE.IcosahedronGeometry(0.5, 0),    mat: matViolet, pos: [ 2, -6, -6] },
      { geo: new THREE.TetrahedronGeometry(0.6, 0),    mat: matCyan,   pos: [-5,  1, -12] },
      { geo: new THREE.OctahedronGeometry(0.45, 0),    mat: matPurple, pos: [ 11, -5, -12] },
    ]

    config.forEach(({ geo, mat, pos }) => {
      const mesh = new THREE.Mesh(geo, mat)
      mesh.position.set(...pos)
      mesh.userData.speed = { x: (Math.random() - 0.5) * 0.008, y: (Math.random() - 0.5) * 0.008, z: (Math.random() - 0.5) * 0.005 }
      mesh.userData.floatSpeed = 0.3 + Math.random() * 0.5
      mesh.userData.floatPhase = Math.random() * Math.PI * 2
      scene.add(mesh)
      shapes.push(mesh)
    })

    /* ── Particles ── */
    const particleCount = 180
    const positions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 30
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20
      positions[i * 3 + 2] = (Math.random() - 0.5) * 16 - 6
    }
    const particleGeo = new THREE.BufferGeometry()
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const particleMat = new THREE.PointsMaterial({ color: isLight ? 0x7c3aed : 0xc084fc, size: 0.06, transparent: true, opacity: isLight ? 0.45 : 0.6 })
    const particles   = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    matsRef.current = { purple: matPurple, cyan: matCyan, violet: matViolet, particles: particleMat }

    /* ── Mouse tracking ── */
    const handleMouse = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth  - 0.5) * 2
      mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2
    }
    if (!prefersReducedMotion) {
      window.addEventListener('mousemove', handleMouse)
    }

    /* ── Resize ── */
    const handleResize = () => {
      renderer.setSize(canvas.clientWidth, canvas.clientHeight)
      camera.aspect = canvas.clientWidth / canvas.clientHeight
      camera.updateProjectionMatrix()
      if (prefersReducedMotion) renderer.render(scene, camera)
    }
    window.addEventListener('resize', handleResize)

    /* ── Visibility Observer to save GPU/CPU ── */
    let isVisible = true
    const heroEl = document.getElementById('hero')
    const heroObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting
    }, { threshold: 0.05 })
    if (heroEl) heroObserver.observe(heroEl)

    /* ── Animation Loop ── */
    let animId
    const clock = new THREE.Clock()
    if (prefersReducedMotion) {
      renderer.render(scene, camera)
    } else {
      const animate = () => {
        animId = requestAnimationFrame(animate)
        if (!isVisible) return

        const t = clock.getElapsedTime()

        shapes.forEach((mesh) => {
          mesh.rotation.x += mesh.userData.speed.x
          mesh.rotation.y += mesh.userData.speed.y
          mesh.rotation.z += mesh.userData.speed.z
          mesh.position.y += Math.sin(t * mesh.userData.floatSpeed + mesh.userData.floatPhase) * 0.003
        })

        particles.rotation.y = t * 0.02

        // Smooth camera follow mouse
        camera.position.x += (mouseRef.current.x * 2  - camera.position.x) * 0.04
        camera.position.y += (-mouseRef.current.y * 1.5 - camera.position.y) * 0.04
        camera.lookAt(scene.position)

        renderer.render(scene, camera)
      }
      animate()
    }

    return () => {
      if (animId) cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', handleMouse)
      window.removeEventListener('resize', handleResize)
      if (heroEl) heroObserver.disconnect()
      matsRef.current = null
      renderer.dispose()
    }
  }, [])

  return (
    <section className="hero" id="hero">
      {/* Three.js canvas */}
      <canvas className="hero-canvas" ref={canvasRef} />

      {/* Gradient overlay */}
      <div className="hero-overlay" />

      <div className="hero-body">
        {/* Left — text */}
        <div className="hero-text">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            Available for work
          </div>
          <h1 className="hero-name">
            <span className="hero-name-line">Pranesh</span>
            <span className="hero-name-line accent-gradient">Karthi M S</span>
          </h1>
          <p className="hero-role">{meta.tagline}</p>
          <p className="hero-role sub">{meta.tagline2}</p>
          <p className="hero-desc">{meta.desc}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn-primary">View My Work</a>
            <a
              href={resumePdf}
              download="PRANESH_KARTHI_M_S_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-resume"
            >
              <DownloadIcon size={16} />
              <span>Resume</span>
            </a>
            <a href={`mailto:${meta.email}`} className="btn-ghost">Get In Touch</a>
          </div>

          <div className="hero-socials">
            <a href={meta.github} target="_blank" rel="noopener noreferrer" className="hero-social-icon-btn" aria-label="GitHub" title="GitHub">
              <GithubIcon size={20} />
            </a>
            <a href={meta.linkedin} target="_blank" rel="noopener noreferrer" className="hero-social-icon-btn" aria-label="LinkedIn" title="LinkedIn">
              <LinkedinIcon size={20} />
            </a>
            <a href={meta.website} target="_blank" rel="noopener noreferrer" className="hero-social-icon-btn" aria-label="Website" title="Website">
              <WebsiteIcon size={20} />
            </a>
            <a href={`mailto:${meta.email}`} className="hero-social-icon-btn" aria-label="Email" title="Email">
              <MailIcon size={20} />
            </a>
          </div>
        </div>

        {/* Right — avatar */}
        <div className="hero-avatar-wrap">
          {/* Outer orbit ring */}
          <div className="orbit-ring orbit-1" />
          <div className="orbit-ring orbit-2" />
          {/* Avatar */}
          <div className="hero-avatar-frame">
            <img src={profileImg} alt={meta.name} className="hero-avatar-img" />
          </div>
          {/* Status dot */}
          <span className="hero-status" aria-label="Available for work" />
          {/* Floating skill badges */}
          <div className="hero-float-badge badge-1">React</div>
          <div className="hero-float-badge badge-2">Node.js</div>
          <div className="hero-float-badge badge-3">Docker</div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="hero-scroll-cue" aria-hidden="true">
        <div className="scroll-mouse">
          <div className="scroll-wheel" />
        </div>
        <span>scroll</span>
      </div>
    </section>
  )
}
