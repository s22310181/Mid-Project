import { useEffect, useState } from "react"
import axios from "axios"
import Navbar from "./components/Navbar"
import Profile from "./components/Profile"
import About from "./components/About"
import Skill from "./components/Skill"
import Project from "./components/Project"
import Contact from "./components/Contact"

function App() {

  const [data, setData] = useState(null)
  const [load, setLoad] = useState(true)

  useEffect(() => {
    axios.get("http://localhost:3000/data")
      .then((res) => {
        setData(res.data)
        setLoad(false)
      })
      .catch((err) => {
        console.log("Error ambil data:", err)
        setLoad(false)
      })
  }, [])

  if (load) {
    return <div className="p-10 text-center text-white">Loading...</div>
  }

  if (!data) {
    return <div className="p-10 text-center text-white">Data tidak tersedia</div>
  }

  return (
    <div className="min-h-screen bg-neutral-900 p-6">
      <div className="max-w-3xl mx-auto p-5 space-y-10">

        <Navbar />

        <Profile 
          info={data.profile}
          skills={data.skills}
          projects={data.projects}
        />

        <About text={data.profile.about} />
        <Skill items={data.skills} />
        <Project items={data.projects} />
        <Contact info={data.profile.contact} />

      </div>
    </div>
  )
}

export default App