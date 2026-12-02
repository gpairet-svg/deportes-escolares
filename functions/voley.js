exports.handler = async function () {

    try {

        const response = await fetch(
            'https://juegosdeportivos.ecmadrid.org/Calendarios/ObtenerDatosJornadaGrupo?IdDeporte=3&IdCompeticion=121&IdCategoria=406&IdGrupo=229&IdJornada=0&IdEquipo=0'
        );

        return {
            statusCode: 200,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                status: response.status,
                ok: response.ok,
                statusText: response.statusText,
                url: response.url
            })
        };

    } catch (error) {

        return {
            statusCode: 500,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                mensaje: error.message,
                nombre: error.name
            })
        };

    }

};
