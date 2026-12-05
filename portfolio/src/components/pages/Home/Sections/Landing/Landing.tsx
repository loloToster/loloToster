import "./landing.scss"

import loloTosterImage from "@/assets/lolotoster.png"
import leonImage from "@/assets/leon.jpg"

import { useTheme } from "@/contexts/theme"
import { useThemedGlitch } from "@/hooks/useThemedGlitch"

import ScrollIndicator from "./ScrollIndicator"

function Landing() {
  const { dark, getThemedText } = useTheme()
  const { ref: glitchRef } = useThemedGlitch({ timing: { duration: 6000 } })

  return (
    <div className="landing">
      <div className={"landing__img" + (dark ? " dark" : "")}>
        <img src={leonImage} alt="Leon" />
        <img src={loloTosterImage} alt="loloToster" />
      </div>
      <div className="landing__desc">
        <h1>
          Hi, I'm{" "}
          <span
            ref={glitchRef}
            className={"landing__name" + (dark ? "" : " light")}
          >
            {getThemedText("name")}
          </span>
        </h1>
        <p>{getThemedText("shortDesc")}</p>
      </div>
      <div className="landing__scroll">
        <ScrollIndicator />
      </div>
    </div>
  )
}

export default Landing
