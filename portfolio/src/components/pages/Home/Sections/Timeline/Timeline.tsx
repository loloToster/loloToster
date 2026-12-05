import "./timeline.scss"

import { motion } from "framer-motion"
import { Link } from "react-router-dom"

import { useTheme, type ThemedTextKey } from "@/contexts/theme"

import SectionHeading from "@/components/SectionHeading/SectionHeading"
import ActionBtn from "@/components/ActionBtn/ActionBtn"

const elements: Array<{
  color: string
  title: ThemedTextKey
  time: ThemedTextKey
  description: ThemedTextKey
  more: string
}> = [
  {
    color: "#10b981",
    title: "osEngTitle",
    time: "osEngTime",
    description: "osEngShortDesc",
    more: "/about#open-source-engineer",
  },
  {
    color: "#f59e0b",
    title: "uniTitle",
    time: "uniTime",
    description: "uniShortDesc",
    more: "/about#warsaw-uni-of-tech",
  },
  {
    color: "#0ea5e9",
    title: "cshTitle",
    time: "cshTime",
    description: "cshShortDesc",
    more: "/about#csh",
  },
  {
    color: "#ef4444",
    title: "beckhoffTitle",
    time: "beckhoffTime",
    description: "beckhoffShortDesc",
    more: "/about#beckhoff",
  },
]

function Cloud({
  idx,
  left,
  floating,
}: {
  idx: number
  left?: boolean
  floating?: boolean
}) {
  const { getThemedText } = useTheme()

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`timeline__cloud ${floating ? "timeline__cloud--floating" : ""} ${left ? "timeline__cloud--left" : ""} timeline__cloud--${idx}`}
    >
      <h2>{getThemedText(elements[idx].title)}</h2>
      <span>{getThemedText(elements[idx].time)}</span>
      <p>{getThemedText(elements[idx].description)}</p>
      <Link to={elements[idx].more}>Learn More ↗</Link>
    </motion.div>
  )
}

function Timeline() {
  const { getThemedText } = useTheme()

  return (
    <div className="timeline">
      <SectionHeading text={getThemedText("homeTimelineHeader")} />
      <div className="timeline__grid">
        <div className="timeline__grid__item timeline__grid__item--dot timeline__grid__item--dot-line timeline__grid__item--dot-line-down">
          <div className="inner"></div>
          <Cloud idx={0} floating left />
        </div>
        <div className="timeline__grid__item timeline__grid__item--line">
          <div className="inner"></div>
        </div>
        <div className="timeline__grid__item timeline__grid__item--dot timeline__grid__item--dot-line timeline__grid__item--dot-line-up">
          <div className="inner"></div>
        </div>
        <div className="timeline__grid__item timeline__grid__item--dot timeline__grid__item--dot-line timeline__grid__item--dot-line-down">
          <div className="inner"></div>
          <Cloud idx={1} floating />
        </div>
        <div className="timeline__grid__item timeline__grid__item--line">
          <div className="inner"></div>
        </div>
        <div className="timeline__grid__item timeline__grid__item--dot timeline__grid__item--dot-line timeline__grid__item--dot-line-up">
          <div className="inner"></div>
        </div>
        <div className="timeline__grid__item timeline__grid__item--dot timeline__grid__item--dot-line timeline__grid__item--dot-line-down">
          <div className="inner"></div>
          <Cloud idx={2} floating />
        </div>
        <div className="timeline__grid__item timeline__grid__item--dot timeline__grid__item--dot-line timeline__grid__item--dot-line-up">
          <div className="inner"></div>
        </div>
        <div className="timeline__grid__item timeline__grid__item--dot">
          <div className="inner"></div>
          <Cloud idx={3} floating />
        </div>
        <div className="timeline__cloud-wrapper timeline__cloud-wrapper--0">
          <Cloud idx={0} />
        </div>
        <div className="timeline__cloud-wrapper timeline__cloud-wrapper--2">
          <Cloud idx={2} />
        </div>
        <div className="timeline__cloud-wrapper timeline__cloud-wrapper--1">
          <Cloud idx={1} />
        </div>
        <div className="timeline__cloud-wrapper timeline__cloud-wrapper--3">
          <Cloud idx={3} />
        </div>
      </div>
      <div className="timeline__more">
        <ActionBtn to="/about">More About me →</ActionBtn>
      </div>
    </div>
  )
}

export default Timeline
