import { createPortal } from "react-dom";
import Button from "./Button";

function ErrorModal({ error }) {
  return createPortal(
    <div className="modal-overlay error-overlay">
      <div
        className="modal-panel error-panel"
        role="alertdialog"
        aria-modal="true"
        aria-label="حدث خطأ"
      >
        <span className="error-icon" aria-hidden="true">
          !
        </span>

        <h1>حدث خطأ</h1>

        <p className="error-message">{error}</p>

        <Button onClick={() => window.location.reload()}>حاول مرة أخرى</Button>
      </div>
    </div>,
    document.body,
  );
}

export default ErrorModal;
