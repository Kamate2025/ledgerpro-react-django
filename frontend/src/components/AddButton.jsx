// function AddButton({ text }) {
//     return (
//         <button>{ text }</button>
//     )
// }
// export default AddButton

function AddButton({ onClick }) {
    return (
        <button onClick={onClick}>Add Transaction</button>
    )
}
export default AddButton