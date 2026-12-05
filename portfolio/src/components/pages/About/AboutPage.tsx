import "./about-page.scss"

import { useEffect } from "react"
import { useLocation } from "react-router-dom"

import loloTosterImage from "@/assets/lolotoster.png"
import leonImage from "@/assets/leon.jpg"

import { useTheme } from "@/contexts/theme"
import PageBase from "@/components/PageBase/PageBase"
import SectionHeading from "@/components/SectionHeading/SectionHeading"

function AboutPage() {
  const { dark, getThemedText } = useTheme()
  const { hash, pathname } = useLocation()

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.slice(1))
      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
      }
    }
  }, [hash, pathname])

  return (
    <PageBase
      accentText={getThemedText("aboutBadge")}
      headerText="About Me"
      descText={"I am " + getThemedText("shortDesc")}
      imgSrc={dark ? loloTosterImage : leonImage}
    >
      <div className="about-page">
        <SectionHeading text="Experience" />
        <div className="exp">
          <div className="exp__title">
            <h2
              id="open-source-engineer"
              className="exp__title__name"
              dangerouslySetInnerHTML={{
                __html: getThemedText("osEngTitleSplit"),
              }}
            ></h2>
            <div className="exp__title__time">{getThemedText("osEngTime")}</div>
          </div>
          <div className="exp__desc">{getThemedText("osEngLongDesc")}</div>
          <div className="exp__title">
            <h2 id="warsaw-uni-of-tech" className="exp__title__name">
              {getThemedText("cshTitle")}
            </h2>
            <div className="exp__title__time">{getThemedText("cshTime")}</div>
          </div>
          <div className="exp__desc">{getThemedText("cshLongDesc")}</div>
          <div className="exp__title">
            <h2
              id="csh"
              className="exp__title__name"
              dangerouslySetInnerHTML={{
                __html: getThemedText("uniTitleSplit"),
              }}
            ></h2>
            <div className="exp__title__time">{getThemedText("uniTime")}</div>
          </div>
          <div className="exp__desc">{getThemedText("uniLongDesc")}</div>
          <div className="exp__title">
            <h2 id="beckhoff" className="exp__title__name">
              {getThemedText("beckhoffTitle")}
            </h2>
            <div className="exp__title__time">
              {getThemedText("beckhoffTime")}
            </div>
          </div>
          <div className="exp__desc">{getThemedText("beckhoffLongDesc")}</div>
        </div>
      </div>
    </PageBase>
  )
}

export default AboutPage
