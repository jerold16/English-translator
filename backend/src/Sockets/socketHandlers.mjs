export const initSocket = (io) => {
    console.log('Init called');
    io.on('connection', (socket) => {
        console.log('Socket connected :', socket.id);
        // Sockets have to write here





        socket.on('disconnect', () => {
            console.log('Socket disconnected :', socket.id);

        })
    })
}