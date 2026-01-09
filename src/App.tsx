import './App.css'
import ListaDePacotes from './ListaDePacotes';
import PacoteProvider from './PacoteContext';


function App() {

  return (
    <PacoteProvider>
      <ListaDePacotes />
    </PacoteProvider>
      
  )
}

export default App
