import { useEffect, useState } from "react"
import themedTexts from "@/assets/texts.json"
import { ThemeContext } from "."

type ThemedText =
  | { dark: string; light: string; shared: undefined }
  | { dark: undefined; light: undefined; shared: string }

function ThemeContextProvider(props: { children: React.ReactNode }) {
  const [dark, setDark] = useState(() => {
    if (typeof window === "undefined") return true

    return (
      window.location.hostname === "localhost" ||
      window.location.hostname === "lolotoster.com"
    )
  })

  useEffect(() => {
    document.body.classList.toggle("dark-theme", dark)
    document.body.classList.toggle("light-theme", !dark)
  }, [dark])

  return (
    <ThemeContext.Provider
      value={{
        dark,
        setDark,
        getThemedText(textName, ...params) {
          const texts = themedTexts[textName] as ThemedText
          let text = (
            texts.shared ? texts.shared : texts[dark ? "dark" : "light"]
          ) as string

          params.forEach(param => (text = text.replace("%$%", param)))

          return text
        },
      }}
    >
      <div className={dark ? "dark-theme" : "light-theme"}>
        {props.children}
      </div>
    </ThemeContext.Provider>
  )
}

export default ThemeContextProvider
