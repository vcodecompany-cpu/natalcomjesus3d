// Add a record after validating a real slicing session with its complete profile.
const verifiedRuns = []

function escape(value) {
  return String(value).replace(/[&<>"']/g, (character) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character])
}

export function renderTechnicalShowcase() {
  return verifiedRuns.map((run) => {
    const specs = [
      ['Impressora', run.printer], ['Material', run.material], ['Dimensões', run.dimensions],
      ['Altura de camada', run.layer], ['Perfil', run.profile], ['Tempo estimado', run.time],
      ['Filamento estimado', run.filament], ['Suportes', run.supports], ['Peças por mesa', run.plateCount],
    ]
    return `<article class="technical-run"><h3>${escape(run.model)}</h3>
      <img src="${escape(run.image)}" alt="${escape(run.alt)}" width="${escape(run.width)}" height="${escape(run.height)}" loading="lazy">
      <dl>${specs.map(([label, value]) => `<dt>${label}</dt><dd>${escape(value)}</dd>`).join('')}</dl></article>`
  }).join('')
}
