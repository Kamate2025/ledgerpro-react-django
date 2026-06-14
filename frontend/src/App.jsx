import { useState } from 'react'
import Header from './components/Header'
import AddButton from './components/AddButton'
import Footer from './components/Footer'
import TransactionTable from './components/TransactionTable'
import TransactionForm from './components/TransactionForm'


// function App() {
//   const [count, setCount] = useState(0) //Here, setCount is a function that updates the count value
//   const formIsOpen = false
//   return (
//     <div>
//       {/* <Header title='LedgerPro'/>
//       <Header subtitle='Personal Finance Tracker'/>
//       <AddButton text='Add Transaction'/>
//       <br />
//       <br />
//       <br />
//       <br />
//       <Footer /> */}
    
//       <h1>{count}</h1>
//       <button onClick={() => setCount(count+1) } >Increase</button>

//     </div>
//   )
// }

// export default App

function App() {
  const [showForm, setShowForm] = useState(false)
  return (
    <div>
      <Header />
      <AddButton onClick={() => setShowForm(!showForm)}/> <br /><br />
      <TransactionTable /><br /><br />
      <Footer />
      {
        showForm &&
        <TransactionForm />
      }
    </div>
  )
}
export default App