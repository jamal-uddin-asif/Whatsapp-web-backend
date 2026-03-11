const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

// Create a new client instance

   const client = new Client({
        authStrategy: new LocalAuth(),
        puppeteer: {
            headless: true,
        }
    });

let status = 'DISCONNECTED';

const updateStatus = (newStatus) => {
    status = newStatus;
    // socketService.emitStatus(newStatus);
};

// When the client is ready, run this code (only once)
client.once('ready', () => {
    console.log('Client is ready!');
});

// When the client received QR-Code
client.on('qr', async(qr) => {
    console.log('QR RECEIVED', qr);
    const qrImage = await qrcode.generate(qr, {small: true});
});


const sendMessage = async (to, message) => {
    if (status !== 'CONNECTED' || !client) {
        throw new Error('WhatsApp client is not connected');
    }

    try {
        const formattedNumber = to.includes('@c.us') ? to : `${to}@c.us`;
        const response = await client.sendMessage(formattedNumber, message);
        return response;
    } catch (error) {
        logger.error(`Failed to send message to ${to}`, error);
        throw error;
    }
};

// Start your client
// client.initialize();


module.exports = { 
    client,
    sendMessage,
    getStatus: ()=> status,
    
}
