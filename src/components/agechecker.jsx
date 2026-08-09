import { useState } from "react";
import { FaChild, FaUser } from "react-icons/fa";

function Agechecker() {
  const [age, setAge] = useState(16);

  const increaseAge = () => {
    setAge(age + 1);
  };

  const decreaseAge = () => {
    if (age > 0) {
      setAge(age - 1);
    }
  };

  return (
    <div className="container">
      <h2>Age Checker</h2>

      <h3>Your Age: {age}</h3>

      <div className="icon">
        {age >= 18 ? <FaUser /> : <FaChild />}
      </div>

      <h2>
        {age >= 18 ? "You are an Adult" : "You are a Minor"}
      </h2>

      <button onClick={increaseAge} className="btn">
        Increase Age
      </button>

      <button onClick={decreaseAge} className="btn">
        Decrease Age
      </button>
    </div>
  );
}

export default Agechecker;