import { useState, useEffect } from "react";

export default function FieldEditor({ field, updateField }) {
  const [data, setData] = useState(field);

  // Ensure validations object always exists
  const safeValidations = data.validations || {
    required: false,
    minLength: "",
    maxLength: "",
    pattern: ""
  };

  useEffect(() => {
    setData(field);
  }, [field]);

  if (!field) return <div style={{ width: "300px" }}>Select a field</div>;

  const change = (key, value) => {
    const updated = { ...data, [key]: value };
    setData(updated);
    updateField(field.id, updated);
  };

  const updateValidation = (key, value) => {
    const updated = {
      ...safeValidations,
      [key]: value,
    };
    change("validations", updated);
  };

  return (
    <div style={{ width: "300px" }}>
      <h3>Edit Field</h3>

      {/* Label */}
      <label>Label</label>
      <input
        value={data.label || ""}
        onChange={(e) => change("label", e.target.value)}
      />

      <br />

      {/* Description */}
      <label>Description</label>
      <input
        value={data.description || ""}
        onChange={(e) => change("description", e.target.value)}
      />

      <br />

      {/* Select Options */}
      {data.type === "select" && (
        <div>
          <label>Options (comma separated)</label>
          <input
            value={(data.options || []).join(",")}
            onChange={(e) =>
              change(
                "options",
                e.target.value.split(",").map((o) => o.trim())
              )
            }
          />
        </div>
      )}

      {/* Validations */}
      {(data.type === "text" || data.type === "number") && (
        <div style={{ marginTop: "15px" }}>
          <h4>Validations</h4>

          {/* Required */}
          <label>
            <input
              type="checkbox"
              checked={safeValidations.required}
              onChange={(e) =>
                updateValidation("required", e.target.checked)
              }
            />
            Required
          </label>

          <br />

          {/* Min Length */}
          <label>Min Length</label>
          <input
            type="number"
            value={safeValidations.minLength}
            onChange={(e) =>
              updateValidation("minLength", e.target.value)
            }
          />

          {/* Max Length */}
          <label>Max Length</label>
          <input
            type="number"
            value={safeValidations.maxLength}
            onChange={(e) =>
              updateValidation("maxLength", e.target.value)
            }
          />

          {/* Pattern */}
          <label>Pattern (RegEx)</label>
          <input
            value={safeValidations.pattern}
            onChange={(e) =>
              updateValidation("pattern", e.target.value)
            }
          />
        </div>
      )}
    </div>
  );
}
