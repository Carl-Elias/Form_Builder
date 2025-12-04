export default function FieldSidebar({ addField }) {
  return (
    <div
      style={{ width: "200px", borderRight: "1px solid #ccc", padding: "10px" }}
    >
      <h3>Add Field</h3>

      <button onClick={() => addField("text")}>Text Input</button>
      <br />
      <button onClick={() => addField("number")}>Number</button>
      <br />
      <button onClick={() => addField("select")}>Select</button>
      <br />
      <button onClick={() => addField("date")}>Date</button>
      <br />
      <button onClick={() => addField("image")}>Image Upload</button>
    </div>
  );
}
