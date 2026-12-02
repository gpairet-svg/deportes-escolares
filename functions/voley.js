exports.handler = async function () {

    return {
        statusCode: 200,
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            test: "ok",
            fecha: new Date().toISOString()
        })
    };

};
