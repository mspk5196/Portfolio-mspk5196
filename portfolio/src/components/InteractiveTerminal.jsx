import { useState, useRef, useEffect } from 'react'
import resumePdf from '../assets/PRANESH KARTHI M S.pdf'
import { meta, stats, projects, skillsCategories } from '../data'

const COMMANDS = ['help', 'whoami', 'stats', 'projects', 'skills', 'contact', 'resume', 'clear']

export default function InteractiveTerminal() {
  const [history, setHistory] = useState([
    { type: 'system', text: 'MSPK Systems Shell [Version 2.4.0]' },
    { type: 'system', text: 'Type "help" or click one of the quick commands below.' },
  ])
  const [cmdHistory, setCmdHistory] = useState([])
  const [historyIdx, setHistoryIdx] = useState(-1)
  const [inputVal, setInputVal] = useState('')
  const [headVis, setHeadVis] = useState(false)
  const headRef = useRef(null)
  const terminalBodyRef = useRef(null)
  const isInitialMount = useRef(true)

  /* ── Reveal section heading on scroll ── */
  useEffect(() => {
    const el = headRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setHeadVis(true)
          obs.unobserve(el)
        }
      },
      { threshold: 0.2 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const triggerResumeDownload = () => {
    const a = document.createElement('a')
    a.href = resumePdf
    a.download = 'PRANESH_KARTHI_M_S_Resume.pdf'
    document.body.appendChild(a)
    a.click()
    a.remove()
  }

  const handleCommand = (cmd) => {
    const clean = cmd.trim().toLowerCase()
    if (!clean) return

    setCmdHistory((prev) => [clean, ...prev.filter((c) => c !== clean)].slice(0, 20))
    setHistoryIdx(-1)

    const newHistory = [...history, { type: 'user', text: `$ ${cmd}` }]

    switch (clean) {
      case 'help':
        newHistory.push({
          type: 'output',
          text: 'Available commands:\n  • whoami     - Display developer background summary\n  • stats      - Production system metrics\n  • projects   - List live production systems\n  • skills     - Technical stack overview\n  • contact    - Contact info & links\n  • resume     - Download resume (PDF)\n  • clear      - Clear terminal output\n\nTips: Use ↑/↓ for history and Tab to autocomplete.',
        })
        break
      case 'whoami':
        newHistory.push({
          type: 'output',
          text: `${meta.name} - ${meta.role}\n${meta.location}\n\n${meta.summary}`,
        })
        break
      case 'stats':
        newHistory.push({
          type: 'output',
          text: stats.map((s) => `[METRIC] ${s.value.padEnd(12)} -> ${s.label}`).join('\n'),
        })
        break
      case 'projects':
        newHistory.push({
          type: 'output',
          text: projects.map((p) => `[#${p.id}] ${p.title} (${p.status})\n    Stack: ${p.tags.slice(0, 4).join(', ')}`).join('\n\n'),
        })
        break
      case 'skills':
        newHistory.push({
          type: 'output',
          text: skillsCategories.map((c) => `[${c.category}]:\n  ${c.items.join(' · ')}`).join('\n\n'),
        })
        break
      case 'contact':
        newHistory.push({
          type: 'output',
          text: `Email:    ${meta.email}\nLinkedIn: ${meta.linkedin}\nGitHub:   ${meta.github}\nWeb:      ${meta.website}`,
        })
        break
      case 'resume':
        triggerResumeDownload()
        newHistory.push({
          type: 'system',
          text: 'Downloading PRANESH_KARTHI_M_S_Resume.pdf...',
        })
        break
      case 'clear':
        setHistory([
          { type: 'system', text: 'Terminal cleared. Type "help" to see available commands.' },
        ])
        setInputVal('')
        return
      default:
        newHistory.push({
          type: 'error',
          text: `Command not found: "${cmd}". Type "help" for a list of available commands.`,
        })
    }

    setHistory(newHistory)
    setInputVal('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    handleCommand(inputVal)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (!cmdHistory.length) return
      const nextIdx = Math.min(historyIdx + 1, cmdHistory.length - 1)
      setHistoryIdx(nextIdx)
      setInputVal(cmdHistory[nextIdx])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIdx <= 0) {
        setHistoryIdx(-1)
        setInputVal('')
      } else {
        const nextIdx = historyIdx - 1
        setHistoryIdx(nextIdx)
        setInputVal(cmdHistory[nextIdx])
      }
    } else if (e.key === 'Tab') {
      e.preventDefault()
      const val = inputVal.trim().toLowerCase()
      if (!val) return
      const match = COMMANDS.find((c) => c.startsWith(val))
      if (match) setInputVal(match)
    }
  }

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false
      return
    }
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight
    }
  }, [history])

  return (
    <section className="section terminal-section" id="terminal">
      <div className="section-container">
        <div className={`section-head ${headVis ? 'visible' : ''}`} ref={headRef}>
          <div className="section-eyebrow">
            <span className="eyebrow-line" />
            <span className="eyebrow-text">~/interactive-cli</span>
          </div>
          <h2 className="section-title">Interactive Terminal</h2>
          <p className="section-sub">Query production metrics, system details, and stack info via command line.</p>
        </div>

        <div className="terminal-window">
          <div className="terminal-header">
            <div className="terminal-dots">
              <span className="dot dot-red" />
              <span className="dot dot-yellow" />
              <span className="dot dot-green" />
            </div>
            <div className="terminal-title">pranesh@mspk-prod:~ (zsh)</div>
            <button className="terminal-clear-btn" onClick={() => handleCommand('clear')}>clear</button>
          </div>

          <div className="terminal-body" ref={terminalBodyRef}>
            {history.map((item, i) => (
              <div key={i} className={`terminal-line ${item.type}`}>
                {item.type === 'user' ? (
                  <span className="line-prompt">{item.text}</span>
                ) : (
                  <pre className="line-content">{item.text}</pre>
                )}
              </div>
            ))}
          </div>

          <form className="terminal-input-row" onSubmit={handleSubmit}>
            <span className="prompt-label">mspk:~$</span>
            <input
              type="text"
              className="terminal-input"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="type 'help', 'stats', 'projects', 'resume'..."
              aria-label="Terminal input"
            />
            <button type="submit" className="terminal-send-btn">Enter</button>
          </form>

          <div className="terminal-presets">
            <span className="presets-label">Quick Commands:</span>
            {['whoami', 'stats', 'projects', 'skills', 'contact', 'resume', 'clear'].map((cmd) => (
              <button key={cmd} type="button" className="preset-chip" onClick={() => handleCommand(cmd)}>
                {cmd}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
