-- Publish the 68 migrated developer utilities and their first database-backed versions.
-- This migration intentionally targets only the extended utility slugs.
BEGIN;

WITH target_slugs(slug) AS (
  SELECT unnest(ARRAY[
    'json-formatter',
    'json-validator',
    'json-minifier',
    'json-to-yaml',
    'yaml-to-json',
    'json-to-csv',
    'csv-to-json',
    'json-diff-checker',
    'json-schema-generator',
    'xml-to-json',
    'regex-tester',
    'regex-generator',
    'uuid-generator',
    'javascript-formatter',
    'javascript-minifier',
    'typescript-type-generator',
    'typescript-to-zod',
    'base64-encoder-decoder',
    'url-encoder-decoder',
    'unix-timestamp-converter',
    'jwt-decoder',
    'date-formatter',
    'react-component-generator',
    'react-hook-generator',
    'html-to-jsx',
    'jsx-to-html',
    'tailwind-class-sorter',
    'css-to-tailwind',
    'tailwind-config-generator',
    'svg-to-jsx',
    'word-counter',
    'text-case-converter',
    'slug-generator',
    'text-diff-checker',
    'duplicate-line-remover',
    'markdown-to-html',
    'lorem-ipsum-generator',
    'url-parser',
    'query-string-parser',
    'curl-to-fetch',
    'curl-to-axios',
    'http-status-lookup',
    'http-header-parser',
    'git-command-generator',
    'gitignore-generator',
    'commit-message-generator',
    'package-json-generator',
    'semantic-version-calculator',
    'css-box-shadow',
    'css-border-radius',
    'css-text-shadow',
    'css-transform',
    'css-filter',
    'css-animation',
    'css-transition',
    'css-clip-path',
    'css-background-pattern',
    'css-loader-generator',
    'css-button-generator',
    'css-neumorphism',
    'color-palette-generator',
    'hex-rgb-converter',
    'hex-hsl-converter',
    'color-shades-generator',
    'random-color-generator',
    'complementary-color-finder',
    'tailwind-color-generator',
    'color-blindness-simulator'
  ]::text[])
),
target_tools AS (
  SELECT t.id
  FROM public.tools t
  JOIN target_slugs s ON s.slug = t.slug
)
UPDATE public.tools t
SET tool_key = 'database-tool',
    status = 'published',
    updated_at = now()
WHERE t.id IN (SELECT id FROM target_tools);

UPDATE public.tool_versions v
SET status = 'published'
WHERE v.version = 1
  AND v.tool_id IN (
    SELECT t.id
    FROM public.tools t
    JOIN target_slugs s ON s.slug = t.slug
  );

COMMIT;
