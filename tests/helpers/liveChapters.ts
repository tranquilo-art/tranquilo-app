// Storylines are served only through their live chapters, so a test that
// is about something else needs an items table with each chapter present.

const ITEMS_SCHEMA = [
  "001_items_schema.sql",
  "003_items_harmonization.sql",
  "004_items_rejected_state.sql",
  "005_items_search.sql",
  "006_items_region_alt.sql",
  "008_items_place_of_origin.sql",
  "017_items_shuffle_key.sql",
  "018_items_vocab.sql",
  "031_items_delisted_state.sql",
];

type Sql = { query(text: string, params?: unknown[]): Promise<unknown[]> };

// Bare chapter ids default to source 'met'.
async function makeChaptersLive(sql: Sql): Promise<void> {
  await sql.query(
    `INSERT INTO items (id, source, native_id, category)
     SELECT DISTINCT coalesce(c->>'source', 'met') || ':' || (c->>'id'),
            coalesce(c->>'source', 'met'), c->>'id', 'Painting'
     FROM storylines s, jsonb_array_elements(s.items) AS c
     ON CONFLICT DO NOTHING`,
  );
}

export { ITEMS_SCHEMA, makeChaptersLive };
