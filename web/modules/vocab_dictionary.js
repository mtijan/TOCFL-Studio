/**
 * TOCFL Official Vocabulary Search & Explorer Module
 * Powered by SC-TOP 8,000 Words Database (Novice 1, 2 & Band A Level 1, 2)
 */

window.VocabDictionary = (function () {
    let currentFilterLevel = "ALL";
    let currentCategory = "ALL";
    let searchQuery = "";
    let currentPage = 1;
    const itemsPerPage = 25;

    const CATEGORY_ID_MAP = {
        "個人資料": "Data Pribadi",
        "工作": "Pekerjaan",
        "教育": "Pendidikan",
        "房屋與家庭、環境": "Rumah, Keluarga & Lingkungan",
        "日常生活": "Kehidupan Sehari-hari",
        "閒暇時間、娛樂": "Waktu Luang & Hiburan",
        "與他人的關係": "Hubungan Sosial",
        "旅行": "Perjalanan",
        "購物": "Belanja",
        "飲食": "Makanan & Minuman",
        "其他": "Lainnya",
        "健康及身體照護": "Kesehatan & Perawatan Tubuh"
    };

    function formatCategoryLabel(cat) {
        if (!cat) return "Umum";
        const idLabel = CATEGORY_ID_MAP[cat];
        return idLabel ? `${cat} (${idLabel})` : cat;
    }

    function normalizePinyin(str) {
        return window.Studio.text.normalizePinyin(str);
    }

    function escapeHtml(str) {
        return window.Studio.text.escapeHtml(str);
    }

    function escapeQuotes(str) {
        return window.Studio.text.escapeQuotes(str);
    }

    function init() {
        const data = window.TOCFL_VOCAB_DATABASE || [];
        renderCategoryOptions(data);
        renderVocabList();
        attachEvents();
    }

    function renderCategoryOptions(data) {
        const catSelect = document.getElementById("vocabCategoryFilter");
        if (!catSelect) return;

        const categories = Array.from(new Set(data.map(item => item.category).filter(Boolean))).sort();
        catSelect.innerHTML = '<option value="ALL">Semua Kategori (全部領域)</option>';
        categories.forEach(cat => {
            const opt = document.createElement("option");
            opt.value = cat;
            opt.textContent = formatCategoryLabel(cat);
            catSelect.appendChild(opt);
        });
    }

    function getFilteredData() {
        const data = window.TOCFL_VOCAB_DATABASE || [];
        const query = searchQuery.trim().toLowerCase();
        const normQuery = normalizePinyin(query);
        return data.filter(item => {
            const matchLevel = (currentFilterLevel === "ALL") || (item.level === currentFilterLevel);
            const matchCat = (currentCategory === "ALL") || (item.category === currentCategory);
            const matchQuery = !query ||
                (item.word || "").toLowerCase().includes(query) ||
                (item.pinyin || "").toLowerCase().includes(query) ||
                normalizePinyin(item.pinyin).includes(normQuery) ||
                (item.meaning || "").toLowerCase().includes(query);
            return matchLevel && matchCat && matchQuery;
        });
    }

    function renderVocabList() {
        const container = document.getElementById("vocabTableBody");
        const countBadge = document.getElementById("vocabCountBadge");
        const paginationContainer = document.getElementById("vocabPagination");
        if (!container) return;

        const filtered = getFilteredData();
        if (countBadge) {
            countBadge.textContent = `${filtered.length} Kosakata`;
        }

        const totalPages = Math.ceil(filtered.length / itemsPerPage) || 1;
        if (currentPage > totalPages) currentPage = totalPages;

        const startIdx = (currentPage - 1) * itemsPerPage;
        const pageItems = filtered.slice(startIdx, startIdx + itemsPerPage);

        if (pageItems.length === 0) {
            container.innerHTML = `
                <tr>
                    <td colspan="6" class="empty-state">Tidak ada kosakata yang cocok dengan pencarian.</td>
                </tr>
            `;
            if (paginationContainer) paginationContainer.innerHTML = "";
            return;
        }

        container.innerHTML = pageItems.map((item, idx) => {
            const meaningText = item.meaning || "-";
            const catLabel = formatCategoryLabel(item.category);
            const notesText = `Tingkat: ${item.level} (${item.level_zh}) · Kategori: ${catLabel}`;
            return `
            <tr>
                <td class="text-center font-mono">${startIdx + idx + 1}</td>
                <td>
                    <div class="vocab-word-cell">
                        <button type="button" class="vocab-hanzi vocab-hanzi-clickable font-hanzi" onclick="window.FlashcardModule.openHanziModal('${escapeQuotes(item.word)}', '${escapeQuotes(item.pinyin)}', '${escapeQuotes(meaningText)}', '${escapeQuotes(notesText)}', '')" title="Klik untuk memperbesar huruf di dalam kotak Tianzige">${escapeHtml(item.word)}</button>
                        <button type="button" class="btn-audio-mini" onclick="window.App.speakZh('${escapeQuotes(item.word)}')" title="Dengarkan Lafal">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                                <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                            </svg>
                        </button>
                        <button type="button" class="btn-secondary btn-sm" onclick="window.FlashcardModule.openHanziModal('${escapeQuotes(item.word)}', '${escapeQuotes(item.pinyin)}', '${escapeQuotes(meaningText)}', '${escapeQuotes(notesText)}', '')">
                            Perbesar Huruf
                        </button>
                    </div>
                </td>
                <td class="vocab-pinyin">${escapeHtml(item.pinyin)}</td>
                <td class="vocab-meaning">${escapeHtml(meaningText)}</td>
                <td><span class="badge-pos">${escapeHtml(item.pos || "-")}</span></td>
                <td>
                    <span class="badge-level ${getLevelClass(item.level)}">${escapeHtml(item.level)}</span>
                    <span class="vocab-cat-tag">${escapeHtml(catLabel)}</span>
                </td>
            </tr>
        `;
        }).join("");

        renderPagination(totalPages);
    }

    function getLevelClass(level) {
        if (level.includes("Novice 1")) return "badge-n1";
        if (level.includes("Novice 2")) return "badge-n2";
        if (level.includes("Level 1")) return "badge-l1";
        if (level.includes("Level 2")) return "badge-l2";
        return "badge-default";
    }

    function renderPagination(totalPages) {
        const pag = document.getElementById("vocabPagination");
        if (!pag) return;

        pag.innerHTML = `
            <button type="button" class="btn-page" ${currentPage === 1 ? 'disabled' : ''} id="btnPrevVocabPage">Sebelumnya</button>
            <span class="page-indicator">Halaman ${currentPage} dari ${totalPages}</span>
            <button type="button" class="btn-page" ${currentPage >= totalPages ? 'disabled' : ''} id="btnNextVocabPage">Selanjutnya</button>
        `;

        document.getElementById("btnPrevVocabPage")?.addEventListener("click", () => {
            if (currentPage > 1) {
                currentPage--;
                renderVocabList();
            }
        });

        document.getElementById("btnNextVocabPage")?.addEventListener("click", () => {
            if (currentPage < totalPages) {
                currentPage++;
                renderVocabList();
            }
        });
    }

    function attachEvents() {
        const searchInput = document.getElementById("vocabSearchInput");
        const levelSelect = document.getElementById("vocabLevelFilter");
        const catSelect = document.getElementById("vocabCategoryFilter");

        searchInput?.addEventListener("input", (e) => {
            searchQuery = e.target.value;
            currentPage = 1;
            renderVocabList();
        });

        levelSelect?.addEventListener("change", (e) => {
            currentFilterLevel = e.target.value;
            currentPage = 1;
            renderVocabList();
        });

        catSelect?.addEventListener("change", (e) => {
            currentCategory = e.target.value;
            currentPage = 1;
            renderVocabList();
        });
    }

    return {
        init: init,
        render: renderVocabList
    };
})();
