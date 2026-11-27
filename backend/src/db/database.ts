// =============================================================================
// DATABASE SIMULATION — business data, no logic
// Mirrors the original DB_CLIENTS and DB_COMMANDES constants exactly.
// =============================================================================

export const DB_CLIENTS = [
  { id: 'CLI-101', nom: 'Sophie Martin', email: 'sophie.martin@exemple.fr' },
  { id: 'CLI-202', nom: 'Lucas Bernard', email: 'lucas.b@exemple.fr' },
];

export const DB_COMMANDES = [
  { id: 'CMD-5001', clientId: 'CLI-101', statut: 'EN_PREPARATION', montant: 149.90 },
  { id: 'CMD-5002', clientId: 'CLI-101', statut: 'EXPEDIEE', montant: 45.00 },
];
