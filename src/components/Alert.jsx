import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function Alert() {
  const [show, setShow] = useState(false);

  return (
    <>
      <button onClick={() => setShow(true)}>
        Mostrar alerta
      </button>

      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            transition={{ duration: 0.5 }}
            style={{
              background: "#ffdddd",
              padding: "15px",
              marginTop: "10px",
              borderRadius: "5px",
            }}
          >
            <p>
              Alerta ativo!
              <button
                onClick={() => setShow(false)}
                style={{ marginLeft: "10px" }}
              >
                X
              </button>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
