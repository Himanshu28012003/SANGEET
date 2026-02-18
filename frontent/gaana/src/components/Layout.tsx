import type { ReactNode } from "react"
import Navbar from "./Navbar"
import Sidebar from "./Sidebar"
import Songplaylist from "./Songplaylist"

interface LayoutProps {
    children: ReactNode
}

const Layout = ({children}: LayoutProps) => {
  return (
    <div className="h-screen">
        <div className="h-[90%] flex">
            <Sidebar/>
            <div className="w[100%] m-2 px-6 pt-4 rounded bg-[#121212] text-white overflow-auto
             lg:w-[75%] lg:ml-0">
                <Navbar/>
                {children}
             </div>
        </div>
        <Songplaylist/>
    </div>
  )
}

export default Layout