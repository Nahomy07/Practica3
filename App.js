import Saludo from './components/Saludo';
import TarjetaUsuario from './components/TarjetaUsuario';
import Producto  from './components/Producto';
import Boton from './components/Boton';
import Perfil from './components/Perfil';

function App() {

  const listaProductos = [
    {id: 1, nombre: 'Mouse', precio:25.00},
    {id: 2, nombre: 'Monitor', precio:249.50},
    {id: 3, nombre: 'Teclado', precio: 79.99}
  ];

  return(

    <>
    <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        html, body, #root {
          min-height: 100%;
          width: 100%;
          overflow-y: auto;
        }
      `}</style>

    <main style={{
      padding: '2rem',
      maxWidth: '900px',
      margin: '0 auto',
      minHeight: '100vh'
    }}>

    <section>
      <h2>Ejercicio 1: Saludo personalizado</h2>
    <div>
      <Saludo nombre="Nahomy"/>
      <Saludo nombre="Juana"/>
      <Saludo nombre="Maria"/>
    </div>
    </section>

    <section>
      <h2>Ejercicio 2: Tarjeta de usuario</h2>
      <TarjetaUsuario nombre="Luis" edad={30} correo="luis@gmail.com"/>
      <TarjetaUsuario nombre="Monica" edad={28} correo="moni@gmail.com"/>
      <TarjetaUsuario nombre="Javier" edad={35} correo="javi@gmail.com"/>
    </section>

    <section>
      <h2>Ejercicio 3: Listas de productos</h2>
      <ul>
        {listaProductos.map(prod => (
          <Producto
          key={prod.id}
          nombre={prod.nombre}
          precio={prod.precio}
          />
        ))}
      </ul>
    </section>

    <section>
      <h2>Ejercicio 4: Boton reutilizable</h2>
      <div>
        <Boton texto= "Guardar" color="#0cc98a"/>
        <Boton texto= "Eliminar" color="#e62727"/>
        <Boton texto= "Cancelar" color="#f8f54a"/>
        <Boton texto= "Actualizar" color="#296dd4"/>
      </div>
    </section>

    <section>
      <h2>Ejercicio 5: Tarjeta de perfil con imagen</h2>
      <div>
        <Perfil nombre="Juana Rodriguez" profesion="Diseñadora" imagen="recursos/dise.png"/>
        <Perfil nombre="Victor Martinez" profesion="Ingeniero" imagen="recursos/ing.png"/>
        <Perfil nombre="Valeria Lopez" profesion="Chef" imagen="recursos/chef.png"/>
      </div>
    </section>

    </main>
    </>
  );
}

export default App;