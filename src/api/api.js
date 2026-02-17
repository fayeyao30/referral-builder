const API = "/api/referrals";

export const getReferrals = async () => (await fetch(API)).json();

export const createReferral = async (referral) =>
(await fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(referral) })).json();

export const updateReferral = async (id, referral) =>
(await fetch(`${API}/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(referral) })).json();

export const deleteReferral = async (id) =>
await fetch(`${API}/${id}`, { method: "DELETE" });