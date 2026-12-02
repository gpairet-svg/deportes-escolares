exports.handler = async function () {

    const response = await fetch(
        'https://juegosdeportivos.ecmadrid.org/Calendarios/ObtenerDatosJornadaGrupo?IdDeporte=3&IdCompeticion=121&IdCategoria=406&IdGrupo=229&IdJornada=0&IdEquipo=0'
    );

    const texto = await response.text();

    return {
        statusCode: 200,
        headers: {
            "Content-Type": "application/json"
        },
        body: texto
    };
};