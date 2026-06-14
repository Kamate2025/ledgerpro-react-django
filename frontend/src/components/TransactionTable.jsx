import { useEffect, useState } from 'react'
// function TransactionTable() {
//     const transactions = [
//         {
//             id: 1,
//             date: '14/06/2026',
//             description: 'salary',
//             transaction_type: 'Income',
//             balance: 500000
//         },
//         {
//             id: 2,
//             date: '14/05/2026',
//             description: 'Fuel',
//             transaction_type: 'Expenditure',
//             balance: 450000
//         }
//     ]
//     return (
//         <table border='1'>
//             <thead>
//                 <tr>
//                     <th>Date</th>
//                     <th>Description</th>
//                     <th>Type</th>
//                     <th>Balance</th>
//                     <th>Action</th>
//                 </tr>
//             </thead>
//             <tbody>
//                 {
//                     transactions.map((transaction) => (
//                         <tr key={transaction.id}>
//                             <td>{transaction.date}</td>
//                             <td>{transaction.description}</td>
//                             <td>{transaction.transaction_type}</td>
//                             <td>{transaction.balance}</td>
//                             <td>
//                                 <button>View</button>
//                                 <button>Edit</button>
//                                 <button>Delete</button>
//                             </td>
//                         </tr>
//                     ))
//                 }
//             </tbody>
//         </table>
//     )
// }


function TransactionTable() {
    const [transactions, setTransactions] = useState([])
    useEffect(() => {
        fetch('http://127.0.0.1:8000/api/transactions/').then(response => response.json()).then(data => {
            setTransactions(data)
        })
    }, [])

    return (
        <table border='1'>
            <thead>
                <tr>
                    <th>Date</th>
                    <th>Description</th>
                    <th>Type</th>
                    <th>Balance</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {
                    transactions.map((transaction) => (
                        <tr key={transaction.id}>
                            <td>{transaction.date}</td>
                            <td>{transaction.description}</td>
                            <td>{transaction.transaction_type}</td>
                            <td>{transaction.balance}</td>
                            <td>
                                <button>View</button>
                                <button>Edit</button>
                                <button>Delete</button>
                            </td>
                        </tr>
                    ))
                }
            </tbody>
        </table>
    )
}

export default TransactionTable
