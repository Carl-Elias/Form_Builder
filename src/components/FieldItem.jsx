export default function FieldItem({ field, onSelect, onDelete }) {
  return (
    <div className="field-item" onClick={() => onSelect(field)}>
      <strong>{field.label}</strong>
      <span>({field.type})</span>
      <button
        className="delete-btn"
        onClick={(e) => {
          e.stopPropagation();
          onDelete(field.id);
        }}
      >
        ✖
      </button>
    </div>
  );
}
