export function createExamConfirmation() {
  const dialog = document.getElementById("examSubmitDialog");
  const message = document.getElementById("examSubmitMessage");
  let pending;

  dialog.addEventListener("close", () => {
    const submission = pending;
    pending = undefined;
    if (dialog.returnValue === "submit") submission?.submit();
  });

  function open(tab, unanswered, submit) {
    if (dialog.open) return;
    pending = { tab, submit };
    dialog.returnValue = "cancel";
    message.textContent = unanswered > 0
      ? "Masih ada " + unanswered + " soal yang belum dijawab. Kamu bisa kembali untuk melengkapinya."
      : "Semua soal sudah dijawab. Kumpulkan untuk melihat hasil latihan.";
    dialog.showModal();
  }

  function cancel(tab) {
    if (!pending || (tab && pending.tab !== tab)) return;
    pending = undefined;
    if (dialog.open) dialog.close("cancel");
  }

  return { open, cancel };
}
