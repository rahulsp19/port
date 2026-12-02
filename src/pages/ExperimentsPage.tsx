import { useState } from 'react'
import { RotateCw } from 'lucide-react'
import WavingCharacter from '../components/WavingCharacter'
import '../styles/experiments.css'

export default function ExperimentsPage() {
  const [replayKey, setReplayKey] = useState(0)
  return <main id="main-content" tabIndex={-1} className="experiments-page">
    <header className="experiments-heading">
      <div><p className="experiments-kicker">SIDE QUEST / 001</p><h1>A little hello.</h1></div>
      <p className="experiments-description">A small character study, drawn from my portrait and made to wave back.</p>
    </header>

    <section className="hello-poster" aria-labelledby="hello-title" key={replayKey}>
      <div className="poster-topline"><span>RAHUL.DEV</span><span>INTERACTIVE PORTRAIT&nbsp; / &nbsp;01—07</span></div>
      <div className="poster-body">
        <div className="poster-copy">
          <p className="poster-index">A PERSONAL EXPERIMENT</p>
          <h2 id="hello-title"><span>HEY,</span><span>I’M RAHUL.</span></h2>
          <p className="poster-role">Computer science student<br />building practical software.</p>
          <div className="poster-rule" aria-hidden="true"><span /></div>
          <p className="poster-instruction">Move over the portrait or tap it to say hi.</p>
        </div>
        <WavingCharacter replayKey={replayKey} />
        <span className="poster-corner-mark" aria-hidden="true">✳</span>
      </div>
      <footer className="poster-footer">
        <span>DESIGNED TO WAVE</span>
        <button type="button" onClick={() => setReplayKey(value => value + 1)}><RotateCw size={14} aria-hidden="true" /> Replay intro</button>
      </footer>
    </section>

    <p className="experiments-back"><span aria-hidden="true">↳</span> A little play between projects.</p>
  </main>
}
