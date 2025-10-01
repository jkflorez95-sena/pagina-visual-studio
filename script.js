document.getElementById('turnoForm').addEventListener('submit', function(e) { 
    e.preventDefault();
    const inputs = e.target.querySelectorAll('input');
    const nombre = inputs[0].value;
    const fecha = inputs[1].value; 
    const horaInicio = inputs[2].value;
    const horaFin = inputs[3].value; 

    const nuevoTurno = document.createElement('li');
    nuevoTurno.textContent = `${nombre} - ${fecha} de ${horaInicio} a ${horaFin}`;

    document.getElementById('listaTurnos').appendChild(nuevoTurno); 
    e.target.reset(); 
    });