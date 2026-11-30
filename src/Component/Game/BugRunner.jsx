import React, { useEffect, useRef, useState } from 'react'

const WIDTH = 800
const HEIGHT = 220
const GROUND_Y = HEIGHT - 40
const GRAVITY = 0.9
const JUMP_VELOCITY = -14
const PLAYER_SIZE = 30
const PLAYER_X = 60

const drawBug = (ctx, x, y, w, h) => {
    const cx = x + w / 2
    const cy = y + h / 2
    ctx.save()
    ctx.strokeStyle = '#F5F3F0'
    ctx.fillStyle = '#F5F3F0'
    ctx.lineWidth = 2
    ctx.globalAlpha = 0.85

    // body
    ctx.beginPath()
    ctx.ellipse(cx, cy, w / 2, h / 2, 0, 0, Math.PI * 2)
    ctx.fill()

    // legs
    for (let i = -1; i <= 1; i++) {
        ctx.beginPath()
        ctx.moveTo(cx - w / 2, cy + i * (h / 3))
        ctx.lineTo(cx - w, cy + i * (h / 3) - 4)
        ctx.stroke()
        ctx.beginPath()
        ctx.moveTo(cx + w / 2, cy + i * (h / 3))
        ctx.lineTo(cx + w, cy + i * (h / 3) - 4)
        ctx.stroke()
    }

    // antennae
    ctx.beginPath()
    ctx.moveTo(cx - w / 4, y)
    ctx.lineTo(cx - w / 2, y - 8)
    ctx.moveTo(cx + w / 4, y)
    ctx.lineTo(cx + w / 2, y - 8)
    ctx.stroke()
    ctx.restore()
}

export const BugRunner = () => {
    const canvasRef = useRef(null)
    const stateRef = useRef(null)
    const [score, setScore] = useState(0)
    const [highScore, setHighScore] = useState(0)
    const [status, setStatus] = useState('ready') // ready | playing | over

    useEffect(() => {
        try {
            const saved = Number(localStorage.getItem('bugRunnerHighScore') || 0)
            setHighScore(saved)
        } catch {
            // ignore
        }
    }, [])

    const resetGame = () => {
        stateRef.current = {
            playerY: GROUND_Y - PLAYER_SIZE,
            velocityY: 0,
            jumping: false,
            obstacles: [],
            speed: 6,
            frame: 0,
            nextSpawn: 60,
            score: 0,
            over: false,
        }
        setScore(0)
    }

    const jump = () => {
        if (status === 'ready') {
            resetGame()
            setStatus('playing')
            return
        }
        if (status === 'over') {
            resetGame()
            setStatus('playing')
            return
        }
        const s = stateRef.current
        if (s && !s.jumping) {
            s.jumping = true
            s.velocityY = JUMP_VELOCITY
        }
    }

    useEffect(() => {
        if (!stateRef.current) resetGame()
        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')
        let raf

        const loop = () => {
            const s = stateRef.current
            ctx.clearRect(0, 0, WIDTH, HEIGHT)

            ctx.fillStyle = '#131315'
            ctx.fillRect(0, 0, WIDTH, HEIGHT)

            ctx.strokeStyle = '#232326'
            ctx.lineWidth = 2
            ctx.beginPath()
            ctx.moveTo(0, GROUND_Y + PLAYER_SIZE)
            ctx.lineTo(WIDTH, GROUND_Y + PLAYER_SIZE)
            ctx.stroke()

            if (status === 'playing' && !s.over) {
                s.frame += 1
                s.velocityY += GRAVITY
                s.playerY += s.velocityY
                if (s.playerY > GROUND_Y - PLAYER_SIZE) {
                    s.playerY = GROUND_Y - PLAYER_SIZE
                    s.velocityY = 0
                    s.jumping = false
                }

                s.nextSpawn -= 1
                if (s.nextSpawn <= 0) {
                    const h = 18 + Math.random() * 16
                    s.obstacles.push({ x: WIDTH, width: 20 + Math.random() * 10, height: h })
                    s.nextSpawn = Math.max(35, 70 - s.speed * 3 + Math.random() * 40)
                }

                s.obstacles.forEach((o) => { o.x -= s.speed })
                s.obstacles = s.obstacles.filter((o) => o.x + o.width > -20)

                s.speed = 6 + Math.min(6, s.frame / 300)
                s.score += 1
                setScore(Math.floor(s.score / 5))

                const playerRect = { x: PLAYER_X, y: s.playerY, width: PLAYER_SIZE, height: PLAYER_SIZE }
                for (const o of s.obstacles) {
                    const obsRect = { x: o.x, y: GROUND_Y + PLAYER_SIZE - o.height, width: o.width, height: o.height }
                    if (
                        playerRect.x < obsRect.x + obsRect.width &&
                        playerRect.x + playerRect.width > obsRect.x &&
                        playerRect.y < obsRect.y + obsRect.height &&
                        playerRect.y + playerRect.height > obsRect.y
                    ) {
                        s.over = true
                        const finalScore = Math.floor(s.score / 5)
                        setStatus('over')
                        setHighScore((prev) => {
                            const next = Math.max(prev, finalScore)
                            try { localStorage.setItem('bugRunnerHighScore', String(next)) } catch { /* ignore */ }
                            return next
                        })
                        break
                    }
                }
            }

            s.obstacles.forEach((o) => {
                drawBug(ctx, o.x, GROUND_Y + PLAYER_SIZE - o.height, o.width, o.height)
            })

            ctx.fillStyle = '#D98E4A'
            ctx.font = `${PLAYER_SIZE}px 'DM Mono', monospace`
            ctx.textBaseline = 'alphabetic'
            ctx.fillText('{ }', PLAYER_X, s.playerY + PLAYER_SIZE)

            raf = requestAnimationFrame(loop)
        }

        raf = requestAnimationFrame(loop)
        return () => cancelAnimationFrame(raf)
    }, [status])

    useEffect(() => {
        const onKey = (e) => {
            if (e.code === 'Space' || e.code === 'ArrowUp') {
                e.preventDefault()
                jump()
            }
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [status])

    return (
        <section id="Juego" className="w-full max-w-4xl mx-auto px-6 py-16 border-t border-line">
            <p className="font-mono text-xs uppercase tracking-widest2 text-copper mb-3 text-center md:text-left">
                Easter egg
            </p>
            <h2 className="font-serif italic text-3xl sm:text-4xl text-paper mb-3 text-center md:text-left">
                Esquiva los bugs
            </h2>
            <p className="text-sm text-paper/50 mb-6 text-center md:text-left">
                Espacio (o un toque en pantalla) para saltar. Cada bug esquivado suma puntos.
            </p>

            <div
                className="relative rounded-xl border border-line overflow-hidden cursor-pointer select-none"
                onClick={jump}
                onTouchStart={(e) => { e.preventDefault(); jump() }}
            >
                <canvas ref={canvasRef} width={WIDTH} height={HEIGHT} className="w-full h-auto block" />

                <div className="absolute top-3 right-4 font-mono text-xs text-paper/60">
                    {score} <span className="text-paper/30">· récord {highScore}</span>
                </div>

                {status !== 'playing' && (
                    <div className="absolute inset-0 flex items-center justify-center bg-ink/70">
                        <div className="text-center px-4">
                            <p className="font-mono text-xs uppercase tracking-widest2 text-copper mb-2">
                                {status === 'over' ? 'Game over' : 'Listo para jugar'}
                            </p>
                            <p className="text-paper/70 text-sm">
                                {status === 'over'
                                    ? `Puntaje: ${score} — toca o presiona espacio para reintentar`
                                    : 'Toca o presiona espacio para empezar'}
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </section>
    )
}
