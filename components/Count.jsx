import { useState } from 'react'

function Count() {
    const [count, setCount] = useState(0)
    
    return (
        <> <button onClick={() => setCount((count) => count + 1)}>
            count is {count}
        </button>
            <div>Count: {count}</div></>
    )
}

export default Count


const ReusableBlockOfCode = (number, setNumber) => {
    return (
        <button onClick={() => setNumber((number) => number + 1)}>
            count is {number}
        </button>
    )
}