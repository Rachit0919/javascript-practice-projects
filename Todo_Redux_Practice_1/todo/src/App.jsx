
import { Provider } from 'react-redux'
import './App.css'
import { store } from './app/store'
import Todos from './components/Todos'
import AddTodo from './components/AddTodo'

function App() {
 

  return (
    < Provider store={store}>
      <h1>Todo App</h1>
      <AddTodo/>
      <Todos/>
    </Provider>
  )
}

export default App
