import { useContext } from "react";
import { UserContext } from "../../contexts/UserContext";

function FormPersonal() {

  const { user, setUser } = useContext(UserContext);

  function handleChange(e) {
    const { name, value } = e.target;

    setUser({
      ...user,
      [name]: value
    });
  }

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "10px",
      width: "300px"
    }}>

      <input
        type="text"
        name="cpf"
        placeholder="000.000.000-00"
        value={user.cpf || ""}
        onChange={handleChange}
      />

      <input
        type="date"
        name="birth"
        value={user.birth || ""}
        onChange={handleChange}
      />

      <input
        type="text"
        name="phone"
        placeholder="(00) 00000-0000"
        value={user.phone || ""}
        onChange={handleChange}
      />

    </div>
  );
}

export default FormPersonal;