import React from "react"
import '../styles/home.css'
import NavBar from '../components/NavBar'

// TODO: make accessible with aria labels and whatnot --> check contrast + web dev guidelines

const HomePage: React.FC = () => {
  return (
    <div>
      <NavBar />

      {/* TODO: I want to make this resemble a polaroid photograph */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          padding: "20px",
        }}
      >
        <img
          src="/Assets/Images/headshot.jpg"
          className="headshot"
          alt="Yuyuan Huang"
        />

        <div className="pageText">
          {/* TODO: import my own font into this (figure that out?) */}
          <blockquote>
            <b>
              <h2>Hi, I'm Yuyuan!</h2>
            </b>
          </blockquote>

          {/* TODO: make text slide in like powerpoint animations */}
          <blockquote>
            I'm a student at Brown University studying Computer Science (Sc.B) and International and Public Affairs (A.B).
          </blockquote>

          <blockquote>
            At Brown, I'm a Robotics Lead for{" "}
            <a
              href="https://brownspace.io/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Brown Space Engineering
            </a>{" "}
            and Executive Vice President of{" "}
            <a
              href="https://www.grcglobalgroup.com/brown"
              target="_blank"
              rel="noopener noreferrer"
            >
              Brown Global Research and Consulting
            </a>
            . I'm also a researcher in the{" "}
            <a
              href="https://jeffhuang.com/hci/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Human-Computer Interaction Lab
            </a>
            {" "} under Dr. Jeff Huang and the Sociotechnical Wellbeing Research Lab under
            Dr. Diana Freed. 
          </blockquote>

          <blockquote>
            I am primarily interested in the field of{" "}
            <b>human-computer interaction</b>. I love learning about and
            working with{" "}
            <a
              href="https://github.com/lijune-choi1/gendertracker"
              target="_blank"
              rel="noopener noreferrer"
            >
              AI and NLP
            </a>
            , {" "}
            <a
              href="https://nycha-dashboard.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
            >
              data visualization
            </a>
            , robotics, and{" "}
            <a
              href="https://github.com/yhuang2024/debatebase"
              target="_blank"
              rel="noopener noreferrer"
            >
              edtech
            </a>
            . Outside of class, I'm actively engaged in socially responsible
            computing research as a joint UTA-STA for a {" "}
            <a
              href="https://cs0320.github.io/"
              target="_blank"
              rel="noopener noreferrer"
            >
              software engineering class
            </a>
            , emphasizing safe and sustainable development practices in the CS
            curriculum at Brown.
          </blockquote>

          <blockquote>
            My hobbies include{" "}
            <a
              href="https://www.amazon.com/dp/B0D5V2GHDB?ref_=pe_93986420_774957520"
              target="_blank"
              rel="noopener noreferrer"
            >
              writing poetry
            </a>
            , photography, knitting, language learning (currently working on Swedish and
            Spanish), and being outdoors.
          </blockquote>

          <blockquote>
            I'd love to chat anytime! Reach out to me via{" "}
            <a
              href="mailto:yuyuan_huang@brown.edu"
              target="_blank"
              rel="noopener noreferrer"
            >
              email
            </a>
            .
          </blockquote>

          <blockquote>
            For more details on my work experience, check out my{" "} 
            <a
              href="/Assets/Documents/Huang_Fullstack_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              resume
            </a>
            .
          </blockquote>

          <div className="button-container">
            <button
              className="buttons"
              onClick={() =>
                window.open(
                  "https://www.linkedin.com/in/yuyuan-huang/",
                  "_blank"
                )
              }
            >
              LinkedIn
            </button>

            <button
              className="buttons"
              onClick={() =>
                window.open("https://github.com/yhuang2024", "_blank")
              }
            >
              Github
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage