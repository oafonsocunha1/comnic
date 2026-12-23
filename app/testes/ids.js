const slug=s=>s.normalize('NFD').replace(/[^a-zA-Z0-9]+/g,'-').toLowerCase().replace(/^-|-$/g,'').slice(0,40);
console.log('2026-12-20-'+slug('Culto Especial de Natal'),'2026-12-31-'+slug('Celebrando 2027'));
