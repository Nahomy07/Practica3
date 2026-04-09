export default function Perfil ({nombre, profesion, imagen}) {
return(
    <div style={styles.card}>
    <img
    src={imagen.startsWith('/') ? imagen : `/${imagen}`}
    alt={`Foto de ${nombre}`}
    style={styles.image}
    onError={(e) => {
        e.target.onError = null;
        e.target.src = '/recursos/perfil.png';
    }}
    />
    <h3 style={styles.nombre}>{nombre}</h3>
    <p style={styles.profesion}>{profesion}</p>
    </div>
);
}

const styles = {
    card: {
        border: '1px solid #e2e8f0',
        borderRadius: '12px',
        padding: '20px',
        textAlign: 'center',
        backgroundColor: '#ffffff',
        boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
        maxWidth: '220px',
    },

    image: {
        width: '90px',
        height: '90px',
        borderRadius: '50%',
        objectFit: 'cover',
        marginBottom: '12px',
        border: '2px solid #cbd5e1',
        backgroundColor: '#f1f5f9'
    },

    nombre: {
        margin: '0 0 6px 0',
        color: '#1e293b',
        fontSize: '17px',
    },

    profesion: {
        margin: 0,
        color: '#64748b',
        fontSize: '14px',
        fontWeight: 500
    }
};