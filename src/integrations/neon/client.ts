import { neon } from '@neondatabase/serverless';

const databaseUrl = import.meta.env.VITE_NEON_DATABASE_URL;

if (!databaseUrl) {
  console.warn('VITE_NEON_DATABASE_URL is not set. Database operations will fail.');
}

// Create a SQL tagged template function
const sql = neon(databaseUrl || '');

// Helper to run parameterized queries
// We need to convert query string + params array into a tagged template call
export async function query<T>(
  queryText: string,
  params: unknown[] = []
): Promise<T[]> {
  try {
    // Replace $1, $2, etc. with actual values for the tagged template
    // Build template strings array and values
    const parts = queryText.split(/\$\d+/);
    
    // Create a fake TemplateStringsArray
    const strings = Object.assign([...parts], { raw: parts });
    
    // Call sql as a tagged template function
    const result = await (sql as unknown as (strings: TemplateStringsArray, ...values: unknown[]) => Promise<unknown[]>)(
      strings as TemplateStringsArray,
      ...params
    );
    
    return result as T[];
  } catch (error) {
    console.error('Database query error:', error);
    throw error;
  }
}

export { sql };
