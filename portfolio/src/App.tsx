import "./index.scss"

import { StrictMode } from "react"
import { Outlet, ScrollRestoration, useLocation } from "react-router-dom"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { Helmet } from "react-helmet"

import { ThemeContextProvider, ThemeContextConsumer } from "@/contexts/theme"

import Header from "@/components/Header/Header"
import Footer from "@/components/Footer/Footer"

const queryClient = new QueryClient()

function App() {
  const location = useLocation()

  return (
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <ThemeContextProvider>
          <ThemeContextConsumer>
            {({ dark, getThemedText }) => (
              <>
                <Helmet>
                  <title>{getThemedText("pageTitle")}</title>
                  <link
                    rel="icon"
                    type="image/x-icon"
                    href={dark ? "/toast.ico" : "/blobs.ico"}
                  />
                </Helmet>
                {location.pathname !== "/" && <Header />}
                <Outlet />
                <ScrollRestoration />
                <Footer />
              </>
            )}
          </ThemeContextConsumer>
        </ThemeContextProvider>
      </QueryClientProvider>
    </StrictMode>
  )
}

export default App
