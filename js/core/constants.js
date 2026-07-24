const COLLECTIONS = {
  USERS: 'users',
  TASKS: 'tasks',
  CONTACTS: 'contacts'
};

const CURRENT_USER_KEY = 'join_current_user';

const USERS_KEY = 'join_users';

// Resolve every application route from the folder that contains index.html.
// This also works when the project is hosted in a subfolder such as /JOIN/.
const APP_ROOT_URL = new URL('../../', document.currentScript.src);
const appUrl = (path) => new URL(path, APP_ROOT_URL).href;

const ROUTES = {
  LOGIN: appUrl('index.html'),
  SUMMARY: appUrl('html/pages/summary.html'),
  BOARD: appUrl('html/pages/board.html'),
  CONTACTS: appUrl('html/pages/contacts.html'),
  ADD_TASK: appUrl('html/pages/add-task.html'),
  HELP: appUrl('html/pages/help.html'),
  LEGAL_NOTICE: appUrl('html/pages/legal-notice.html'),
  PRIVACY_POLICY: appUrl('html/pages/privacy-policy.html')
};

const TASK_STATUS = {
  TODO: 'todo',
  IN_PROGRESS: 'in-progress',
  AWAIT_FEEDBACK: 'await-feedback',
  DONE: 'done'
};

const PRIORITY = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high'
};

const API_CONFIG = {
  BASE_URL: 'https://remotestorage-67778-default-rtdb.europe-west1.firebasedatabase.app',
  TIMEOUT: 10000
};
