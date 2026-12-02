exports.handler = async function () {

    try {

        const response = await fetch(
            'https://juegosdeportivos.ecmadrid.org/Calendarios/ObtenerDatosJornadaGrupo?IdDeporte=3&IdCompeticion=121&IdCategoria=406&IdGrupo=229&IdJornada=0&IdEquipo=0'
        );

        const texto = await response.text();

        return {
            statusCode: 200,
            body: texto
        };

    } catch(error) {

        return {
            statusCode: 500,
            body: JSON.stringify({
                mensaje: error.message,
                stack: error.stack
            })
        };

    }

};
