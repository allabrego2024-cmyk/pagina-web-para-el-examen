function avanzarAlCatalogo() {
    document.getElementById('panelPrincipal').style.display = 'none';
    document.querySelector('.contenedor-video-fondo').style.display = 'none';
    document.getElementById('panelInicial').style.display = 'block';
    window.scrollTo(0, 0);
}

function verInvestigacion(numero) {
    document.getElementById('panelInicial').style.display = 'none';
    document.getElementById('panel' + numero).style.display = 'flex';
    window.scrollTo(0, 0);

    var panel = document.getElementById('panel' + numero);
    var iframes = panel.querySelectorAll('iframe[data-src]');
    iframes.forEach(function(iframe) {
        iframe.src = iframe.getAttribute('data-src');
    });
}

function volverInicio() {
    var paneles = document.querySelectorAll('.panel-investigacion');
    paneles.forEach(function(panel) {
        var iframes = panel.querySelectorAll('iframe');
        iframes.forEach(function(iframe) {
            iframe.src = '';
        });

        var videos = panel.querySelectorAll('video');
        videos.forEach(function(video) {
            video.pause();
            video.currentTime = 0;
        });

        panel.style.display = 'none';
    });

    document.getElementById('panelInicial').style.display = 'block';
    window.scrollTo(0, 0);
}