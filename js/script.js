document.addEventListener('DOMContentLoaded', () => {
    const commandText = "./whoami.sh";
    const commandElement = document.querySelector('.command .prompt');
    const fullText = "arturo@dev:~$ " + commandText;
    let index = 0;

    // Ocultar el texto original para escribirlo
    commandElement.textContent = ""; 
    document.querySelector('.output').style.opacity = '0'; // Ocultar resultado al inicio

    function typeWriter() {
        if (index < fullText.length) {
            commandElement.textContent += fullText.charAt(index);
            index++;
            setTimeout(typeWriter, 50); // Velocidad de escritura
        } else {
            // Cuando termina de escribir, mostrar el resultado
            setTimeout(() => {
                document.querySelector('.output').style.opacity = '1';
                document.querySelector('.output').style.transition = 'opacity 0.5s ease-in';
            }, 300);
        }
    }

    // Iniciar efecto
    setTimeout(typeWriter, 500);
});