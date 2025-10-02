import './App.css'
import { FetchExample } from '../components/FetchExample'
import { UserList} from "../components/FetchExampleWithApi"
import { ButtonComponentExample } from '../components/ComponentExample'

function App() {

  return (
    <>
      <div>
        <UserList/>
        <ButtonComponentExample text={"BUTAO"} onClick={() => alert("ihu")}>
        </ButtonComponentExample>
        <FetchExample/>
      </div>
    </>
  )
}

export default App
