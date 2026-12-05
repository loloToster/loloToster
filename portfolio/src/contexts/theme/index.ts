import { createContext, useContext } from "react"
import themedTexts from "@/assets/texts.json"
import ThemeProvider from "./ThemeProvider"

export type ThemedTextKey = keyof typeof themedTexts
export type ThemedText =
  | { dark: string; light: string; shared: undefined }
  | { dark: undefined; light: undefined; shared: string }

interface ThemeContextI {
  dark: boolean
  setDark: (dark: boolean) => void
  getThemedText: (textName: ThemedTextKey, ...params: string[]) => string
}

export const ThemeContext = createContext<ThemeContextI>({
  dark: false,
  setDark: () => null,
  getThemedText: () => "",
})

export const ThemeContextConsumer = ThemeContext.Consumer
export const ThemeContextProvider = ThemeProvider

export const useTheme = () => {
  return useContext(ThemeContext)
}
