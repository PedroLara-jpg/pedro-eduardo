import { useContext } from "react";
import { UserContext } from "../../contexts/UserContext";

function FormAddress() {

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
        name="street"
        placeholder="Endereço"
        value={user.street || ""}
        onChange={handleChange}
      />

      <input
        type="text"
        name="number"
        placeholder="Número"
        value={user.number || ""}
        onChange={handleChange}
      />

      <input
        type="text"
        name="cep"
        placeholder="CEP"
        value={user.cep || ""}
        onChange={handleChange}
      />

      
      <select
        name="state"
        value={user.state || ""}
        onChange={handleChange}
      >
        <option value="">Selecione um estado</option>
        <option value="PR">Paraná</option>
        <option value="SP">São Paulo</option>
        <option value="SC">Santa Catarina</option>
      </select>

    </div>
  );
}

export default FormAddress;