import React from "react"
import '../styles/home.css'
import NavBar from '../components/NavBar'
import { FaGithub, FaLinkedin, FaEnvelope, FaPaperclip} from "react-icons/fa"

// TODO: make accessible with aria labels and whatnot --> check contrast + web dev guidelines

const HomePage: React.FC = () => {
  return (
    <div>
      <NavBar />
      <div
        style={{
          display: "flex",
          alignItems: "center",
          padding: "20px",
        }}
      >
        <div className="photo">
          <img
            src="/Assets/Images/headshot.jpg"
            className="headshot"
            alt="Yuyuan Huang"
          />
          <p className="photo-caption">me circa 2026!</p>
        </div>

        <div className="pageText">
          <blockquote>
            <b>
              <h2 className="intro-heading">
                <span className="typing-text">Hi, I'm Yuyuan!</span>
                
                <a
                  href="https://www.linkedin.com/in/yuyuan-huang/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin />
                </a>
                
                <a
                  href="https://github.com/yhuang2024"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon"
                  aria-label="GitHub"
                >
                  <FaGithub />
                </a>

                <a
                  href="mailto:yuyuan_huang@brown.edu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon"
                  aria-label="Email"
                >
                  <FaEnvelope />
                </a>

                <a
                  href="/Assets/Documents/Huang_Fullstack_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon"
                  aria-label="Resume"
                >
                  <FaPaperclip />
                </a>
              </h2>
            </b>
          </blockquote>
          <blockquote>
            I'm a student at Brown University studying Computer Science and International and Public Affairs on the Policy and Governance track.
          </blockquote>

          <blockquote>
            At Brown, I'm a Robotics Lead for{" "}
            <a
              href="https://brownspace.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              Brown Space Engineering
            </a>{" "}
            and Executive Vice President of{" "}
            <a
              href="https://www.grcglobalgroup.com/brown"
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              Brown Global Research and Consulting
            </a>
            . I'm also a researcher in Brown's Center for Technological Responsibility (CNTR) within the{" "}
            <a
              href="https://jeffhuang.com/hci/"
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              Human-Computer Interaction Lab
            </a>
            {" "} under Dr. Jeff Huang and the Sociotechnical Wellbeing Research Lab under
            Dr. Diana Freed. 
          </blockquote>

          <blockquote>
            I am primarily interested in the field of{" "} <b>human-computer interaction and sociotechnical systems</b>. 
            I love thinking about human narratives in technology to design better products, 
            create better policy, and, ultimately, tell better stories with socially resonsible 
            computing and computational social science. Within this field, I primarily work on 
            and enjoy{" "}
            <a
              href="https://github.com/lijune-choi1/gendertracker"
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              AI
            </a>
            , {" "}
            <a
              href="https://nycha-dashboard.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              data visualization
            </a>
            , robotics, and{" "}
            <a
              href="https://github.com/yhuang2024/debatebase"
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              edtech
            </a>
            . I've always loved teaching and community work, so in addition to my technical work,
            I'm also the head teaching assistant for a {" "}
            <a
              href="https://cs0320.github.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              software engineering class
            </a>
            , emphasizing scalable, sustainable system design.
          </blockquote>

          <blockquote>
            Outside of Brown, my hobbies include{" "}
            <a
              href="https://www.amazon.com/dp/B0D5V2GHDB?ref_=pe_93986420_774957520"
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              writing poetry
            </a>
            , photography, tinkering/crafting, language learning, listening to music, 
            font design (intro and logo are in a font based off my handwriting!) and being outdoors. 
            My all-time favorite book is{" "}
            <a
              href="https://www.goodreads.com/book/show/49127718-anxious-people"
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              Anxious People
            </a>
            {" "}by Fredrik Backman and my current favorite piece of writing is{" "}
            <a
              href="https://www.triangle.house/hanif-abdurraqib-on-seatbelts-and-sunsets"
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              On Seatbelts and Sunsets
            </a>
            
            {" "}by Hanif Abdurraqib. Currently, you can catch me listening to{" "}
            <a
              href="https://open.spotify.com/album/1qSS0T6Ffrb3rFVpizzOuk?si=K3cveL5STSCMYT0mXKjfsQ"
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              underscores
            </a>
            {" "}on repeat while I'm on the train between Boston and Providence.
          </blockquote>

          <blockquote>
            I'd love to chat anytime! Reach out to me via{" "}
            <a
              href="mailto:yuyuan_huang@brown.edu"
              target="_blank"
              rel="noopener noreferrer"
              className="link"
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
              className="link"
            >
              resume
            </a>
            .
          </blockquote>
        </div>
      </div>
    </div>
  )
}

export default HomePage