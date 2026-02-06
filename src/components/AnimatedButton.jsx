import { motion } from "framer-motion";

export default function AnimatedButton() {
    return (
        <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            style={{
                padding: "10px 20px",
                cursor: "pointer",
            }}
        >
            Enviar
        </motion.button>
    );
}