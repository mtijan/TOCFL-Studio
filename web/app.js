/**
 * TOCFL Interactive Web Suite - Main Application Controller
 * Coordinates shell navigation, shared speech/pinyin modules, lesson view, global toggles, and child modules.
 */

window.App = (function () {
    let navigation;
    let examConfirmation;
    let speech;
    let lessonView;
    let pinyinApi;

    function init(studioDeps) {
        speech = studioDeps.createSpeechController();
        pinyinApi = studioDeps.pinyin;
        examConfirmation = studioDeps.createExamConfirmation();
        lessonView = studioDeps.createLessonView({
            speakZh: (text, options) => speech.speakZh(text, options),
            onSelectChapter: chapterId => navigation.go("tab-lessons", chapterId, { focus: false })
        });

        document.body.classList.add("hanzi-scale-large");
        speech.initVoices();
        lessonView.init();
        initGlobalToggles();

        if (window.VocabDictionary) window.VocabDictionary.init();
        if (window.FlashcardModule) window.FlashcardModule.init();
        if (window.ReadingModule) window.ReadingModule.init();
        if (window.ListeningModule) window.ListeningModule.init();
        if (window.WritingModule) window.WritingModule.init();
        if (window.SpeakingModule) window.SpeakingModule.init();
        if (window.MockExamModule) window.MockExamModule.init();
        if (window.PredictionExamModule) window.PredictionExamModule.init();

        navigation = studioDeps.createNavigation(handleRoute);
        navigation.start();
    }

    function navigateTo(tabId, subaction = null) {
        navigation.go(tabId, subaction?.replace(/^lesson-/, ""));
    }

    function handleRoute({ tab, lesson }, changed) {
        if (changed) {
            examConfirmation.cancel();
            speech.cancel();
            if (tab !== "tab-prediction") window.PredictionExamModule?.stopAudio();
            if (tab !== "tab-speaking") window.SpeakingModule?.resetTimer();
        }
        if (tab === "tab-lessons") {
            lessonView.showChapter(lesson);
        }
    }

    function initGlobalToggles() {
        const pinyinToggle = document.getElementById("globalTogglePinyin");
        pinyinToggle?.addEventListener("change", e => {
            document.body.classList.toggle("hide-global-pinyin", !e.target.checked);
        });

        const hanziSizeSelect = document.getElementById("hanziSizeSelect");
        hanziSizeSelect?.addEventListener("change", e => {
            document.body.classList.remove("hanzi-scale-normal", "hanzi-scale-large", "hanzi-scale-xlarge");
            document.body.classList.add(e.target.value);
        });
    }

    function togglePinyinInContext(checkbox) {
        const parent = checkbox.closest(".passage-card, .question-card");
        if (!parent) return;
        parent.classList.toggle("local-hide-pinyin", !checkbox.checked);
    }

    function toggleTransInContext(checkbox) {
        const parent = checkbox.closest(".passage-card, .question-card");
        if (!parent) return;
        const transEl = parent.querySelector(".translation-toggleable, .passage-trans");
        if (transEl) {
            transEl.style.display = checkbox.checked ? "block" : "none";
        }
    }

    return {
        init,
        navigateTo,
        confirmExamSubmission: (...args) => examConfirmation.open(...args),
        cancelExamSubmission: tab => examConfirmation.cancel(tab),
        speakZh: (...args) => speech.speakZh(...args),
        playBeep: () => speech.playBeep(),
        pickInlineWord: (...args) => lessonView.pickInlineWord(...args),
        removeInlineWord: (...args) => lessonView.removeInlineWord(...args),
        resetInlineWord: (...args) => lessonView.resetInlineWord(...args),
        checkInlineWord: (...args) => lessonView.checkInlineWord(...args),
        selectInlineDrill: (...args) => lessonView.selectInlineDrill(...args),
        togglePinyinInContext,
        toggleTransInContext,
        renderInterlinearHanzi: (...args) => pinyinApi.renderInterlinearHanzi(...args),
        renderExampleSentenceWithPinyin: (...args) => pinyinApi.renderExampleSentenceWithPinyin(...args)
    };
})();
