export default function FormPreview({ fields }) {
  return (
    <div
      style={{ width: "300px", borderLeft: "1px solid #ccc", padding: "10px" }}
    >
      <h3>Form Preview</h3>

      <form>
        {fields.map((f) => (
          <div key={f.id} style={{ marginBottom: "15px" }}>
            <label>{f.label}</label>

            {f.type === "text" && (
              <input type="text" placeholder={f.placeholder} />
            )}

            {f.type === "number" && (
              <input
                type="number"
                min={f.validations.minValue}
                max={f.validations.maxValue}
              />
            )}

            {f.type === "select" && (
              <select>
                {f.options.map((o, i) => (
                  <option key={i}>{o}</option>
                ))}
              </select>
            )}

            {f.type === "date" && <input type="date" />}

            {f.type === "image" && <input type="file" accept="image/*" />}

            {f.description && <small>{f.description}</small>}
          </div>
        ))}
      </form>
    </div>
  );
}
