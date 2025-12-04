export default function FieldList({ fields, setSelectedField, deleteField }) {
  return (
    <div style={{ width: "200px" }}>
      <h3>Fields</h3>

      {fields.map((field) => (
        <div
          key={field.id}
          style={{
            padding: "10px",
            border: "1px solid #aaa",
            marginBottom: "10px",
            cursor: "pointer",
          }}
        >
          <strong onClick={() => setSelectedField(field.id)}>
            {field.label}
          </strong>

          <br />

          <button
            onClick={() => deleteField(field.id)}
            style={{ marginTop: "5px", color: "red" }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
