import { waBtn } from './waButton.ts';

/** Option name used in the quote form when the visitor asks for a yearly contract */
export const AMC_SERVICE = 'Commercial Pest Control AMC (Annual Maintenance Contract)';
export const AMC_PATH = '/commercial-pest-control/';

const INCLUDED: [string, string][] = [
  ['Site survey first', 'We inspect your premises, find the pest entry points and note the risk areas before we quote.'],
  ['Planned visits all year', 'Treatment dates are agreed in advance, so protection does not depend on someone remembering to book.'],
  ['All common pests', 'Cockroaches, rodents, ants, flies, mosquitoes and other pests found in commercial buildings.'],
  ['Work outside your hours', 'Visits can be planned for evenings, closed hours or weekends to keep staff and customers undisturbed.'],
  ['Treatment records', 'We document the treated areas, so you have paperwork ready for health and safety inspections.'],
  ['One team to contact', 'If pests appear between visits, message us on WhatsApp. The extra check is free under your contract.'],
];

const PLANS: [string, string, string][] = [
  ['Monthly', 'High-risk sites', 'Restaurants, cafés, hotels, bakeries, supermarkets, food stores and healthcare facilities'],
  ['Quarterly', 'Medium-risk sites', 'Offices, shops, salons, schools, gyms and building common areas'],
  ['Twice a year', 'Low-risk sites', 'Small offices and clean, dry storage areas with little pest activity'],
];

const STEPS = ['Free site inspection', 'Written quote and visit plan', 'Treatments through the year', 'Review and renewal'];

const check =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

/** Annual Maintenance Contract section of the commercial pest control page */
export function amcSectionHtml() {
  const h3 = 'font-display font-semibold text-[17px] sm:text-[18px] leading-snug text-[#0B3B2B]';
  return `<section id="amc" class="my-12 sm:my-16 scroll-mt-28 rounded-3xl bg-white border border-[#DCE7DC] overflow-hidden shadow-[0_30px_70px_-50px_rgba(11,59,43,0.6)]" aria-labelledby="amc-h">
<div class="grid grid-cols-1 lg:grid-cols-12">
<div class="lg:col-span-7 p-6 sm:p-10 lg:p-12"><p class="text-xs font-semibold uppercase tracking-[0.14em] text-[#2E7D32] mb-3">Annual Maintenance Contract (AMC)</p><h2 id="amc-h" class="font-display font-semibold text-[26px] sm:text-[36px] leading-[1.15] text-[#0B3B2B] text-balance">Commercial Pest Control AMC in Dubai</h2><p class="mt-4 text-[15px] sm:text-[16px] leading-[1.75] text-[#3F4D46]">One treatment clears the pests you have today. An annual maintenance contract keeps them from coming back. We inspect your site, agree a visit plan for the full year, and treat on schedule, so your business stays clean and ready for inspection.</p><div class="mt-7 flex flex-col sm:flex-row sm:flex-wrap gap-3">${waBtn('Commercial pest control AMC (annual maintenance contract)', 'Get AMC quote on WhatsApp')}<button type="button" data-quote="${AMC_SERVICE}" class="inline-flex items-center justify-center min-h-[48px] px-6 rounded-full border border-[#0B3B2B]/25 text-[#0B3B2B] text-sm font-semibold hover:bg-[#0B3B2B]/5 cursor-pointer">Book a Free Site Survey</button></div></div>
<div class="lg:col-span-5 relative min-h-[260px] sm:min-h-[340px] bg-[#EEF2EE]"><img src="/assets/team/office-pest-inspection-under-desks-dubai.webp" srcset="/assets/team/office-pest-inspection-under-desks-dubai-400.webp 400w, /assets/team/office-pest-inspection-under-desks-dubai.webp 800w" sizes="(min-width:1024px) 460px, 100vw" alt="Al Jazeerah technician checking under office desks during a commercial pest control visit in Dubai" width="800" height="1067" loading="lazy" decoding="async" class="absolute inset-0 w-full h-full object-cover"></div>
</div>
<div class="border-t border-[#E3EAE4] p-6 sm:p-10 lg:p-12"><h3 class="font-display font-semibold text-[20px] sm:text-[24px] text-[#0B3B2B] mb-6">What your AMC includes</h3><ul class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-7">${INCLUDED.map(
    ([h, x]) =>
      `<li class="flex gap-3.5"><span class="shrink-0 w-7 h-7 rounded-full bg-[#E6F5D3] text-[#2E7D32] flex items-center justify-center">${check}</span><div><h4 class="${h3}">${h}</h4><p class="mt-1 text-[14.5px] leading-relaxed text-[#4E5D55]">${x}</p></div></li>`
  ).join('')}</ul></div>
<div class="border-t border-[#E3EAE4] bg-[#F7FAF6] p-6 sm:p-10 lg:p-12"><h3 class="font-display font-semibold text-[20px] sm:text-[24px] text-[#0B3B2B]">How often should we visit?</h3><p class="mt-2 mb-6 text-[15px] leading-relaxed text-[#4E5D55] max-w-[760px]">It depends on your business, the size of the site and the pest activity we find. This is a typical guide. Your own plan is set after the survey.</p><dl class="rounded-2xl border border-[#DCE7DC] bg-white divide-y divide-[#E3EAE4]">${PLANS.map(
    ([f, r, w]) =>
      `<div class="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-6 px-5 sm:px-7 py-5 sm:items-center"><dt class="sm:col-span-4"><span class="block font-display font-semibold text-[19px] text-[#0B3B2B]">${f}</span><span class="block text-[13px] font-medium text-[#2E7D32]">${r}</span></dt><dd class="sm:col-span-8 text-[14.5px] sm:text-[15px] leading-relaxed text-[#4E5D55]">${w}</dd></div>`
  ).join('')}</dl>
<h3 class="mt-10 mb-5 font-display font-semibold text-[20px] sm:text-[24px] text-[#0B3B2B]">How the contract works</h3><ol class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">${STEPS.map(
    (s, i) =>
      `<li class="flex items-center gap-3"><span aria-hidden="true" class="shrink-0 w-9 h-9 rounded-full bg-[#0B3B2B] text-[#B4F042] font-display font-semibold flex items-center justify-center">${i + 1}</span><span class="font-medium text-[15px] leading-snug text-[#14201A]">${s}</span></li>`
  ).join('')}</ol></div>
</section>`;
}
