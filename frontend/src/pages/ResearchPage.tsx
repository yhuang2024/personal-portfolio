import React, { useState } from "react"
import '../styles/research.css'
import NavBar from '../components/NavBar'

//TODO: alt links

const ResearchPage: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [flippedIndex, setFlippedIndex] = useState<number | null>(null)
  const slides = [
    {
      title: "Family-Centered AI: Building and Sustaining Connections in Multi-Generational Contexts",
      content: (
        <>
          <blockquote>
            The rise of artificial intelligence (AI) has led to a number of questions regarding AI’s impact on relationships and the 
            renegotiation of roles, responsibilities, and authority within family settings. Different members of a family may engage 
            with AI systems at different levels, for different purposes, and with different frequencies. Younger family members may 
            have consistent interaction with AI in educational settings, whereas older family members who are retired or working with 
            technology less often may have little to no interactions with AI. Additionally, at a time when younger family members 
            (children and grandchildren) are growing up surrounded by AI technology while older members (parents and grandparents) are 
            not, the nature of family dynamics and opinions around the adoption of AI technology remain underexplored. We define Family-Centered 
            AI as an approach that emphasizes and uplifts existing relationships within the family unit as a whole, while also seeking to address 
            and satisfy the needs of individual members. This work contributes to conceptualizing and defining Family-Centered AI and examining AI’s 
            nuanced impacts on family units and individual members across contexts and use cases.
          </blockquote>

          <div
            className="button-container"
            onClick={(event) => event.stopPropagation()}
            onPointerDown={(event) => event.stopPropagation()}
          >
            <button
              className="buttons"
              onClick={(event) => {
                event.stopPropagation()
                window.open(
                  "https://dl.acm.org/doi/pdf/10.1145/3785651",
                  "_blank"
                )
              }}
            >
              Workshop Proceedings
            </button>
          </div>
        </>
      ),
    },
    {
      title: "Detect, Don’t Treat, Don’t Abandon: The Trilemma of AI Chatbots and the Need for Human Handoff",
      content: (
        <>
          <blockquote>
            Designed a two-phase human handoff system for AI chatbots to 
            address ethical and legal challenges in the detection of suicidal 
            ideation. Wrote a legal paper analyzing product liability, 
            insurance, and crisis intervention frameworks, arguing that 
            human handoffs should become an industry standard to better protect 
            user safety and company liability. Presented at Brown University's 12th
            Annual Summer Undergraduate Computer Science Research Symposium. Forthcoming in 
            Rutgers University Computer and Technology Law Journal (2027).
          </blockquote>
        </>
      ),
    },
    {
      title: "AI Usage For Therapeutic Support and its Landscape of Accountability",
      content: (
        <>
          <blockquote>
            A technical and ethical study of college students' perceptions of the use of 
            general-purpose AI chatbots in therapeutic settings and the legal and corporate 
            accountability frameworks for such agents in situations of harm. Presented at the
            2026 Annual Boston Security Usability Research Day Conference at Tufts University and
            Brown University's 11th Annual Undergraduate Computer Science Research Symposium.
          </blockquote>

          <div
            className="button-container"
            onClick={(event) => event.stopPropagation()}
            onPointerDown={(event) => event.stopPropagation()}
          >
            <button
              className="buttons"
              onClick={(event) => {
                event.stopPropagation()
                window.open(
                  "/Assets/Documents/AI_Accountability_Paper.pdf",
                  "_blank"
                )
              }}
            >
              Paper Preprint
            </button>
          </div>
        </>
      ),
    },
    {
      title: "Low-Resource Language Models for Kurdish and Narragansett",
      content: (
        <>
          <blockquote>
            Developed low-resource language models for Kurdish and Narragansett
            using BERT and HuggingFace in Python, contributing to more
            inclusive natural language processing technology for 1,800+ people
            in underserved linguistic communities across Rhode Island. Focused
            on equitable language model training, bias detection, and linguistic
            preservation.
          </blockquote>

          <div
            className="button-container"
            onClick={(event) => event.stopPropagation()}
            onPointerDown={(event) => event.stopPropagation()}
          >
            <button
              className="buttons"
              onClick={(event) => {
                event.stopPropagation()
                window.open("https://airesbrown.wixsite.com/mysite", "_blank")
              }}
            >
              Research Group Website
            </button>

            <button
              className="buttons"
              onClick={(event) => {
                event.stopPropagation()
                window.open("https://github.com/jinholee17/airesNLP", "_blank")
              }}
            >
              GitHub
            </button>
          </div>
        </>
      ),
    },
    {
      title: "Urban Air Quality Analysis in Chinatown",
      content: (
        <>
          <blockquote>
            Built a Python tool integrating web scraping and generative AI to
            streamline literature reviews on PubMed, reducing manual search
            time by 25%. Analyzed urban air quality disparities in
            disadvantaged Boston neighborhoods using Python, R, and Excel.
            Presented findings to 200+ community members at Tufts Medical
            Center and Boston Chinatown Neighborhood Center to inform advocacy
            efforts.
          </blockquote>
        </>
      ),
    },
    {
      title: "Direct Air Capture via Metal-Organic Supercontainers",
      image: "/Assets/Images/mosc.png",
      content: (
        <>
          <blockquote>
            Conducted experiments in direct air carbon capture and drug
            delivery. Applied computational and statistical tools for data
            interpretation in Python, R, and Microsoft Excel. Conducted
            literature reviews, authored and edited grant proposals,
            graduate-level theses, and research papers. Presented findings at
            American Chemical Society Regional Conferences (2022, 2023).
          </blockquote>

          <div
            className="button-container"
            onClick={(event) => event.stopPropagation()}
            onPointerDown={(event) => event.stopPropagation()}
          >
            <button
              className="buttons"
              onClick={(event) => {
                event.stopPropagation()
                window.open(
                  "https://usd.technologypublisher.com/tech/Metal-Organic_Super-Containers",
                  "_blank"
                )
              }}
            >
              Learn More
            </button>
          </div>
        </>
      ),
    },
  ]

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <div>
      <NavBar />

      <div id="research-body">
        <div className="gallery">
          <div
            className="gallery-track"
            style={{
              display: "flex",
              transform: `translateX(-${currentIndex * 100}%)`,
              transition: "transform 0.5s ease-in-out",
            }}
          >
            {slides.map((slide, index) => {
              const isFlipped = flippedIndex === index

              const flipCard = () => {
                setFlippedIndex(isFlipped ? null : index)
              }

              const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  flipCard()
                }
              }

              const handleBackClick = (
                event: React.MouseEvent<HTMLDivElement>
              ) => {
                const target = event.target as HTMLElement

                if (target.closest("button, a")) {
                  return
                }

                flipCard()
              }

              return (
                <div
                  key={index}
                  className="project-slide"
                  style={{ minWidth: "100%" }}
                >
                  <div
                    className={`research-card ${isFlipped ? "is-flipped" : ""}`}
                    onKeyDown={handleKeyDown}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isFlipped}
                    aria-label={`Flip ${slide.title} research card`}
                  >
                    <div className="research-card-inner">
                      <div
                        className={`research-card-face research-card-front ${
                          slide.image ? "has-image" : ""
                        }`}
                        onClick={flipCard}
                      >

                      <div className="front-content">
                          <h2>{slide.title}</h2>
                        </div>
                      </div>

                      <div
                        className="research-card-face research-card-back"
                        onClick={handleBackClick}
                      >
                        {slide.content}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <button className="prev" onClick={prevSlide}>
            &laquo;
          </button>

          <button className="next" onClick={nextSlide}>
            &raquo;
          </button>
        </div>
      </div>
    </div>
  )
}

export default ResearchPage