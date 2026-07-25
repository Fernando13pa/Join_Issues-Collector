/**
 * Renders the task detail overlay.
 */
function renderTaskDetailOverlay(root, task) {
  root.innerHTML = getTaskDetailShellTemplate();
  const detail = root.querySelector(".task-detail");
  if (!detail) return;
  fillTaskDetail(detail, task);
}

/**
 * Fills the task detail content.
 */
function fillTaskDetail(detail, task) {
  detail.appendChild(createDetailLabels(task));
  detail.appendChild(createDetailTitle(task));
  detail.appendChild(createDetailDescription(task));
  detail.appendChild(createDetailMeta(task));
  detail.appendChild(createAssignedSection(task));
  detail.appendChild(createSubtasksSection(task));
  detail.appendChild(createDetailActions(task));
}

/**
 * Creates the category row and marks AI-generated email tickets.
 * @param {Object} task
 * @returns {HTMLElement}
 */
function createDetailLabels(task) {
  const labels = document.createElement("div");
  labels.className = "task-detail-labels";
  labels.appendChild(createCategoryPill(task));
  if (isExternalEmailTask(task)) {
    const aiIcon = document.createElement("span");
    aiIcon.className = "task-detail-ai-icon";
    const wandIcon = document.createElement("img");
    wandIcon.src = appUrl("assets/img/icons/wand_stars.svg");
    wandIcon.alt = "";
    aiIcon.appendChild(wandIcon);
    labels.appendChild(aiIcon);

    const aiLabel = document.createElement("span");
    aiLabel.className = "task-detail-ai-label";
    aiLabel.textContent = "AI-generated ticket";
    labels.appendChild(aiLabel);
  }
  return labels;
}

/**
 * Creates the detail title.
 * @param {Object} task
 * @returns {HTMLElement}
 */
function createDetailTitle(task) {
  const title = document.createElement("h2");
  title.className = "task-detail-title";
  title.textContent = task?.title || task?.name || "(No title)";
  return title;
}

/**
 * Creates the detail description.
 * @param {Object} task
 * @returns {HTMLElement}
 */
function createDetailDescription(task) {
  const desc = document.createElement("p");
  desc.className = "task-detail-desc";
  desc.textContent = task?.description || task?.desc || "";
  return desc;
}

/**
 * Creates the detail meta section.
 * @param {Object} task
 * @returns {HTMLElement}
 */
function createDetailMeta(task) {
  const meta = document.createElement("div");
  meta.className = "task-detail-meta";
  meta.appendChild(createCreatorRow(task));
  meta.appendChild(createMetaRow("Due date", task?.dueDate || "-"));
  meta.appendChild(createPriorityRow(task));
  return meta;
}

/**
 * Creates a creator row that distinguishes stakeholder emails from team tasks.
 * @param {Object} task
 * @returns {HTMLElement}
 */
function createCreatorRow(task) {
  const row = document.createElement("div");
  row.className = "task-detail-row task-detail-creator";
  row.appendChild(createMetaKey("Creator"));

  const external = isExternalEmailTask(task);
  row.appendChild(createCreatorBadge(external));

  const creator = external
    ? task?.requesterName || task?.requesterEmail || "Stakeholder"
    : task?.creator?.name || task?.createdBy || "Team member";
  row.appendChild(createMetaValue(creator));
  if (external && task?.requesterEmail) {
    row.appendChild(createRequesterEmailLink(task.requesterEmail));
  }
  return row;
}

/**
 * Creates the creator badge, with a world icon for external requesters.
 * @param {boolean} external
 * @returns {HTMLElement}
 */
function createCreatorBadge(external) {
  const badge = document.createElement("span");
  badge.className = `task-detail-creator-badge ${external ? "is-external" : "is-member"}`;
  if (external) {
    const icon = document.createElement("img");
    icon.className = "task-detail-world-icon";
    icon.src = appUrl("assets/img/icons/world.svg");
    icon.alt = "";
    badge.appendChild(icon);
  }
  badge.appendChild(document.createTextNode(external ? "External" : "Member"));
  return badge;
}

/**
 * Creates a compact mail link for an external requester.
 * @param {string} email
 * @returns {HTMLAnchorElement}
 */
function createRequesterEmailLink(email) {
  const link = document.createElement("a");
  link.className = "task-detail-email-link";
  link.href = `mailto:${email}`;
  link.setAttribute("aria-label", `Send email to ${email}`);
  link.innerHTML = `<svg class="task-detail-email-icon" width="18" height="16" viewBox="0 0 18 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M1.63636 12.8C1.18636 12.8 0.801136 12.6433 0.480682 12.33C0.160227 12.0167 0 11.64 0 11.2V1.6C0 1.16 0.160227 0.783333 0.480682 0.47C0.801136 0.156667 1.18636 0 1.63636 0H14.7273C15.1773 0 15.5625 0.156667 15.883 0.47C16.2034 0.783333 16.3636 1.16 16.3636 1.6V4.8C16.3636 5.02667 16.2852 5.21667 16.1284 5.37C15.9716 5.52333 15.7773 5.6 15.5455 5.6C15.3136 5.6 15.1193 5.52333 14.9625 5.37C14.8057 5.21667 14.7273 5.02667 14.7273 4.8V3.2L8.61136 6.94C8.54318 6.98 8.47159 7.01 8.39659 7.03C8.32159 7.05 8.25 7.06 8.18182 7.06C8.11364 7.06 8.04205 7.05 7.96705 7.03C7.89205 7.01 7.82045 6.98 7.75227 6.94L1.63636 3.2V11.2H9C9.23182 11.2 9.42614 11.2767 9.58296 11.43C9.73977 11.5833 9.81818 11.7733 9.81818 12C9.81818 12.2267 9.73977 12.4167 9.58296 12.57C9.42614 12.7233 9.23182 12.8 9 12.8H1.63636ZM8.18182 5.6L14.7273 1.6H1.63636L8.18182 5.6ZM14.7273 16C13.8273 16 13.0568 15.6867 12.4159 15.06C11.775 14.4333 11.4545 13.68 11.4545 12.8V9.2C11.4545 8.64 11.6523 8.16667 12.0477 7.78C12.4432 7.39333 12.9273 7.2 13.5 7.2C14.0727 7.2 14.5568 7.39333 14.9523 7.78C15.3477 8.16667 15.5455 8.64 15.5455 9.2V12C15.5455 12.2267 15.467 12.4167 15.3102 12.57C15.1534 12.7233 14.9591 12.8 14.7273 12.8C14.4955 12.8 14.3011 12.7233 14.1443 12.57C13.9875 12.4167 13.9091 12.2267 13.9091 12V9.2C13.9091 9.09333 13.8682 9 13.7864 8.92C13.7045 8.84 13.6091 8.8 13.5 8.8C13.3909 8.8 13.2955 8.84 13.2136 8.92C13.1318 9 13.0909 9.09333 13.0909 9.2V12.8C13.0909 13.24 13.2511 13.6167 13.5716 13.93C13.892 14.2433 14.2773 14.4 14.7273 14.4C15.1773 14.4 15.5625 14.2433 15.883 13.93C16.2034 13.6167 16.3636 13.24 16.3636 12.8V10.4C16.3636 10.1733 16.442 9.98333 16.5989 9.83C16.7557 9.67667 16.95 9.6 17.1818 9.6C17.4136 9.6 17.608 9.67667 17.7648 9.83C17.9216 9.98333 18 10.1733 18 10.4V12.8C18 13.68 17.6795 14.4333 17.0386 15.06C16.3977 15.6867 15.6273 16 14.7273 16Z" fill="currentColor"/></svg><span>E-mail</span>`;
  return link;
}

/**
 * Checks whether a task was generated from an external email request.
 * @param {Object} task
 * @returns {boolean}
 */
function isExternalEmailTask(task) {
  const creatorType = String(task?.creatorType || "").trim().toLowerCase();
  const source = String(task?.source || "").trim().toLowerCase();
  const id = String(task?.id || "").trim().toLowerCase();
  if (creatorType === "external") return true;
  if (creatorType === "internal") return false;
  return source === "email" || Boolean(task?.requesterEmail) || id.startsWith("email-");
}

/**
 * Creates the priority row.
 * @param {Object} task
 * @returns {HTMLElement}
 */
function createPriorityRow(task) {
  return createMetaRow(
    "Priority",
    normalizePrioLabel(task?.prio),
    mapPrioToIcon(task?.prio),
    normalizePrioKey(task?.prio),
  );
}

/**
 * Creates a meta row.
 * @returns {HTMLElement}
 */
function createMetaRow(label, value, iconSrc, prioKey) {
  const row = document.createElement("div");
  row.className = "task-detail-row";
  row.appendChild(createMetaKey(label));
  row.appendChild(createMetaValue(value));
  if (iconSrc) row.appendChild(createMetaIcon(iconSrc, prioKey));
  return row;
}

/**
 * Creates a meta key element.
 * @param {string} label
 * @returns {HTMLElement}
 */
function createMetaKey(label) {
  const key = document.createElement("span");
  key.className = "task-detail-key";
  key.textContent = label + ":";
  return key;
}

/**
 * Creates a meta value element.
 * @param {string} value
 * @returns {HTMLElement}
 */
function createMetaValue(value) {
  const val = document.createElement("span");
  val.className = "task-detail-value";
  val.textContent = value || "-";
  return val;
}

/**
 * Creates a meta icon element.
 * @returns {HTMLImageElement}
 */
function createMetaIcon(iconSrc, prioKey) {
  const img = document.createElement("img");
  img.className = "task-detail-prio-icon";
  img.alt = "Priority";
  if (prioKey) img.dataset.prio = prioKey;
  img.src = iconSrc;
  return img;
}

/**
 * Creates the assigned section.
 * @param {Object} task
 * @returns {HTMLElement}
 */
function createAssignedSection(task) {
  const wrap = document.createElement("div");
  wrap.className = "task-detail-section";
  wrap.appendChild(createSectionLabel("Assigned to:"));
  wrap.appendChild(buildAssignedList(task));
  return wrap;
}

/**
 * Creates a section label element.
 * @param {string} text
 * @returns {HTMLElement}
 */
function createSectionLabel(text) {
  const label = document.createElement("div");
  label.className = "task-detail-key";
  label.textContent = text;
  return label;
}

/**
 * Builds the assigned list.
 * @param {Object} task
 * @returns {HTMLElement}
 */
function buildAssignedList(task) {
  const list = document.createElement("div");
  list.className = "task-detail-assigned";
  const assigned = getAssigned(task);
  if (assigned.length === 0) return appendAssignedEmpty(list);
  assigned.forEach((person) => list.appendChild(buildAssigneeRow(person)));
  return list;
}

/**
 * Appends an empty assigned state.
 * @param {HTMLElement} list
 * @returns {HTMLElement}
 */
function appendAssignedEmpty(list) {
  const empty = document.createElement("span");
  empty.className = "task-detail-empty";
  empty.textContent = "No one assigned";
  list.appendChild(empty);
  return list;
}

/**
 * Builds an assignee row.
 * @param {Object} person
 * @returns {HTMLElement}
 */
function buildAssigneeRow(person) {
  const item = document.createElement("div");
  item.className = "task-detail-assignee";
  item.appendChild(createAvatarBubble(person));
  item.appendChild(buildAssigneeName(person));
  return item;
}

/**
 * Builds the assignee name element.
 * @param {Object} person
 * @returns {HTMLElement}
 */
function buildAssigneeName(person) {
  const name = document.createElement("span");
  name.textContent = person.name || "";
  return name;
}

/**
 * Creates the subtasks section.
 * @param {Object} task
 * @returns {HTMLElement}
 */
function createSubtasksSection(task) {
  const wrap = document.createElement("div");
  wrap.className = "task-detail-section";
  wrap.appendChild(createSectionLabel("Subtasks:"));
  wrap.appendChild(buildSubtasksList(task));
  return wrap;
}

/**
 * Builds the subtasks list.
 * @param {Object} task
 * @returns {HTMLElement}
 */
function buildSubtasksList(task) {
  const list = document.createElement("div");
  list.className = "task-detail-subtasks";
  const subtasks = getSubtasks(task);
  if (subtasks.length === 0) return appendSubtasksEmpty(list);
  subtasks.forEach((s, index) =>
    list.appendChild(buildSubtaskRow(task, s, index)),
  );
  return list;
}

/**
 * Appends an empty subtasks state.
 * @param {HTMLElement} list
 * @returns {HTMLElement}
 */
function appendSubtasksEmpty(list) {
  const empty = document.createElement("span");
  empty.className = "task-detail-empty";
  empty.textContent = "No subtasks";
  list.appendChild(empty);
  return list;
}

/**
 * Builds a subtask row.
 * @returns {HTMLElement}
 */
function buildSubtaskRow(task, subtask, index) {
  const row = document.createElement("label");
  row.className = "task-detail-subtask";
  row.appendChild(buildSubtaskCheckbox(task, subtask, index));
  row.appendChild(buildSubtaskText(subtask));
  return row;
}

/**
 * Builds a subtask checkbox.
 * @returns {HTMLInputElement}
 */
function buildSubtaskCheckbox(task, subtask, index) {
  const cb = document.createElement("input");
  cb.type = "checkbox";
  cb.checked = isSubtaskDone(subtask);
  cb.addEventListener("change", () => {
    updateSubtaskDone(task?.id, index, cb.checked);
  });
  return cb;
}

/**
 * Builds a subtask text element.
 * @param {Object} subtask
 * @returns {HTMLElement}
 */
function buildSubtaskText(subtask) {
  const text = document.createElement("span");
  text.textContent = subtask.title || subtask.name || subtask.text || "Subtask";
  return text;
}

/**
 * Creates the detail actions section.
 * @param {Object} task
 * @returns {HTMLElement}
 */
function createDetailActions(task) {
  const actions = document.createElement("div");
  actions.className = "task-detail-actions";
  actions.appendChild(createDeleteButton(task));
  actions.appendChild(createEditButton(task));
  return actions;
}

/**
 * Creates a detail action button.
 * @returns {HTMLButtonElement}
 */
function createDetailButton(label, onClick) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "task-detail-btn";
  appendDetailButtonContent(btn, label);
  btn.addEventListener("click", onClick);
  return btn;
}

/**
 * Appends icon/text to a detail button.
 */
function appendDetailButtonContent(btn, label) {
  const icon = getDetailActionIcon(label);
  if (icon) btn.appendChild(icon);
  btn.appendChild(document.createTextNode(label));
}

/**
 * Gets the detail action icon for a label.
 * @param {string} label
 * @returns {HTMLImageElement|null}
 */
function getDetailActionIcon(label) {
  const key = String(label || "").toLowerCase();
  if (key === "delete")
    return buildDetailIcon(appUrl("assets/img/icons/delete.svg"), "Delete");
  if (key === "edit")
    return buildDetailIcon(appUrl("assets/img/icons/edit.svg"), "Edit");
  return null;
}

/**
 * Builds a detail icon element.
 * @returns {HTMLImageElement}
 */
function buildDetailIcon(src, label) {
  const img = document.createElement("img");
  img.className = "task-detail-icon";
  img.src = src;
  img.alt = label;
  img.setAttribute("aria-hidden", "true");
  return img;
}

/**
 * Creates the delete action button.
 * @param {Object} task
 * @returns {HTMLButtonElement}
 */
function createDeleteButton(task) {
  return createDetailButton("Delete", () => confirmDeleteTask(task?.id));
}

/**
 * Creates the edit action button.
 * @param {Object} task
 * @returns {HTMLButtonElement}
 */
function createEditButton(task) {
  return createDetailButton("Edit", () => {
    if (typeof openEditTaskOverlay === "function") openEditTaskOverlay(task);
  });
}

/**
 * Normalizes a priority label.
 * @param {string} value
 * @returns {string}
 */
function normalizePrioLabel(value) {
  const v = String(value || "medium").toLowerCase();
  if (v === "urgent" || v === "high" || v === "alta") return "Urgent";
  if (v === "low" || v === "baja") return "Low";
  return "Medium";
}
