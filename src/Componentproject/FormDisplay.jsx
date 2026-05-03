import "./Display.css";
import { useContext, useState } from "react";
import { UserContext } from "./FormMain";

export default function FormDisplay() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [color, setColor] = useState("");

  const { user, setUser } = useContext(UserContext);

  function handleSubmit(e) {
    e.preventDefault();

    if (!name || !email || !color) {
      alert("Please fill all fields");
      return;
    }

    setUser([...user, { name, email, color }]);

    setName("");
    setEmail("");
    setColor("");
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <select value={color} onChange={(e) => setColor(e.target.value)}>
          <option value="">Select Color</option>
          <option value="red">Red</option>
          <option value="green">Green</option>
          <option value="blue">Blue</option>
        </select>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
