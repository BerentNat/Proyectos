const crypto = require('crypto');
const readline = require('readline');

// ⚠️ IMPORTANTE: AQUÍ DEBES PEGAR EXACTAMENTE LA MISMA FRASE QUE PUSISTE EN TU PROYECTO
const SECRET_KEY = 'BYLATAN'; 

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("\n========================================");
console.log("🏭 FABRICA DE LLAVES - NATALY TKD");
console.log("========================================\n");

rl.question('➡️  Ingresa el ID de Hardware del cliente: ', (id) => {
    // Esta es la misma fórmula matemática que usa tu programa
    const token = crypto.createHmac('sha256', SECRET_KEY)
                 .update(id.trim().toUpperCase())
                 .digest('hex')
                 .substring(0, 16)
                 .toUpperCase();
    
    console.log("\n----------------------------------------");
    console.log("✅ CLAVE GENERADA:");
    console.log(`🔑 ${token}`);
    console.log("----------------------------------------\n");
    
    // Dejamos la ventana abierta para que puedas copiar
    rl.question('Presiona ENTER para salir...', () => {
        rl.close();
    });
});