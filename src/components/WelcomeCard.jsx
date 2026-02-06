import { motion } from "framer-motion";

export default function WelcomeCard() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
            style={{
                padding: "20px",
                background: "#eee",
                borderRadius: "8px",
                marginBottom: "20px",
            }}
        >
            <h2>Bem-vindo!</h2>
            <p>Esssa animação foi feita com Framer Motion</p>
        </motion.div>
    );
}