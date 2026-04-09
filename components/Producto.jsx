//import { Color } from "react-native/types_generated/Libraries/Animated/AnimatedExports";

export default function Producto ({ nombre, precio}) {
    return(
        <li style={styles.item}>
            <span style={styles.nombre}>{nombre}</span>
            <span style={styles.precio}>${precio.toFixed(2)}</span>
        </li>
    );
}

const styles = {
    item: {
        display: 'flex',
        justifyContent: 'space-between',
        padding: '10px 12px',
        borderBottom: '1px solid #e2e8f0',
    },
    nombre: { fontWeight: 500, color: '#334155'},
    precio: {color: '#4d5da5', fontWeight: 600}
};