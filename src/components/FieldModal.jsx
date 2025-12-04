import React, { useState } from "react";

export default function FieldModal({ type, onClose, onSave }) {
  const [label, setLabel] = useState("");
  const [placeholder, setPlaceholder] = useState("");
  const [description, setDescription] = useState("");
  const [options, setOptions] = useState("");

  const save = () => {
    const fieldData = {
      type,
      label,
      placeholder,
      description,
      options: type === "select" ? options.split(",") : [],
    };

    onSave(fieldData);
  };

  return (
    <div style={modalStyle}>
      <div style={boxStyle}>
        <h3>Add {type} field</h3>

        <label>Label</label>
        <input value={label} onChange={(e) => setLabel(e.target.value)} />

        <label>Description</label>
        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        {(type === "text" || type === "number") && (
          <>
            <label>Placeholder</label>
            <input
              value={placeholder}
              onChange={(e) => setPlaceholder(e.target.value)}
            />
          </>
        )}

        {type === "select" && (
          <>
            <label>Options (comma separated)</label>
            <input
              value={options}
              onChange={(e) => setOptions(e.target.value)}
            />
          </>
        )}

        <br />
        <div style={{ marginTop: "20px" }}>
          <button onClick={save}>Save</button>
          <button onClick={onClose} style={{ marginLeft: "15px" }}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

const modalStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100vw",
  height: "100vh",
  background: "rgba(0,0,0,0.5)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const boxStyle = {
  width: "400px",
  background: "#fff",
  padding: "20px",
  borderRadius: "8px",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
};
