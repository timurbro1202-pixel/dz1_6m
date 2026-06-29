const Btn = ({ num, setNum }) => {
    const plusFive = () => {
        setNum(Math.min(num + 5, 15));
    };

    const minusFive = () => {
        setNum(Math.max(num - 5, 0));
    };

    return (
        <div>
            <button onClick={minusFive} disabled={num === 0}>
                -5
            </button>

            <button onClick={plusFive} disabled={num === 15}>
                +5
            </button>
        </div>
    );
}

export default Btn;
