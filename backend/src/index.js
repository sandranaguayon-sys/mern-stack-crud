require('dotenv').config(); //Importa variables para que esten disponibles
const app = require('./app'); //Define servidor
require('./database'); //Conecta DB

//app.listen(4000, () => console.log('Listening on port http://localhost:4000'));

async function main(){
    await app.listen(app.get('port'));
    console.log(`Listening on port http://localhost:${ app.get('port') }`);
}

main();