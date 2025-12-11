import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const showToast = (title, message, type = "info") => {
  toast[`${type}`](
    <div>
      <strong>{title}</strong>
      <div>{message}</div>
    </div>,
    {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "colored",
    }
  );
};
