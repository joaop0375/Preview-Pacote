import { supabase, isSupabaseConfigured } from '../lib/supabase';

export interface LeadInput {
  name: string;
  phone: string;
  productName: string;
  notes?: string;
  niche: string;
}

/**
 * Safely format user string id to UUID to prevent Postgres format parsing crashes.
 * e.g., "8" -> "00000000-0000-0000-0000-000000000008"
 */
const formatToUuid = (id: string): string | null => {
  const trimmed = id.trim();
  if (!trimmed) return null;
  const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(trimmed);
  if (isUuid) {
    return trimmed;
  }
  if (/^\d+$/.test(trimmed)) {
    const num = parseInt(trimmed, 10);
    const hex = num.toString(16);
    const padded = hex.padStart(12, '0');
    return `00000000-0000-0000-0000-${padded}`;
  }
  return null;
};

export const createCRMLead = async (lead: LeadInput): Promise<boolean> => {
  if (!isSupabaseConfigured || !supabase) {
    console.warn("Supabase integration skipped: credentials are not configured in your .env file.");
    return false;
  }

  const companyIdStr = import.meta.env.VITE_COMPANY_ID || '8';
  const companyId = parseInt(companyIdStr, 10) || 8;

  const userIdStr = import.meta.env.VITE_USER_ID || '8';
  const userId = formatToUuid(userIdStr);

  const payload: any = {
    company_id: companyId,
    name: lead.name,
    phone: lead.phone,
    notes: `Interesse em: ${lead.productName}.${lead.notes ? ` Anotações: ${lead.notes}` : ''}`,
    source: `LP Orion (${lead.niche})`,
    status: 'new'
  };

  if (userId) {
    payload.user_id = userId;
  }

  try {
    const { error } = await supabase
      .from('leads')
      .insert([payload]);

    if (error) {
      console.error("Database lead insertion failed:", error);
      throw error;
    }

    return true;
  } catch (err) {
    console.error("Supabase leads service crashed:", err);
    throw err;
  }
};
