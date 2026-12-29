/** Localized string used in `status.Update({ message })`. */
export type StatusReason = { en: string; ru: string; uk: string };

/**
 * Localized status-bar reasons for the StreamLabs addon (hover of the status icon).
 * Must never contain tokens, secrets or stack traces.
 */
export const STATUS_REASONS = {
  /** Socket token could not be obtained (auth lost or revoked). */
  tokenMissing: {
    en: 'Could not get the StreamLabs socket token. Re-authorize in the addon settings',
    ru: 'Не удалось получить сокет-токен StreamLabs. Переавторизуйтесь в настройках аддона',
    uk: 'Не вдалося отримати сокет-токен StreamLabs. Авторизуйтесь знову в налаштуваннях аддона',
  },
  /** Socket connection failed or dropped. */
  connectFailed: {
    en: 'Could not connect to StreamLabs. Check your network; retrying automatically',
    ru: 'Не удалось подключиться к StreamLabs. Проверьте сеть; повторим автоматически',
    uk: 'Не вдалося підключитися до StreamLabs. Перевірте мережу; повторимо автоматично',
  },
  /** Connection was closed after it had been established. */
  closed: {
    en: 'Connection to StreamLabs was closed. Reconnecting',
    ru: 'Соединение со StreamLabs закрыто. Переподключение',
    uk: "З'єднання зі StreamLabs закрито. Перепідключення",
  },
  /** Socket API token is not set. */
  notConfigured: {
    en: 'Not authorized. Enter the Socket API Token in the addon settings',
    ru: 'Не авторизован. Укажите Socket API токен в настройках аддона',
    uk: 'Не авторизовано. Вкажіть Socket API токен у налаштуваннях аддона',
  },
} satisfies Record<string, StatusReason>;

/**
 * Picks the status reason for a failed connection attempt.
 * @param error Error thrown by the connection attempt.
 * @returns Token reason when the socket token is missing, otherwise the generic connect failure.
 * @example
 * reasonForError(new Error('StreamLabs socket token is missing')); // STATUS_REASONS.tokenMissing
 */
export const reasonForError = (error: unknown): StatusReason =>
  error instanceof Error && /token is missing/i.test(error.message)
    ? STATUS_REASONS.tokenMissing
    : STATUS_REASONS.connectFailed;
