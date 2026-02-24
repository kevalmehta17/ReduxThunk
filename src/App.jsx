
import './App.css'
import { useDispatch, useSelector } from 'react-redux';
import { fetchTodos } from './redux/slice/todo';

function App() {
  const dispatch = useDispatch();
  const isLoading = useSelector(state => state.todo.isLoading);
  const fetchedData = useSelector(state => state.todo.data);
  console.log("fetchedData",fetchedData)
  if(isLoading) {
    return <h1>Loading...</h1>
  }
  return (
    <>
      <button onClick={() => dispatch(fetchTodos())}>Fetch Todo</button>
      {fetchedData &&  fetchedData.map((item) => (
        <div key={item.id}>
          <h3>{item.title}</h3>
        </div>
      ))}
    </>
  )
}

export default App
