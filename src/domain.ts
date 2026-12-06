/**
 * Zerlegt einen Ordnernamen wie "blog.bitfertig.de" in Hauptdomain
 * ("bitfertig.de") und Subdomain ("blog"). Bewusst einfach: die Hauptdomain
 * sind die letzten beiden Teile, die Endung muss aus Buchstaben bestehen –
 * so bleiben Namen wie "v1.2.3" außen vor. Endungen wie ".co.uk" landen
 * dadurch alle unter "co.uk"; das ist in Kauf genommen.
 */
function splitDomain(name: string): { main: string; sub: string } | undefined {
  const labels = name.split('.');
  if (labels.length < 3 || labels.some(label => !label) || !/^[a-z]{2,}$/i.test(labels[labels.length - 1])) {
    return undefined;
  }
  return { main: labels.slice(-2).join('.'), sub: labels.slice(0, -2).join('.') };
}

/** Ist der Name eine Subdomain, z. B. "blog.bitfertig.de"? */
export function isSubdomain(name: string): boolean {
  return splitDomain(name) !== undefined;
}

/**
 * Sortierschlüssel: erst die Hauptdomain, dann die Subdomain. Die Domain selbst
 * hat eine leere Subdomain und steht so vor ihren Subdomains; Namen ohne
 * Domain-Form sortieren wie bisher nach dem Namen.
 */
export function domainSortKey(name: string): [string, string] {
  const domain = splitDomain(name);
  return domain ? [domain.main, domain.sub] : [name, ''];
}
