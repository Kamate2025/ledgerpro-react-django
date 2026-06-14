function TransactionForm () {
    return (
        <div>
            <h2>Add Transaction</h2>
            <form>
                <input type="date"/><br /><br />
                <input type="text" placeholder="description"/><br /><br />
                <select>
                    <option>Income</option>
                    <option>Expenditure</option>
                </select><br /><br />
                <input type="number" placeholder="Balance"/><br /><br />
                <button>Save</button>
            </form>
        </div>
    )
}
export default TransactionForm
