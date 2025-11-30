import { Outlet } from "react-router-dom"
import Header from "../components/header"

const RootLayout = () => {
  return (
    <div className="h-screen w-screen pt-38">
      <Header />
      <main>
        <Outlet /> 
      </main>
      {/* <Footer /> */}
    </div>
  )
}

export default RootLayout
