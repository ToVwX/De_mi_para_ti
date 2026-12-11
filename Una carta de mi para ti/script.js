const envoltura = document.querySelector('.envoltura-sobre');
const carta = document.querySelector('.carta');
const musica = document.getElementById('musica');
let musicaIniciada = false;

document.addEventListener('click', (e) => {
    if(e.target.matches(".sobre") || 
       e.target.matches(".solapa-izquierda") || 
       e.target.matches(".solapa-derecha") ||
       e.target.matches(".corazon")) {

        // Reproducir música solo la primera vez
        if (!musicaIniciada) {
            musica.play().catch((error) => {
                console.log("No se pudo reproducir:", error);
            });
            musicaIniciada = true;
        }

        envoltura.classList.toggle('abierto');
        envoltura.classList.toggle('desactivar-sobre');

        if(!carta.classList.contains('abierta')) {
            setTimeout(() => {
                carta.classList.add('mostrar-carta');

                setTimeout(() => {
                    carta.classList.remove('mostrar-carta');
                    carta.classList.add('abierta');
                }, 500);
            }, 1000);
        }
    } else if (e.target.matches(".envoltura-sobre *")) {
        envoltura.classList.remove('abierto');

        if(carta.classList.contains('abierta')) {
            carta.classList.add('cerrando-carta');
            envoltura.classList.remove('desactivar-sobre');

            setTimeout(() => {
                carta.classList.remove('cerrando-carta');
                carta.classList.remove('abierta');
            }, 500);
        }
    }
});