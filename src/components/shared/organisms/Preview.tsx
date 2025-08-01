import Dash from "./../../../../public/HalfDash.png"

const Preview = () => {
  return (
    <section className="flex h-screen w-full items-center justify-center">
      <aside className="flex h-full w-1/2 items-center justify-center">
        <h1 className="quick text-4xl font-bold text-[#2B3E6C]">
          Control Different Cloud Providers Through Inariam , Single Powerful
          Cloud Manager
        </h1>
      </aside>
      <aside
        className="h-full w-5/12"
        style={{
          backgroundImage: `url(${Dash.src})`,
          backgroundPosition: "center",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      ></aside>
    </section>
  )
}

export default Preview
