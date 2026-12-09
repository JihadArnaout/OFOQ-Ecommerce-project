import TopHeader from './components/header/TopHeader.jsx'
import BtmHeader from './components/header/BtmHeader.jsx'
import Home from './page/home/home.jsx'

function App() {

  return (
    <>
      <header> 
        <TopHeader />
        <BtmHeader />
      </header>

      <Home />
    </>
  )
}

export default App

