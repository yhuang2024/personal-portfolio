import React from 'react'
import '../styles/writing.css'
import FlipBook from '../components/FlipBook'
import NavBar from '../components/NavBar'

// TODO: figure out how to make a spine?

const WritingPage: React.FC = () => {
  const pages: React.ReactNode[] = [
    (
      <div className="page-panel">
        <h1>Table of Contents</h1>
        <h2>Poetry</h2>
        <h3>2022...............................................2</h3>
        <h3>2023................................................3</h3>
        <h3>2024...............................................4</h3>
        <h3>2025................................................5</h3>
        <h3>2026................................................6</h3>
        <h1>                                                        </h1>
        <h2>Academic</h2>
        <h3>CS..................................................7</h3>
        <h3>Literature.....................................8</h3>
      </div>
    ),

    (
      <div className="page-panel">
        <h2>Poetry</h2>
        <h3>2022</h3>
        <ul>
          <li>
            <a href="https://drive.google.com/file/d/1VZqlF52ObvnDaUgZiLBWUpNDIr-6WVPh/view?usp=sharing" target="_blank" rel="noopener noreferrer">14 memory lane</a>, <em>CHINCHILLA LIT</em> (November)
          </li>
          <li>
            <a href="https://drive.google.com/file/d/1VZqlF52ObvnDaUgZiLBWUpNDIr-6WVPh/view?usp=sharing" target="_blank" rel="noopener noreferrer">self portrait as a gutted fish</a>, <em>CHINCHILLA LIT</em> (November)
          </li>
        </ul>
      </div>
    ),

    (
      <div className="page-panel">
        <h3>2023</h3>
        <ul>
          <li>
            <a href="https://www.icelollyreview.com/_files/ugd/784684_107b16b1e68f41a39e9e46dda7575a82.pdf" target="_blank" rel="noopener noreferrer">Apex Predator</a>, <em>Ice Lolly Review</em> (January)
          </li>
          <li>
            <a href="https://bluemarblereview.com/thoughts-and-prayers/" target="_blank" rel="noopener noreferrer">thoughts and prayers</a>, <em>Blue Marble Review; Glass Mountain Review</em> (June)
          </li>
          <li>
            <a href="https://www.calameo.com/read/006629503cf17ae6b78c6" target="_blank" rel="noopener noreferrer">Haze</a>, <em>Paper Crane Journal</em> (October)
          </li>
        </ul>
      </div>
    ),

    (
      <div className="page-panel">
        <h3>2024</h3>
        <ul>
          <li>
            <a href="https://www.inflectionism.com/18-yuyuan-huang-smoke-signal" target="_blank" rel="noopener noreferrer">Smoke Signals</a>, <em>Inflectionist Review</em> (February)
          </li>
          <li>
            <a href="https://www.inflectionism.com/18-yuyuan-huang-snake-lips" target="_blank" rel="noopener noreferrer">snake lips</a>, <em>Inflectionist Review</em> (February)
          </li>
          <li>
            <a href="https://www.amazon.com/dp/B0D5V2GHDB?ref_=pe_93986420_774957520" target="_blank" rel="noopener noreferrer">SWALLOW</a>, <em>self-published</em> (May)
          </li>
        </ul>
      </div>
    ),

    (
      <div className="page-panel">
        <h3>2025</h3>
        <ul>
          <li>
            <a href="https://www.thimblelitmag.com/2025/01/28/fossil/" target="_blank" rel="noopener noreferrer">Fossil</a>, <em>Thimble Literary Magazine</em> (January)
          </li>
        </ul>
      </div>
    ),

    (
      <div className="page-panel">
        <h3>2026</h3>
        <ul>
          <li>
            <a href="https://www.thimblelitmag.com/2025/01/28/fossil/" target="_blank" rel="noopener noreferrer">Balsa</a>, <em>VISIONS Literary Magazine</em> (December)
          </li>
        </ul>
                <ul>
          <li>
            <a href="https://www.thimblelitmag.com/2025/01/28/fossil/" target="_blank" rel="noopener noreferrer">narcissus</a>, <em>VISIONS Literary Magazine</em> (December)
          </li>
        </ul>
      </div>
    ),

    (
      <div className="page-panel">
        <h2>Academic</h2>
        <h3>Computer Science</h3>
        <ul>
          <li>
            <a href="/Assets/Documents/AI_Accountability_Paper.pdf" target="_blank" rel="noopener noreferrer">AI Usage For Therapeutic Support and its Landscape of Accountability</a> (December 2025)
          </li>
          <li>
            <a href="https://dl.acm.org/doi/pdf/10.1145/3785651" target="_blank" rel="noopener noreferrer">Family-Centered AI: Building and Sustaining Connections in Multi-Generational Contexts</a> (October 2026)
          </li>
        </ul>
        <h3>Literature</h3>
        <ul>
          <li>
            <a href="https://docs.google.com/document/d/10mzFSeeb2C0HMVw39HPptAJCWxQa15Y2/edit?usp=sharing&ouid=113381762479866801465&rtpof=true&sd=true" target="_blank" rel="noopener noreferrer">The Poetic Politics of Forugh Farrokhzad and Simin Behbahani</a>, <em>Journal of Middle East Studies</em> (December 2023)
          </li>
          <li>
            <a href="/Assets/Documents/guanyin.pdf" target="_blank" rel="noopener noreferrer">Guanyin: Savior, Mentor, Model Buddhist</a>, <em>Journal of Chinese Overseas</em> (January 2025)
          </li>
        </ul>
      </div>
    ),
  ]

  return (
    <div>
      <NavBar />
      <div>
        <FlipBook pages={pages} />
      </div>
    </div>
  )
}

export default WritingPage