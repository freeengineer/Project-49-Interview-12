import React, { useState } from "react";
import "./styles.css";

const INITIAL_LIST = [
  { name: "Domates", value: 55.0 },
  { name: "Marul", value: 25.5 },
  { name: "Ekmek", value: 10.99 },
];

function App() {
  return <ItemValueList />;
}

const ItemValueList = () => {
  const [list, setList] = useState(INITIAL_LIST);
  const [itemName, setItemName] = useState("");
  const [itemValue, setItemValue] = useState("");

  const isvalid = (val) => {
    const regex = /^\d+(\.\d{1,2})?$/;
    return regex.test(val) && parseFloat(val) >= 0;
  };

  function handleAdd() {
    const trimm = itemName.trim();

    if (itemName.trim() === "" || !isvalid(itemValue)) return;

    const inList = list.some(
      (item) => item.name.toLowerCase() === trimm.toLowerCase()
    );

    if (inList) {
      alert("Bu ürün zaten listede var!");
      return;
    }

    const newItem = {
      name: itemName.trim(),
      value: parseFloat(itemValue),
    };
    setList([...list, newItem]);
    setItemName("");
    setItemValue("");
  }

  function handleDelete(index) {
    const newList = list.filter((_, i) => i !== index);
    setList(newList);
  }

  // KODUNUZ BURAYA GELECEK

  return (
    <div className="box">
      <div>
        <input
          type="text"
          placeholder="Ürün adını girin"
          value={itemName}
          onChange={(e) => setItemName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Ürün fiyatını girin"
          value={itemValue}
          onChange={(e) => setItemValue(e.target.value)}
          min={0}
        />
        <button
          className="add-btn"
          onClick={handleAdd}
          // disabled={itemName.trim() === "" || !isvalid(itemValue)}
        >
          Ekle
        </button>
      </div>
      <div className="list">
        {list.map((item, index) => (
          <li key={index}>
            {item.name} - ${item.value.toFixed(2)}
            <button
              className="del-btn"
              onClick={() => handleDelete(index)}
              style={{ marginLeft: "10px" }}
            >
              Sil
            </button>
          </li>
        ))}
        {/* <ul>
          <li>Ürün 1</li>
          <li>Ürün 2</li>
          <li>Ürün 3</li>
        </ul>
        <button className="del-btn">Sil</button> */}
      </div>
    </div>
  );
};

export default App;
