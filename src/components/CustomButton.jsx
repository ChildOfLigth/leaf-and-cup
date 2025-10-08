import "../style/CustomButton.scss";

export function CustomButton({ children, ...props }) {
  return (
    <button className="custom-btn" {...props}>
      <div className="custom-btn_children">{children}</div>
    </button>
  );
}
