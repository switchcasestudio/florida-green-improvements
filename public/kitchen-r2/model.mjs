export const version = 'kitchen-r2';
export const brief = 'FGI-KITCHEN-WEB-02';
export const permission = 'I agree that Florida Green Improvements may call me about this estimate request.';
export const marketing = 'Optional — allow Meta to measure this ad using browser activity and a hashed phone number.';
export const choices = {
  timing: {month:'Within 30 days', quarter:'1–3 months', half:'3–6 months', planning:'Just planning'},
  scope: {same:'Full remodel, same layout', change:'Full remodel, new layout', expand:'Full remodel with an expansion', guidance:'Full remodel, help me plan the layout'},
  role: {self:'I’m making the decision', joint:'We’re deciding together', research:'I’m gathering information for someone'}
};
const patterns = {
  utm_source: /^(fb|ig|facebook|instagram)$/, utm_medium: /^paid_social$/,
  utm_campaign: /^\d{5,32}$/, utm_term: /^\d{5,32}$/, utm_content: /^\d{5,32}$/,
  creative_key: /^(V02|S01)$/, lp_version: /^kitchen-r2$/
};
export function attribution(params) {
  const result = {};
  for (const [key, pattern] of Object.entries(patterns)) {
    const values = params.getAll(key);
    if (values.length === 1 && pattern.test(values[0])) result[key] = values[0];
  }
  return result;
}
export function phone(value) {
  if (typeof value !== 'string' || !/^\+?[0-9 ().-]{10,32}$/.test(value.trim())) return '';
  const digits = value.replace(/\D/g,'').replace(/^1(?=\d{10}$)/,'');
  return /^[2-9]\d{2}[2-9]\d{6}$/.test(digits) && !/^(\d)\1+$/.test(digits) ? '+1'+digits : '';
}
export function validName(value) {
  return typeof value === 'string' && value.length <= 100 &&
    /^\p{L}[\p{L}\p{M} .’'ʼ‐‑-]*$/u.test(value.trim()) && /\p{L}.*\p{L}/u.test(value);
}
export function validate(v) {
  if (!v || v.service !== 'kitchen' || v.version !== version || v.brief !== brief || v.trap !== '') return 'form';
  if (typeof v.zip !== 'string' || !/^\d{5}$/.test(v.zip)) return 'zip';
  for (const [key, opts] of Object.entries(choices)) {
    if (typeof v[key] !== 'string' || !Object.prototype.hasOwnProperty.call(opts,v[key])) return key;
  }
  if (!validName(v.name)) return 'name';
  if (!phone(v.phone)) return 'phone';
  if (v.phoneConfirmed !== true) return 'confirmation';
  if (v.consent !== true || typeof v.measure !== 'boolean') return 'consent';
  if (!v.source || typeof v.source !== 'object' || Array.isArray(v.source)) return 'source';
  for (const [key,val] of Object.entries(v.source)) {
    if (!Object.prototype.hasOwnProperty.call(patterns,key) || typeof val !== 'string' || !patterns[key].test(val)) return 'source';
  }
  return 'ok';
}
