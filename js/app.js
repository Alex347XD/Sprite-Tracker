/* ===================================================
   Constants
   =================================================== */

const KEYS = {
    obtained: 'fn_obtained_sprites',
    mastered: 'fn_mastered_sprites',
    search: 'fn_state_search',
    themes: 'fn_state_themes',
    status: 'fn_state_status_filter',
    hideMastered: 'fn_state_hide_mastered',
    sortOrder: 'fn_state_sort_order',
    showUnreleased: 'fn_state_unreleased',
    lowFidelity: 'fn_state_low_fidelity',
    openExports: 'fn_state_open_exports',
    season: 'fn_state_season',
};

let ORIGINAL_BASE_SPRITES = [];
const SPRITE_LIST_URL_KEY = 'fn_sprite_list_url';
const SPRITE_LIST_AUTO_KEY = 'fn_sprite_list_auto';
const SPRITE_LIST_CACHE_KEY = 'fn_sprite_list_cache_v2';
const NATURAL_BADGES_KEY = 'fn_natural_badges';
const WON_BADGES_KEY = 'fn_won_badges';
const SPRITE_LIST_UPDATED_KEY = 'fn_sprite_list_updated';
const SPRITE_LIST_API_KEY_KEY = 'fn_sprite_list_api_key';
let spriteListInitialized = false;

const THEME_ORDER = ['Basic', 'Secret', 'Gold', 'Candy', 'Galaxy', 'Gem', 'Holofoil', 'Cube', 'Rift', 'Quack', 'Cheat', 'Hacker', 'Bounty', 'Reaper', 'Tricktreat', 'Fortune', 'Cursed', 'Unvaulted', 'Frozen', 'Event', 'Infinite'];
const RARITY_ORDER = ['Rare', 'Epic', 'Legendary', 'Mythic'];
const STATUS_FILTERS = ['all', 'owned', 'missing'];
const SORT_METHODS = ['theme', 'sprite', 'name', 'rarity'];
const UI_THEME_LABELS = { Candy: 'Gummy', Cheat: 'Cheat Master', Hacker: 'Loot Hacker', Bounty: 'Bounty Hunter', Reaper: 'Reaper', Tricktreat: 'Trick or Treat', Secret: 'Secret' };
const EXPORT_THEME_LABELS = { Basic: 'NORMAL', Candy: 'GUMMY', Hacker: 'LOOT HACKER', Bounty: 'BOUNTY HUNTER', Reaper: 'REAPER', Tricktreat: 'TRICK OR TREAT', Secret: 'SECRET' };
const TRADE_THEME_LABELS = { Basic: 'Base', Candy: 'Gummy', Hacker: 'Loot Hacker', Bounty: 'Bounty Hunter', Reaper: 'Reaper', Tricktreat: 'Trick or Treat', Secret: 'Secret' };
const TRACKER_URL = 'https://alex347xd.github.io/Sprite-Tracker/';
const CROWN_ICON = '<svg class="crown-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 19h20v2H2v-2zM2 5l5 3.5L12 2l5 6.5L22 5v12H2V5z"/></svg>';

const EXPORT_LAYOUT = {
    border: 4,
    sidePad: 8,
    minCanvasW: 240,
    headerH: 64,
    colHeaderH: 25,
    cardW: 110,
    cardH: 138,
    rowGap: 6,
    cardGap: 6,
    labelW: 90,
    colGap: 16,
    footerH: 32,
    maxSingleColumnRows: 6,
};

/* ===================================================
   State
   =================================================== */

const state = {
    obtained: [],
    mastered: [],
    naturalBadges: [],
    wonBadges: [],
    viewMode: false,
    filters: { search: '', themes: [], season: '', status: 'all' },
    settings: {
        hideMastered: false,
        sortOrder: 'theme',
        showUnreleased: false,
        lowFidelity: false,
        openExports: false,
    },
};

/* ===================================================
   DOM References
   =================================================== */

const dom = {
    viewBanner: document.getElementById('viewBanner'),
    grid: document.getElementById('spriteGrid'),
    searchInput: document.getElementById('searchInput'),
    themeDropdown: document.getElementById('themeDropdown'),
    themeToggle: document.getElementById('themeToggle'),
    themeMenu: document.getElementById('themeMenu'),
    themeCheckboxList: document.getElementById('themeCheckboxList'),
    themeSelectAllBtn: document.getElementById('themeSelectAllBtn'),
    themeClearBtn: document.getElementById('themeClearBtn'),
    sortOrder: document.getElementById('sortOrder'),
    statusDropdown: document.getElementById('statusDropdown'),
    statusToggle: document.getElementById('statusToggle'),
    statusMenu: document.getElementById('statusMenu'),
    hideMastered: document.getElementById('hideMastered'),
    showUnreleased: document.getElementById('showUnreleased'),
    lowFidelity: document.getElementById('lowFidelity'),
    seasonFilter: document.getElementById('seasonFilter'),
    openExports: document.getElementById('openExports'),
    exportModeSwitch: document.getElementById('exportModeSwitch'),
    exportDropdown: document.getElementById('exportDropdown'),
    exportToggle: document.getElementById('exportToggle'),
    copyDropdown: document.getElementById('copyDropdown'),
    copyToggle: document.getElementById('copyToggle'),
    copyTradeTextBtn: document.getElementById('copyTradeTextBtn'),
    copyTradeGridBtn: document.getElementById('copyTradeGridBtn'),
    copyShareLinkBtn: document.getElementById('copyShareLinkBtn'),
    shareCollectionBtn: document.getElementById('shareCollectionBtn'),
    collectionRatio: document.getElementById('collectionRatio'),
    collectionFill: document.getElementById('collectionFill'),
    masteryRatio: document.getElementById('masteryRatio'),
    masteryFill: document.getElementById('masteryFill'),
    badgeRatio: document.getElementById('badgeRatio'),
    badgeFill: document.getElementById('badgeFill'),
    badgeProgressItem: document.getElementById('badgeProgressItem'),
    settingsDropdown: document.getElementById('settingsDropdown'),
    settingsToggle: document.getElementById('settingsToggle'),
    settingsExportBackupBtn: document.getElementById('settingsExportBackupBtn'),
    settingsImportBtn: document.getElementById('settingsImportBtn'),
    importInput: document.getElementById('importInput'),
    spriteListUrl: document.getElementById('spriteListUrl'),
    spriteListAuto: document.getElementById('spriteListAuto'),
    spriteListUpdateBtn: document.getElementById('spriteListUpdateBtn'),
    spriteListStatus: document.getElementById('spriteListStatus'),
    spriteListImportInput: document.getElementById('spriteListImportInput'),
    spriteListImportBtn: document.getElementById('spriteListImportBtn'),
};

/* ===================================================
   Persistence
   =================================================== */

function persist(key, value) {
    try {
        localStorage.setItem(key, typeof value === 'object' ? JSON.stringify(value) : String(value));
    } catch (err) {
        console.warn('Unable to save tracker state.', err);
    }
}

function readStoredArray(key) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return Array.isArray(value) ? value : [];
    } catch {
        return [];
    }
}

function uniqueValidIds(ids, validIds = getSpriteIdSet()) {
    return [...new Set(ids)].filter(id => validIds.has(id));
}

function saveCollection() {
    persist(KEYS.obtained, state.obtained);
    persist(KEYS.mastered, state.mastered);
}

function isIOS() {
    return /iPad|iPhone|iPod/.test(navigator.userAgent) || 
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

function load() {
    const validIds = getSpriteIdSet();
    state.obtained = uniqueValidIds(readStoredArray(KEYS.obtained), validIds);
    state.mastered = uniqueValidIds(readStoredArray(KEYS.mastered), validIds)
        .filter(id => state.obtained.includes(id));
    state.naturalBadges = uniqueValidIds(readStoredArray(NATURAL_BADGES_KEY), validIds);
    state.wonBadges = uniqueValidIds(readStoredArray(WON_BADGES_KEY), validIds);
    state.filters.search = localStorage.getItem(KEYS.search) || '';
    state.filters.themes = readStoredArray(KEYS.themes);
    state.filters.season = localStorage.getItem(KEYS.season) || '';

    let savedStatus = localStorage.getItem(KEYS.status) || 'all';
    if (savedStatus === 'obtained') savedStatus = 'owned';
    state.filters.status = STATUS_FILTERS.includes(savedStatus) ? savedStatus : 'all';

	state.settings.hideMastered = localStorage.getItem(KEYS.hideMastered) === 'true';
    
    let savedSort = localStorage.getItem(KEYS.sortOrder);
    if (!savedSort) {
        const legacyGroup = localStorage.getItem('fn_state_group_theme');
        savedSort = legacyGroup === 'false' ? 'sprite' : 'theme';
    }
    state.settings.sortOrder = SORT_METHODS.includes(savedSort) ? savedSort : 'theme';

    state.settings.showUnreleased = localStorage.getItem(KEYS.showUnreleased) === 'true';
    state.settings.lowFidelity = localStorage.getItem(KEYS.lowFidelity) === 'true';
    const storedOpenExports = localStorage.getItem(KEYS.openExports);
    state.settings.openExports = storedOpenExports !== null ? storedOpenExports === 'true' : true;
}

function applyStateToDOM() {
    dom.searchInput.value = state.filters.search;
    dom.seasonFilter.value = state.filters.season;
    dom.sortOrder.value = state.settings.sortOrder;
    dom.hideMastered.checked = state.settings.hideMastered;
    dom.showUnreleased.checked = state.settings.showUnreleased;
    dom.lowFidelity.checked = state.settings.lowFidelity;
    document.body.classList.toggle('low-fidelity', state.settings.lowFidelity);
   
    if (isIOS()) {
        if (dom.exportModeSwitch) dom.exportModeSwitch.hidden = true;
    } else {
        dom.openExports.checked = !state.settings.openExports;
        const switchLabel = dom.exportModeSwitch.querySelector('span');
        if (switchLabel) {
            switchLabel.textContent = dom.openExports.checked ? 'Download Exports' : 'Open Exports';
        }
    }

    const statusLabels = { all: 'All', owned: 'Owned', missing: 'Missing' };
    dom.statusToggle.textContent = `Show: ${statusLabels[state.filters.status] || 'All'}`;

    if (dom.badgeProgressItem) {
        dom.badgeProgressItem.hidden = state.filters.season === 'Runners' || state.filters.season === 'Override';
    }
    dom.statusMenu.querySelectorAll('[data-status]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.status === state.filters.status);
    });
}

/* ===================================================
   Sprite List Source
   =================================================== */

function normalizeSpriteList(data) {
    let list = data;
    if (!Array.isArray(list)) {
        if (data && Array.isArray(data.sprites)) list = data.sprites;
        else if (data && Array.isArray(data.data)) list = data.data;
        else if (data && Array.isArray(data.items)) list = data.items;
        else if (data && Array.isArray(data.results)) list = data.results;
        else return null;
    }

    const sprites = [];
    const seen = new Set();
    for (const item of list) {
        if (!item || typeof item !== 'object') continue;
        const id = String(item.id || '').trim();
        const name = String(item.name || '').trim();
        const theme = String(item.theme || '').trim();
        const rarity = String(item.rarity || '').trim();
        if (!id || !name || !theme || !rarity) continue;
        if (seen.has(id)) continue;
        seen.add(id);
        sprites.push({
            id,
            name,
            theme,
            rarity,
            unreleased: item.unreleased === true,
            season: typeof item.season === 'string' && item.season.trim() ? item.season.trim() : 'Unknown',
            code: item.code === true,
            codeLocked: typeof item.codeLocked === 'boolean' ? item.codeLocked : undefined,
            cheatCodeExempt: item.cheatCodeExempt === true,
            secret: item.secret === true,
            event: item.event === true,
            image: typeof item.image === 'string' && item.image.trim() ? item.image.trim() : undefined,
        });
    }
    return sprites.length ? sprites : null;
}

function readCachedSpriteList() {
    try {
        const raw = localStorage.getItem(SPRITE_LIST_CACHE_KEY);
        if (!raw) return null;
        return normalizeSpriteList(JSON.parse(raw));
    } catch {
        return null;
    }
}

function cacheSpriteList(sprites) {
    try {
        localStorage.setItem(SPRITE_LIST_CACHE_KEY, JSON.stringify(sprites));
        localStorage.setItem(SPRITE_LIST_UPDATED_KEY, String(Date.now()));
    } catch (err) {
        console.warn('Unable to cache sprite list.', err);
    }
}

function getSpriteListSourceUrl() {
    return 'https://spritechecklist.org';
}

function setSpriteListSourceUrl(url) {
    const clean = String(url || '').trim();
    if (clean) localStorage.setItem(SPRITE_LIST_URL_KEY, clean);
    else localStorage.removeItem(SPRITE_LIST_URL_KEY);
}

function getSpriteListAutoUpdate() {
    return true;
}

function setSpriteListAutoUpdate(value) {
    localStorage.setItem(SPRITE_LIST_AUTO_KEY, value ? 'true' : 'false');
}

function setSpriteListStatus(message) {
    if (dom.spriteListStatus) dom.spriteListStatus.textContent = message;
}

function syncSpriteListSettingsUI() {
    if (dom.spriteListUrl) dom.spriteListUrl.value = getSpriteListSourceUrl();
    if (dom.spriteListAuto) dom.spriteListAuto.checked = getSpriteListAutoUpdate();
}

function spriteChecklistVariantToTheme(variant) {
    const map = {
        basic: 'Basic',
        fortune: 'Fortune',
        cursed: 'Cursed',
        jeweled: 'Gem',
        gem: 'Gem',
    };
    const key = String(variant || '').toLowerCase();
    return map[key] || key.charAt(0).toUpperCase() + key.slice(1);
}

function sliceBalanced(text, start, open, close) {
    if (text[start] !== open) return null;
    let depth = 0;
    let quote = '';
    for (let i = start; i < text.length; i++) {
        const char = text[i];
        if (quote) {
            if (char === '\\') i++;
            else if (char === quote) quote = '';
            continue;
        }
        if (char === '"' || char === "'" || char === '`') {
            quote = char;
        } else if (char === open) {
            depth++;
        } else if (char === close) {
            depth--;
            if (depth === 0) return text.slice(start, i + 1);
        }
    }
    return null;
}

// Read one expression starting at `start`, stopping at a top-level comma,
// semicolon, or the closing bracket of the surrounding literal. Used to grab
// whole helper expressions such as `a=>({ ... })` or `(...a)=>{ ... }`.
function sliceExpression(text, start) {
    let depth = 0;
    let quote = '';
    for (let i = start; i < text.length; i++) {
        const char = text[i];
        if (quote) {
            if (char === '\\') i++;
            else if (char === quote) quote = '';
            continue;
        }
        if (char === '"' || char === "'" || char === '`') {
            quote = char;
        } else if (char === '{' || char === '(' || char === '[') {
            depth++;
        } else if (char === '}' || char === ')' || char === ']') {
            if (depth === 0) return text.slice(start, i);
            depth--;
        } else if (depth === 0 && (char === ',' || char === ';')) {
            return text.slice(start, i);
        }
    }
    return text.slice(start);
}

function findAssignmentValueIndex(bundle, name) {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const match = new RegExp('(?:^|[^\\w$.])' + escaped + '=').exec(bundle);
    return match ? match.index + match[0].length : -1;
}

// Resolve helper spreads such as `...makeThemes("Gem")`. Upstream can rename
// or add these at any time, so the function body is read from the bundle
// instead of being hardcoded.
function resolveSpreadFunction(bundle, name, argsText) {
    const valueIndex = findAssignmentValueIndex(bundle, name);
    if (valueIndex === -1) return null;
    // The helper can be an arrow with a block body, an arrow returning a
    // parenthesized object (`a=>({ ... })`), or a function expression.
    const expression = sliceExpression(bundle, valueIndex);
    if (!expression) return null;
    try {
        const helper = new Function('return (' + expression + ')')();
        if (typeof helper !== 'function') return null;
        const args = new Function('return [' + argsText + ']')();
        const value = helper(...args);
        return value && typeof value === 'object' ? value : null;
    } catch {
        return null;
    }
}

// Resolve shared object spreads such as `...extra` from their definition.
function resolveSpreadObject(bundle, name) {
    const valueIndex = findAssignmentValueIndex(bundle, name);
    if (valueIndex === -1 || bundle[valueIndex] !== '{') return null;
    const text = sliceBalanced(bundle, valueIndex, '{', '}');
    if (!text || text.includes('...')) return null;
    try {
        const value = new Function('return (' + text + ')')();
        return value && typeof value === 'object' ? value : null;
    } catch {
        return null;
    }
}

// Run a regex replacement while ignoring matches that sit inside strings, so
// ability text containing "..." or punctuation is never modified.
function replaceOutsideStrings(text, regex, replacer) {
    const stringRanges = [];
    let quote = '';
    let start = 0;
    for (let i = 0; i < text.length; i++) {
        const char = text[i];
        if (quote) {
            if (char === '\\') i++;
            else if (char === quote) {
                stringRanges.push([start, i]);
                quote = '';
            }
            continue;
        }
        if (char === '"' || char === "'" || char === '`') {
            quote = char;
            start = i;
        }
    }
    let output = '';
    let lastIndex = 0;
    let match;
    regex.lastIndex = 0;
    while ((match = regex.exec(text)) !== null) {
        if (stringRanges.some(([rangeStart, rangeEnd]) => match.index > rangeStart && match.index < rangeEnd)) continue;
        output += text.slice(lastIndex, match.index) + replacer(...match);
        lastIndex = match.index + match[0].length;
    }
    return output + text.slice(lastIndex);
}

function escapeRegExp(value) {
    return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Season display name comes from the bundle's season catalog instead of a
// hardcoded list, so newly added seasons are named correctly.
function findSeasonName(bundle, seasonId) {
    const pattern = new RegExp('(?:^|[^A-Za-z0-9_$])id:"' + escapeRegExp(seasonId) + '"[^}]{0,320}?name:"([^"]+)"');
    const match = pattern.exec(bundle);
    return match ? match[1] : null;
}

// Artwork files use a per-season prefix (s4_, th_, inf1_, or none for the
// first season). The prefix is read from that season's mapper function.
function findSeasonImagePrefix(bundle, mapperName) {
    if (!mapperName) return null;
    const definition = new RegExp('(?:^|[^\\w$.])' + escapeRegExp(mapperName) + '=').exec(bundle);
    if (!definition) return null;
    const snippet = bundle.slice(definition.index, definition.index + 240);
    const template = snippet.match(/`([^`$]*)\$\{/);
    return template ? template[1].replace(/_$/, '') : '';
}

async function fetchSpriteChecklistSprites(url) {
    const origin = new URL(url).origin;
    const sprites = [];
    const warnings = [];
    const unreleasedMap = {};
    const sourceSprites = (typeof baseSprites !== 'undefined' && Array.isArray(baseSprites)) ? baseSprites : [];
    for (const s of sourceSprites) {
        if (s && typeof s.id === 'string') unreleasedMap[s.id] = s.unreleased === true;
    }
    const knownUnreleased = [
        'fire_gem', 'air_gem', 'duck_rift', 'ghost_gem', 'demon_rift', 'demon_holofoil',
        'king_rift', 'king_gem', 'dream_gem', 'punk_gem', 'punk_holofoil', 'boss_gem', 'seven_gem',
    ];
    for (const id of knownUnreleased) unreleasedMap[id] = true;

    const response = await fetch(origin + '/', { cache: 'no-store' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const html = await response.text();

    const wrapperMatch = html.match(/\/_astro\/Tracker\.[A-Za-z0-9_-]+\.js/);
    if (!wrapperMatch) throw new Error('Tracker bundle not found');
    const wrapperResponse = await fetch(origin + wrapperMatch[0], { cache: 'no-store' });
    if (!wrapperResponse.ok) throw new Error(`HTTP ${wrapperResponse.status}`);
    const wrapperText = await wrapperResponse.text();
    const originalMatch = wrapperText.match(/\.\/Tracker\.[A-Za-z0-9_-]+\.js/) || wrapperText.match(/Tracker\.[A-Za-z0-9_-]+\.js/);
    if (!originalMatch) throw new Error('Tracker data bundle not found');
    const originalFile = originalMatch[0].replace(/^\.\//, '');
    const bundleResponse = await fetch(origin + '/_astro/' + originalFile, { cache: 'no-store' });
    let bundle = '';
    if (bundleResponse.ok) bundle = await bundleResponse.text();
    // If the linked bundle does not contain sprite arrays, fall back to the
    // wrapper itself. No hardcoded variable names are required.
    if (!/\[\{id:"/.test(bundle)) {
        const directResponse = await fetch(origin + wrapperMatch[0], { cache: 'no-store' });
        if (directResponse.ok) {
            const directText = await directResponse.text();
            if (/\[\{id:"/.test(directText)) bundle = directText;
        }
    }

    // Dynamically resolve theme-list variables in the bundle so updates that
    // rename them don't break parsing.
    const themeVarMap = {};
    const themeVarRegex = /([A-Za-z_$][\w$]*)=\[([^\[\]]*)\]/g;
    let tm;
    while ((tm = themeVarRegex.exec(bundle)) !== null) {
        const name = tm[1];
        const expr = '[' + tm[2] + ']';
        try {
            const keys = Object.keys(themeVarMap);
            const fn = new Function(...keys, 'return ' + expr);
            const val = fn(...keys.map(k => themeVarMap[k]));
            if (Array.isArray(val) && val.length && val.every(x => typeof x === 'string')) {
                themeVarMap[name] = val;
            }
        } catch (e) {
            // ignore unresolvable expressions
        }
    }

    // Fallbacks only. New seasons get their name and artwork prefix from the
    // bundle; these keep the earliest seasons working if the catalog changes.
    const LEGACY_SEASON_NAMES = {
        c7s3: 'Runners',
        c7s4: 'Override',
        th: 'Treasure Hunters',
        inf1: 'Infinite Season 1',
    };
    const LEGACY_SEASON_PREFIXES = {
        c7s3: '',
        c7s4: 's4',
        th: 'th',
        inf1: 'inf1',
    };

    const spriteVarMatches = [...bundle.matchAll(/sprites:([a-zA-Z_$][\w$]*)(?:\.map\(([a-zA-Z_$][\w$]*)\))?/g)];
    const varToSeasonId = {};
    const seasonMappers = {};
    for (const m of spriteVarMatches) {
        const varName = m[1];
        const inlineMapper = m[2];
        const idx = m.index;
        const start = bundle.lastIndexOf('{', idx);
        const end = bundle.indexOf('}', idx);
        const obj = bundle.slice(start, end + 1);
        const sidMatch = obj.match(/seasonId:"([^"]+)"/);
        if (sidMatch) {
            varToSeasonId[varName] = sidMatch[1];
            if (inlineMapper) seasonMappers[sidMatch[1]] = inlineMapper;
        }
    }
    // Map source arrays used in `X=Y.map(Z)` to the season of X
    for (const m of bundle.matchAll(/([a-zA-Z_$][\w$]*)=([a-zA-Z_$][\w$]*)\.map\(([a-zA-Z_$][\w$]*)\)/g)) {
        const assigned = m[1];
        const sourceVar = m[2];
        const mapper = m[3];
        if (varToSeasonId[assigned] && !varToSeasonId[sourceVar]) {
            varToSeasonId[sourceVar] = varToSeasonId[assigned];
            seasonMappers[varToSeasonId[assigned]] = mapper;
        }
    }
    // Variable names can start with `$` or `_`, so no \b word boundary here.
    const arrayVars = [...new Set([...bundle.matchAll(/(?:^|[^A-Za-z0-9_$])([A-Za-z_$][\w$]*)=\[\{id:"/g)].map(m => m[1]))];

    const themeMap = {
        Basic: 'Basic', Gold: 'Gold', Candy: 'Candy', Galaxy: 'Galaxy', Gem: 'Gem',
        Holofoil: 'Holofoil', Quack: 'Quack', CheatMaster: 'Cheat', LootHacker: 'Hacker',
        BountyHunter: 'Bounty', TrickOrTreat: 'Tricktreat', Fortune: 'Fortune', Cursed: 'Cursed', Secret: 'Secret', Unvaulted: 'Unvaulted', Infinite: 'Infinite', OutOfTime: 'Event',
        Cube: 'Cube', Rift: 'Rift',
    };
    const idSuffixMap = {
        Basic: 'basic', Gold: 'gold', Candy: 'candy', Galaxy: 'galaxy', Gem: 'gem',
        Holofoil: 'holofoil', Cube: 'rift', Rift: 'rift', Quack: 'quack', Secret: 'secret',
        Cheat: 'cheat', Hacker: 'hacker', Bounty: 'bounty', Reaper: 'reaper',
        Tricktreat: 'treat', Fortune: 'fortune', Cursed: 'cursed', Unvaulted: 'basic', Infinite: 'infinite', Event: 'event', OutOfTime: 'event',
    };
    const idMap = {
        halfpeeld: 'halfpeel',
        lilsquibbly: 'squibbly',
        transpondersnail: 'snail',
        liluzivertjr: 'uzi',
        lilflacko: 'flacko',
        stormscout: 'stormking',
        dumpsterdive: 'dumpster',
        spookydash: 'dash',
        onewishwillow: 'willow',
        vinijr: 'vini',
    };

    for (const varName of arrayVars) {
        const seasonId = varToSeasonId[varName];
        if (!seasonId) continue;
        const season = findSeasonName(bundle, seasonId)
            || LEGACY_SEASON_NAMES[seasonId]
            || seasonId;
        const derivedPrefix = findSeasonImagePrefix(bundle, seasonMappers[seasonId]);
        const prefix = derivedPrefix !== null
            ? derivedPrefix
            : (LEGACY_SEASON_PREFIXES[seasonId] ?? '');

        const keyIdx = bundle.indexOf(varName + '=[');
        if (keyIdx === -1) continue;
        const arrStart = keyIdx + varName.length + 1;
        const arrTextRaw = sliceBalanced(bundle, arrStart, '[', ']');
        if (!arrTextRaw) continue;

        let cleaned = arrTextRaw.replace(
            /\b(releasedThemes|themes):([A-Za-z_$][\w$]*)(?![A-Za-z0-9_$])/g,
            (match, prop, themeVar) => {
                const val = themeVarMap[themeVar];
                return Array.isArray(val) ? prop + ':' + JSON.stringify(val) : match;
            }
        );
        // Spreads may be helper calls (`...makeThemes("Gem")`) or shared
        // objects (`...extra`). Resolve them rather than assuming names.
        cleaned = replaceOutsideStrings(cleaned, /\.\.\.([A-Za-z_$][\w$]*)\s*\(([^()]*)\)/g, (match, name, argsText) => {
            const value = resolveSpreadFunction(bundle, name, argsText);
            return value ? '...' + JSON.stringify(value) : '';
        });
        cleaned = replaceOutsideStrings(cleaned, /\.\.\.([A-Za-z_$][\w$]*)/g, (match, name) => {
            const value = resolveSpreadObject(bundle, name);
            return value ? '...' + JSON.stringify(value) : '';
        });
        // Some text fields (e.g. ability for returning sprites) are helper
        // calls that read other bundle variables. The tracker only needs
        // id/name/rarity/released/themes, so neutralize leftover calls
        // instead of letting them break parsing of the whole array.
        for (let pass = 0; pass < 3; pass++) {
            const before = cleaned;
            cleaned = replaceOutsideStrings(cleaned, /([A-Za-z_$][\w$]*)\s*\(([^()]*)\)/g, () => 'null');
            if (cleaned === before) break;
        }

        let entries;
        try {
            entries = new Function('return ' + cleaned)();
        } catch (err) {
            warnings.push(`${varName}: ${err.message}`);
            console.warn('Failed to parse spritechecklist bundle', varName, err);
            continue;
        }
        if (!Array.isArray(entries)) continue;

        for (const entry of entries) {
            if (!entry || entry.released === false) continue;
            const themes = Array.isArray(entry.themes) ? entry.themes : (Array.isArray(entry.releasedThemes) ? entry.releasedThemes : []);
            const releasedThemes = Array.isArray(entry.releasedThemes) ? entry.releasedThemes : themes;
            const releasedSet = new Set(releasedThemes);

            for (const theme of themes) {
                if (!releasedSet.has(theme)) continue;
                const mappedTheme = themeMap[theme] || theme;
                const idSuffix = idSuffixMap[theme] || idSuffixMap[mappedTheme] || mappedTheme.toLowerCase();
                const mappedId = idMap[entry.id] || entry.id;
                sprites.push({
                    id: `${mappedId}_${idSuffix}`,
                    name: entry.name,
                    theme: mappedTheme,
                    rarity: String(entry.rarity || 'Rare').charAt(0).toUpperCase() + String(entry.rarity || 'Rare').slice(1).toLowerCase(),
                    unreleased: unreleasedMap[`${mappedId}_${idSuffix}`] === true,
                    season: season,
                    code: false,
                    cheatCodeExempt: false,
                    event: theme === 'OutOfTime',
                    image: `https://spritechecklist.org/sprites/${prefix ? prefix + '_' : ''}${entry.id}_${theme.toLowerCase()}.webp`,
                });
            }
        }
    }

    if (sprites.length < 200) {
        throw new Error('Incomplete sprite list (' + sprites.length + '): ' + (warnings.join('; ') || 'missing seasons'));
    }
    const secretSpritePrefixes = ['sweetdreams_', 'zee_', 'fin_'];
    for (const s of sprites) {
        if (secretSpritePrefixes.some(prefix => s.id.startsWith(prefix))) {
            s.secret = true;
        }
    }

    const normalized = normalizeSpriteList(sprites);
    if (!normalized) throw new Error('No sprites found on spritechecklist.org');
    return normalized;
}
async function fetchSpriteList(url, timeoutMs = 8000) {
    if (!url) throw new Error('No sprite list URL configured.');

    let parsed;
    try { parsed = new URL(url); } catch { throw new Error('Invalid URL'); }

    if (parsed.hostname.includes('spritechecklist.org')) {
        return fetchSpriteChecklistSprites(url);
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
        const response = await fetch(url, { cache: 'no-store', signal: controller.signal });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        const sprites = normalizeSpriteList(data);
        if (!sprites) throw new Error('Invalid sprite list format');
        return sprites;
    } finally {
        clearTimeout(timer);
    }
}

function applySpriteList(sprites, options = {}) {
    if (!Array.isArray(sprites) || !sprites.length) return false;
    const seen = new Set();
    const unique = [];
    for (const s of sprites) {
        if (!s || typeof s.id !== 'string') continue;
        if (seen.has(s.id)) continue;
        seen.add(s.id);
        unique.push(s);
    }
    baseSprites = unique.length ? unique : sprites;

    const validIds = getSpriteIdSet();
    if (spriteListInitialized) {
        state.obtained = uniqueValidIds(state.obtained, validIds);
        state.mastered = uniqueValidIds(state.mastered, validIds)
            .filter(id => state.obtained.includes(id));
        saveCollection();
        populateSeasonFilter();
        populateThemeFilter();
        applyStateToDOM();
        renderGrid();
        }

    if (!options.silent) {
        toast(`Sprite list updated (${sprites.length} sprites).`, 'success');
    }
    return true;
}

async function updateSpriteListFromSource(options = {}) {
    const url = options.url || getSpriteListSourceUrl();
    if (url) setSpriteListSourceUrl(url);
    const targetUrl = getSpriteListSourceUrl();
    if (!targetUrl) {
        setSpriteListStatus('No sprite list URL configured.');
        if (!options.silent) toast('Enter a sprite list URL first.', 'error');
        return false;
    }

    setSpriteListStatus('Updating sprite list...');
    try {
        const sprites = await fetchSpriteList(targetUrl);
        cacheSpriteList(sprites);
        const applied = applySpriteList(sprites, { silent: options.silent });
        if (applied) {
            const updated = localStorage.getItem(SPRITE_LIST_UPDATED_KEY);
            setSpriteListStatus(`Updated ${updated ? new Date(Number(updated)).toLocaleString() : 'just now'} (${sprites.length} sprites).`);
        }
        return applied;
    } catch (err) {
        const cached = readCachedSpriteList();
        if (cached) {
            applySpriteList(cached, { silent: true });
            setSpriteListStatus(`Update failed (${err.message}); using cached list.`);
        } else {
            setSpriteListStatus(`Update failed: ${err.message}`);
        }
        if (!options.silent) toast(`Sprite list update failed: ${err.message}`, 'error');
        return false;
    }
}

async function prepareSpriteList() {
    const cached = readCachedSpriteList();
    if (cached) {
        applySpriteList(cached, { silent: true });
    }

    if (getSpriteListAutoUpdate()) {
        const url = getSpriteListSourceUrl();
        if (url) {
            try {
                const sprites = await fetchSpriteList(url);
                cacheSpriteList(sprites);
                const seasonCounts = sprites.reduce((acc, s) => { acc[s.season] = (acc[s.season] || 0) + 1; return acc; }, {});
                const summary = Object.entries(seasonCounts).map(([k, v]) => `${k}: ${v}`).join(', ');
                applySpriteList(sprites, { silent: true });
                setSpriteListStatus(`Updated ${new Date().toLocaleString()} (${sprites.length} sprites: ${summary}).`);
                toast(`Sprite list updated (${sprites.length} sprites: ${summary}).`, 'success');
            } catch (err) {
                if (cached) setSpriteListStatus(`Using cached list (${err.message}).`);
                else setSpriteListStatus(`Built-in list in use (${err.message}).`);
            }
        } else {
            setSpriteListStatus('Using built-in sprite list.');
        }
    } else {
        setSpriteListStatus(cached ? 'Using cached sprite list.' : 'Using built-in sprite list.');
    }
}

/* ===================================================
   Share Encoding / Decoding
   =================================================== */

const B64_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';

function encodeBits(bits) {
    while (bits.length % 6 !== 0) {
        bits += '0';
    }
    let code = '';
    for (let i = 0; i < bits.length; i += 6) {
        const val = parseInt(bits.substring(i, i + 6), 2);
        code += B64_CHARS[val];
    }
    return code.replace(/A+$/, '');
}

function decodeBits(code) {
    if (!code) return '';
    let bits = '';
    for (let i = 0; i < code.length; i++) {
        const val = B64_CHARS.indexOf(code[i]);
        if (val === -1) return '';
        bits += val.toString(2).padStart(6, '0');
    }
    return bits;
}

function compressCollection(sprites, obtained, mastered, naturalBadges = [], wonBadges = []) {
    let obtainedBits = '';
    let masteredBits = '';
    let naturalBits = '';
    let wonBits = '';

    sprites.forEach(s => {
        obtainedBits += obtained.includes(s.id) ? '1' : '0';
        masteredBits += mastered.includes(s.id) ? '1' : '0';
        naturalBits += naturalBadges.includes(s.id) ? '1' : '0';
        wonBits += wonBadges.includes(s.id) ? '1' : '0';
    });

    const obtainedCode = encodeBits(obtainedBits);
    const masteredCode = encodeBits(masteredBits);
    const naturalCode = encodeBits(naturalBits);
    const wonCode = encodeBits(wonBits);

    return [obtainedCode, masteredCode, naturalCode, wonCode].join('~');
}

function decompressCollection(sprites, code) {
    if (!code) return { obtained: [], mastered: [], naturalBadges: [], wonBadges: [] };

    const parts = code.split('~');
    if (parts.length > 4) {
        return { obtained: [], mastered: [], naturalBadges: [], wonBadges: [] };
    }

    const obtainedCode = parts[0] || '';
    const masteredCode = parts[1] || '';
    const naturalCode = parts[2] || '';
    const wonCode = parts[3] || '';

    if (!/^[A-Za-z0-9\-_]*$/.test(obtainedCode) ||
        !/^[A-Za-z0-9\-_]*$/.test(masteredCode) ||
        !/^[A-Za-z0-9\-_]*$/.test(naturalCode) ||
        !/^[A-Za-z0-9\-_]*$/.test(wonCode)) {
        return { obtained: [], mastered: [], naturalBadges: [], wonBadges: [] };
    }

    try {
        const obtainedBits = decodeBits(obtainedCode);
        const masteredBits = decodeBits(masteredCode);
        const naturalBits = decodeBits(naturalCode);
        const wonBits = decodeBits(wonCode);

        const obtained = [];
        const mastered = [];
        const naturalBadges = [];
        const wonBadges = [];

        sprites.forEach((s, idx) => {
            const isObtained = obtainedBits[idx] === '1';
            const isMastered = masteredBits[idx] === '1';
            const isNatural = naturalBits[idx] === '1';
            const isWon = wonBits[idx] === '1';

            if (isObtained) {
                obtained.push(s.id);
                if (isMastered) {
                    mastered.push(s.id);
                }
            }
            if (isNatural) naturalBadges.push(s.id);
            if (isWon) wonBadges.push(s.id);
        });

        return { obtained, mastered, naturalBadges, wonBadges };
    } catch {
        return { obtained: [], mastered: [], naturalBadges: [], wonBadges: [] };
    }
}

/* ===================================================
   Toast Notifications
   =================================================== */

function toast(message, type = 'info') {
    const el = document.createElement('div');
    el.className = `toast toast-${type}`;
    el.textContent = message;
    document.body.appendChild(el);
    requestAnimationFrame(() => el.classList.add('visible'));
    setTimeout(() => {
        el.classList.remove('visible');
        el.addEventListener('transitionend', () => el.remove(), { once: true });
        setTimeout(() => el.remove(), 500);
    }, 2500);
}

/* ===================================================
   Sprite Helpers
   =================================================== */

function getFamilyKey(sprite) {
    return sprite.id.split('_')[0];
}

function getFamilyKeys(sprites = getReleasedSprites()) {
    const keys = [];
    for (const sprite of sprites) {
        const key = getFamilyKey(sprite);
        if (!keys.includes(key)) keys.push(key);
    }
    // Keep trade lists and exports in the same family order as the grid.
    const familyOrder = getFamilyOrderMap();
    return keys.sort((a, b) => {
        const orderA = familyOrder.has(a) ? familyOrder.get(a) : Infinity;
        const orderB = familyOrder.has(b) ? familyOrder.get(b) : Infinity;
        return orderA - orderB;
    });
}

const EXTRA_VALID_SPRITE_IDS = new Set([
    'earth_rift', 'fire_rift', 'fishy_rift', 'dream_rift', 'punk_rift',
    'boss_rift', 'grim_rift', 'batman_rift', 'zeropoint_rift',
]);

function getSeasons(sprites = baseSprites) {
    return [...new Set(sprites.map(sprite => sprite.season).filter(Boolean))];
}

function populateSeasonFilter() {
    if (!dom.seasonFilter) return;
    const seasons = getSeasons();
    const preferred = ['Infinite Season 1', 'Treasure Hunters', 'Override', 'Runners'];
    // Seasons not in the known list are newer, so they go first (newest order
    // is the reverse of the order they appear in the sprite list).
    const unknown = seasons.filter(season => !preferred.includes(season)).reverse();
    const ordered = [...unknown, ...preferred.filter(season => seasons.includes(season))];
    const current = state.filters.season;
    dom.seasonFilter.replaceChildren(
        ...ordered.map(season => {
            const option = document.createElement('option');
            option.value = season;
            option.textContent = season;
            return option;
        }),
        (() => {
            const option = document.createElement('option');
            option.value = 'all';
            option.textContent = 'All Seasons';
            return option;
        })()
    );
    if (ordered.includes(current) || current === 'all') {
        dom.seasonFilter.value = current;
    } else if (ordered.length) {
        dom.seasonFilter.value = ordered[0];
        state.filters.season = ordered[0];
    }
}

function getSpriteIdSet(sprites = baseSprites) {
    const ids = new Set(sprites.map(sprite => sprite.id));
    for (const id of EXTRA_VALID_SPRITE_IDS) ids.add(id);
    return ids;
}

function getReleasedSprites() {
	return baseSprites.filter(sprite => {
        if (sprite.unreleased) return false;
        
        const spriteSeason = sprite.season || 'Unknown';
        if (state.filters.season !== 'all' && spriteSeason !== state.filters.season) {
            return false;
        }
        
        return true;
    });
}

// Cheat Master sprites are normally locked behind a lobby hack code. Flag a
// sprite with `cheatCodeExempt: true` in sprites-data.js (see "crown_cheat")
// to treat it like a regular sprite instead - no code required, no Hack
// Available/Unavailable badge, ever.
function getExportableSprites() {
    return getReleasedSprites();
}

function getThemeOrder(season = state.filters.season) {
    if (season === 'Treasure Hunters') {
        return ['Basic', 'Secret', 'Fortune', 'Cursed', 'Gold', 'Candy', 'Galaxy', 'Gem', 'Holofoil', 'Cube', 'Rift', 'Quack', 'Cheat', 'Hacker', 'Bounty', 'Reaper', 'Tricktreat'];
    }
    return THEME_ORDER;
}

function getActiveThemes(sprites = getReleasedSprites()) {
    const themeOrder = getThemeOrder(state.filters.season);
    return sprites
        .reduce((themes, sprite) => {
            if (!themes.includes(sprite.theme)) themes.push(sprite.theme);
            return themes;
        }, [])
        .sort((a, b) => getOrderedIndex(themeOrder, a) - getOrderedIndex(themeOrder, b));
}

function getOrderedIndex(order, value) {
    const index = order.indexOf(value);
    return index === -1 ? Infinity : index;
}

function getCharName(charKey) {
    const basicSprite = baseSprites.find(sprite => sprite.id === `${charKey}_basic`);
    return basicSprite ? basicSprite.name : charKey.charAt(0).toUpperCase() + charKey.slice(1);
}

function getDisplayName(name) {
    return name === 'Burnt Peanut' ? name : `${name} Sprite`;
}

function getUiThemeLabel(theme) {
    return UI_THEME_LABELS[theme] || theme;
}

function getExportThemeLabel(theme) {
    return EXPORT_THEME_LABELS[theme] || theme.toUpperCase();
}

function getTradeThemeLabel(theme) {
    return TRADE_THEME_LABELS[theme] || theme;
}

function getCollectionCounts(sprites = getExportableSprites()) {
    return {
        total: sprites.length,
        collected: sprites.filter(sprite => isObtained(sprite.id)).length,
        mastered: sprites.filter(sprite => isMastered(sprite.id)).length,
    };
}

function getFamilyThemeMap(sprites) {
    return sprites.reduce((map, sprite) => {
        const familyKey = getFamilyKey(sprite);
        if (!map.has(familyKey)) map.set(familyKey, new Map());
        map.get(familyKey).set(sprite.theme, sprite);
        return map;
    }, new Map());
}

function isObtained(id) {
    return state.obtained.includes(id);
}

function isMastered(id) {
    return state.mastered.includes(id);
}

function isNaturalBadge(id) {
    return state.naturalBadges.includes(id);
}

function isWonBadge(id) {
    return state.wonBadges.includes(id);
}

function supportsBadges(season) {
    return season !== 'Runners' && season !== 'Override';
}

function toggleNaturalBadge(id) {
    if (state.viewMode) return;
    if (isNaturalBadge(id)) return; // can only be removed by un-collecting the card
    state.naturalBadges.push(id);
    persist(NATURAL_BADGES_KEY, state.naturalBadges);
    renderGrid();
    toast('Natural badge on', 'info');
}

function toggleWonBadge(id) {
    if (state.viewMode) return;
    if (isWonBadge(id)) return; // can only be removed by un-collecting the card
    state.wonBadges.push(id);
    persist(WON_BADGES_KEY, state.wonBadges);
    renderGrid();
    toast('Won badge on', 'info');
}

function escapeHTML(value) {
    return String(value).replace(/[&<>'"]/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;',
    }[char]));
}

/* ===================================================
   Progress
   =================================================== */

function updateProgress() {
    const { total, collected, mastered } = getCollectionCounts();

    dom.collectionRatio.textContent = `${collected} / ${total}`;
    dom.collectionFill.style.width = total > 0 ? `${(collected / total) * 100}%` : '0%';
    dom.masteryRatio.textContent = `${mastered} / ${total}`;
    dom.masteryFill.style.width = total > 0 ? `${(mastered / total) * 100}%` : '0%';

    const seasonSprites = state.filters.season === 'all'
        ? baseSprites
        : baseSprites.filter(s => s.season === state.filters.season);
    const badgeSprites = seasonSprites.filter(s => supportsBadges(s.season));
    const badgeTotal = badgeSprites.length * 2;
    const badgeIds = new Set(badgeSprites.map(s => s.id));
    const badgeCount = state.naturalBadges.filter(id => badgeIds.has(id)).length + state.wonBadges.filter(id => badgeIds.has(id)).length;
    if (dom.badgeRatio) dom.badgeRatio.textContent = `${badgeCount} / ${badgeTotal}`;
    if (dom.badgeFill) dom.badgeFill.style.width = badgeTotal > 0 ? `${(badgeCount / badgeTotal) * 100}%` : '0%';
}

/* ===================================================
   Filtering & Sorting
   =================================================== */

function filterSprites() {
    const search = state.filters.search.trim().toLowerCase();
    const seen = new Set();

    return baseSprites.filter(sprite => {
        if (seen.has(sprite.id)) return false;
        seen.add(sprite.id);
        if (state.settings.hideMastered && isMastered(sprite.id)) return false;
        if (!state.settings.showUnreleased && sprite.unreleased) return false;
        if (state.viewMode && (!isObtained(sprite.id) || sprite.unreleased)) return false;

        const searchableText = `${getUiThemeLabel(sprite.theme)} ${sprite.name}`.toLowerCase();
        const matchesSearch = !search || searchableText.includes(search);
        const matchesTheme = state.filters.themes.includes(sprite.theme);
        const matchesSeason = state.filters.season === 'all' || (sprite.season || 'Unknown') === state.filters.season;

        let matchesStatus = true;
        if (!state.viewMode) {
            const isOwned = isObtained(sprite.id);
            if (state.filters.status === 'owned') matchesStatus = isOwned;
            if (state.filters.status === 'missing') matchesStatus = !isOwned;
        }

        return matchesSearch && matchesTheme && matchesSeason && matchesStatus;
    });
}

function getFamilyOrderMap() {
    const map = new Map();
    baseSprites.forEach((sprite, idx) => {
        const family = getFamilyKey(sprite);
        if (!map.has(family)) map.set(family, idx);
    });
    // Keep Snail right after Mini Miku
    if (map.has('minimiku') && map.has('snail')) {
        map.set('snail', map.get('minimiku') + 1);
    }
    // Infinite Season 1 families are ordered by hand. They keep their place
    // inside the Infinite block (fractional steps) instead of jumping to the
    // front of the whole list.
    const inf1Order = ['nox', 'specks', 'stitchup', 'fixem', 'burdie', 'maddival', 'durrry', 'cammo', 'dirk', 'fin'];
    const inf1Start = baseSprites.findIndex(sprite => sprite.season === 'Infinite Season 1');
    const inf1BlockStart = inf1Start === -1 ? map.size : inf1Start;
    inf1Order.forEach((family, idx) => {
        map.set(family, inf1BlockStart + idx / 100);
    });
    return map;
}

function sortSprites(items, method) {
    const sorted = [...items];
    // Season order follows the sprite list itself, so new seasons land in the
    // right block automatically.
    const seasonOrder = getSeasons();
    const familyOrder = getFamilyOrderMap();

    if (method === 'theme') {
        return sorted.sort((a, b) => {
            if (state.filters.season === 'all') {
                const seasonA = seasonOrder.indexOf(a.season);
                const seasonB = seasonOrder.indexOf(b.season);
                const seasonCmp = (seasonA === -1 ? Infinity : seasonA) - (seasonB === -1 ? Infinity : seasonB);
                if (seasonCmp !== 0) return seasonCmp;
            }
            const idxA = getOrderedIndex(getThemeOrder(state.filters.season), a.theme);
            const idxB = getOrderedIndex(getThemeOrder(state.filters.season), b.theme);
            if (idxA !== idxB) return idxA - idxB;
            const orderA = familyOrder.has(getFamilyKey(a)) ? familyOrder.get(getFamilyKey(a)) : Infinity;
            const orderB = familyOrder.has(getFamilyKey(b)) ? familyOrder.get(getFamilyKey(b)) : Infinity;
            if (orderA !== orderB) return orderA - orderB;
            const rarityIdxA = getOrderedIndex(RARITY_ORDER, a.rarity);
            const rarityIdxB = getOrderedIndex(RARITY_ORDER, b.rarity);
            if (rarityIdxA !== rarityIdxB) return rarityIdxA - rarityIdxB;
            return a.name.localeCompare(b.name);
        });
    }
    if (method === 'sprite') {
        return sorted.sort((a, b) => {
            const seasonA = seasonOrder.indexOf(a.season);
            const seasonB = seasonOrder.indexOf(b.season);
            const seasonCmp = (seasonA === -1 ? Infinity : seasonA) - (seasonB === -1 ? Infinity : seasonB);
            if (seasonCmp !== 0) return seasonCmp;
            const familyA = getFamilyKey(a);
            const familyB = getFamilyKey(b);
            const orderA = familyOrder.has(familyA) ? familyOrder.get(familyA) : Infinity;
            const orderB = familyOrder.has(familyB) ? familyOrder.get(familyB) : Infinity;
            if (orderA !== orderB) return orderA - orderB;
            return getOrderedIndex(getThemeOrder(state.filters.season), a.theme) - getOrderedIndex(getThemeOrder(state.filters.season), b.theme);
        });
    }
    if (method === 'name') {
        return sorted.sort((a, b) => {
            if (state.filters.season === 'all') {
                const seasonA = seasonOrder.indexOf(a.season);
                const seasonB = seasonOrder.indexOf(b.season);
                const seasonCmp = (seasonA === -1 ? Infinity : seasonA) - (seasonB === -1 ? Infinity : seasonB);
                if (seasonCmp !== 0) return seasonCmp;
            }
            const baseNameA = getCharName(getFamilyKey(a));
            const baseNameB = getCharName(getFamilyKey(b));
            const cmp = baseNameA.localeCompare(baseNameB);
            if (cmp !== 0) return cmp;
            const orderA = familyOrder.has(getFamilyKey(a)) ? familyOrder.get(getFamilyKey(a)) : Infinity;
            const orderB = familyOrder.has(getFamilyKey(b)) ? familyOrder.get(getFamilyKey(b)) : Infinity;
            if (orderA !== orderB) return orderA - orderB;
            return getOrderedIndex(getThemeOrder(state.filters.season), a.theme) - getOrderedIndex(getThemeOrder(state.filters.season), b.theme);
        });
    }
    if (method === 'rarity') {
        return sorted.sort((a, b) => {
            // Snail sorts as Mythic for ordering but keeps Legendary rarity label
            const aSnail = getFamilyKey(a) === 'transpondersnail' || getFamilyKey(a) === 'snail';
            const bSnail = getFamilyKey(b) === 'transpondersnail' || getFamilyKey(b) === 'snail';
            const rarityA = aSnail ? 'Mythic' : a.rarity;
            const rarityB = bSnail ? 'Mythic' : b.rarity;
            const idxA = getOrderedIndex(RARITY_ORDER, rarityA);
            const idxB = getOrderedIndex(RARITY_ORDER, rarityB);
            if (idxA !== idxB) return idxA - idxB;
            if (a.rarity === 'Epic' && b.rarity === 'Epic') {
                const aSquid = getFamilyKey(a) === 'squiplash';
                const bSquid = getFamilyKey(b) === 'squiplash';
                if (aSquid !== bSquid) return aSquid ? 1 : -1;
            }
            const seasonA = seasonOrder.indexOf(a.season);
            const seasonB = seasonOrder.indexOf(b.season);
            const seasonCmp = (seasonA === -1 ? Infinity : seasonA) - (seasonB === -1 ? Infinity : seasonB);
            if (seasonCmp !== 0) return seasonCmp;
            const themeIdxA = getOrderedIndex(getThemeOrder(state.filters.season), a.theme);
            const themeIdxB = getOrderedIndex(getThemeOrder(state.filters.season), b.theme);
            if (themeIdxA !== themeIdxB) return themeIdxA - themeIdxB;
            const orderA = familyOrder.has(getFamilyKey(a)) ? familyOrder.get(getFamilyKey(a)) : Infinity;
            const orderB = familyOrder.has(getFamilyKey(b)) ? familyOrder.get(getFamilyKey(b)) : Infinity;
            if (orderA !== orderB) return orderA - orderB;
            return a.name.localeCompare(b.name);
        });
    }
    return sorted;
}

/* ===================================================
   Rendering
   =================================================== */

// Themes that actually exist among released sprites for the currently
// selected season. Sprites with no match here are hidden from the theme
// checkbox list (picking them would do nothing), but any prior selection of
// them is preserved in state.filters.themes so it's restored if the user
// switches back to a season where they're relevant again.
function getSeasonThemes() {
    return getActiveThemes(getReleasedSprites());
}

function populateThemeFilter() {
    // Always start with every current theme selected on load/refresh, so newly
    // added themes are never hidden behind a stale saved selection.
    state.filters.themes = getActiveThemes(baseSprites);

    renderThemeCheckboxes();
}

function renderThemeCheckboxes() {
    const visibleThemes = getSeasonThemes();

    dom.themeCheckboxList.replaceChildren(
        ...visibleThemes.map(theme => {
            const row = document.createElement('label');
            row.className = 'theme-checkbox-row';
            row.innerHTML = `<input type="checkbox" value="${theme}" ${state.filters.themes.includes(theme) ? 'checked' : ''}> ${escapeHTML(getUiThemeLabel(theme))}`;
            return row;
        })
    );

    updateThemeToggleLabel();
}

function updateThemeToggleLabel(availableThemes = getActiveThemes(baseSprites)) {
    const selectedCount = state.filters.themes.length;
    if (selectedCount === 0) {
        dom.themeToggle.textContent = 'No Variants';
    } else if (selectedCount >= availableThemes.length) {
        dom.themeToggle.textContent = 'All Variants';
    } else {
        dom.themeToggle.textContent = `${selectedCount} Theme${selectedCount === 1 ? '' : 's'}`;
    }
}

function renderGrid() {
    let items = filterSprites();
    items = sortSprites(items, state.settings.sortOrder);

    const frag = document.createDocumentFragment();

    for (const sprite of items) {
        const obtained = isObtained(sprite.id);
        const mastered = isMastered(sprite.id);

        const card = document.createElement('div');
        card.dataset.id = sprite.id;

        const classes = ['card', `rarity-${sprite.rarity}`, `theme-${sprite.theme}`];
        if (sprite.secret) classes.push('secret');
        if (sprite.event) classes.push('event');
        if (obtained) classes.push('obtained');
        if (mastered) classes.push('mastered');
        card.className = classes.join(' ');

        if (!state.viewMode) {
            card.tabIndex = 0;
            card.setAttribute('role', 'button');
            card.setAttribute('aria-pressed', String(obtained));
            card.setAttribute('aria-label', `${obtained ? 'Remove' : 'Mark'} ${sprite.name} ${obtained ? 'from' : 'as part of'} your collection`);
        }

        card.innerHTML = buildCardHTML(sprite, obtained, mastered);
        frag.appendChild(card);
    }

    dom.grid.innerHTML = '';
    dom.grid.appendChild(frag);
    fitCardNames();
    updateProgress();
}

function updateCardElement(id) {
    const card = dom.grid.querySelector(`.card[data-id="${id}"]`);
    if (!card) {
        renderGrid();
        return;
    }

    const sprite = baseSprites.find(s => s.id === id);
    if (!sprite) return;

    const obtained = isObtained(id);
    const mastered = isMastered(id);

    card.classList.toggle('obtained', obtained);
    card.classList.toggle('mastered', mastered);
    card.setAttribute('aria-pressed', String(obtained));

    let badge = '';
    if (sprite.unreleased) {
        badge = '<div class="card-badge unreleased-badge">Unreleased</div>';
    } else if (mastered) {
        badge = '<div class="card-badge mastered-badge">Mastered</div>';
    } else if (obtained) {
        badge = '<div class="card-badge collected">Collected</div>';
    }

    let crownAction = '';
    if (obtained && !mastered && !state.viewMode) {
        crownAction = `<button class="card-crown" type="button" title="Toggle mastery" aria-label="Mark ${escapeHTML(sprite.name)} as mastered">${CROWN_ICON}</button>`;
    }

    let crownDisplay = '';
    if (mastered) {
        crownDisplay = `<div class="card-crown-display">${CROWN_ICON}</div>`;
    }

    const displayEl = card.querySelector('.card-display');
    card.querySelectorAll('.card-badge, .card-crown, .card-crown-display').forEach(el => el.remove());

    if (badge) card.insertAdjacentHTML('afterbegin', badge);
    if (crownAction) card.insertAdjacentHTML('afterbegin', crownAction);
    if (crownDisplay && displayEl) displayEl.insertAdjacentHTML('afterbegin', crownDisplay);
}

function buildCardHTML(sprite, obtained, mastered) {
    const tagText = sprite.rarity.toUpperCase();
    
    const imgPath = sprite.image || `sprites/${encodeURIComponent(sprite.id)}.png`;
    const safeName = escapeHTML(sprite.name);
    const safeTagText = escapeHTML(tagText);
    const displayTheme = sprite.event ? 'Event' : sprite.theme;
    const themeLabel = escapeHTML(`${getUiThemeLabel(displayTheme)} Sprite`.toUpperCase());

    let badge = '';
    if (sprite.unreleased) {
        badge = '<div class="card-badge unreleased-badge">Unreleased</div>';
    } else if (mastered) {
        badge = '<div class="card-badge mastered-badge">Mastered</div>';
    } else if (obtained) {
        badge = '<div class="card-badge collected">Collected</div>';
    }

    let crownAction = '';
    if (obtained && !mastered && !state.viewMode) {
        crownAction = `<button class="card-crown" type="button" title="Toggle mastery" aria-label="Mark ${safeName} as mastered">${CROWN_ICON}</button>`;
    }

    let crownDisplay = '';
    if (mastered) {
        crownDisplay = `<div class="card-crown-display">${CROWN_ICON}</div>`;
    }

    const naturalChecked = isNaturalBadge(sprite.id) ? 'checked' : '';
    const wonChecked = isWonBadge(sprite.id) ? 'checked' : '';
    return `<div class="card-theme-label"><span>${themeLabel}</span></div>${badge}${crownAction}
        <div class="card-display">
            ${crownDisplay}
            ${(naturalChecked || wonChecked) && supportsBadges(sprite.season) ? `<div class="card-badge-display">
                ${naturalChecked ? `<img src="badges/natural.png" alt="natural">` : ''}
                ${wonChecked ? `<img src="badges/won.png" alt="won">` : ''}
            </div>` : ''}
            <img src="${imgPath}" alt="${safeName}" loading="lazy">
            <div class="card-rarity">${safeTagText}</div>
        </div>
        ${!state.viewMode && obtained && supportsBadges(sprite.season) ? `<div class="card-badges">
            ${!naturalChecked ? `<button type="button" class="card-badge-toggle natural" data-badge="natural" data-id="${sprite.id}" title="Toggle natural badge">
                <img src="badges/natural.png" alt="natural" class="card-badge-img">
            </button>` : ''}
            ${!wonChecked ? `<button type="button" class="card-badge-toggle won" data-badge="won" data-id="${sprite.id}" title="Toggle won badge">
                <img src="badges/won.png" alt="won" class="card-badge-img">
            </button>` : ''}
        </div>` : ''}
        <div class="card-name"><span>${safeName}</span></div>`;
}

function fitCardNames() {
    const range = document.createRange();
    dom.grid.querySelectorAll('.card-name span, .card-theme-label span').forEach(span => {
        span.style.transform = '';
        span.style.transformOrigin = '';
        span.style.fontSize = '';

        const availableWidth = span.clientWidth;
        if (availableWidth === 0) return;

        range.selectNodeContents(span);
        let textWidth = range.getBoundingClientRect().width;
        if (textWidth <= availableWidth) return;

        const startSize = parseFloat(window.getComputedStyle(span).fontSize);
        const minSize = 8;
        let fontSize = startSize;

        while (textWidth > availableWidth && fontSize > minSize) {
            fontSize -= 0.5;
            span.style.fontSize = `${fontSize}px`;
            range.selectNodeContents(span);
            textWidth = range.getBoundingClientRect().width;
        }
    });
}

/* ===================================================
   Collection Actions
   =================================================== */

function toggleObtained(id) {
    const sprite = baseSprites.find(s => s.id === id);

    if (isObtained(id)) {
        state.obtained = state.obtained.filter(x => x !== id);
        state.mastered = state.mastered.filter(x => x !== id);
        state.naturalBadges = state.naturalBadges.filter(x => x !== id);
        state.wonBadges = state.wonBadges.filter(x => x !== id);
        persist(NATURAL_BADGES_KEY, state.naturalBadges);
        persist(WON_BADGES_KEY, state.wonBadges);
    } else {
        state.obtained.push(id);
    }
    saveCollection();

    // Cheat Master sprites show a Hack Available/Unavailable badge that depends
    // on obtained status, so a full re-render is needed to keep that in sync.
    renderGrid();
    updateProgress();
}

function toggleMastery(id) {
    if (!isObtained(id)) return;
    if (isMastered(id)) {
        state.mastered = state.mastered.filter(x => x !== id);
    } else {
        state.mastered.push(id);
    }
    saveCollection();

    // Hide Mastered removes newly-mastered cards from the grid entirely, so a
    // full re-render is needed to reflect that immediately instead of just
    // updating the now-stale card in place.
    if (state.settings.hideMastered) {
        renderGrid();
    } else {
        updateCardElement(id);
    }
    updateProgress();
}

/* ===================================================
   Canvas Export - Helpers
   =================================================== */

function getRarityGradient(rarity) {
    const map = {
        Rare: ['#104273', '#081a35'],
        Epic: ['#4d1566', '#1e052c'],
        Legendary: ['#743e0a', '#301702'],
        Mythic: ['#70531c', '#2e2107'],
    };
    return map[rarity] || map.Rare;
}

function getRarityTagColors(rarity) {
    const map = {
        Rare: ['#004A8E', '#00FFFB'], 
        Epic: ['#511D7F', '#ED2BFF'],
        Legendary: ['#8E4122', '#FBC568'], 
        Mythic: ['#80622A', '#FFF1A9'],
    };
    return map[rarity] || map.Rare;
}

function getThemeLabelColor(theme) {
    const map = {
        Basic: '#334155',
        Secret: '#8b00ff',
        Gold: '#855f10',
        Candy: '#942157',
        Galaxy: '#321c73',
        Gem: '#166e66',
        Holofoil: '#2b5c73',
        Cube: '#6825c2',
        Rift: '#1d6a85',
        Quack: '#48357a',
        Cheat: '#15803d',
        Hacker: '#7e22ce',
        Bounty: '#ef5ee1',
        Reaper: '#3a1f52',
        Tricktreat: '#e8740c',
		Fortune: '#b91c1c',
        Cursed: '#77574D',
        Frozen: '#1d5b70',
        Event: '#a855f7',
        Infinite: '#7dd3fc',
    };
    return map[theme] || map.Basic;
}

function getExportConfig(mode) {
    let releasedSprites = getExportableSprites();

    // Filter exported items by active theme selection
    releasedSprites = releasedSprites.filter(s => state.filters.themes.includes(s.theme));
	
    let rawItems = [];

    if (mode === 'collected') rawItems = releasedSprites.filter(sprite => isObtained(sprite.id));
    else if (mode === 'missing') rawItems = releasedSprites.filter(sprite => !isObtained(sprite.id));
    else if (mode === 'unmastered') rawItems = releasedSprites.filter(sprite => isObtained(sprite.id) && !isMastered(sprite.id));
    else if (mode === 'mastered') rawItems = releasedSprites.filter(sprite => isObtained(sprite.id) && isMastered(sprite.id));
    else if (mode === 'trade') rawItems = releasedSprites;

    const items = mode === 'trade' ? rawItems : sortSprites(rawItems, state.settings.sortOrder);

    const configs = {
        collected: {
            items, titleL1: 'ALEX\'S TRACKER:', titleL2: 'MY COLLECTION',
            color: '#ff4d4d', filename: 'fnsprites-collection', emptyMsg: 'No collected sprites to export!',
        },
        missing: {
            items, titleL1: 'ALEX\'S TRACKER:', titleL2: "I'M LOOKING FOR THESE!",
            color: '#ef4444', filename: 'fnsprites-missing', emptyMsg: "You aren't missing any released sprites!",
        },
        unmastered: {
            items, titleL1: 'ALEX\'S TRACKER:', titleL2: 'UNMASTERED SPRITES',
            color: '#ff3333', filename: 'fnsprites-unmastered', emptyMsg: "You don't have any unmastered sprites!",
        },
        mastered: {
            items, titleL1: 'ALEX\'S TRACKER:', titleL2: 'MASTERED SPRITES',
            color: '#cc0000', filename: 'fnsprites-mastered', emptyMsg: "You don't have any mastered sprites!",
        },
        trade: {
            items, titleL1: 'ALEX\'S TRACKER:', titleL2: 'TRADE CARD',
            color: '#ff0000', filename: 'fnsprites-trade-card', emptyMsg: 'No sprites to export!',
        },
    };

    const config = configs[mode];
    if (!config || config.items.length === 0) {
        toast(config?.emptyMsg || 'Nothing to export!', 'error');
        return null;
    }
    return config;
}

function getExportCardState(sprite, mode) {
    const isOwned = isObtained(sprite.id);
    const mastered = isMastered(sprite.id);

    if (mode === 'trade') return isOwned ? (mastered ? 'mastered' : 'owned') : 'missing_gray';
    if (mode === 'collected') return isOwned ? (mastered ? 'mastered' : 'owned') : 'empty';
    if (mode === 'missing') return !isOwned ? 'missing_color' : 'empty';
    if (mode === 'mastered') return mastered ? 'mastered' : 'empty';
    if (mode === 'unmastered') return isOwned && !mastered ? 'unmastered' : 'empty';
    return 'empty';
}

function loadImage(item) {
    return new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => resolve({ id: item.id, img, success: true });
        img.onerror = () => resolve({ id: item.id, img, success: false });
        img.src = item.src;
    });
}

function drawCrown(ctx, cx, cy) {
    ctx.save();
    ctx.fillStyle = '#ffd700';
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 1.2;
    ctx.shadowColor = 'rgba(0,0,0,0.5)';
    ctx.shadowBlur = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 7, cy + 5);
    ctx.lineTo(cx + 7, cy + 5);
    ctx.lineTo(cx + 7, cy - 2);
    ctx.lineTo(cx + 3, cy + 1.5);
    ctx.lineTo(cx, cy - 4.5);
    ctx.lineTo(cx - 3, cy + 1.5);
    ctx.lineTo(cx - 7, cy - 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
}

function drawMiniCard(ctx, sprite, x, y, width, height, cardState, imageMap) {
    const rarity = sprite.rarity;
    const theme = sprite.theme;

    const isMastered = cardState === 'mastered';
    const isMissing = cardState === 'missing_gray' || cardState === 'missing_color' || cardState === 'empty';
    const isDimmed = cardState === 'missing_gray' || cardState === 'empty';

    const [bgTop, bgBottom] = getRarityGradient(rarity);
    const [tagBg, tagTextColor] = getRarityTagColors(rarity);
    const themeLabelColor = getThemeLabelColor(theme);

    const themeLabelH = 12;
    const barHeight = 34;
    const imageAreaY = y + themeLabelH;
    const imageAreaH = height - barHeight - themeLabelH;

    // Round the whole card's corners to match the on-screen card shape.
    // Gradients always render at full quality here regardless of the site's
    // Low Fidelity setting — that toggle only simplifies live DOM rendering,
    // exported images are static and unaffected by it.
    ctx.save();
    ctx.beginPath();
    drawRoundRect(ctx, x, y, width, height, 8);
    ctx.clip();

    // Dim the entire card - not just the artwork - for uncollected/empty slots
    // so they read as obviously uncollected at a glance instead of nearly
    // matching owned cards.
    if (isDimmed) {
        ctx.globalAlpha = 0.28;
    }

    // Theme label bar, above the sprite image (matches on-screen .card-theme-label)
    ctx.fillStyle = themeLabelColor;
    ctx.fillRect(x, y, width, themeLabelH);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 8px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const exportThemeLabel = sprite.event ? 'Event' : theme;
    ctx.fillText(`${getUiThemeLabel(exportThemeLabel)} Sprite`.toUpperCase(), x + width / 2, y + themeLabelH / 2 + 0.5);

    // Card background gradient, based purely on rarity (matches on-screen .card-display background)
    const grad = ctx.createLinearGradient(x, imageAreaY, x, imageAreaY + imageAreaH);
    grad.addColorStop(0, bgTop);
    grad.addColorStop(1, bgBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(x, imageAreaY, width, imageAreaH);

    // Sprite image, fit to the display area like object-fit: contain
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, imageAreaY, width, imageAreaH);
    ctx.clip();

    const img = imageMap[sprite.id];
    if (img && img.width && img.height) {
        if (isDimmed) {
            if ('filter' in ctx) ctx.filter = 'grayscale(100%)';
        } else if (isMissing) {
            ctx.globalAlpha = 0.8;
            if ('filter' in ctx) ctx.filter = 'saturate(75%) brightness(90%)';
        }

        const padding = 8;
        const availW = width - padding * 2;
        const availH = imageAreaH - padding * 2;
        const imgRatio = img.width / img.height;
        const boxRatio = availW / availH;
        let drawW, drawH;
        if (imgRatio > boxRatio) {
            drawW = availW;
            drawH = availW / imgRatio;
        } else {
            drawH = availH;
            drawW = availH * imgRatio;
        }

        // Zoom in to match the live grid's card image scaling; the clip region
        // above crops it to the card bounds the same way CSS overflow: hidden does.
        const zoom = 1.2;
        drawW *= zoom;
        drawH *= zoom;

        const drawX = x + (width - drawW) / 2;
        const drawY = imageAreaY + (imageAreaH - drawH) / 2;
        ctx.drawImage(img, drawX, drawY, drawW, drawH);

        ctx.globalAlpha = 1;
        if ('filter' in ctx) ctx.filter = 'none';
    }
    ctx.restore();

    // Crown icon for mastered sprites (matches on-screen .card-crown-display)
    if (isMastered) {
        drawCrown(ctx, x + width - 14, imageAreaY + 14);
    }

    // Status badge, top-left (matches on-screen .card-badge)
    let badgeText = null, badgeColor = null, badgeTextColor = '#ffffff';
    if (sprite.unreleased) {
        badgeText = 'UNRELEASED';
        badgeColor = 'rgba(239, 68, 68, 0.9)';
    } else if (isMastered) {
        badgeText = 'MASTERED';
        badgeColor = 'rgba(255, 215, 0, 0.95)';
        badgeTextColor = '#1a1200';
    } else if (!isMissing) {
        badgeText = 'COLLECTED';
        badgeColor = 'rgba(34, 197, 94, 0.9)';
    }
    if (badgeText) {
        ctx.font = 'bold 8px sans-serif';
        const textW = ctx.measureText(badgeText).width;
        const padX = 5;
        const bw = textW + padX * 2;
        const bh = 13;
        ctx.fillStyle = badgeColor;
        ctx.fillRect(x + 4, imageAreaY + 4, bw, bh);
        ctx.fillStyle = badgeTextColor;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(badgeText, x + 4 + padX, imageAreaY + 4 + bh / 2 + 0.5);
    }

    // Rarity tag ribbon, bottom-left of the image area (matches on-screen .card-rarity)
    const tagLabel = rarity.toUpperCase();
    ctx.font = 'bold 9px sans-serif';
    const tagW = ctx.measureText(tagLabel).width + 12;
    const tagH = 14;
    const tagY = imageAreaY + imageAreaH - tagH;
    ctx.fillStyle = tagBg;
    ctx.fillRect(x, tagY, Math.min(tagW, width), tagH);
    ctx.fillStyle = tagTextColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(tagLabel, x + Math.min(tagW, width) / 2, tagY + tagH / 2 + 0.5);

    // Bottom name bar, colored to match the theme label above (matches on-screen .card-name)
    const barY = y + height - barHeight;
    ctx.fillStyle = themeLabelColor;
    ctx.fillRect(x, barY, width, barHeight);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1;
    ctx.strokeRect(x, barY, width, barHeight);

    // Sprite name, centered and squished to fit like the on-screen card name.
    // Sprite data stores just the base name (e.g. "Shadow"), so exports prepend
    // the actual theme name to match how names have always looked in exports
    // (e.g. "Gold Shadow", "Cube Fishy"). Basic sprites are left unprefixed.
    const displayName = theme === 'Basic' ? sprite.name : `${getUiThemeLabel(theme)} ${sprite.name}`;
    const nameY = barY + (barHeight / 2);
    const maxTextWidth = width - 10;

    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 13px sans-serif';

    const textWidth = ctx.measureText(displayName).width;
    if (textWidth > maxTextWidth) {
        const scale = maxTextWidth / textWidth;
        ctx.translate(x + (width / 2), nameY);
        ctx.scale(scale, 1);
        ctx.fillText(displayName, 0, 0);
    } else {
        ctx.fillText(displayName, x + (width / 2), nameY);
    }
    ctx.restore();

    // Badge images (natural/won) in the sprite art area, bottom-right
    const naturalBadge = isNaturalBadge(sprite.id) ? imageMap['badge_natural'] : null;
    const wonBadge = isWonBadge(sprite.id) ? imageMap['badge_won'] : null;
    const badgeY = imageAreaY + imageAreaH - 14;
    let badgeX = x + width - 14;
    if (wonBadge && wonBadge.width) {
        ctx.drawImage(wonBadge, badgeX, badgeY, 12, 12);
        badgeX -= 14;
    }
    if (naturalBadge && naturalBadge.width) {
        ctx.drawImage(naturalBadge, badgeX, badgeY, 12, 12);
    }

    if (sprite.secret) {
        ctx.strokeStyle = '#ffd700';
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 1.5, imageAreaY + 1.5, width - 3, imageAreaH - 3);
    }

    ctx.restore();
}

/* ===================================================
   Canvas Export
   =================================================== */

function drawRoundRect(ctx, x, y, width, height, radius) {
    if (ctx.roundRect) {
        ctx.roundRect(x, y, width, height, radius);
    } else {
        ctx.beginPath();
        ctx.moveTo(x + radius, y);
        ctx.lineTo(x + width - radius, y);
        ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
        ctx.lineTo(x + width, y + height - radius);
        ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
        ctx.lineTo(x + radius, y + height);
        ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
        ctx.lineTo(x, y + radius);
        ctx.quadraticCurveTo(x, y, x + radius, y);
        ctx.closePath();
    }
}

function exportImage(mode) {
    const config = getExportConfig(mode);
    if (!config) return;

    const releasedSprites = getExportableSprites();
    const imagesToLoad = [
        { id: 'mascot', src: 'siteimages/staticsprite.png' },
        { id: 'badge_natural', src: 'badges/natural.png' },
        { id: 'badge_won', src: 'badges/won.png' },
        ...releasedSprites.map(sprite => ({ id: sprite.id, src: sprite.image || `sprites/${encodeURIComponent(sprite.id)}.png` })),
    ];

    toast('Generating image export...', 'info');

    Promise.all(imagesToLoad.map(loadImage)).then(loadedImages => {
        const imageMap = {};
        loadedImages.forEach(res => {
            if (res.success) {
                imageMap[res.id] = res.img;
            }
        });

        const layout = EXPORT_LAYOUT;
        const headerH = layout.headerH;
        let canvasW, canvasH, startGridY = 0, gridWidth = 0;
        let cols = 0, rows = 0;

        let charKeys, familyThemeMap, themeColumns, leftColumnKeys, rightColumnKeys, tableColumnCount, colW, tableW;

        // A throwaway context purely for measuring text before the real,
        // final-size canvas exists (font metrics don't depend on canvas size).
        const measureCtx = document.createElement('canvas').getContext('2d');

        const fitFont = (ctx2, text, maxWidth, startSize, minSize, style) => {
            let size = startSize;
            ctx2.font = `${style} ${size}px "Oswald", sans-serif`;
            while (ctx2.measureText(text).width > maxWidth && size > minSize) {
                size -= 0.5;
                ctx2.font = `${style} ${size}px "Oswald", sans-serif`;
            }
            return size;
        };

        const bw = 110;
        const statGap = 25;
        const statsW = bw * 2 + statGap;
        const statsTitleGap = 20;
        const mascotImg = imageMap['mascot'];
        const fullTitle = `${config.titleL1} ${config.titleL2}`;
        const mascotSize = 32;
        const mascotGap = mascotImg ? 10 : 0;
        const titleStartSize = 26;
        const titleMinSize = 16;

        // Smallest width the title can be shrunk to while still reading fine -
        // used to decide whether COLLECTION/MASTERY can share the header row.
        measureCtx.font = `italic 900 ${titleMinSize}px "Oswald", sans-serif`;
        const minTitleBlockW = mascotSize + mascotGap + measureCtx.measureText(fullTitle).width;

        if (mode === 'trade') {
            charKeys = getFamilyKeys(releasedSprites);
            familyThemeMap = getFamilyThemeMap(releasedSprites);
            themeColumns = getActiveThemes(releasedSprites).map(theme => ({
                name: getExportThemeLabel(theme),
                themeName: theme,
            }));

            const activeCharKeys = charKeys.filter(charKey => {
                return [...familyThemeMap.get(charKey).values()]
                    .some(sprite => getExportCardState(sprite, mode) !== 'empty');
            });

            themeColumns = themeColumns.filter(t => {
                return activeCharKeys.some(charKey => {
                    const sprite = familyThemeMap.get(charKey).get(t.themeName);
                    return sprite && getExportCardState(sprite, mode) !== 'empty';
                });
            });

            tableColumnCount = activeCharKeys.length > layout.maxSingleColumnRows ? 2 : 1;
            const half = tableColumnCount === 1 ? activeCharKeys.length : Math.ceil(activeCharKeys.length / 2);
            leftColumnKeys = activeCharKeys.slice(0, half);
            rightColumnKeys = activeCharKeys.slice(half);

            const maxRows = Math.max(leftColumnKeys.length, rightColumnKeys.length);
            const rowH = layout.cardH + layout.rowGap;
            const rowsH = maxRows * rowH;
            const cardBlockW = themeColumns.length * layout.cardW + Math.max(0, themeColumns.length - 1) * layout.cardGap;
            colW = layout.labelW + cardBlockW;
            tableW = colW * tableColumnCount + layout.colGap * Math.max(0, tableColumnCount - 1);
            canvasW = Math.max(layout.minCanvasW, tableW + layout.border * 2 + layout.sidePad * 2);

            // The trade card always shows COLLECTION/MASTERY - widen the canvas
            // rather than ever letting the stats crowd, overlap, or get dropped.
            const neededForStats = layout.border * 2 + layout.sidePad * 2 + minTitleBlockW + statsTitleGap + statsW;
            canvasW = Math.max(canvasW, neededForStats);

            canvasH = layout.border * 2 + headerH + layout.colHeaderH + rowsH + layout.footerH;
        } else {
            const totalItems = config.items.length;
            const cardAspect = (layout.cardW + layout.cardGap) / (layout.cardH + layout.rowGap);

            if (totalItems <= 6) {
                // Small exports keep the same 3-column width the header/title is
                // sized for, rather than the sqrt-based layout going narrower.
                cols = 3;
                rows = totalItems <= 3 ? 1 : 2;
            } else {
                cols = Math.max(1, Math.round(Math.sqrt(totalItems / cardAspect)));
                rows = Math.ceil(totalItems / cols);
            }

            gridWidth = cols * layout.cardW + (cols - 1) * layout.cardGap;
            canvasW = Math.max(layout.minCanvasW, gridWidth + layout.border * 2 + layout.sidePad * 2);

            // Pad extra blank rows onto the bottom so the exported image lands
            // close to square - Discord's unexpanded link preview effectively
            // crops to a square, so a wide/short grid would otherwise get cut off.
            const targetGridH = canvasW - (layout.border * 2 + headerH + layout.sidePad * 2 + layout.footerH);
            const targetRows = Math.ceil((targetGridH + layout.rowGap) / (layout.cardH + layout.rowGap));
            rows = Math.max(rows, targetRows);

            const gridHeight = rows * layout.cardH + (rows - 1) * layout.rowGap;
            canvasH = layout.border * 2 + headerH + layout.sidePad + gridHeight + layout.sidePad + layout.footerH;
            startGridY = layout.border + headerH + layout.sidePad;
        }

        const scale = 2;
        const canvas = document.createElement('canvas');
        canvas.width = canvasW * scale;
        canvas.height = canvasH * scale;

        const ctx = canvas.getContext('2d');
        ctx.scale(scale, scale);
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';

        let borderGrad;
        if (mode === 'trade') {
            borderGrad = ctx.createLinearGradient(0, 0, canvasW, canvasH);
            borderGrad.addColorStop(0, '#ff0000');
            borderGrad.addColorStop(1, '#8b0000');
            ctx.fillStyle = borderGrad;
        } else {
            ctx.fillStyle = config.color;
            borderGrad = config.color;
        }
        ctx.fillRect(0, 0, canvasW, canvasH);

        ctx.fillStyle = '#0b0d13';
        ctx.fillRect(layout.border, layout.border, canvasW - layout.border * 2, canvasH - layout.border * 2);

        ctx.fillStyle = '#181c25';
        ctx.fillRect(layout.border, layout.border, canvasW - layout.border * 2, headerH);

        ctx.strokeStyle = borderGrad;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(layout.border, layout.border + headerH);
        ctx.lineTo(canvasW - layout.border, layout.border + headerH);
        ctx.stroke();

        const { total: totalCount, collected: ownedCount, mastered: masteredCount } = getCollectionCounts(releasedSprites);
        const colPct = totalCount > 0 ? ownedCount / totalCount : 0;
        const masPct = totalCount > 0 ? masteredCount / totalCount : 0;

        const drawProgressBlock = (label, count, total, pct, x, y, color) => {
            ctx.font = '900 12px "Oswald", sans-serif';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = color;
            ctx.fillText(`${label}: ${count}/${total}`, x, y);
            ctx.fillStyle = '#0e1117';
            ctx.fillRect(x, y + 15, bw, 12);
            ctx.strokeStyle = '#3b4253';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(x, y + 15, bw, 12);
            ctx.fillStyle = color;
            ctx.fillRect(x, y + 16, bw * pct, 10);
        };

        // Single-line, left-aligned header - the trade card's layout, now used
        // for every export type. COLLECTION/MASTERY sit to the right when
        // there's room; the trade card's canvas was already widened above so
        // it always has room.
        const statsRight = canvasW - layout.border - layout.sidePad;
        const collectionX = statsRight - bw * 2 - statGap;
        const masteryX = statsRight - bw;
        const titleX = layout.border + layout.sidePad;
        const fullWidthAvailable = canvasW - titleX - layout.border - layout.sidePad;
        const widthAvailableWithStats = collectionX - titleX - statsTitleGap;
        const showStats = mode === 'trade' || widthAvailableWithStats >= minTitleBlockW;

        const titleMaxW = (showStats ? widthAvailableWithStats : fullWidthAvailable) - mascotSize - mascotGap;
        fitFont(ctx, fullTitle, titleMaxW, titleStartSize, titleMinSize, 'italic 900');
        ctx.fillStyle = borderGrad;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';

        let textLeft = titleX;
        if (mascotImg) {
            ctx.drawImage(mascotImg, textLeft, layout.border + headerH / 2 - mascotSize / 2, mascotSize, mascotSize);
            textLeft += mascotSize + mascotGap;
        }
        ctx.fillText(fullTitle, textLeft, layout.border + headerH / 2);

        if (showStats) {
            const statsY = layout.border + headerH / 2 - 8;
            drawProgressBlock('COLLECTION', ownedCount, totalCount, colPct, collectionX, statsY, '#22c55e');
            drawProgressBlock('MASTERY', masteredCount, totalCount, masPct, masteryX, statsY, '#ffd700');
        }

        if (mode === 'trade') {
            const startTableY = layout.border + headerH + layout.colHeaderH;

            const drawColHeaders = (startX) => {
                ctx.fillStyle = '#8891a5';
                ctx.font = 'bold 12px "Oswald", sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'bottom';
                themeColumns.forEach((t, i) => {
                    const cx = startX + layout.labelW + i * (layout.cardW + layout.cardGap) + layout.cardW / 2;
                    ctx.fillText(t.name, cx, startTableY - 8);
                });
            };

            const leftTableX = layout.border + (canvasW - layout.border * 2 - tableW) / 2;
            const rightTableX = leftTableX + colW + layout.colGap;

            drawColHeaders(leftTableX);
            if (rightColumnKeys.length > 0) {
                drawColHeaders(rightTableX);
            }

            const drawRow = (charKey, startX, y) => {
                const name = getCharName(charKey);
                const displayName = getDisplayName(name);

                ctx.fillStyle = '#ffffff';
                let fontSize = 14;
                ctx.font = `bold ${fontSize}px "Oswald", sans-serif`;
                ctx.textAlign = 'right';
                ctx.textBaseline = 'middle';
                while (ctx.measureText(displayName).width > layout.labelW - 12 && fontSize > 8) {
                    fontSize -= 0.5;
                    ctx.font = `bold ${fontSize}px "Oswald", sans-serif`;
                }
                ctx.fillText(displayName, startX + layout.labelW - 10, y + layout.cardH / 2);

                const rowCards = themeColumns.map(t => familyThemeMap.get(charKey).get(t.themeName));

                rowCards.forEach((s, colIndex) => {
                    const cx = startX + layout.labelW + colIndex * (layout.cardW + layout.cardGap);

                    if (s) {
                        const cardState = getExportCardState(s, mode);
                        drawMiniCard(ctx, s, cx, y, layout.cardW, layout.cardH, cardState, imageMap);
                    } else {
                        ctx.save();
                        ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
                        ctx.lineWidth = 1;
                        ctx.setLineDash([4, 4]);
                        ctx.beginPath();
                        drawRoundRect(ctx, cx, y, layout.cardW, layout.cardH, 8);
                        ctx.stroke();
                        ctx.restore();
                    }
                });
            };

            leftColumnKeys.forEach((charKey, idx) => {
                const y = startTableY + idx * (layout.cardH + layout.rowGap);
                drawRow(charKey, leftTableX, y);
            });

            rightColumnKeys.forEach((charKey, idx) => {
                const y = startTableY + idx * (layout.cardH + layout.rowGap);
                drawRow(charKey, rightTableX, y);
            });
        } else {
            const startGridX = (canvasW - gridWidth) / 2;

            config.items.forEach((sprite, index) => {
                const col = index % cols;
                const row = Math.floor(index / cols);

                const x = startGridX + col * (layout.cardW + layout.cardGap);
                const y = startGridY + row * (layout.cardH + layout.rowGap);

                const cardState = getExportCardState(sprite, mode);
                drawMiniCard(ctx, sprite, x, y, layout.cardW, layout.cardH, cardState, imageMap);
            });
        }

        ctx.fillStyle = '#0e1117';
        ctx.fillRect(layout.border, canvasH - layout.footerH - layout.border, canvasW - layout.border * 2, layout.footerH);

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 16px "Oswald", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('alex347xd.github.io/Sprite-Tracker/', canvasW / 2, canvasH - layout.border - layout.footerH / 2);

        const shouldOpenInNewTab = isIOS() || state.settings.openExports;
        
        if (shouldOpenInNewTab) {
            canvas.toBlob((blob) => {
                if (!blob) {
                    toast('Failed to generate image', 'error');
                    return;
                }
                const url = URL.createObjectURL(blob);
                window.open(url, '_blank');
                toast('Image opened in new tab!', 'success');
            }, 'image/png');
        } else {
            const link = document.createElement('a');
            link.download = `${config.filename}.png`;
            link.href = canvas.toDataURL('image/png');
            link.click();
            toast('Image exported successfully!', 'success');
        }
    });
}

/* ===================================================
   Trade Text Generation
   =================================================== */

function generateTradeText() {
    const releasedSprites = getExportableSprites();
    const charKeys = getFamilyKeys(releasedSprites);
    const familyThemeMap = getFamilyThemeMap(releasedSprites);
    const { total, collected, mastered } = getCollectionCounts(releasedSprites);

    const buildSection = (title, selectSprites) => {
        const lines = [];

        charKeys.forEach(charKey => {
            const name = getCharName(charKey);
            const themeSprites = [...familyThemeMap.get(charKey).values()];
            const selected = selectSprites(themeSprites);
            if (selected.length === 0) return;

            const list = selected.map(sprite => getTradeThemeLabel(sprite.theme)).join(', ');
            lines.push(`  ▸ ${name} ➔ ${list}`);
        });

        return lines.length > 0 ? `【 ${title} 】\n${lines.join('\n')}` : '';
    };

    const sections = [
        buildSection('LOOKING FOR', sprites => sprites.filter(sprite => !isObtained(sprite.id))),
        buildSection('HAVE', sprites => sprites.filter(sprite => isObtained(sprite.id))),
        buildSection('STILL NEED TO MASTER', sprites => sprites.filter(sprite => isObtained(sprite.id) && !isMastered(sprite.id))),
        [
            `Collected: ${collected}/${total}`,
            `Mastered: ${mastered}/${total}`,
            `Track yours: ${TRACKER_URL}`,
        ].join('\n'),
    ].filter(Boolean);

    return sections.join('\n\n');
}

function generateTradeGridText() {
    const releasedSprites = getExportableSprites();
    const activeThemes = getActiveThemes(releasedSprites);
    const charKeys = getFamilyKeys(releasedSprites);
    const familyThemeMap = getFamilyThemeMap(releasedSprites);
    const { total, collected, mastered } = getCollectionCounts(releasedSprites);

    let lines = [
        '```',
        '✅ Owned  👑 Mastered  ❌ Missing',
        '',
        `| ${activeThemes.map(getExportThemeLabel).join(' | ')} | Sprite`,
        '-----------------------',
    ];

    charKeys.forEach(charKey => {
        const rowStates = activeThemes.map(theme => {
            const s = familyThemeMap.get(charKey).get(theme);
            if (!s) return '⬛';
            if (isMastered(s.id)) return '👑';
            return isObtained(s.id) ? '✅' : '❌';
        });

        lines.push(`| ${rowStates.join(' | ')} | ${getCharName(charKey)}`);
    });

    lines.push(
        '',
        `Collected: ${collected}/${total}`,
        `Mastered: ${mastered}/${total}`,
        `Track yours: ${TRACKER_URL}`,
        '```'
    );

    return lines.join('\n');
}

function setDropdownOpen(dropdown, toggle, open) {
    dropdown.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
}

function getAllDropdowns() {
    return [
        [dom.exportDropdown, dom.exportToggle],
        [dom.copyDropdown, dom.copyToggle],
        [dom.themeDropdown, dom.themeToggle],
        [dom.statusDropdown, dom.statusToggle],
        [dom.settingsDropdown, dom.settingsToggle],
    ];
}

function closeDropdowns() {
    getAllDropdowns().forEach(([dropdown, toggle]) => setDropdownOpen(dropdown, toggle, false));
}

function copyText(text, successMsg, errorMsg) {
    if (!navigator.clipboard?.writeText) {
        fallbackCopy(text);
        toast(successMsg, 'success');
        return;
    }

    navigator.clipboard.writeText(text).then(() => {
        toast(successMsg, 'success');
    }).catch(() => {
        fallbackCopy(text);
        toast(successMsg, 'success');
    });
}

/* ===================================================
   Event Binding
   =================================================== */

function bindEvents() {
    dom.grid.addEventListener('error', (e) => {
        if (e.target.tagName === 'IMG') {
            e.target.style.opacity = '0.2';
        }
    }, true);

    dom.grid.addEventListener('click', (e) => {
        const toggle = e.target.closest('.card-badge-toggle');
        if (toggle) {
            e.stopPropagation();
            e.stopImmediatePropagation();
            e.preventDefault();
            const id = toggle.dataset.id;
            if (toggle.dataset.badge === 'natural') toggleNaturalBadge(id);
            else if (toggle.dataset.badge === 'won') toggleWonBadge(id);
            return;
        }
    }, true);

    dom.grid.addEventListener('click', (e) => {
        if (state.viewMode) return;
        if (e.target.closest('.hack-available-badge')) return; // real <a>, let it navigate on its own
        const crown = e.target.closest('.card-crown');
        const card = e.target.closest('.card');
        if (!card) return;

        if (crown) {
            e.stopPropagation();
            toggleMastery(card.dataset.id);
        } else {
            toggleObtained(card.dataset.id);
        }
    });

    dom.grid.addEventListener('keydown', (e) => {
        if (state.viewMode || e.target.closest('.card-crown') || e.target.closest('.hack-available-badge')) return;
        if (e.key !== 'Enter' && e.key !== ' ') return;

        const card = e.target.closest('.card');
        if (!card) return;

        e.preventDefault();
        toggleObtained(card.dataset.id);
    });

    dom.searchInput.addEventListener('input', () => {
        state.filters.search = dom.searchInput.value;
        persist(KEYS.search, state.filters.search);
        renderGrid();
    });

    dom.themeCheckboxList.addEventListener('change', (e) => {
        const checkbox = e.target.closest('input[type="checkbox"]');
        if (!checkbox) return;
        const visibleThemes = getSeasonThemes();
        const checkedVisible = Array.from(dom.themeCheckboxList.querySelectorAll('input[type="checkbox"]:checked'))
            .map(cb => cb.value);
        const hiddenSelected = state.filters.themes.filter(t => !visibleThemes.includes(t));
        state.filters.themes = [...checkedVisible, ...hiddenSelected];
        persist(KEYS.themes, state.filters.themes);
        updateThemeToggleLabel();
        renderGrid();
    });

    dom.themeSelectAllBtn.addEventListener('click', () => {
        const visibleThemes = getSeasonThemes();
        dom.themeCheckboxList.querySelectorAll('input[type="checkbox"]').forEach(cb => { cb.checked = true; });
        const hiddenSelected = state.filters.themes.filter(t => !visibleThemes.includes(t));
        state.filters.themes = [...visibleThemes, ...hiddenSelected];
        persist(KEYS.themes, state.filters.themes);
        updateThemeToggleLabel();
        renderGrid();
    });

    dom.themeClearBtn.addEventListener('click', () => {
        const visibleThemes = getSeasonThemes();
        dom.themeCheckboxList.querySelectorAll('input[type="checkbox"]').forEach(cb => { cb.checked = false; });
        const hiddenSelected = state.filters.themes.filter(t => !visibleThemes.includes(t));
        state.filters.themes = [...hiddenSelected];
        persist(KEYS.themes, state.filters.themes);
        updateThemeToggleLabel();
        renderGrid();
    });

    dom.themeToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const willOpen = !dom.themeDropdown.classList.contains('open');
        closeDropdowns();
        setDropdownOpen(dom.themeDropdown, dom.themeToggle, willOpen);
    });

    dom.seasonFilter.addEventListener('change', () => {
        state.filters.season = dom.seasonFilter.value;
        persist(KEYS.season, state.filters.season);
        state.filters.themes = getActiveThemes(getReleasedSprites());
        persist(KEYS.themes, state.filters.themes);
        if (dom.badgeProgressItem) {
            dom.badgeProgressItem.hidden = state.filters.season === 'Runners' || state.filters.season === 'Override';
        }
        renderThemeCheckboxes();
        renderGrid();
    });

    dom.sortOrder.addEventListener('change', () => {
        state.settings.sortOrder = dom.sortOrder.value;
        persist(KEYS.sortOrder, state.settings.sortOrder);
        renderGrid();
    });

    dom.statusMenu.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-status]');
        if (!btn || state.viewMode) return;
        state.filters.status = btn.dataset.status;
        persist(KEYS.status, state.filters.status);
        applyStateToDOM();
        setDropdownOpen(dom.statusDropdown, dom.statusToggle, false);
        renderGrid();
    });

    dom.statusToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const willOpen = !dom.statusDropdown.classList.contains('open');
        closeDropdowns();
        setDropdownOpen(dom.statusDropdown, dom.statusToggle, willOpen);
    });

    const switchKeys = ['hideMastered', 'showUnreleased', 'lowFidelity', 'openExports'];
    switchKeys.forEach(key => {
        dom[key].addEventListener('change', () => {
            if (key === 'openExports') {
                state.settings.openExports = !dom.openExports.checked;
                persist(KEYS.openExports, state.settings.openExports);
                applyStateToDOM();
            } else {
                state.settings[key] = dom[key].checked;
                persist(KEYS[key], state.settings[key]);
                if (key === 'lowFidelity') {
                    document.body.classList.toggle('low-fidelity', dom[key].checked);
                }
                renderGrid();
            }
        });
    });

    dom.exportToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const willOpen = !dom.exportDropdown.classList.contains('open');
        closeDropdowns();
        setDropdownOpen(dom.exportDropdown, dom.exportToggle, willOpen);
    });

    dom.exportDropdown.querySelectorAll('[data-export]').forEach(btn => {
        btn.addEventListener('click', () => {
            exportImage(btn.dataset.export);
            setDropdownOpen(dom.exportDropdown, dom.exportToggle, false);
        });
    });

    dom.copyToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const willOpen = !dom.copyDropdown.classList.contains('open');
        closeDropdowns();
        setDropdownOpen(dom.copyDropdown, dom.copyToggle, willOpen);
    });

    dom.settingsToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const willOpen = !dom.settingsDropdown.classList.contains('open');
        closeDropdowns();
        setDropdownOpen(dom.settingsDropdown, dom.settingsToggle, willOpen);
    });

    document.addEventListener('click', (e) => {
        getAllDropdowns().forEach(([dropdown, toggle]) => {
            if (!dropdown.contains(e.target)) {
                setDropdownOpen(dropdown, toggle, false);
            }
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeDropdowns();
    });

    dom.settingsExportBackupBtn.addEventListener('click', () => {
        const data = {
            obtained: state.obtained,
            mastered: state.mastered,
            naturalBadges: state.naturalBadges,
            wonBadges: state.wonBadges,
        };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.download = 'fnsprites-backup.json';
        link.href = url;
        link.click();
        URL.revokeObjectURL(url);
        toast('Backup file exported!', 'success');
        setDropdownOpen(dom.settingsDropdown, dom.settingsToggle, false);
    });

    dom.settingsImportBtn.addEventListener('click', () => {
        if (state.viewMode) {
            toast('Cannot import in view-only mode!', 'error');
            return;
        }
        dom.importInput.click();
    });

    dom.importInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const data = JSON.parse(event.target.result);
                if (!data || !Array.isArray(data.obtained) || !Array.isArray(data.mastered)) {
                    throw new Error('Invalid backup file format');
                }

                const validIds = getSpriteIdSet();
                const obtained = uniqueValidIds(data.obtained, validIds);
                const obtainedIds = new Set(obtained);
                const mastered = uniqueValidIds(data.mastered, validIds)
                    .filter(id => obtainedIds.has(id));

                state.obtained = obtained;
                state.mastered = mastered;
                state.naturalBadges = Array.isArray(data.naturalBadges) ? uniqueValidIds(data.naturalBadges, validIds) : state.naturalBadges;
                state.wonBadges = Array.isArray(data.wonBadges) ? uniqueValidIds(data.wonBadges, validIds) : state.wonBadges;
                persist(NATURAL_BADGES_KEY, state.naturalBadges);
                persist(WON_BADGES_KEY, state.wonBadges);
                saveCollection();


                renderGrid();
                            toast('Collection imported successfully!', 'success');
            } catch (err) {
                toast('Failed to import: invalid JSON format', 'error');
                console.error(err);
            }
            dom.importInput.value = '';
            setDropdownOpen(dom.settingsDropdown, dom.settingsToggle, false);
        };
        reader.readAsText(file);
    });

    if (dom.spriteListUrl) {
        dom.spriteListUrl.addEventListener('change', () => {
            setSpriteListSourceUrl(dom.spriteListUrl.value);
        });
        dom.spriteListUrl.addEventListener('blur', () => {
            setSpriteListSourceUrl(dom.spriteListUrl.value);
        });
    }

    if (dom.spriteListAuto) {
        dom.spriteListAuto.addEventListener('change', () => {
            setSpriteListAutoUpdate(dom.spriteListAuto.checked);
            setSpriteListStatus(dom.spriteListAuto.checked ? 'Auto-update enabled.' : 'Auto-update disabled.');
        });
    }

    if (dom.spriteListUpdateBtn) {
        dom.spriteListUpdateBtn.addEventListener('click', () => {
            if (dom.spriteListUrl) setSpriteListSourceUrl(dom.spriteListUrl.value);
            updateSpriteListFromSource({ silent: false });
        });
    }

    if (dom.spriteListImportBtn && dom.spriteListImportInput) {
        dom.spriteListImportBtn.addEventListener('click', () => {
            dom.spriteListImportInput.click();
        });
    }

    if (dom.spriteListImportInput) {
        dom.spriteListImportInput.addEventListener('change', (e) => {
            const file = e.target.files && e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = (event) => {
                try {
                    const data = JSON.parse(event.target.result);
                    const sprites = normalizeSpriteList(data);
                    if (!sprites) throw new Error('Invalid sprite list format');
                    cacheSpriteList(sprites);
                    applySpriteList(sprites, { silent: false });
                    setSpriteListStatus(`Imported ${sprites.length} sprites from file.`);
                } catch (err) {
                    toast('Failed to import sprite list: invalid JSON', 'error');
                    console.error(err);
                }
                dom.spriteListImportInput.value = '';
            };
            reader.readAsText(file);
        });
    }

    function shareCollection() {
        if (state.viewMode) {
            toast('Cannot share in view-only mode!', 'error');
            return;
        }
        const code = compressCollection(baseSprites, state.obtained, state.mastered, state.naturalBadges, state.wonBadges);
        const url = `${location.origin}${location.pathname}?c=${code}`;
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(url).then(() => {
                toast('Share link copied to clipboard!', 'success');
            }).catch(() => {
                fallbackCopy(url);
                toast('Share link copied to clipboard!', 'success');
            });
        } else {
            fallbackCopy(url);
            toast('Share link copied to clipboard!', 'success');
        }
    }

    if (dom.copyShareLinkBtn) {
        dom.copyShareLinkBtn.addEventListener('click', () => {
            shareCollection();
            setDropdownOpen(dom.copyDropdown, dom.copyToggle, false);
        });
    }

    if (dom.shareCollectionBtn) {
        dom.shareCollectionBtn.addEventListener('click', () => {
            shareCollection();
        });
    }



    dom.copyTradeTextBtn.addEventListener('click', () => {
        try {
            copyText(generateTradeText(), 'Trade list copied to clipboard!', 'Failed to copy trade list');
        } catch (err) {
            console.error(err);
            toast('Trade list failed: ' + err.message, 'error');
        }
        setDropdownOpen(dom.copyDropdown, dom.copyToggle, false);
    });

    dom.copyTradeGridBtn.addEventListener('click', () => {
        try {
            copyText(generateTradeGridText(), 'Trade grid copied to clipboard!', 'Failed to copy trade grid');
        } catch (err) {
            console.error(err);
            toast('Trade grid failed: ' + err.message, 'error');
        }
        setDropdownOpen(dom.copyDropdown, dom.copyToggle, false);
    });
}

function showFloatingCopyText(anchorElement) {
    const textEl = document.createElement('div');
    textEl.className = 'floating-copy-text';
    textEl.textContent = 'Code copied to clipboard!';

    const rect = anchorElement.getBoundingClientRect();
    const startX = rect.left + rect.width / 2;
    const startY = rect.top;

    const randomAngleX = (Math.random() - 0.5) * 50;
    const endY = -40 - Math.random() * 20;

    textEl.style.setProperty('--target-x', `${randomAngleX}px`);
    textEl.style.setProperty('--target-y', `${endY}px`);
    textEl.style.left = `${startX}px`;
    textEl.style.top = `${startY}px`;

    document.body.appendChild(textEl);

    textEl.addEventListener('animationend', () => {
        textEl.remove();
    });
}

function copySupportCode(buttonEl) {
    const code = buttonEl.textContent.trim();
    showFloatingCopyText(buttonEl);

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).catch(() => {
            fallbackCopy(code);
        });
    } else {
        fallbackCopy(code);
    }
}

function fallbackCopy(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.top = '0';
    textArea.style.left = '0';
    textArea.style.width = '2em';
    textArea.style.height = '2em';
    textArea.style.padding = '0';
    textArea.style.border = 'none';
    textArea.style.outline = 'none';
    textArea.style.boxShadow = 'none';
    textArea.style.background = 'transparent';
    
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();

    try {
        document.execCommand('copy');
    } catch (err) {
        console.error('Fallback copy failed:', err);
    }

    document.body.removeChild(textArea);
}

document.addEventListener('DOMContentLoaded', () => {
    const supportBtn = document.getElementById('supportCodeBtn');
    if (supportBtn) {
        supportBtn.addEventListener('click', (e) => {
            e.preventDefault();
            copySupportCode(supportBtn);
        });
    }
});

/* ===================================================
   Initialization
   =================================================== */

// Reads a `?import=` payload sent over from the old staticvacant.github.io
// site (see migrate.js there). Base64-encoded JSON of { obtained, mastered }
// sprite id arrays — ids are validated against this site's own sprite list
// rather than trusting positions/order, since the two sites' sprite data can
// drift out of sync over time.
function decodeMigrationPayload(encoded) {
    try {
        const json = decodeURIComponent(escape(atob(encoded)));
        const data = JSON.parse(json);
        if (!data || !Array.isArray(data.obtained) || !Array.isArray(data.mastered)) return null;
        return data;
    } catch {
        return null;
    }
}

function applyMigrationPayload(data) {
    const validIds = getSpriteIdSet();
    const incomingObtained = uniqueValidIds(data.obtained, validIds);
    const incomingMastered = uniqueValidIds(data.mastered, validIds);

    // Merge rather than overwrite, in case the person already has some
    // progress saved on this site.
    state.obtained = [...new Set([...state.obtained, ...incomingObtained])];
    const obtainedIds = new Set(state.obtained);
    state.mastered = [...new Set([...state.mastered, ...incomingMastered])]
        .filter(id => obtainedIds.has(id));

    saveCollection();
}

async function init() {
    if (typeof baseSprites === 'undefined') {
        console.error('baseSprites is not defined.');
        return;
    }

    await prepareSpriteList();

    const params = new URLSearchParams(location.search);
    const shareCode = params.get('c');
    const migrationCode = params.get('import');

    if (shareCode) {
        state.viewMode = true;
        const decoded = decompressCollection(baseSprites, shareCode);
        state.obtained = decoded.obtained;
        state.mastered = decoded.mastered;
        state.naturalBadges = decoded.naturalBadges || [];
        state.wonBadges = decoded.wonBadges || [];
        document.title = 'Shared Collection - Alex\'s Tracker';
        const ogTitle = document.querySelector('meta[property="og:title"]');
        if (ogTitle) ogTitle.setAttribute('content', 'Shared Collection - Alex\'s Tracker');
        if (dom.viewBanner) dom.viewBanner.hidden = false;
    } else {
        load();

        if (migrationCode) {
            const payload = decodeMigrationPayload(migrationCode);
            if (payload) {
                applyMigrationPayload(payload);
                toast('Your data was brought over from the old site!', 'success');
            }
            const cleanUrl = new URL(window.location.href);
            cleanUrl.searchParams.delete('import');
            window.history.replaceState({}, '', cleanUrl);
        }
    }

    spriteListInitialized = true;
    populateSeasonFilter();
    populateThemeFilter();
    applyStateToDOM();
    renderGrid();
    bindEvents();
    syncSpriteListSettingsUI();
}

function startTracker() {
    if (typeof baseSprites === 'undefined') {
        // sprites-data.js may still be loading on a slow connection.
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', startTracker, { once: true });
        } else {
            setTimeout(startTracker, 50);
        }
        return;
    }
    ORIGINAL_BASE_SPRITES = Array.isArray(baseSprites) ? baseSprites.slice() : [];
    init().catch(err => {
        console.error(err);
    });
}

startTracker();