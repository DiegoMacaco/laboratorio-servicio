import React, { useState, useEffect } from "react";


export default function App() {

  type Galerias_exam={
  id: string ;
  author: String;
  width: number;
  height: number;
  url: string;
  download_url: string;
};
	const [datos, setDatos] = useState<Array<Galerias_exam>>([]);

	const obtenerDatos = async () => {
		try {
			const resultado = await fetch("https://picsum.photos/v2/list?page=2&limit=25").then((res) => res.json());
			setDatos(resultado);
		} catch (error) {
			console.log("ERROR IMPORTA DATOS", error);
		}
	};

	useEffect(() => {
		obtenerDatos();
	}, []);


  return (
    <div className="container">
      <h1>Galeria de Imagenes </h1>
      {datos.map((dato) => (
        <div key={dato.id} >
          <img src={dato.download_url} alt={`imagen del autor ${dato.author}`} style={{ width: "50%", maxWidth: "450px" }} />
          <h3 > Autor:{dato.author}</h3>
        </div>
      ))}
 </div>
 );
}