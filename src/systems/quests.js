/* Emberveil — Quest System */
class QuestSystem {
  constructor() {
    this.activeQuests = [];
    this.completedQuests = [];
    this.tutorialProgress = 0;
    this.storyChapter = 0;
    this.storyFlags = {};
  }

  // Story chapters - Diablo 2 style epic narrative
  STORY_CHAPTERS = [
    {
      id: 'chapter1',
      title: 'The Awakening Shadow',
      description: 'Strange shadows gather around Havenbrook. Villagers speak of nightmares made flesh.',
      quests: [
        {
          id: 'ch1_q1',
          title: 'Whispers in the Dark',
          description: 'Investigate the strange occurrences near the village well. Speak with Elder Marwyn.',
          objectives: [
            { type: 'talk_npc', target: 'elder_marwyn', current: 0, complete: false },
            { type: 'kill', target: 10, current: 0, complete: false, enemyType: 'shadow_stalker' }
          ],
          reward: { exp: 100, gold: 50, item: 'health_potion', itemQty: 5 },
          nextQuest: 'ch1_q2'
        },
        {
          id: 'ch1_q2',
          title: 'The Corrupted Grove',
          description: 'The forest east of Havenbrook has been corrupted. Destroy the source of corruption.',
          objectives: [
            { type: 'travel', target: 'corrupted_grove', current: 0, complete: false },
            { type: 'kill', target: 15, current: 0, complete: false, enemyType: 'corrupted_beast' },
            { type: 'interact', target: 'corruption_node', current: 0, complete: false }
          ],
          reward: { exp: 200, gold: 100, item: 'steel_blade', itemQty: 1 },
          nextQuest: 'ch1_q3'
        },
        {
          id: 'ch1_q3',
          title: 'Thorncaller\'s Rise',
          description: 'Thorncaller Bramis has emerged from the depths. Defeat him before he spreads his corruption further.',
          objectives: [
            { type: 'boss', target: 'thorn', current: 0, complete: false }
          ],
          reward: { exp: 500, gold: 250, item: 'dragon_scale', itemQty: 3, setPiece: 'emberborn_1' },
          nextQuest: 'ch1_q4',
          bossId: 'thorn'
        },
        {
          id: 'ch1_q4',
          title: 'Aftermath',
          description: 'Return to Elder Marwyn with news of your victory.',
          objectives: [
            { type: 'talk_npc', target: 'elder_marwyn', current: 0, complete: false }
          ],
          reward: { exp: 150, gold: 75 },
          completesChapter: true
        }
      ]
    },
    {
      id: 'chapter2',
      title: 'The Ashen Wastes',
      description: 'With Bramis defeated, a greater threat emerges from the volcanic wastes. The Ashen Colossus awakens.',
      quests: [
        {
          id: 'ch2_q1',
          title: 'Journey to the Wastes',
          description: 'Travel to the Ashen Wastes and establish a forward camp.',
          objectives: [
            { type: 'travel', target: 'ashen_wastes', current: 0, complete: false },
            { type: 'interact', target: 'campfire_wastes', current: 0, complete: false },
            { type: 'kill', target: 20, current: 0, complete: false, enemyType: 'ashen_drake' }
          ],
          reward: { exp: 300, gold: 150, item: 'chain_mail', itemQty: 1 },
          nextQuest: 'ch2_q2'
        },
        {
          id: 'ch2_q2',
          title: 'The Dragon\'s Hoard',
          description: 'Ancient dragons once ruled these wastes. Find their hidden hoard to gain power against the Colossus.',
          objectives: [
            { type: 'explore', target: 'dragon_cave', current: 0, complete: false },
            { type: 'collect', target: 'dragon_artifact', current: 3, complete: false },
            { type: 'kill', target: 1, current: 0, complete: false, enemyType: 'dragon_guardian' }
          ],
          reward: { exp: 400, gold: 200, item: 'archon_staff', itemQty: 1, setPiece: 'drakeguard_1' },
          nextQuest: 'ch2_q3'
        },
        {
          id: 'ch2_q3',
          title: 'Colossus Awakened',
          description: 'The Ashen Colossus rises! Face the ancient beast in battle.',
          objectives: [
            { type: 'boss', target: 'colossus', current: 0, complete: false }
          ],
          reward: { exp: 800, gold: 500, item: 'dragon_scale', itemQty: 5, setPiece: 'drakeguard_2' },
          nextQuest: 'ch2_q4',
          bossId: 'colossus'
        },
        {
          id: 'ch2_q4',
          title: 'The Path Forward',
          description: 'Speak with Commander Vex at the forward camp.',
          objectives: [
            { type: 'talk_npc', target: 'commander_vex', current: 0, complete: false }
          ],
          reward: { exp: 200, gold: 100 },
          completesChapter: true
        }
      ]
    },
    {
      id: 'chapter3',
      title: 'The Hollow Citadel',
      description: 'The Hollow Sovereign\'s fortress appears. Time flows strangely within its walls.',
      quests: [
        {
          id: 'ch3_q1',
          title: 'Into the Void',
          description: 'Enter the Hollow Citadel and survive its twisted corridors.',
          objectives: [
            { type: 'travel', target: 'hollow_citadel', current: 0, complete: false },
            { type: 'kill', target: 25, current: 0, complete: false, enemyType: 'void_specter' },
            { type: 'survive', target: 'voidStorm', duration: 60, current: 0, complete: false }
          ],
          reward: { exp: 500, gold: 250, item: 'plate_armor', itemQty: 1 },
          nextQuest: 'ch3_q2'
        },
        {
          id: 'ch3_q2',
          title: 'Shattered Memories',
          description: 'Collect fragments of memories scattered throughout the citadel to understand the Sovereign\'s weakness.',
          objectives: [
            { type: 'collect', target: 'memory_fragment', current: 5, complete: false },
            { type: 'kill', target: 3, current: 0, complete: false, enemyType: 'memory_guardian' }
          ],
          reward: { exp: 600, gold: 300, item: 'shadow_dagger', itemQty: 1, setPiece: 'voidwalker_1' },
          nextQuest: 'ch3_q3'
        },
        {
          id: 'ch3_q3',
          title: 'The Twin Guardians',
          description: 'Defeat the twin guardians blocking the path to the Sovereign.',
          objectives: [
            { type: 'boss', target: 'twin_guardians', current: 0, complete: false }
          ],
          reward: { exp: 700, gold: 400, item: 'void_shard', itemQty: 10, setPiece: 'voidwalker_2' },
          nextQuest: 'ch3_q4',
          bossId: 'twin_guardians'
        },
        {
          id: 'ch3_q4',
          title: 'The Sovereign\'s Throne',
          description: 'Face the Hollow Sovereign in his throne room.',
          objectives: [
            { type: 'boss', target: 'sovereign', current: 0, complete: false }
          ],
          reward: { exp: 1500, gold: 1000, item: 'void_shard', itemQty: 15, setPiece: 'voidwalker_3' },
          nextQuest: 'ch3_q5',
          bossId: 'sovereign'
        },
        {
          id: 'ch3_q5',
          title: 'A Pyrrhic Victory',
          description: 'The Sovereign falls, but his final words hint at a greater darkness...',
          objectives: [
            { type: 'interact', target: 'throne_room', current: 0, complete: false }
          ],
          reward: { exp: 300, gold: 150 },
          completesChapter: true
        }
      ]
    },
    {
      id: 'chapter4',
      title: 'The Ascension Gate',
      description: 'The true enemy reveals itself. Beyond the veil of reality, an ancient evil stirs.',
      quests: [
        {
          id: 'ch4_q1',
          title: 'Gathering Allies',
          description: 'Return to Havenbrook and rally the forces of light.',
          objectives: [
            { type: 'talk_npc', target: 'elder_marwyn', current: 0, complete: false },
            { type: 'talk_npc', target: 'commander_vex', current: 0, complete: false },
            { type: 'collect', target: 'alliance_token', current: 3, complete: false }
          ],
          reward: { exp: 400, gold: 200, item: 'amulet_of_power', itemQty: 1 },
          nextQuest: 'ch4_q2'
        },
        {
          id: 'ch4_q2',
          title: 'The Final Preparation',
          description: 'Craft or gather the ultimate weapons and armor for the final battle.',
          objectives: [
            { type: 'craft', target: 'legendary_weapon', current: 1, complete: false },
            { type: 'craft', target: 'legendary_armor', current: 1, complete: false },
            { type: 'upgrade', target: 'gear_plus10', current: 1, complete: false }
          ],
          reward: { exp: 500, gold: 300, setPiece: 'ascendant_1' },
          nextQuest: 'ch4_q3'
        },
        {
          id: 'ch4_q3',
          title: 'Through the Gate',
          description: 'Enter the Ascension Gate and face the void lords.',
          objectives: [
            { type: 'travel', target: 'ascension_gate', current: 0, complete: false },
            { type: 'kill', target: 50, current: 0, complete: false, enemyType: 'void_lord_minion' },
            { type: 'survive', target: 'finalWave', duration: 120, current: 0, complete: false }
          ],
          reward: { exp: 1000, gold: 500, setPiece: 'ascendant_2' },
          nextQuest: 'ch4_q4'
        },
        {
          id: 'ch4_q4',
          title: 'The Void Eternal',
          description: 'Face the Void Eternal - the source of all corruption.',
          objectives: [
            { type: 'boss', target: 'void_eternal', current: 0, complete: false }
          ],
          reward: { exp: 5000, gold: 2500, item: 'void_crystal', itemQty: 1, setPiece: 'ascendant_3' },
          nextQuest: 'ch4_q5',
          bossId: 'void_eternal'
        },
        {
          id: 'ch4_q5',
          title: 'A New Dawn',
          description: 'Return to Havenbrook as a hero. The world is saved, but vigilance must remain eternal.',
          objectives: [
            { type: 'talk_npc', target: 'elder_marwyn', current: 0, complete: false }
          ],
          reward: { exp: 1000, gold: 500, title: 'Hero of Emberveil' },
          completesChapter: true,
          completesStory: true
        }
      ]
    }
  ];

  startTutorial() {
    this.activeQuests.push({
      id: 'tutorial_1',
      title: 'First Steps',
      description: 'Learn to move with WASD or Arrow keys.',
      objectives: [
        { type: 'move', target: 10, current: 0, complete: false }
      ],
      reward: { exp: 20, gold: 10 },
      complete: false
    });
  }

  startStoryChapter(chapterIndex) {
    if (chapterIndex >= this.STORY_CHAPTERS.length) return;
    
    const chapter = this.STORY_CHAPTERS[chapterIndex];
    this.storyChapter = chapterIndex;
    
    // Start first quest of chapter
    if (chapter.quests && chapter.quests.length > 0) {
      this.addQuest(chapter.quests[0]);
    }
    
    Console.log(`Chapter ${chapterIndex + 1} Started: ${chapter.title}`);
    Console.log(chapter.description);
  }

  update(objectiveType, amount, extraData = {}) {
    this.activeQuests.forEach(quest => {
      if (quest.complete) return;
      
      quest.objectives.forEach(obj => {
        if (obj.complete) return;
        
        let matches = false;
        
        // Check objective type match
        if (obj.type === objectiveType) {
          matches = true;
        }
        
        // Check enemy type match for kill objectives
        if (obj.type === 'kill' && obj.enemyType && extraData.enemyType) {
          matches = (obj.enemyType === extraData.enemyType);
        }
        
        // Check NPC name match for talk objectives
        if (obj.type === 'talk_npc' && obj.target && extraData.npcId) {
          matches = (obj.target === extraData.npcId);
        }
        
        // Check boss match
        if (obj.type === 'boss' && extraData.bossId) {
          matches = (obj.target === extraData.bossId);
        }
        
        if (matches) {
          obj.current += amount;
          if (obj.current >= obj.target) {
            obj.complete = true;
            this.checkQuestCompletion(quest);
          }
        }
      });
    });
  }

  checkQuestCompletion(quest) {
    const allComplete = quest.objectives.every(o => o.complete);
    if (allComplete && !quest.complete) {
      quest.complete = true;
      this.completeQuest(quest);
    }
  }

  completeQuest(quest) {
    Console.log(`Quest Complete: ${quest.title}`);
    
    // Give rewards
    if (game.player) {
      game.player.gainExp(quest.reward?.exp || 0);
      game.player.gainGold(quest.reward?.gold || 0);
      
      if (quest.reward?.item) {
        game.inventory.addItem(quest.reward.item, quest.reward.itemQty || 1);
      }
      
      if (quest.reward?.setPiece) {
        // Award set piece
        Console.log(`Received set piece: ${quest.reward.setPiece}`);
      }
    }
    
    // Move to completed
    this.activeQuests = this.activeQuests.filter(q => q.id !== quest.id);
    this.completedQuests.push(quest);
    
    // Chain next quest
    if (quest.nextQuest) {
      const nextQuest = this.findQuestById(quest.nextQuest);
      if (nextQuest) {
        this.addQuest(nextQuest);
        Console.log(`New quest available: ${nextQuest.title}`);
      }
    }
    
    // Check chapter completion
    if (quest.completesChapter) {
      this.storyChapter++;
      if (this.storyChapter < this.STORY_CHAPTERS.length) {
        setTimeout(() => this.startStoryChapter(this.storyChapter), 2000);
      } else if (quest.completesStory) {
        Console.log('CONGRATULATIONS! You have completed the main story!');
        // Unlock endgame content
        game.unlockEndgame();
      }
    }
    
    // Chain tutorial
    this.advanceTutorial();
  }

  findQuestById(questId) {
    for (const chapter of this.STORY_CHAPTERS) {
      const quest = chapter.quests.find(q => q.id === questId);
      if (quest) return quest;
    }
    return null;
  }

  advanceTutorial() {
    this.tutorialProgress++;
    
    switch (this.tutorialProgress) {
      case 1:
        this.activeQuests.push({
          id: 'tutorial_2',
          title: 'Combat Basics',
          description: 'Defeat 3 enemies using LMB attacks.',
          objectives: [
            { type: 'kill', target: 3, current: 0, complete: false }
          ],
          reward: { exp: 50, gold: 25 },
          complete: false
        });
        break;
      case 2:
        this.activeQuests.push({
          id: 'tutorial_3',
          title: 'Skill Usage',
          description: 'Use a skill (Q, E, or R).',
          objectives: [
            { type: 'use_skill', target: 1, current: 0, complete: false }
          ],
          reward: { exp: 30, gold: 15 },
          complete: false
        });
        break;
      case 3:
        this.activeQuests.push({
          id: 'tutorial_4',
          title: 'Talk to NPC',
          description: 'Find and talk to an NPC using F.',
          objectives: [
            { type: 'talk_npc', target: 1, current: 0, complete: false }
          ],
          reward: { exp: 40, gold: 20 },
          complete: false
        });
        break;
      case 4:
        this.activeQuests.push({
          id: 'tutorial_5',
          title: 'Open Inventory',
          description: 'Press I or C to open your inventory.',
          objectives: [
            { type: 'open_inventory', target: 1, current: 0, complete: false }
          ],
          reward: { exp: 20, gold: 10 },
          complete: false
        });
        break;
      case 5:
        // Start the main story after tutorial
        this.startStoryChapter(0);
        break;
    }
  }

  addQuest(questData) {
    // Check if already active
    if (this.activeQuests.find(q => q.id === questData.id)) return;
    
    this.activeQuests.push({
      id: questData.id,
      title: questData.title,
      description: questData.description,
      objectives: questData.objectives.map(o => ({
        ...o,
        current: 0,
        complete: false
      })),
      reward: questData.reward,
      complete: false
    });
  }

  getActiveQuests() {
    return this.activeQuests;
  }

  getCurrentChapter() {
    if (this.storyChapter >= 0 && this.storyChapter < this.STORY_CHAPTERS.length) {
      return this.STORY_CHAPTERS[this.storyChapter];
    }
    return null;
  }

  serialize() {
    return {
      activeQuests: this.activeQuests,
      completedQuests: this.completedQuests,
      tutorialProgress: this.tutorialProgress,
      storyChapter: this.storyChapter,
      storyFlags: this.storyFlags
    };
  }

  load(data) {
    this.activeQuests = data.activeQuests || [];
    this.completedQuests = data.completedQuests || [];
    this.tutorialProgress = data.tutorialProgress || 0;
    this.storyChapter = data.storyChapter || 0;
    this.storyFlags = data.storyFlags || {};
  }
}
