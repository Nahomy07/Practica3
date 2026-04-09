export default function Boton ({ texto, color }) {
    return (
        <button
        style={{...styles.base, backgroundColor: color || '#64748b', color: '#ffffff'}}
        onClick={() => console.log(`Boton "${texto}" clikeado`)}>{texto}
        </button>
    );
}

const styles = {
    base: {
        padding: '10px 20px',
        fontSize: '15px',
        border: 'none',
        borderRadius: '6px',
        cursor: 'pointer',
        fontWeight: 500,
        marginRight: '8px',
        marginBottom: '8px',
        transition: 'opacity 0.2s',
    }
};