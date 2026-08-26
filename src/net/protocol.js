/* Emberveil — Network Protocol (stub for compatibility) */
const Protocol = {
  // Message types
  MSG_TYPES: {
    PLAYER_STATE: 'player_state',
    ENEMY_STATE: 'enemy_state',
    COMBAT_EVENT: 'combat_event',
    CHAT_MESSAGE: 'chat_message',
    LOOT_DROP: 'loot_drop',
    WORLD_EVENT: 'world_event'
  },

  encode(type, data) {
    return JSON.stringify({ type, data });
  },

  decode(message) {
    try {
      return JSON.parse(message);
    } catch (e) {
      return null;
    }
  }
};
