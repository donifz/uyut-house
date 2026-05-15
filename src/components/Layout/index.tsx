import Header from "../Header"

const Layout = ({
  children,
  locale,
}: {
  children: React.ReactNode;
  locale: string;
}) => {
  return (
	<div className="min-h-screen bg-[#f7f4ee] text-[#17231f]">
    <Header locale={locale}/>
      {children}
    </div>
  )
}

export default Layout
