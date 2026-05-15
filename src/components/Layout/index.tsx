import Header from "../Header"

const Layout = ({children}:{children:React.ReactNode}) => {
  return (
	<div className="min-h-screen bg-[#f7f4ee] text-[#17231f]">
    <Header/>
      {children}
    </div>
  )
}

export default Layout
