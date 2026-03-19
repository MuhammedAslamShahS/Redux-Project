import { useDispatch, useSelector } from "react-redux";
import "./Counter.css";
import { increment, decrement } from "../Redux/Reducer/Reducer";
const Counter = () => {
    const count = useSelector((state) => state.counter.value);
    const dispatch = useDispatch();
    return (
        <div className="counter-container">
            <h2 className="counter-title">Counter</h2>
            <p className="counter-value">{count}</p>

            <div className="counter-buttons">
                <button className="counter-btn decrement-btn" onClick={() => dispatch(decrement())}>
                    -
                </button>
                <button className="counter-btn increment-btn" onClick={() => dispatch(increment())}>
                    +
                </button>
            </div>
        </div>
    );
};

export default Counter;
