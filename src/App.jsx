import React, { useState } from "react";
import FieldModal from "./components/FieldModal.jsx";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

export default function App() {
  const [fields, setFields] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedType, setSelectedType] = useState("");

  const handleAddField = (type) => {
    setSelectedType(type);
    setShowModal(true);
  };

  const handleSaveField = (fieldData) => {
    setFields([...fields, fieldData]);
    setShowModal(false);
  };

  // DELETE FIELD
  const handleDeleteField = (index) => {
    setFields(fields.filter((_, i) => i !== index));
  };

  // 🔥 Reordering Function
  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const items = Array.from(fields);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    setFields(items);
  };

  return (
    <div style={{ display: "flex", padding: "20px", gap: "40px" }}>
      {/* LEFT SIDE BUTTONS */}
      <div>
        <h3>Add Field</h3>
        <button onClick={() => handleAddField("text")}>Text Input</button>
        <br />
        <button onClick={() => handleAddField("number")}>Number</button>
        <br />
        <button onClick={() => handleAddField("select")}>Select</button>
        <br />
        <button onClick={() => handleAddField("date")}>Date</button>
        <br />
        <button onClick={() => handleAddField("image")}>Image Upload</button>
      </div>

      {/* CENTER — DRAGGABLE FIELDS LIST */}
      <div
        style={{
          borderLeft: "1px solid #ccc",
          paddingLeft: "30px",
          width: "230px",
        }}
      >
        <h3>Fields (drag to reorder)</h3>

        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="fields">
            {(provided) => (
              <div {...provided.droppableProps} ref={provided.innerRef}>
                {fields.map((f, index) => (
                  <Draggable
                    key={index}
                    draggableId={String(index)}
                    index={index}
                  >
                    {(provided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        style={{
                          padding: "8px",
                          marginBottom: "10px",
                          background: "#f5f5f5",
                          borderRadius: "6px",
                          border: "1px solid #ddd",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          ...provided.draggableProps.style,
                        }}
                      >
                        {/* Drag Handle */}
                        <span
                          {...provided.dragHandleProps}
                          style={{ cursor: "grab" }}
                        >
                          ☰
                        </span>

                        {/* Label */}
                        <span>
                          {f.label} ({f.type})
                        </span>

                        {/* Delete Button */}
                        <button
                          onClick={() => handleDeleteField(index)}
                          style={{
                            background: "red",
                            color: "white",
                            border: "none",
                            padding: "3px 6px",
                            borderRadius: "4px",
                            cursor: "pointer",
                          }}
                        >
                          X
                        </button>
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      </div>

      {/* RIGHT — FORM PREVIEW */}
      <div style={{ borderLeft: "1px solid #ccc", paddingLeft: "30px" }}>
        <h3>Form Preview</h3>

        {fields.map((f, i) => (
          <div
            key={i}
            style={{
              marginBottom: "20px",
              paddingBottom: "10px",
              borderBottom: "1px solid #eee",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <label>{f.label}</label>

              
              
            </div>

            <br />

            {f.type === "text" && (
              <input type="text" placeholder={f.placeholder} />
            )}
            {f.type === "number" && (
              <input type="number" placeholder={f.placeholder} />
            )}
            {f.type === "date" && <input type="date" />}
            {f.type === "image" && <input type="file" accept="image/*" />}
            {f.type === "select" && (
              <select>
                {f.options.map((opt, i) => (
                  <option key={i}>{opt}</option>
                ))}
              </select>
            )}

            {f.description && (
              <p style={{ fontSize: "12px" }}>{f.description}</p>
            )}
          </div>
        ))}
      </div>

      {/* MODAL POPUP */}
      {showModal && (
        <FieldModal
          type={selectedType}
          onClose={() => setShowModal(false)}
          onSave={handleSaveField}
        />
      )}
    </div>
  );
}
