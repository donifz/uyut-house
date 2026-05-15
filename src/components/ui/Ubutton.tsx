const Ubutton = ({className = "", children}:{className?:string, children:React.ReactNode}) => {
  return (
	<button className={"inline-flex items-center justify-center rounded-[6px] bg-[#17352f] px-6 py-4 text-[15px] font-semibold text-white transition hover:bg-[#9b5e43] "+className}>
		{children}
	</button>
  )
}

export default Ubutton
