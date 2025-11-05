SELECT 
    table_schema,
    table_name,
    quote_ident(table_schema) || '.' || quote_ident(table_name) as fully_qualified_name
FROM information_schema.tables 
WHERE table_name = 'User' OR table_name = 'user';
