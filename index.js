import express from 'express';
import conectarDB from './config/db.js';
import cors from 'cors';
import dotenv from 'dotenv';
import veterinarioRoutes from './routes/veterinarioRoutes.js';
import pacienteRoutes from './routes/pacienteRoutes.js';

dotenv.config();
console.log('MONGO_URI:', process.env.MONGO_URI);

const app = express();
app.use(express.json()); 

await conectarDB(); 

const dominiosPermitidos = [process.env.FRONTEND_URL];

const corsOptions = {
    origin: function(origin, callback) {
        if(dominiosPermitidos.indexOf(origin) !== -1) {
            // El origien del request está permitido
            callback(null, true);
        } else {
            callback(new Error('No permitido por CORS'));
        }
    }
}

app.use(cors(corsOptions));

app.use('/api/veterinarios', veterinarioRoutes);
app.use('/api/pacientes', pacienteRoutes);

const port = process.env.port || 4000;

app.listen(port, () => {
    console.log('Servidor funcionando en el puerto:', port);
});