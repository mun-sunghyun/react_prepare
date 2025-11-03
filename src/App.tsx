import { Routes, Route } from "react-router-dom"
import Layout from "./Layout"

function App() {
  return(
    <Layout>
      <Routes>
        <Route path="/" element={<p className="pt-[200px]">홈페이지에 오신 것을 환영합니다!</p>} />
      </Routes>
    </Layout>  
    
  )
}

export default App
