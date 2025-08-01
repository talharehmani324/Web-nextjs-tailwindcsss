const Title = ({ ...props }) => {
  return (
    <h1 className="quick py-5 text-center text-xl font-bold leading-9 text-[#2B3E6C] md:text-2xl">
      {props.children}
    </h1>
  )
}

export default Title
