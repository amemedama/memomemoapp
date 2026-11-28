'use strict';
// 一番下を表示
window.addEventListener('load', () => {
  window.scrollTo(0, document.body.scrollHeight);
});

// エンターキー と Ctrlキー(Macの場合はCommandキー)を押していたら送信
const formElement = document.forms['message-form'];
const textareaElement = formElement.elements['content'];
textareaElement.addEventListener('keydown', (event) => {
  // 送信キーを押したら
  if (isPressedSubmitKey(event)) {
    // キーボード入力をキャンセルして送信
    event.preventDefault();
    formElement.submit();
  }
});

// 送信キーを押しているか判定
function isPressedSubmitKey(event) {
  if (event.key !== 'Enter') {
    return false;
  }
  if (event.ctrlKey) {
    return true;
  }
  // MacのCommandキーはmetaKeyという名前
  if (event.metaKey) {
    return true;
  }
}

// ツールチップの有効化
const tooltipTriggerElements = document.querySelectorAll('[data-bs-toggle="tooltip"]');
tooltipTriggerElements.forEach((tooltipTriggerElement) => {
  new bootstrap.Tooltip(tooltipTriggerElement);
});

// 編集モード切り替え
const idElement = formElement ? formElement.elements['id'] : null;
const cancelEditButton = document.querySelector('[data-cancel-edit]');
const createAction = formElement ? (formElement.dataset.createAction || formElement.getAttribute('action') || '/posts') : '/posts';
const editAction = formElement ? (formElement.dataset.editAction || '/posts/edit') : '/posts/edit';

document.querySelectorAll('[data-edit-post]').forEach((button) => {
  button.addEventListener('click', () => {
    if (!formElement || !textareaElement) {
      return;
    }
    formElement.action = editAction;
    if (idElement) {
      idElement.value = button.dataset.editId || '';
    }
    textareaElement.value = button.dataset.editContent || '';

    if (cancelEditButton) {
      cancelEditButton.classList.remove('d-none');
    }
    textareaElement.focus();
  });
});

if (cancelEditButton) {
  cancelEditButton.addEventListener('click', () => {
    if (!formElement) {
      return;
    }
    formElement.action = createAction;
    if (idElement) {
      idElement.value = '';
    }
    if (textareaElement) {
      textareaElement.value = '';
    }
    cancelEditButton.classList.add('d-none');
  });
}