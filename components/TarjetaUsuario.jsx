//import { Color } from "react-native/types_generated/Libraries/Animated/AnimatedExports";

export default function TarjetaUsuario ({ nombre,edad,correo }) {
    return (
        <div style={styles.card}>
            <h2 style={styles.nombre}>{nombre}</h2>
            <p><strong>Edad:</strong>{edad} años</p>
            <p><strong>Correo:</strong>{correo}</p>
        </div>
    );
}

const styles = {
    card: {
        border: '1px solid #cbd5e1',
        borderRadius: '10px',
        padding: '16px',
        margin: '12px 0',
        maxWidth: '280px',
        backgroundColor: '#ffffff',
        boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
    },
    nombre: {margin: '0 0 10px 0', color: '#1e293b'}
};