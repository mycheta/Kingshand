// Both currencies are in the page; the header toggle decides which one shows.
export const money = (gbp: string, ngn: string) =>
  `<span class="gbp">${gbp}</span><span class="ngn">${ngn}</span>`;
