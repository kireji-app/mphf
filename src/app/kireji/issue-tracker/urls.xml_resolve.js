return `
 <url>
  <loc>https://${KirejiIssueTracker.canonicalURL}/</loc>
  <lastmod>${new Date(KirejiIssueModal.subcontrollers[KirejiIssueModal.length - 1].label * 1000).toISOString()}</lastmod>
  <changefreq>weekly</changefreq>
  <priority>1.0</priority>
 </url>`