export const renderHome = (container) => {
    container.innerHTML = `
        <div class="hero">
            <div class="hero-content">
                <h1>Mecani-<span>koc</span></h1>
                <p>La mejor plataforma nacional para comprar sus herramientas mecánicas, sé parte del cambio, sé un mecánico preparado.</p>
                <div style="display: flex; gap: 1rem;">
                    <a href="#/inventario" class="btn btn-primary" style="font-size: 1.125rem; padding: 1rem 2.5rem;">Ver Catálogo</a>
                    <a href="#/registro" class="btn btn-outline" style="font-size: 1.125rem; padding: 1rem 2.5rem;">Unirse ahora</a>
                </div>
            </div>
            <div class="hero-image-placeholder">
                <span style="font-size: 1.25rem; font-weight: 600;">[Espacio para Imagen]</span>
            </div>
        </div>
        <div>
            <h2 style="color: var(--text-main); margin-bottom: 2rem; font-size: 2rem; text-align: center;">Sobre nosotros</h2>
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem;">
                <div style="height: 200px; background: var(--card-bg); border: 1px solid var(--border-color); border-radius: var(--radius-lg); box-shadow: var(--shadow-sm); display: flex; align-items: center; justify-content: center; color: var(--text-muted);">Calidad Garantizada</div>
                <div style="height: 200px; background: var(--card-bg); border: 1px solid var(--border-color); border-radius: var(--radius-lg); box-shadow: var(--shadow-sm); display: flex; align-items: center; justify-content: center; color: var(--text-muted);">Envío Rápido</div>
                <div style="height: 200px; background: var(--card-bg); border: 1px solid var(--border-color); border-radius: var(--radius-lg); box-shadow: var(--shadow-sm); display: flex; align-items: center; justify-content: center; color: var(--text-muted);">Soporte 24/7</div>
            </div>
        </div>
    `;
};
