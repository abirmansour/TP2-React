import React, { useState} from "react";

function Counter() {
    const [count, setCount] = useState(0);
    return (
        <div>
            <h3>Compteur : {count}</h3>
            <button onClick={() => setCount(count + 1)}>+ Incrémenter</button>
            <button onClick={() => setCount(count - 1)}>- Décrémenter</button>
        </div>
    )
}

export default Counter;