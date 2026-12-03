/* Parcours propres à Spyder Prod : le quiz (score juste, clavier, fin), les filtres des créations,
   les statuts des marchés de Noël, la demande de devis préremplie. */
export default async function ({ contexte, attendrePret, attendre, BASE, R, T }) {
  /* Quiz : quatre réponses justes donnent 4 / 4, au doigt sur téléphone. */
  {
    const { ctx, page } = await contexte({ taille: T('390×844') });
    try {
      await page.goto(BASE + '/', { waitUntil: 'load' });
      await attendrePret(page);
      await page.evaluate(() => document.querySelector('#quiz').scrollIntoView({ behavior: 'instant' }));
      await attendre(1200);
      for (let i = 0; i < 4; i++) {
        await page.locator(`[data-quiz-q="${i}"] [data-bonne]`).click();
        await attendre(400);
        await page.locator(`[data-quiz-q="${i}"] [data-quiz-suite]`).click();
        await attendre(500);
      }
      const total = await page.evaluate(() => document.querySelector('[data-quiz-total]')?.textContent?.trim());
      const finVisible = await page.evaluate(() => !document.querySelector('[data-quiz-fin]').hidden);
      if (total !== '4' || !finVisible) R.echec('quiz', `score affiché « ${total} » au lieu de 4 après quatre bonnes réponses`, { page: '/', taille: '390×844' });
      else R.ok('quiz');
      await page.locator('[data-quiz-rejouer]').click();
      await attendre(400);
      const reprise = await page.evaluate(() => !document.querySelector('[data-quiz-q="0"]').hidden && document.querySelector('[data-quiz-points]').textContent.trim().startsWith('0'));
      if (!reprise) R.echec('quiz', 'Rejouer ne remet pas le quiz à la première question', { page: '/', taille: '390×844' });
    } finally { await ctx.close(); }
  }
  /* Filtres des créations : le nombre de cartes visibles suit la catégorie, l'adresse garde le filtre. */
  {
    const { ctx, page } = await contexte({ taille: T('1366×768') });
    try {
      await page.goto(BASE + '/gravure', { waitUntil: 'load' });
      await attendrePret(page);
      await page.locator('button[data-filtre="mariage"]').click();
      await attendre(500);
      const r = await page.evaluate(() => ({
        visibles: [...document.querySelectorAll('.produit')].filter((c) => !c.hidden).map((c) => c.dataset.cat),
        adresse: location.search,
      }));
      if (!r.visibles.length || r.visibles.some((c) => c !== 'mariage') || !r.adresse.includes('filtre=mariage')) R.echec('filtres', `filtre Mariage : ${JSON.stringify(r)}`, { page: '/gravure', taille: '1366×768' });
      else R.ok('filtres');
      const statuts = await page.evaluate(() => [...document.querySelectorAll('[data-statut]')].map((s) => s.dataset.etat || ''));
      if (statuts.some((s) => !s)) R.echec('marchés', 'un marché sans statut', { page: '/gravure' });
    } finally { await ctx.close(); }
  }
  /* Devis prérempli par l'adresse : sujet et option cochés. */
  {
    const { ctx, page } = await contexte({ taille: T('390×844') });
    try {
      await page.goto(BASE + '/contact?sujet=mariage&options=quiz', { waitUntil: 'load' });
      await attendrePret(page);
      await attendre(500);
      const r = await page.evaluate(() => ({
        type: document.querySelector('input[name="type"]:checked')?.value,
        quiz: document.querySelector('input[name="options"][value="quiz"]')?.checked,
      }));
      if (r.type !== 'mariage' || !r.quiz) R.echec('devis prérempli', JSON.stringify(r), { page: '/contact', taille: '390×844' });
      else R.ok('devis prérempli');
    } finally { await ctx.close(); }
  }
}
