import { createExamConfirmation } from "./dialogs.mjs";
import { createGrammarBuilder } from "./grammar_builder.mjs";
import { closeHanziModal, openHanziModal, renderTianzigeBoxes } from "./hanzi_modal.mjs";
import { createLessonView } from "./lesson_view.mjs";
import { createNavigation } from "./navigation.mjs";
import { renderExampleSentenceWithPinyin, renderInterlinearHanzi } from "./pinyin.mjs";
import { renderPredictionReport, renderPredictionReviewItems } from "./prediction_review.mjs";
import { createSpeechController } from "./speech.mjs";
import * as text from "./text.mjs";

window.Studio = {
  text,
  pinyin: { renderInterlinearHanzi, renderExampleSentenceWithPinyin },
  hanziModal: { renderTianzigeBoxes, openHanziModal, closeHanziModal },
  createGrammarBuilder,
  predictionReview: { renderPredictionReport, renderPredictionReviewItems },
};

window.App.init({
  createNavigation,
  createExamConfirmation,
  createSpeechController,
  createLessonView,
  pinyin: window.Studio.pinyin,
});
