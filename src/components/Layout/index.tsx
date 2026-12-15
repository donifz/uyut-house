import Header from "../Header"
import MobileBar from "../MobileBar"

const Layout = ({
  children,
  locale,
  path = "",
  whatsappHref,
}: {
  children: React.ReactNode;
  locale: string;
  path?: string;
  whatsappHref?: string;
}) => {
  return (
	<div className="min-h-screen bg-[#f7f4ee] text-[#17231f]">
    <Header locale={locale} path={path}/>
      {children}
      <MobileBar locale={locale} whatsappHref={whatsappHref}/>
    </div>
  )
}

export default Layout
