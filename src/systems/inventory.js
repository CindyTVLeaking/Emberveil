/* Emberveil — Inventory System */
class Inventory {
  constructor() {
    this.slots = [];
    this.maxSlots = 40;
    this.gold = 0;
    this.materialsBank = {}; // Auto-collect materials
  }

  addItem(itemId, qty = 1) {
    const itemTemplate = ITEMS[itemId];
    if (!itemTemplate) return false;
    
    // Materials go to bank
    if (itemTemplate.type === 'material') {
      this.materialsBank[itemId] = (this.materialsBank[itemId] || 0) + qty;
      Console.log(`+${qty} ${itemTemplate.name} added to Material Bank`);
      return true;
    }
    
    // Stackable items
    if (itemTemplate.stackable) {
      for (let slot of this.slots) {
        if (slot.itemId === itemId && slot.qty < slot.maxStack) {
          const canAdd = Math.min(qty, slot.maxStack - slot.qty);
          slot.qty += canAdd;
          qty -= canAdd;
          if (qty <= 0) return true;
        }
      }
    }
    
    // New slot
    while (qty > 0 && this.slots.length < this.maxSlots) {
      const stackQty = Math.min(qty, itemTemplate.maxStack || 1);
      this.slots.push({
        itemId,
        qty: stackQty,
        maxStack: itemTemplate.maxStack || 1
      });
      qty -= stackQty;
    }
    
    return true;
  }

  removeItem(itemId, qty = 1) {
    for (let i = this.slots.length - 1; i >= 0; i--) {
      const slot = this.slots[i];
      if (slot.itemId === itemId) {
        if (slot.qty >= qty) {
          slot.qty -= qty;
          if (slot.qty <= 0) {
            this.slots.splice(i, 1);
          }
          return true;
        } else {
          qty -= slot.qty;
          this.slots.splice(i, 1);
        }
      }
    }
    return false;
  }

  hasItem(itemId, qty = 1) {
    let found = 0;
    for (let slot of this.slots) {
      if (slot.itemId === itemId) {
        found += slot.qty;
      }
    }
    return found >= qty;
  }

  getMaterial(itemId) {
    return this.materialsBank[itemId] || 0;
  }

  removeMaterial(itemId, qty = 1) {
    if ((this.materialsBank[itemId] || 0) >= qty) {
      this.materialsBank[itemId] -= qty;
      if (this.materialsBank[itemId] <= 0) {
        delete this.materialsBank[itemId];
      }
      return true;
    }
    return false;
  }

  canCraft(recipe) {
    for (const [itemId, qty] of Object.entries(recipe.ingredients)) {
      if (ITEMS[itemId]?.type === 'material') {
        if (this.getMaterial(itemId) < qty) return false;
      } else {
        if (!this.hasItem(itemId, qty)) return false;
      }
    }
    return true;
  }

  craft(recipe) {
    if (!this.canCraft(recipe)) return false;
    
    // Remove ingredients
    for (const [itemId, qty] of Object.entries(recipe.ingredients)) {
      if (ITEMS[itemId]?.type === 'material') {
        this.removeMaterial(itemId, qty);
      } else {
        this.removeItem(itemId, qty);
      }
    }
    
    // Add result
    this.addItem(recipe.resultId, recipe.resultQty || 1);
    return true;
  }

  getItem(slotIndex) {
    return this.slots[slotIndex] || null;
  }

  useItem(slotIndex, player) {
    const slot = this.slots[slotIndex];
    if (!slot) return false;
    
    const item = ITEMS[slot.itemId];
    if (!item) return false;
    
    if (item.type === 'consumable' && item.effect) {
      switch (item.effect.type) {
        case 'heal':
          player.hp = Math.min(player.maxHp, player.hp + item.effect.value);
          break;
        case 'mana':
          player.mp = Math.min(player.maxMp, player.mp + item.effect.value);
          break;
        case 'buff':
          // Apply buff
          break;
      }
      
      this.removeItem(slot.itemId, 1);
      AudioSys.playSFX('pickup', 523, 0.1);
      return true;
    }
    
    return false;
  }

  getTotalGold() {
    return this.gold;
  }

  addGold(amount) {
    this.gold += amount;
  }

  removeGold(amount) {
    if (this.gold >= amount) {
      this.gold -= amount;
      return true;
    }
    return false;
  }

  serialize() {
    return {
      slots: this.slots,
      gold: this.gold,
      materialsBank: this.materialsBank
    };
  }

  load(data) {
    this.slots = data.slots || [];
    this.gold = data.gold || 0;
    this.materialsBank = data.materialsBank || {};
  }
}
