# Graph Report - tranquilo-app  (2026-12-21)

## Corpus Check
- 702 files · ~1,548,082 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 7, .toml 2, .example 1)

## Summary
- 4173 nodes · 9121 edges · 200 communities (177 shown, 23 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 307 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5f1897a3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- SearchControllerHost
- Item
- items-rate-limit.ts
- TranquiloShelvesMode.ts
- ItemsApiClient.ts
- on
- .start
- ref_node_path
- TranquiloStorylineMode
- db-backup.ts
- TranquiloTopbar
- scripts
- @playwright/test
- print-quote-api.ts
- og/[slug].ts
- env
- wikidata-client.ts
- harness.mts
- auth.ts
- img-warm.ts
- api-keys.ts
- ref_node_url
- CollectionStore
- img-origin-fetch.ts
- [tier].ts
- ref_node_fs
- logic.ts
- stubBackend
- lib/patreon.ts
- i18n/index.ts
- TranquiloSearchBar
- ITEMS
- items.ts
- biome.json
- with
- vocabulary-labels.ts
- package.json
- translation_coverage.mts
- vitest
- items-abuse-alert.test.ts
- createSlideBuilder
- boards-api.ts
- img-object-key.ts
- @neondatabase/serverless
- t
- escapeHtml
- reportError
- community-partial.mts
- app.ts
- verify_feed_fixtures.mts
- translations.ts
- posthog.ts
- TranquiloLightbox
- health-check.ts
- check_vibe_tag_batch.mts
- callApi
- img-fetch-guard.ts
- analyze
- cloudgear.mts
- ItemsApiClient
- FilterState
- TranquiloSupportStrip.ts
- scrollToSlide
- migrate_blob_to_s3.mts
- master-dims.ts
- warm-image-cache.test.ts
- accountAuth.ts
- createRecycleWindow
- Item
- sitemap.ts
- router.ts
- steps
- items-sql.ts
- lib/shelves.ts
- storyline-share.spec.mts
- v/[slug].ts
- vite.config.mts
- submit-collection.ts
- TranquiloTopbar.ts
- steps
- backfill_artist_raw.mts
- vercel-deployment-cleanup.ts
- tea-voice-check.ts
- profile_item_fill_rates.mts
- og-slug-image-fetch-headers.test.ts
- img-s3.ts
- img-store.ts
- i18n-completeness.test.ts
- build_artist_canonical_map.mts
- category-pages.ts
- subscribe.ts
- artist-canonical.ts
- generate-config.mts
- base-template.mts
- items-caller-errors.test.ts
- ArtworkViewTracker
- sourceLinks.ts
- ShareService
- compilerOptions
- captured-facts.ts
- client-ip.ts
- generate-changelog.mts
- write-guard.ts
- merge_artist_names.mts
- Sql
- bump-version.mts
- citation.ts
- OverlayHistoryManager
- filterUrl.ts
- img-admission.ts
- img-visitor-rate-limit.ts
- ulan-extract.ts
- translation-coverage-api.test.ts
- artist-profiles.ts
- test-e2e-required
- translation-coverage.ts
- select_e2e_specs.mts
- errorState.ts
- ScrollTelemetry
- share-links.test.ts
- term-translations-api.test.ts
- README.md
- errorArt.ts
- body
- body
- caption-basic.ts
- Technical Standards & Architecture Reference
- subscribe-unsubscribed.test.ts
- print-region.test.ts
- safeHttpUrl
- feed-shuffle-order.test.ts
- Contributor Covenant Code of Conduct
- with
- most-viewed.ts
- Tranquilo
- setup.ts
- ScrollDepthTracker
- TranquiloAccountModal.ts
- @vercel/node
- AccountCollection
- Coding Conventions
- test.yml
- blob-ops.ts
- signup-alerts.test.ts
- request-origin.ts
- source-health.ts
- dependencies
- lint-baseline.mts
- TranquiloExportModal.ts
- introSlides.ts
- robots.test.ts
- search-locale-api.test.ts
- vercel.json
- img-origin-fetch.test.ts
- updates
- gelato-quote.ts
- isPublicIPv6
- institution-names.ts
- img-origin-failures.test.ts
- generate-humans-txt.mts
- cron-sentry-flush.test.ts
- backup-restore-fidelity.test.ts
- caption-basic-api.test.ts
- items-listing.test.ts
- Contributing to Tranquilo
- `wikidata-artists.json`
- facetClauses
- items-detail-shape.test.ts
- live-sources.test.ts
- PoolLike
- search-locale-refresh.test.ts
- extract_ulan_artists.mts
- Security Policy
- accounts.spec.mts
- items-updated-at.test.ts
- backup-verify-readback.test.ts
- img-cdn-hit-cache.test.ts
- set-of-works-chip.test.ts
- write-endpoints-guard.test.ts
- contact_links
- env
- category-pages.ts
- shelf-share.spec.mts
- items-manifest-columns.test.ts
- fakeRes
- restore-drill-reminder.test.ts
- discover-share-page.test.ts
- image-failure.spec.mts
- PULL_REQUEST_TEMPLATE.md
- StorylineTier
- fakePool
- slug-page-query-params.test.ts
- Changelog
- fakeRes
- Sql
- cron-dispatcher.test.ts
- redirect.js

## God Nodes (most connected - your core abstractions)
1. `vitest` - 207 edges
2. `Item` - 125 edges
3. `t()` - 99 edges
4. `@playwright/test` - 71 edges
5. `makeSql()` - 49 edges
6. `reportError()` - 47 edges
7. `scripts` - 47 edges
8. `gotoFeed()` - 46 edges
9. `@vercel/node` - 43 edges
10. `handler()` - 42 edges

## Surprising Connections (you probably didn't know these)
- `Candidate strings outside the main dictionary` --references--> `t()`  [INFERRED]
  docs/user-facing-ui-string-inventory.md → src/i18n/index.ts
- `1. Search panel and search results` --references--> `TranquiloSearchBar`  [INFERRED]
  docs/user-facing-ui-string-inventory.md → src/components/TranquiloSearchBar.ts
- `PLACEHOLDER` --calls--> `isRealArtist()`  [EXTRACTED]
  tests/e2e/feed-artist-link.spec.mts → src/logic/logic.ts
- `ensureDialog()` --indirect_call--> `dialog()`  [INFERRED]
  src/components/TranquiloAccountModal.ts → tests/e2e/support-strip.spec.mts
- `signedInCookie()` --calls--> `startSession()`  [EXTRACTED]
  tests/boards-api.test.ts → lib/auth.ts

## Import Cycles
- None detected.

## Communities (200 total, 23 thin omitted)

### Community 0 - "SearchControllerHost"
Cohesion: 0.07
Nodes (15): 10. Exclusions and follow-up checklist, 1. Search panel and search results, 2. Artwork feed, slide actions and image states, 3. Detail modal, citation, reporting, “The Twist” and “Meet the Cast”, 4. Discover, shelves, Storyline and set-of-works modes, 5. Top bar, collection export, lightbox, toast and support, 6. Loading/error and recovery states, 7. Newsletter and static-page forms (+7 more)

### Community 1 - "Item"
Cohesion: 0.12
Nodes (3): TranquiloDetailModal, ITranquiloDetailModalHost, SetOfWorkIndexEntry

### Community 2 - "items-rate-limit.ts"
Cohesion: 0.07
Nodes (39): QuerySql, ALERT_EMAILS_PER_HOUR, flagHeavyReader(), HeavyReader, heavyReaderMessage(), RefusableKind, RefusedVisitor, refusedVisitorMessage() (+31 more)

### Community 3 - "TranquiloShelvesMode.ts"
Cohesion: 0.08
Nodes (21): isShareableShelf(), TranquiloShelfMode, step(), UNSHAREABLE_SHELF_IDS, escapeHtml(), shelvesMarkup(), TranquiloShelvesMode, SHELVES (+13 more)

### Community 4 - "ItemsApiClient.ts"
Cohesion: 0.07
Nodes (22): FacetsResponse, IdsLookup, assertOk(), RateLimitedError, encodeSlugId(), heroRandom(), markFeedSeen(), shouldShowHeroes() (+14 more)

### Community 5 - "on"
Cohesion: 0.09
Nodes (29): closeDialog(), dialogHtml(), ensureDialog(), openDialog(), wireForm(), contextEl, emailEl, form (+21 more)

### Community 6 - ".start"
Cohesion: 0.05
Nodes (20): TranquiloApp, adjustFeedScrollForHeightChange(), applyPaletteFilter(), closeOverlaySync(), closeSearch(), collectionCount(), escapeHtml(), fetchSetOfWorkDetail() (+12 more)

### Community 7 - "ref_node_path"
Cohesion: 0.06
Nodes (24): getSetOfWork(), getSetOfWorksIndex(), parseItemsField(), rowToSetOfWork(), SetOfWorkRow, @electric-sql/pglite, migration, Sql (+16 more)

### Community 8 - "TranquiloStorylineMode"
Cohesion: 0.07
Nodes (19): coverSource(), getStoryline(), getStorylineIndex(), parseItemsField(), rowToStoryline(), StorylineRow, OpenDetailEventDetail, TranquiloStorylineMode (+11 more)

### Community 9 - "db-backup.ts"
Cohesion: 0.11
Nodes (33): applyMicrosecondColumns(), backupFilename(), backupSelectSql(), decodeBackupBody(), encodeBackupBody(), isDatedBackupName(), MICROSECOND_COLUMNS, alertOnFailure() (+25 more)

### Community 10 - "TranquiloTopbar"
Cohesion: 0.07
Nodes (13): accountToggleMarkup(), escapeHtml(), h(), languageToggleMarkup(), switchLanguage(), topbarMarkup(), TranquiloTopbar, ArtistProfile (+5 more)

### Community 11 - "scripts"
Cohesion: 0.04
Nodes (47): scripts, build, changelog, cloudgear, cloudgear:apply, cloudgear:env, cloudgear:generate, cloudgear:import (+39 more)

### Community 12 - "@playwright/test"
Cohesion: 0.05
Nodes (16): @playwright/test, LINKS, LOCS, BOOT_SHAPES, FIELDS, FIXTURE_CATEGORIES, openDiscover(), TrackEvent (+8 more)

### Community 13 - "print-quote-api.ts"
Cohesion: 0.07
Nodes (35): PrintQuote, quoteRateLimitOrRespond(), CARD_FEES, cents(), MARGIN, Markup, markupForRegion(), priceQuote() (+27 more)

### Community 14 - "og/[slug].ts"
Cohesion: 0.12
Nodes (28): buildCard(), buildCategoryCard(), buildDiscoverCard(), buildFallbackCard(), buildShareCard(), buildShelfCard(), buildStorylineCard(), CARD_IMAGE_BOX (+20 more)

### Community 15 - "env"
Cohesion: 0.05
Nodes (40): concurrency, cancel-in-progress, group, DATABASE_URL, IMG_CDN_BASE_URL, S3_ACCESS_KEY_ID, S3_BUCKET, S3_REGION (+32 more)

### Community 16 - "wikidata-client.ts"
Cohesion: 0.06
Nodes (48): ART_OCCUPATIONS, ArtistCandidate, ArtistEntry, artistQuery(), lit(), ArtistRecord, ArtistStore, Breaker (+40 more)

### Community 17 - "harness.mts"
Cohesion: 0.07
Nodes (19): actAndSettle(), activeIndex(), __dirname, feedRenderCount(), gotoCategory(), gotoDiscover(), hydratedCount(), @playwright/test (+11 more)

### Community 18 - "auth.ts"
Cohesion: 0.14
Nodes (32): handler(), fail(), handler(), METHODS, authBudgetOrRespond(), authConfig(), authEnabled(), AuthResponse (+24 more)

### Community 19 - "img-warm.ts"
Cohesion: 0.09
Nodes (15): OriginResolver, ImgS3Config, ALL_SOURCES, ColdItemRow, DEFAULT_INTERVAL_MS, ERROR_LIMIT, HELD_SOURCES, HostFetchRow (+7 more)

### Community 20 - "api-keys.ts"
Cohesion: 0.08
Nodes (28): authenticateKey(), bearerToken(), hashAccessToken(), issueAccessToken(), KEY_PREFIX, KeyAuth, keyBudgetOrRespond(), KeyLimits (+20 more)

### Community 21 - "ref_node_url"
Cohesion: 0.05
Nodes (25): badge, BADGE_PATH, __dirname, pct, ROOT, summary, SUMMARY_PATH, CONCEPT_MAP (+17 more)

### Community 22 - "CollectionStore"
Cohesion: 0.12
Nodes (13): Board, boardsPost(), firstBoard(), importLocalSaves(), ItemRef, SaveRejection, signInSaves(), COLLECTION_SOURCES (+5 more)

### Community 23 - "img-origin-fetch.ts"
Cohesion: 0.14
Nodes (19): ALLOWED_ORIGIN_HOSTS, detectRasterContentType(), fetchFollowingRedirectsUnchecked(), fetchOriginOnce(), fetchStoredCopy(), FORMAT_CONTENT_TYPES, HEADER_CONTENT_TYPES, ImgSource (+11 more)

### Community 24 - "[tier].ts"
Cohesion: 0.10
Nodes (30): alertedConditions, alertOnce(), bookShed(), canShedToOrigin(), DisplayBlob, firstValue(), handler(), redirectToOrigin() (+22 more)

### Community 25 - "ref_node_fs"
Cohesion: 0.07
Nodes (14): NilOr, findTicketRefs(), PREFIXES, TICKET_REF, FILES, sources, setup, vercel (+6 more)

### Community 26 - "logic.ts"
Cohesion: 0.10
Nodes (30): clamp(), COLLECTIVE_ATTRIBUTION_RE, computeCentury(), contrastRatio(), declusterOrder(), violates(), declusterPageOrder(), deriveTint() (+22 more)

### Community 27 - "stubBackend"
Cohesion: 0.06
Nodes (22): openTarget(), TARGET, BASE, openDetailFor(), gotoFeedWithPalette(), RED_ITEM, stubBackend(), BASE (+14 more)

### Community 28 - "lib/patreon.ts"
Cohesion: 0.06
Nodes (43): handler(), header(), readRawBody(), ALERT_WORTHY_TYPES, describeEvent(), handler(), readRawBody(), ResendEvent (+35 more)

### Community 29 - "i18n/index.ts"
Cohesion: 0.14
Nodes (25): ConceptEntry, baseLanguage(), canonical(), fallbackChain(), interpolate(), lookup(), Lookupable, matchLocale() (+17 more)

### Community 30 - "TranquiloSearchBar"
Cohesion: 0.11
Nodes (9): escapeHtml(), FacetEntry, fetchSearchJson(), searchBarMarkup(), SearchFacets, SearchSuggestion, TranquiloSearchBar, InstitutionOption (+1 more)

### Community 31 - "ITEMS"
Cohesion: 0.10
Nodes (16): NO_TEA, openDetailFor(), TEA, NO_TEA, openDetailFor(), TEA, FixtureItem, WITH_CAPTION (+8 more)

### Community 32 - "items.ts"
Cohesion: 0.09
Nodes (32): authorizationHeader(), buildQuery(), BuiltQuery, correctionQuery(), detailQuery(), encodeListingCursor(), FacetRow, facetsQuery() (+24 more)

### Community 33 - "biome.json"
Cohesion: 0.06
Nodes (31): source, assist, actions, enabled, files, ignoreUnknown, includes, formatter (+23 more)

### Community 34 - "with"
Cohesion: 0.08
Nodes (31): if, runs-on, steps, jobs, dependency-audit, secret-scan, secret-scan-history, name (+23 more)

### Community 35 - "vocabulary-labels.ts"
Cohesion: 0.13
Nodes (17): FACET_FOR, VocabularyEntry, VocabularyLabels, vocabularyLabels(), BrowseHint, FACET_FIELDS, FacetField, facetKey() (+9 more)

### Community 36 - "package.json"
Cohesion: 0.08
Nodes (30): description, devDependencies, @biomejs/biome@2.5.12, @electric-sql/pglite@^0.5.8, @playwright/test@^1.62.1, posthtml@^0.16.7, posthtml-extend@^0.6.5, prisma@7.10.0 (+22 more)

### Community 37 - "translation_coverage.mts"
Cohesion: 0.07
Nodes (26): CoverageLine, coverageReport(), CoverageTranslation, EntityType, SourceField, Status, statusOf(), pickTranslation() (+18 more)

### Community 38 - "vitest"
Cohesion: 0.09
Nodes (15): vitest, CatalogueCache, ItemRow, calls, vercel, setup(), FULL, setup() (+7 more)

### Community 39 - "items-abuse-alert.test.ts"
Cohesion: 0.12
Nodes (18): FIREWALL_URL, VISITOR_ACTIVE_HOURS_MIN, VISITOR_ACTIVE_MIN_ITEMS, VISITOR_DAILY_ITEMS_MIN, itemsRateLimitOrRespond(), failsSafeWithoutSecret(), visitorKey(), emails() (+10 more)

### Community 40 - "createSlideBuilder"
Cohesion: 0.10
Nodes (32): shelfMarkup(), storylineMarkup(), sameCuratedItem(), collectRefreshers, createSlideBuilder(), applyNudityGate(), buildSlide(), buildSlideContents() (+24 more)

### Community 41 - "boards-api.ts"
Cohesion: 0.15
Nodes (23): addItem(), AddResult, boardIdFrom(), handler(), importLimit(), METHODS, NEEDS_BOARD, reply() (+15 more)

### Community 42 - "img-object-key.ts"
Cohesion: 0.11
Nodes (26): contentHash(), idSegment(), legacyBlobPathname(), objectKeyFor(), prefixFor(), shardFor(), TIERS, trimDashes() (+18 more)

### Community 43 - "@neondatabase/serverless"
Cohesion: 0.07
Nodes (22): @neondatabase/serverless, byKey, drafts, keys, ROOT, sql, AUDIT, AuditRow (+14 more)

### Community 44 - "t"
Cohesion: 0.07
Nodes (46): formatCitation(), publicationLabel(), itemPrintCountry(), buildCastSectionHtml(), buildPaletteDotsHtml(), buildTeaSourcesHtml(), buildTwistSectionHtml(), CITATION_STYLES (+38 more)

### Community 45 - "escapeHtml"
Cohesion: 0.24
Nodes (4): setOfWorksMarkup(), TranquiloSetOfWorksMode, SetOfWork, SetOfWorkMember

### Community 46 - "reportError"
Cohesion: 0.20
Nodes (15): CronJob, handler(), REAL_JOBS, digest(), isCronAuthorized(), handler(), monitorConfig(), handler() (+7 more)

### Community 47 - "community-partial.mts"
Cohesion: 0.10
Nodes (30): PatronGroup, PATREON_HOSTS, patreonLinkHtml(), patreonUrl(), TranquiloPatreonLink, escapeHtml(), bot, __dirname (+22 more)

### Community 48 - "app.ts"
Cohesion: 0.06
Nodes (26): wireAiDisclosureToggle(), TranquiloMusicToggle, TranquiloUpsellToast, CATEGORY_TO_MUSIC_BUCKET, MUSIC_BUCKETS, PALETTE_BUCKET_SWATCH, CastContext, CastMember (+18 more)

### Community 49 - "verify_feed_fixtures.mts"
Cohesion: 0.11
Nodes (21): apiFetch(), fetchAllItems(), fetchAllPages(), fetchManifest(), PageOptions, resolveApi(), API, checkInvariants() (+13 more)

### Community 50 - "translations.ts"
Cohesion: 0.11
Nodes (28): applyTerms(), applyTranslations(), AVAILABLE, contentLocaleChain(), EntityType, FieldTranslation, followSourceCase(), ITEM_FIELDS (+20 more)

### Community 51 - "posthog.ts"
Cohesion: 0.13
Nodes (10): BeaconOptions, CloudflareAnalytics, initCloudflareAnalytics(), initPosthog(), PosthogHandle, posthogInstance, whenIdle(), Window (+2 more)

### Community 52 - "TranquiloLightbox"
Cohesion: 0.15
Nodes (5): lightboxMarkup(), TranquiloLightbox, step(), attempt(), endZoomPointer()

### Community 53 - "health-check.ts"
Cohesion: 0.13
Nodes (17): BlobTierTotals, checkBlobOperations(), checkRecentImageLoadFailures(), checkSourceFetchHealth(), checkSourceReachability(), errorMessage(), handler(), monitorConfig() (+9 more)

### Community 54 - "check_vibe_tag_batch.mts"
Cohesion: 0.11
Nodes (23): ApplyPlan, checkCandidate(), findDuplicateIds(), Finding, planApply(), PlanRow, UNSERVEABLE_STATUSES, VibeTagCandidate (+15 more)

### Community 55 - "callApi"
Cohesion: 0.11
Nodes (15): $api(), Analytics, Api, callApi(), emailInput, errorMsg, form, submitBtn (+7 more)

### Community 56 - "img-fetch-guard.ts"
Cohesion: 0.14
Nodes (19): checkShedReasons(), acquireFetchToken(), acquireHostToken(), blockHost(), blockSource(), bumpShedReason(), bumpStat(), claimFetch() (+11 more)

### Community 57 - "analyze"
Cohesion: 0.08
Nodes (25): permissions, runs-on, steps, strategy, jobs, analyze, language, name (+17 more)

### Community 58 - "cloudgear.mts"
Cohesion: 0.16
Nodes (20): ALL_METHODS, API_ORIGIN_ID, attachApiOrigin(), attachedApiOrigin(), DOMAIN, envRef(), quote(), SITE_API_PATTERNS (+12 more)

### Community 59 - "ItemsApiClient"
Cohesion: 0.15
Nodes (4): main(), BOOT_SHAPES, bootDataUrls(), ItemsApiClient

### Community 60 - "FilterState"
Cohesion: 0.10
Nodes (4): FilterState, ActiveConcept, FilterUrlSource, stateWith()

### Community 61 - "TranquiloSupportStrip.ts"
Cohesion: 0.14
Nodes (21): allLinks(), brokenStripHtml(), closeDialog(), comingSoonStripHtml(), dialogHtml(), DONATE, DonateConfig, DonateTier (+13 more)

### Community 62 - "scrollToSlide"
Cohesion: 0.09
Nodes (17): _basicItem, openDetailWithCaption(), _teaItem, collectSlide(), scrollToSlide(), link(), openLightboxAt(), Window (+9 more)

### Community 63 - "migrate_blob_to_s3.mts"
Cohesion: 0.26
Nodes (10): assertToken(), BlobManifestItem, commands, COMMIT, doDownload(), doList(), doUpload(), localPathFor() (+2 more)

### Community 64 - "master-dims.ts"
Cohesion: 0.13
Nodes (19): assertSourceMeasurable(), DAILY_LIMIT, ERROR_LIMIT, HEADER_BYTES, jpegDimensions(), MEASURABLE_SOURCES, measureBatch(), MIN_INTERVAL_MS (+11 more)

### Community 65 - "warm-image-cache.test.ts"
Cohesion: 0.15
Nodes (15): assertSourceAllowed(), bufferFrom(), coldItemsSql(), estimate(), intervalMsFor(), makeBreaker(), needsWarming(), originFor() (+7 more)

### Community 66 - "accountAuth.ts"
Cohesion: 0.35
Nodes (10): currentUser(), LinkOutcome, post(), requestSignInLink(), signOut(), takeSignInToken(), userEmail(), verifySignIn() (+2 more)

### Community 67 - "createRecycleWindow"
Cohesion: 0.19
Nodes (22): createRecycleWindow(), activeSlideIndex(), buildWindowContents(), dehydrateSlide(), ensureHydrated(), fetchHydrationBatch(), fillFirstScreen(), more() (+14 more)

### Community 68 - "Item"
Cohesion: 0.03
Nodes (14): DetailShelfContext, StorylineHandoffOpenDetail, PointerPoint, VelocitySample, CuratedLookupHost, IRecycleWindowHost, Pager, ISlideBuilderHost (+6 more)

### Community 69 - "sitemap.ts"
Cohesion: 0.16
Nodes (13): TranslatedPages, localeProjects, DEFAULT_LOCALE, LocaleInfo, LOCALES, LocaleStatus, TRANSLATED_PAGES, TranslatedPages (+5 more)

### Community 70 - "router.ts"
Cohesion: 0.11
Nodes (17): accountArea(), firstValue(), handler(), Matcher, matchers, pageSlug(), resolve(), Resolved (+9 more)

### Community 71 - "steps"
Cohesion: 0.09
Nodes (22): runs-on, steps, default, description, options, type, bump_type, jobs (+14 more)

### Community 72 - "items-sql.ts"
Cohesion: 0.13
Nodes (14): rankCase(), refreshVocabSql(), SCALAR_FIELDS, VOCAB_RANK, vocabUnion(), correct(), db, get() (+6 more)

### Community 73 - "lib/shelves.ts"
Cohesion: 0.12
Nodes (21): handler(), STATIC_PAGES, getShelf(), getShelfPreview(), getShelves(), isShareableShelf(), parseJsonbField(), parseShelfSlug() (+13 more)

### Community 74 - "storyline-share.spec.mts"
Cohesion: 0.11
Nodes (13): fixtureStoryline(), gotoStoryline(), STORY, NO_SOURCE, WITH_SOURCE, STORY, FIRST, openAStoryline() (+5 more)

### Community 75 - "v/[slug].ts"
Cohesion: 0.29
Nodes (18): clampDescription(), decodeSlugId(), getAppHtml(), handler(), ItemRow, metaTags(), PageMeta, parseSlug() (+10 more)

### Community 76 - "vite.config.mts"
Cohesion: 0.12
Nodes (18): vite@^8.2.2, vite, translatedPageInputs, baseTemplate(), addBootPreloads(), bootPreload(), escapeAttribute(), readBootUrls() (+10 more)

### Community 77 - "submit-collection.ts"
Cohesion: 0.10
Nodes (24): COLLECTION_FIELD_MAX, FEEDBACK_MAX, FEEDBACK_REQUIRED_FIELDS, FEEDBACK_TYPES, FormBody, handleFeedback(), handler(), handleReport() (+16 more)

### Community 78 - "TranquiloTopbar.ts"
Cohesion: 0.23
Nodes (6): ACCOUNTS_PREVIEW_KEY, accountsEnabled(), accountsUiOn(), PreviewStorage, signInToken, memoryStorage()

### Community 79 - "steps"
Cohesion: 0.10
Nodes (20): runs-on, steps, REASON, reason, jobs, bump, name, on (+12 more)

### Community 80 - "backfill_artist_raw.mts"
Cohesion: 0.10
Nodes (16): rawArtistFor(), RawCandidateRow, audited, CANONICALISED_FROM, canonicals, COMMIT, everCanonical(), fill (+8 more)

### Community 81 - "vercel-deployment-cleanup.ts"
Cohesion: 0.14
Nodes (14): authHeaders(), DELETABLE_STATES, deleteDeployment(), FetchFn, FetchResponse, handler(), HandlerOptions, listAllDeployments() (+6 more)

### Community 82 - "tea-voice-check.ts"
Cohesion: 0.17
Nodes (19): checkClaims(), checkCrossReferences(), CheckedItem, checkItem(), checkLinks(), checkPublication(), checkReadability(), checkRefusingHosts() (+11 more)

### Community 83 - "profile_item_fill_rates.mts"
Cohesion: 0.16
Nodes (16): assertReadOnly(), COMPANION_QUERIES, FILL_EXCLUDED_COLUMNS, FILL_SQL, printReport(), profile(), Query, ROOT (+8 more)

### Community 84 - "og-slug-image-fetch-headers.test.ts"
Cohesion: 0.24
Nodes (8): fetchImageDataUri(), toCardDataUri(), MAX_ORIGIN_BYTES, sharp, imageResponse(), JPEG, stubFetch(), stubImageResponse()

### Community 85 - "img-s3.ts"
Cohesion: 0.18
Nodes (16): amzDateNow(), canonicalUriFor(), errorMessage(), getObject(), GetResult, hmac(), putObject(), PutResult (+8 more)

### Community 86 - "img-store.ts"
Cohesion: 0.27
Nodes (9): CacheHit, CdnBase, cdnUrlFor(), ImgCacheEntry, recordObject(), recordObjectSql(), resolveHit(), touchAndResolve() (+1 more)

### Community 87 - "i18n-completeness.test.ts"
Cohesion: 0.15
Nodes (19): PLACEHOLDER_PATTERN, DICTIONARIES, Dictionary, en, LocaleCode, ptBR, checkScreen(), KEYS (+11 more)

### Community 88 - "build_artist_canonical_map.mts"
Cohesion: 0.11
Nodes (18): Aliases, CanonicalGroup, ALIASES, allHeld, ArtistInfo, { artists }, byId, counts (+10 more)

### Community 90 - "subscribe.ts"
Cohesion: 0.17
Nodes (13): createContact(), createStringProperty(), extractPropertyStringValue(), FIELD_MAX, getContact(), handler(), MergedContact, mergedContact() (+5 more)

### Community 91 - "artist-canonical.ts"
Cohesion: 0.23
Nodes (15): applyAliases(), bare(), buildCanonicalMap(), chooseCanonical(), diacritics(), excludedVariants(), flipSurnameFirst(), hyphens() (+7 more)

### Community 92 - "generate-config.mts"
Cohesion: 0.14
Nodes (15): parseToml(), parseValue(), stripComment(), TomlDocument, TomlTable, TomlValue, BOOT_URLS_OUTPUT_PATH, BROWSER_OUTPUT_PATH (+7 more)

### Community 93 - "base-template.mts"
Cohesion: 0.10
Nodes (26): localizedPagePath(), builtHtml(), __dirname, HANDLERS, ROOT, source(), built(), AVAILABLE (+18 more)

### Community 94 - "items-caller-errors.test.ts"
Cohesion: 0.50
Nodes (4): db, get(), mockRes(), sentry

### Community 95 - "ArtworkViewTracker"
Cohesion: 0.18
Nodes (6): ARTWORK_VIEW_DWELL_MS, ArtworkViewHost, ArtworkViewTracker, ViewedItem, makeTracker(), Rec

### Community 96 - "sourceLinks.ts"
Cohesion: 0.19
Nodes (14): csvField(), ExportService, institutionName(), isAggregatorSource(), museumByHost(), smithsonianMuseum(), SOURCE_IS_AGGREGATOR, SOURCE_LINK_LABELS (+6 more)

### Community 97 - "ShareService"
Cohesion: 0.25
Nodes (3): ShareService, ShareServiceHost, makeService()

### Community 98 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, forceConsistentCasingInFileNames, isolatedModules, lib, module (+9 more)

### Community 99 - "captured-facts.ts"
Cohesion: 0.22
Nodes (13): serializeKeyedExtras(), asObject(), creator(), matching(), safeParse(), ServedExternalIds, servedExternalIds(), ServedSourceMeta (+5 more)

### Community 100 - "client-ip.ts"
Cohesion: 0.20
Nodes (13): clientIp(), digest(), forwardedHop(), fromOurCdn(), HeaderValue, headerValue(), hextets(), normalize() (+5 more)

### Community 101 - "generate-changelog.mts"
Cohesion: 0.18
Nodes (16): BumpType, CHANGELOG_PATH, collectEntries(), __dirname, Entry, git(), main(), parseArgs() (+8 more)

### Community 102 - "write-guard.ts"
Cohesion: 0.24
Nodes (12): handler(), writeRateLimitOrRespond(), arePropsBounded(), bodyByteLength(), GuardRequest, GuardResponse, isValidEventName(), rejectOverlongField() (+4 more)

### Community 103 - "merge_artist_names.mts"
Cohesion: 0.14
Nodes (15): SpellingCount, AUDIT, COMMIT, FROM_MAP, main(), MAP, PlanEntry, planFromCanonicalMap() (+7 more)

### Community 104 - "Sql"
Cohesion: 0.22
Nodes (6): Sql, getHeroPool(), HeroPoolEntry, getMusicBuckets(), MusicBucket, MusicBucketRow

### Community 105 - "bump-version.mts"
Cohesion: 0.19
Nodes (15): bump(), BUMP_TYPES, BumpType, currentVersion(), __dirname, git(), inferBumpType(), lastVersionTag() (+7 more)

### Community 106 - "citation.ts"
Cohesion: 0.27
Nodes (12): abnt(), ABNT_MONTHS, apa(), CitableItem, CitationStyle, clean(), FORMATTERS, mla() (+4 more)

### Community 107 - "OverlayHistoryManager"
Cohesion: 0.18
Nodes (4): OverlayHistoryHost, OverlayHistoryManager, fakeOverlayEl(), makeHost()

### Community 108 - "filterUrl.ts"
Cohesion: 0.22
Nodes (9): categoryPageSlug(), MAX_QUERY_CHARS, AllowedFilterValues, filterQueryString(), filterUrl(), ParsedFilters, parseFilterQuery(), allowed (+1 more)

### Community 109 - "img-admission.ts"
Cohesion: 0.23
Nodes (10): AdmissionVerdict, DEFAULT_THRESHOLDS, fastPathMinRequests(), fastPathWindowSeconds(), markStored(), noteRequest(), thresholdFor(), touch() (+2 more)

### Community 110 - "img-visitor-rate-limit.ts"
Cohesion: 0.19
Nodes (8): acquireVisitorToken(), rateLimitOrRespond(), RateLimitResponse, RequestWithHeaders, retryAfterSeconds(), VisitorVerdict, fakeRes(), fakeSql()

### Community 111 - "ulan-extract.ts"
Cohesion: 0.27
Nodes (13): buildIndex(), groupBySubject(), lookup(), LookupResult, narrowByParenthetical(), normalise(), parseTermRow(), SubjectGroup (+5 more)

### Community 112 - "translation-coverage-api.test.ts"
Cohesion: 0.17
Nodes (11): Coverage, coverage(), db, FacetsBody, get(), insert(), mockRes(), SCHEMA (+3 more)

### Community 113 - "artist-profiles.ts"
Cohesion: 0.29
Nodes (8): resolveArtistProfileForBanner(), buildSearchIndex(), findArtistProfileForQuery(), getArtistProfile(), SearchIndexEntry, STORE, toProfile(), WikidataEntry

### Community 114 - "test-e2e-required"
Cohesion: 0.14
Nodes (14): jobs, test-e2e, test-e2e-required, test-js, shard, fail-fast, matrix, if (+6 more)

### Community 115 - "translation-coverage.ts"
Cohesion: 0.26
Nodes (12): coverageQuery(), coverageResult(), CoverageRow, itemLevelIds(), KEY(), liveValues(), loadCoverage(), nonEmpty() (+4 more)

### Community 116 - "select_e2e_specs.mts"
Cohesion: 0.20
Nodes (13): changedFiles(), __dirname, GROUPS, main(), PATH_RULES, PathRule, Plan, planFor() (+5 more)

### Community 117 - "errorState.ts"
Cohesion: 0.23
Nodes (10): IBRAM_TERMS_PAGES, ibramTermsPage(), LICENSE_LABELS, licenseLabel(), pickRandomErrorArt(), ErrorStateOptions, escapeHtml(), rateLimitedMessage() (+2 more)

### Community 118 - "ScrollTelemetry"
Cohesion: 0.22
Nodes (5): ScrollTelemetry, ScrollTelemetryHost, FEED_DEPTH_MILESTONES, feedDepthMilestones(), makeTelemetry()

### Community 119 - "share-links.test.ts"
Cohesion: 0.15
Nodes (10): appSource, __dirname, encodeSlugId(), feedSource, REAL_IDS, shareServiceSource, shareUrlFor(), slideBuilderSource (+2 more)

### Community 120 - "term-translations-api.test.ts"
Cohesion: 0.15
Nodes (8): ApiItem, db, get(), MockRes, mockRes(), SCHEMA, terms, TestSql

### Community 121 - "README.md"
Cohesion: 0.15
Nodes (8): 1. Quick Command Reference, 2. Non-Negotiable Hard Constraints, 3. Code Style & Conventions, 4. Git & Commit Hygiene, AGENTS.md — AI Assistant Guidelines, Naming convention, Reconstructing the order (why some of this is marked "best-effort"), sql/

### Community 123 - "body"
Cohesion: 0.15
Nodes (12): description, label, placeholder, body, attributes, id, type, validations (+4 more)

### Community 124 - "body"
Cohesion: 0.15
Nodes (12): description, label, value, body, attributes, id, type, validations (+4 more)

### Community 125 - "caption-basic.ts"
Cohesion: 0.19
Nodes (11): buildCaptionBasic(), CAPTION_FIELDS, Captioned, Fields, localizeCaptionBasic(), text(), Words, wordsFor() (+3 more)

### Community 126 - "Technical Standards & Architecture Reference"
Cohesion: 0.15
Nodes (12): 1. Core Technology Stack, 2. Module System & Code Formatting, 3. Hard Operational Constraints, 4. Architecture & Data Placement, 5. Database Strategy & Migrations, 6. Testing, CI & Quality Assurance, 7. Workflow & Security Best Practices, Continuous Integration (GitHub Actions) (+4 more)

### Community 127 - "subscribe-unsubscribed.test.ts"
Cohesion: 0.17
Nodes (6): CreateBody, found(), Lookup, MockRes, mockRes(), post()

### Community 129 - "safeHttpUrl"
Cohesion: 0.27
Nodes (9): castWithSafeLinks(), parseJsonbField(), serializeCuratedText(), TeaVoicePublication, teaVoicePublication(), teaVoiceSources(), safeHttpUrl(), BOOK (+1 more)

### Community 130 - "feed-shuffle-order.test.ts"
Cohesion: 0.27
Nodes (8): decodeListingCursor(), decodeShuffleCursor(), encodeShuffleCursor(), mac(), signCursor(), verifyCursor(), __dirname, walk()

### Community 131 - "Contributor Covenant Code of Conduct"
Cohesion: 0.17
Nodes (12): 1. Correction, 2. Warning, 3. Temporary Ban, 4. Permanent Ban, Attribution, Contributor Covenant Code of Conduct, Enforcement, Enforcement Guidelines (+4 more)

### Community 132 - "with"
Cohesion: 0.21
Nodes (12): if, name, run, uses, with, steps, steps, bun-version (+4 more)

### Community 133 - "most-viewed.ts"
Cohesion: 0.20
Nodes (6): mostViewedArtworks(), MostViewedOptions, MostViewedRow, limit, sinceDays, sql

### Community 134 - "Tranquilo"
Cohesion: 0.17
Nodes (12): Contributing, Contributors, Documentation, Getting started, Licensing, Project layout, Provisioning infrastructure, Status (+4 more)

### Community 135 - "setup.ts"
Cohesion: 0.17
Nodes (3): domain, region, zone

### Community 136 - "ScrollDepthTracker"
Cohesion: 0.26
Nodes (3): ScrollDepthTracker, ScrollDepthTrackerHost, makeTracker()

### Community 137 - "TranquiloAccountModal.ts"
Cohesion: 0.38
Nodes (10): closeAccountDialog(), dialogHtml(), el(), ensureDialog(), onAccountSignOut(), openAccountDialog(), render(), setAccountUser() (+2 more)

### Community 138 - "@vercel/node"
Cohesion: 0.09
Nodes (19): @vercel/node, auth, call(), cookiePair(), db, FILES, linkToken(), Reply (+11 more)

### Community 140 - "Coding Conventions"
Cohesion: 0.18
Nodes (10): Coding Conventions, Data Placement Architecture, Database Strategy (Raw SQL + Prisma Migrations), File Naming & Architecture Rules, Non-TypeScript Conventions, Testing Strategy, Tooling & Dependency Guarantees, TS Stack (Bun + Biome) (+2 more)

### Community 141 - "test.yml"
Cohesion: 0.18
Nodes (10): name, on, pull_request, push, workflow_dispatch, permissions, contents, pull-requests (+2 more)

### Community 142 - "blob-ops.ts"
Cohesion: 0.25
Nodes (6): BlobFn, BlobOpsDeps, makeCountedBlobOps(), count(), monthToDateOps(), harness()

### Community 143 - "signup-alerts.test.ts"
Cohesion: 0.20
Nodes (5): call(), FEEDBACK, mockRes(), reportProblem, SIGNUP

### Community 144 - "request-origin.ts"
Cohesion: 0.27
Nodes (6): configuredOrigin(), firstHeaderValue(), getOrigin(), isLocalRuntime(), requestOrigin(), fakeRes()

### Community 145 - "source-health.ts"
Cohesion: 0.25
Nodes (7): classifySources(), healthAlerts(), heldSourceSet(), loadSourceHealth(), recordProbeSuccess(), SourceHealthRow, SourceVerdict

### Community 146 - "dependencies"
Cohesion: 0.20
Nodes (10): dependencies, @neondatabase/serverless@^1.1.0, posthog-js@^1.433.5, @sentry/node@^10.69.0, sharp@^0.35.5, @vercel/blob@^2.7.0, ws@^8.21.3, posthog-js (+2 more)

### Community 147 - "lint-baseline.mts"
Cohesion: 0.22
Nodes (6): AreaChange, AreaCounts, AREAS, compareToBaseline(), countWarningsByArea(), Diagnostic

### Community 148 - "TranquiloExportModal.ts"
Cohesion: 0.31
Nodes (3): exportModalMarkup(), TranquiloExportModal, ITranquiloExportModalHost

### Community 149 - "introSlides.ts"
Cohesion: 0.10
Nodes (16): buildIntroSlideForFeed(), actionCard(), buildEmptyCollectionSlide(), buildIntroSlide(), h(), INSTITUTION_LABELS, institutionLabel(), institutionOptions() (+8 more)

### Community 150 - "robots.test.ts"
Cohesion: 0.25
Nodes (5): ALLOWED, BLOCKED, __dirname, GROUPS, TXT

### Community 151 - "search-locale-api.test.ts"
Cohesion: 0.22
Nodes (7): db, ids(), insert(), mockRes(), SCHEMA, Sql, term()

### Community 152 - "vercel.json"
Cohesion: 0.18
Nodes (10): includeFiles, buildCommand, crons, devCommand, functions, api/v/[slug].ts, headers, outputDirectory (+2 more)

### Community 153 - "img-origin-fetch.test.ts"
Cohesion: 0.33
Nodes (4): addressRefused(), assertPublicResolution(), lookupWithin(), JPEG

### Community 154 - "updates"
Cohesion: 0.20
Nodes (9): dependency-name, versions, interval, updates, directory, ignore, package-ecosystem, schedule (+1 more)

### Community 155 - "gelato-quote.ts"
Cohesion: 0.27
Nodes (6): ADDRESSES, QuoteAddress, quoteAddressFor(), QuoteInput, quotePrint(), base

### Community 156 - "isPublicIPv6"
Cohesion: 0.38
Nodes (6): embeddedIPv4(), ipv4ToInt(), isPublicAddress(), isPublicIPv4(), isPublicIPv6(), parseIPv6Groups()

### Community 157 - "institution-names.ts"
Cohesion: 0.33
Nodes (8): INSTITUTION_NAMES, institutionName(), museumByHost(), SMITHSONIAN_MUSEUMS, smithsonianMuseum(), TAINACAN_MUSEUMS, SMITHSONIAN_MUSEUMS, TAINACAN_MUSEUMS

### Community 159 - "generate-humans-txt.mts"
Cohesion: 0.27
Nodes (9): AI_EMAILS, buildHumansTxt(), Contributor, __dirname, getContributors(), main(), OUTPUT_PATH, roleFor() (+1 more)

### Community 160 - "cron-sentry-flush.test.ts"
Cohesion: 0.33
Nodes (5): CRON, crons, __dirname, monitored, UNMONITORED

### Community 161 - "backup-restore-fidelity.test.ts"
Cohesion: 0.10
Nodes (13): _ARRAYS, __dirname, JSONB, RESTORE_COLUMNS, ROOT, SAMPLE, schemaFailures, appSource (+5 more)

### Community 162 - "caption-basic-api.test.ts"
Cohesion: 0.20
Nodes (4): db, Item, SCHEMA, Sql

### Community 163 - "items-listing.test.ts"
Cohesion: 0.22
Nodes (7): call(), db, keys, ListingBody, LIVE, Sql, walk()

### Community 164 - "Contributing to Tranquilo"
Cohesion: 0.22
Nodes (9): A Note on Maintainership & Reviews, Community, Licensing & Security, Contributing to Tranquilo, How to Contribute, Key Architectural & Design Conventions, Local Environment Setup, Running Tests & Formatting, Scope of Contributions & Catalogue Curation (+1 more)

### Community 165 - "`wikidata-artists.json`"
Cohesion: 0.22
Nodes (8): Compliance, Matching is deliberately conservative, Matching the right person, and admitting when we cannot, Reference data, `ulan-artists.json`, What each record holds, Why we wanted it, `wikidata-artists.json`

### Community 166 - "facetClauses"
Cohesion: 0.70
Nodes (3): facetClauses(), FACETS, build()

### Community 167 - "items-detail-shape.test.ts"
Cohesion: 0.40
Nodes (3): queries, ROW, rows

### Community 169 - "live-sources.test.ts"
Cohesion: 0.28
Nodes (6): SOURCES, INSTITUTION_HOSTS, EXPORT_SOURCE_NAMES, LIVE_SOURCE_IDS, LIVE_SOURCES, __dirname

### Community 172 - "search-locale-refresh.test.ts"
Cohesion: 0.32
Nodes (3): refreshLocaleSearch(), SqlClient, Sql

### Community 173 - "extract_ulan_artists.mts"
Cohesion: 0.25
Nodes (6): AmbiguousEntry, DRY, MatchedEntry, OUT, ROOT, TERM_FILE

### Community 174 - "Security Policy"
Cohesion: 0.25
Nodes (7): Data & System Scope, In-Scope, In-Scope vs. Out-of-Scope, Out-of-Scope, Reporting a Vulnerability, Security Policy, What to Expect

### Community 176 - "accounts.spec.mts"
Cohesion: 0.25
Nodes (5): FakeAccount, fakeAccountApi(), FIXTURE, FixtureItem, slideKey()

### Community 177 - "items-updated-at.test.ts"
Cohesion: 0.29
Nodes (6): EXTERNAL_IDS_MIGRATION, MIGRATION, moved(), SERVED_CAPTURE_MIGRATION, Sql, updatedAt()

### Community 178 - "backup-verify-readback.test.ts"
Cohesion: 0.38
Nodes (3): fakeGitHub(), gzB64(), response()

### Community 184 - "contact_links"
Cohesion: 0.33
Nodes (5): blank_issues_enabled, contact_links, about, name, url

### Community 185 - "env"
Cohesion: 0.33
Nodes (6): CLOUDGEAR_SHA, GH_TOKEN, PR_BRANCH, PR_NUMBER, PR_TITLE, env

### Community 188 - "category-pages.ts"
Cohesion: 0.20
Nodes (7): CATEGORY_COVERS, CATEGORY_PAGES, categoryFromPageSlug(), EXCLUDED_CATEGORIES, slugify(), call(), fakeRes()

### Community 192 - "items-manifest-columns.test.ts"
Cohesion: 0.40
Nodes (4): db, get(), MANIFEST_KEYS, mockRes()

### Community 194 - "restore-drill-reminder.test.ts"
Cohesion: 0.33
Nodes (3): ENV, fakeRes(), res

### Community 198 - "PULL_REQUEST_TEMPLATE.md"
Cohesion: 0.50
Nodes (3): Anything a reviewer should know, Testing, What and why

### Community 199 - "StorylineTier"
Cohesion: 0.50
Nodes (3): StorylineTier, Narrative, Structural

## Knowledge Gaps
- **5 isolated node(s):** `Narrative`, `Structural`, `Hero`, `Rule`, `RFC-5322`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1645 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **23 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `SearchControllerHost`, `items-rate-limit.ts`, `ItemsApiClient.ts`, `ref_node_path`, `TranquiloStorylineMode`, `db-backup.ts`, `print-quote-api.ts`, `wikidata-client.ts`, `auth.ts`, `api-keys.ts`, `ref_node_url`, `CollectionStore`, `[tier].ts`, `ref_node_fs`, `logic.ts`, `lib/patreon.ts`, `i18n/index.ts`, `items.ts`, `vocabulary-labels.ts`, `package.json`, `translation_coverage.mts`, `items-abuse-alert.test.ts`, `boards-api.ts`, `img-object-key.ts`, `t`, `reportError`, `community-partial.mts`, `app.ts`, `verify_feed_fixtures.mts`, `translations.ts`, `posthog.ts`, `health-check.ts`, `check_vibe_tag_batch.mts`, `callApi`, `img-fetch-guard.ts`, `cloudgear.mts`, `ItemsApiClient`, `FilterState`, `master-dims.ts`, `warm-image-cache.test.ts`, `accountAuth.ts`, `sitemap.ts`, `router.ts`, `items-sql.ts`, `lib/shelves.ts`, `vite.config.mts`, `submit-collection.ts`, `TranquiloTopbar.ts`, `backfill_artist_raw.mts`, `vercel-deployment-cleanup.ts`, `tea-voice-check.ts`, `profile_item_fill_rates.mts`, `og-slug-image-fetch-headers.test.ts`, `img-s3.ts`, `img-store.ts`, `i18n-completeness.test.ts`, `category-pages.ts`, `subscribe.ts`, `artist-canonical.ts`, `generate-config.mts`, `base-template.mts`, `items-caller-errors.test.ts`, `ArtworkViewTracker`, `sourceLinks.ts`, `ShareService`, `captured-facts.ts`, `client-ip.ts`, `Sql`, `OverlayHistoryManager`, `filterUrl.ts`, `img-admission.ts`, `img-visitor-rate-limit.ts`, `ulan-extract.ts`, `translation-coverage-api.test.ts`, `artist-profiles.ts`, `errorState.ts`, `ScrollTelemetry`, `share-links.test.ts`, `term-translations-api.test.ts`, `caption-basic.ts`, `subscribe-unsubscribed.test.ts`, `print-region.test.ts`, `safeHttpUrl`, `feed-shuffle-order.test.ts`, `most-viewed.ts`, `ScrollDepthTracker`, `@vercel/node`, `blob-ops.ts`, `signup-alerts.test.ts`, `request-origin.ts`, `source-health.ts`, `lint-baseline.mts`, `introSlides.ts`, `robots.test.ts`, `search-locale-api.test.ts`, `img-origin-fetch.test.ts`, `gelato-quote.ts`, `institution-names.ts`, `img-origin-failures.test.ts`, `cron-sentry-flush.test.ts`, `backup-restore-fidelity.test.ts`, `caption-basic-api.test.ts`, `items-listing.test.ts`, `facetClauses`, `items-detail-shape.test.ts`, `items-edge-cache.test.ts`, `live-sources.test.ts`, `search-locale-refresh.test.ts`, `items-updated-at.test.ts`, `backup-verify-readback.test.ts`, `img-cdn-hit-cache.test.ts`, `set-of-works-chip.test.ts`, `write-endpoints-guard.test.ts`, `category-pages.ts`, `items-manifest-columns.test.ts`, `fakeRes`, `restore-drill-reminder.test.ts`, `discover-share-page.test.ts`, `slug-page-query-params.test.ts`, `cron-dispatcher.test.ts`?**
  _High betweenness centrality (0.319) - this node is a cross-community bridge._
- **What connects `Narrative`, `Structural`, `Hero` to the rest of the system?**
  _5 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `SearchControllerHost` be split into smaller, more focused modules?**
  _Cohesion score 0.06784260515603799 - nodes in this community are weakly interconnected._
- **Why does `Item` connect `Item` to `Item`, `TranquiloShelvesMode.ts`, `ItemsApiClient.ts`, `TranquiloStorylineMode`, `logic.ts`, `vitest`, `createSlideBuilder`, `t`, `escapeHtml`, `app.ts`, `verify_feed_fixtures.mts`, `TranquiloLightbox`, `sourceLinks.ts`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Should `Item` be split into smaller, more focused modules?**
  _Cohesion score 0.12121212121212122 - nodes in this community are weakly interconnected._
- **Why does `ItemsApiClient` connect `ItemsApiClient` to `ItemsApiClient.ts`, `.start`, `app.ts`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Should `items-rate-limit.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06748911465892599 - nodes in this community are weakly interconnected._