return /* html */`<section class=about>
 <h1>${thisDomainExplorer.title}</h1>
 <p>${thisDomainExplorer.description}</p>
</section>
<section class=domains>${thisDomainExplorer.domainScroller.wrap(thisDomainExplorer.subjects.map(childDomain => {

 return /* html */`
 <button class=domain-tile>
  <img src="${childDomain.placeholderImage("domain.png")}"/>
  <h2>${childDomain.label}</h2>
 </button>`
}).join(""))}
</section>`