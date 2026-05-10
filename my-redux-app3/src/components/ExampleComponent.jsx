import {useSelector, useDispatch} from "react-redux"
import { increment, decrement, fetchUsers } from "../redux/slices/exampleSlice"

function Counter () {

    const dispatch = useDispatch()
    const {value, users, status, error} = useSelector((state) => state.counter)


    return(
        <div>
            <h1>Reduce Counter</h1>
            <h2>{value}</h2>

            <button onClick={()=>dispatch(increment())}>
                Increment
            </button>

            <button onClick={()=>dispatch(decrement())}>
                    Decrement
            </button>

            <hr />

            <button
                    onClick={()=>dispatch(fetchUsers())}
            >
                   Load users
            </button>

            {status === 'loading' &&
                    <h3>Loading...</h3>
            }

             {status === 'failed' &&
                <h3>Error: {error}</h3>
            }

            {status === 'succeeded' && (
                <ul>
                    {users.map((user) => (
                        <li key={user.id}>
                             {user.name}
                        </li>
                    ))}
                </ul>
            )
            }

        </div>
    )
}

export default Counter